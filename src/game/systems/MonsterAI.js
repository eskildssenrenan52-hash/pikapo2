import { TILE_SIZE } from '../constants';
import { distance, randomInt, randomRange, normalize } from '../utils/math';
import { createMonster, createBoss, MONSTER_FAMILIES, BOSS_TEMPLATES } from '../data/monsters';

export class MonsterAI {
  constructor(world) {
    this.world = world;
    this.monsters = [];
    this.maxMonsters = 6000;
    this.spawnTimer = 0;
    this.spawnInterval = 0.5;
    this.bossesSpawned = {};
  }

  init() {
    // Pre-spawn monsters around the world
    this.spawnInitialMonsters();
    this.spawnBosses();
  }

  spawnInitialMonsters() {
    const biomeMonsters = {
      plains: ['slime', 'rat', 'wolf', 'boar'],
      forest: ['wolf', 'spider', 'bear', 'treant', 'boar'],
      hills: ['goblin', 'ogre', 'boar'],
      swamp: ['goblin', 'swamp_witch', 'spider', 'poison_frog'],
      desert: ['scorpion', 'mummy', 'sand_worm'],
      mountains: ['golem', 'harpy', 'wyvern'],
      darklands: ['skeleton', 'demon', 'lich', 'shadow_dragon'],
      taiga: ['frost_wolf', 'ice_elemental', 'snow_troll'],
      savanna: ['lion', 'hyena', 'savage_orc'],
      jungle: ['jungle_panther', 'poison_frog', 'naga'],
      volcanic: ['fire_imp', 'lava_golem', 'salamander_lord'],
      tundra: ['ice_elemental', 'yeti', 'ice_giant', 'frost_lich'],
      canyon: ['rock_lizard', 'canyon_hawk', 'stone_serpent'],
      enchanted: ['fae_sprite', 'unicorn_dark', 'dryad'],
      wasteland: ['ghoul', 'dust_devil', 'mutant_brute'],
      crystal: ['crystal_golem', 'prism_wisp', 'shard_drake'],
      underworld: ['hellhound', 'soul_reaper', 'abyss_lord']
    };

    const w = this.world.width;
    const h = this.world.height;
    const cx = this.world.townCenter.x;
    const cy = this.world.townCenter.y;

    for (let attempts = 0; attempts < 8000 && this.monsters.length < this.maxMonsters; attempts++) {
      const tx = randomInt(5, w - 5);
      const ty = randomInt(5, h - 5);

      if (this.world.isSolid(tx, ty)) continue;

      const dist = distance(tx, ty, cx, cy);
      if (dist < 12) continue; // No monsters near town

      const biome = this.world.getBiome(tx, ty);
      if (biome === 'town') continue;

      const families = biomeMonsters[biome];
      if (!families || families.length === 0) continue;

      const familyKey = families[randomInt(0, families.length - 1)];
      const family = MONSTER_FAMILIES[familyKey];
      if (!family) continue;

      // Level based on distance from town
      const levelMin = Math.max(family.minLevel, Math.floor(dist / 5));
      const levelMax = Math.min(family.maxLevel, levelMin + 5);
      const level = randomInt(levelMin, levelMax);

      const worldX = tx * TILE_SIZE + TILE_SIZE / 2;
      const worldY = ty * TILE_SIZE + TILE_SIZE / 2;

      const monster = createMonster(familyKey, level, worldX, worldY);
      if (monster) this.monsters.push(monster);
    }
  }

  spawnBosses() {
    const bossSpots = {
      forest_guardian: { biome: 'forest', minDist: 30, maxDist: 45 },
      desert_pharaoh: { biome: 'desert', minDist: 55, maxDist: 70 },
      mountain_titan: { biome: 'mountains', minDist: 70, maxDist: 95 },
      shadow_lord: { biome: 'darklands', minDist: 95, maxDist: 130 }
    };

    const cx = this.world.townCenter.x;
    const cy = this.world.townCenter.y;

    for (const [bossKey, spot] of Object.entries(bossSpots)) {
      for (let attempts = 0; attempts < 200; attempts++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = randomRange(spot.minDist, spot.maxDist);
        const tx = Math.floor(cx + Math.cos(angle) * dist);
        const ty = Math.floor(cy + Math.sin(angle) * dist);

        if (tx < 0 || tx >= this.world.width || ty < 0 || ty >= this.world.height) continue;
        if (this.world.isSolid(tx, ty)) continue;

        const biome = this.world.getBiome(tx, ty);
        if (biome !== spot.biome) continue;

        const worldX = tx * TILE_SIZE + TILE_SIZE / 2;
        const worldY = ty * TILE_SIZE + TILE_SIZE / 2;
        const boss = createBoss(bossKey, worldX, worldY);
        if (boss) {
          this.monsters.push(boss);
          this.bossesSpawned[bossKey] = { x: worldX, y: worldY, alive: true };
        }
        break;
      }
    }
  }

  update(dt, playerX, playerY) {
    this.spawnTimer += dt;

    // Respawn monsters periodically
    if (this.spawnTimer >= this.spawnInterval && this.monsters.filter(m => m.alive).length < this.maxMonsters * 0.8) {
      this.spawnTimer = 0;
      this.respawnMonster(playerX, playerY);
    }

    // Update all monsters
    for (const monster of this.monsters) {
      if (!monster.alive) {
        monster.deathTimer -= dt;
        continue;
      }

      const distToPlayer = distance(monster.x, monster.y, playerX, playerY);

      // Only update AI for nearby monsters
      if (distToPlayer > 600) continue;

      monster.lastAttack = Math.max(0, monster.lastAttack - dt);

      // Animation
      monster.animTimer += dt;
      if (monster.animTimer > 0.2) {
        monster.animTimer = 0;
        monster.animFrame = (monster.animFrame + 1) % 4;
      }

      if (monster.hitFlash > 0) monster.hitFlash -= dt;

      switch (monster.state) {
        case 'idle':
          this.updateIdle(monster, dt, playerX, playerY, distToPlayer);
          break;
        case 'patrol':
          this.updatePatrol(monster, dt, playerX, playerY, distToPlayer);
          break;
        case 'chase':
          this.updateChase(monster, dt, playerX, playerY, distToPlayer);
          break;
        case 'return':
          this.updateReturn(monster, dt);
          break;
        case 'flee':
          this.updateFlee(monster, dt, playerX, playerY, distToPlayer);
          break;
      }
    }

    // Clean up dead monsters that finished death animation
    this.monsters = this.monsters.filter(m => m.alive || m.deathTimer > 0);
  }

  updateIdle(monster, dt, px, py, dist) {
    monster.patrolTimer += dt;

    if (dist < monster.aggroRange) {
      if (monster.behavior === 'flee') {
        monster.state = 'flee';
      } else {
        monster.state = 'chase';
      }
      return;
    }

    if (monster.patrolTimer > 3 + Math.random() * 3) {
      monster.patrolTimer = 0;
      monster.state = 'patrol';
      const angle = Math.random() * Math.PI * 2;
      const dist2 = 40 + Math.random() * 60;
      monster.targetX = monster.homeX + Math.cos(angle) * dist2;
      monster.targetY = monster.homeY + Math.sin(angle) * dist2;
    }
  }

  updatePatrol(monster, dt, px, py, dist) {
    if (dist < monster.aggroRange) {
      monster.state = monster.behavior === 'flee' ? 'flee' : 'chase';
      return;
    }

    const dx = monster.targetX - monster.x;
    const dy = monster.targetY - monster.y;
    const d = Math.sqrt(dx * dx + dy * dy);

    if (d < 5) {
      monster.state = 'idle';
      return;
    }

    this.moveMonster(monster, dx / d, dy / d, monster.speed * 0.5, dt);
  }

  updateChase(monster, dt, px, py, dist) {
    monster.chaseTimer += dt;

    const distHome = distance(monster.x, monster.y, monster.homeX, monster.homeY);
    if (distHome > monster.maxChaseDistance || dist > monster.aggroRange * 2) {
      monster.state = 'return';
      monster.chaseTimer = 0;
      return;
    }

    const dx = px - monster.x;
    const dy = py - monster.y;
    const d = Math.sqrt(dx * dx + dy * dy);

    if (d > 5) {
      this.moveMonster(monster, dx / d, dy / d, monster.speed, dt);
    }

    // Update direction
    if (Math.abs(dx) > Math.abs(dy)) {
      monster.direction = dx > 0 ? 'right' : 'left';
    } else {
      monster.direction = dy > 0 ? 'down' : 'up';
    }
  }

  updateReturn(monster, dt) {
    const dx = monster.homeX - monster.x;
    const dy = monster.homeY - monster.y;
    const d = Math.sqrt(dx * dx + dy * dy);

    if (d < 10) {
      monster.state = 'idle';
      monster.hp = monster.maxHp; // Heal on return
      return;
    }

    this.moveMonster(monster, dx / d, dy / d, monster.speed * 0.8, dt);
  }

  updateFlee(monster, dt, px, py, dist) {
    if (dist > monster.aggroRange * 2) {
      monster.state = 'return';
      return;
    }

    const dx = monster.x - px;
    const dy = monster.y - py;
    const d = Math.sqrt(dx * dx + dy * dy);

    if (d > 0) {
      this.moveMonster(monster, dx / d, dy / d, monster.speed * 1.2, dt);
    }
  }

  moveMonster(monster, dx, dy, speed, dt) {
    const newX = monster.x + dx * speed * dt;
    const newY = monster.y + dy * speed * dt;

    const tileX = Math.floor(newX / TILE_SIZE);
    const tileY = Math.floor(newY / TILE_SIZE);

    if (!this.world.isSolid(tileX, tileY)) {
      monster.x = newX;
      monster.y = newY;
    } else {
      // Try to slide along walls
      const tileX2 = Math.floor((monster.x + dx * speed * dt) / TILE_SIZE);
      const tileY2 = Math.floor(monster.y / TILE_SIZE);
      if (!this.world.isSolid(tileX2, tileY2)) {
        monster.x += dx * speed * dt;
      }

      const tileX3 = Math.floor(monster.x / TILE_SIZE);
      const tileY3 = Math.floor((monster.y + dy * speed * dt) / TILE_SIZE);
      if (!this.world.isSolid(tileX3, tileY3)) {
        monster.y += dy * speed * dt;
      }
    }
  }

  respawnMonster(px, py) {
    if (!px || !py) return;
    const townCenter = this.world.townCenter || { x: Math.floor(this.world.width / 2), y: Math.floor(this.world.height / 2) };
    const cx = townCenter.x;
    const cy = townCenter.y;

    // Spawn near player but not too close
    for (let attempts = 0; attempts < 20; attempts++) {
      const angle = Math.random() * Math.PI * 2;
      const spawnDist = 200 + Math.random() * 300;
      const worldX = px + Math.cos(angle) * spawnDist;
      const worldY = py + Math.sin(angle) * spawnDist;

      const tileX = Math.floor(worldX / TILE_SIZE);
      const tileY = Math.floor(worldY / TILE_SIZE);

      if (tileX < 0 || tileX >= this.world.width || tileY < 0 || tileY >= this.world.height) continue;
      if (this.world.isSolid(tileX, tileY)) continue;

      const biome = this.world.getBiome(tileX, tileY);
      if (biome === 'town') continue;

      const biomeMonsters = {
        plains: ['slime', 'rat', 'wolf'],
        forest: ['spider', 'wolf', 'bear'],
        hills: ['goblin', 'ogre'],
        swamp: ['goblin', 'swamp_witch', 'poison_frog'],
        desert: ['scorpion', 'mummy'],
        mountains: ['golem', 'harpy'],
        darklands: ['skeleton', 'demon', 'lich'],
        taiga: ['frost_wolf', 'ice_elemental', 'snow_troll'],
        savanna: ['lion', 'hyena', 'savage_orc'],
        jungle: ['jungle_panther', 'poison_frog', 'naga'],
        volcanic: ['fire_imp', 'lava_golem', 'salamander_lord'],
        tundra: ['yeti', 'ice_giant', 'frost_lich'],
        canyon: ['rock_lizard', 'canyon_hawk', 'stone_serpent'],
        enchanted: ['fae_sprite', 'unicorn_dark', 'dryad'],
        wasteland: ['ghoul', 'dust_devil', 'mutant_brute'],
        crystal: ['crystal_golem', 'prism_wisp', 'shard_drake'],
        underworld: ['hellhound', 'soul_reaper', 'abyss_lord']
      };

      const families = biomeMonsters[biome];
      if (!families) continue;

      const familyKey = families[randomInt(0, families.length - 1)];
      const dist = distance(tileX, tileY, cx, cy);
      const level = Math.max(1, Math.floor(dist / 5));

      const monster = createMonster(familyKey, level, worldX, worldY);
      if (monster) {
        this.monsters.push(monster);
        return;
      }
    }
  }

  getActiveMonsters(px, py, radius = 500) {
    return this.monsters.filter(m => m.alive && distance(m.x, m.y, px, py) < radius);
  }

  render(ctx, cameraX, cameraY, canvasWidth, canvasHeight) {
    const halfW = canvasWidth / 2;
    const halfH = canvasHeight / 2;

    for (const monster of this.monsters) {
      const screenX = monster.x - cameraX + halfW;
      const screenY = monster.y - cameraY + halfH;

      if (screenX < -50 || screenX > canvasWidth + 50 || screenY < -50 || screenY > canvasHeight + 50) continue;

      if (!monster.alive) {
        // Death fade
        ctx.globalAlpha = monster.deathTimer;
        this.drawMonster(ctx, monster, screenX, screenY);
        ctx.globalAlpha = 1;
        continue;
      }

      // Hit flash
      if (monster.hitFlash > 0) {
        ctx.globalAlpha = 0.5 + Math.sin(monster.hitFlash * 30) * 0.5;
      }

      this.drawMonster(ctx, monster, screenX, screenY);
      ctx.globalAlpha = 1;

      // Health bar
      if (monster.hp < monster.maxHp) {
        const barWidth = monster.size * 2;
        const barHeight = 4;
        const barX = screenX - barWidth / 2;
        const barY = screenY - monster.size - 8;

        ctx.fillStyle = 'rgba(0,0,0,0.6)';
        ctx.fillRect(barX - 1, barY - 1, barWidth + 2, barHeight + 2);
        ctx.fillStyle = '#ff3333';
        ctx.fillRect(barX, barY, barWidth * (monster.hp / monster.maxHp), barHeight);

        // Boss name
        if (monster.isBoss) {
          ctx.font = 'bold 10px sans-serif';
          ctx.fillStyle = '#ff4444';
          ctx.textAlign = 'center';
          ctx.fillText(monster.name, screenX, barY - 4);
          // Boss crown
          ctx.fillText('👑', screenX, barY - 14);
        }
      }

      // Level indicator
      ctx.font = '9px sans-serif';
      ctx.fillStyle = '#fff';
      ctx.textAlign = 'center';
      ctx.fillText(`Lv.${monster.level}`, screenX, screenY + monster.size + 12);
    }
  }

  drawMonster(ctx, monster, sx, sy) {
    const s = monster.size;
    
    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.ellipse(sx, sy + s * 0.7, s * 0.6, s * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Body
    ctx.fillStyle = monster.color;
    ctx.beginPath();
    ctx.arc(sx, sy, s, 0, Math.PI * 2);
    ctx.fill();

    // Highlight
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    ctx.beginPath();
    ctx.arc(sx - s * 0.3, sy - s * 0.3, s * 0.4, 0, Math.PI * 2);
    ctx.fill();

    // Eyes
    ctx.fillStyle = monster.isBoss ? '#ff0' : '#fff';
    const eyeOffset = monster.direction === 'left' ? -3 : monster.direction === 'right' ? 3 : 0;
    ctx.beginPath();
    ctx.arc(sx - 3 + eyeOffset, sy - 2, 2.5, 0, Math.PI * 2);
    ctx.arc(sx + 3 + eyeOffset, sy - 2, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(sx - 3 + eyeOffset, sy - 2, 1.2, 0, Math.PI * 2);
    ctx.arc(sx + 3 + eyeOffset, sy - 2, 1.2, 0, Math.PI * 2);
    ctx.fill();

    // Boss aura
    if (monster.isBoss) {
      ctx.strokeStyle = `rgba(255, 50, 50, ${0.3 + Math.sin(Date.now() / 300) * 0.2})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(sx, sy, s + 4, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
}
