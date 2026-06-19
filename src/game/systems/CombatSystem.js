import { distance, randomInt } from '../utils/math';
import { eventBus } from '../core/EventBus';
import { gainExp } from '../entities/Player';
import { generateLoot, generateItem, generateBiomeLoot, biomeDropChance } from '../data/items';
import { MONSTER_FAMILIES } from '../data/monsters';
import { TILE_SIZE } from '../constants';
import {
  rewardCombatXp, rewardDefenseXp, getAttackMultiplier, getCritBonus,
  getDamageReductionPct, hasBuff, getBuff
} from './IndependentSkillsSystem';
import { INDEPENDENT_SKILLS } from '../data/independentSkills';
import { recordMonsterKill, recordEquipmentFound } from './BestiarySystem';

export class CombatSystem {
  constructor() {
    this.projectiles = [];
    this.aoeEffects = [];
    this.damageNumbers = [];
  }

  playerAttack(player, monsters, world) {
    if (player.attackCooldown > 0 || player.hp <= 0) return;
    
    player.attacking = true;
    player.attackTimer = 0.3;
    player.attackCooldown = 0.5;

    const style = player.combatStyle;
    let range = 40;
    let damage = player.atk;
    let isMagic = false;

    if (style === 'ranged') {
      range = 200;
      damage = Math.floor(player.atk * 0.9);
    } else if (style === 'magic') {
      range = 180;
      damage = player.mAtk;
      isMagic = true;
    } else if (style === 'necromancer') {
      range = 160;
      damage = player.mAtk;
      isMagic = true;
    }

    // Find targets in range and direction
    const attackAngle = this.dirToAngle(player.direction);
    const hitMonsters = [];

    for (const monster of monsters) {
      if (!monster.alive) continue;
      const dist = distance(player.x, player.y, monster.x, monster.y);
      if (dist > range) continue;

      const angle = Math.atan2(monster.y - player.y, monster.x - player.x);
      let angleDiff = Math.abs(angle - attackAngle);
      if (angleDiff > Math.PI) angleDiff = Math.PI * 2 - angleDiff;

      if (style === 'melee' && angleDiff < Math.PI / 2) {
        hitMonsters.push(monster);
      } else if ((style === 'ranged' || style === 'magic') && angleDiff < Math.PI / 4) {
        hitMonsters.push(monster);
        // Ranged/magic typically hits only one target for basic attack
        if (!player.attacking) break;
      }
    }

    // Sort by distance, hit closest first for ranged
    hitMonsters.sort((a, b) => 
      distance(player.x, player.y, a.x, a.y) - distance(player.x, player.y, b.x, b.y)
    );

    const targets = style === 'melee' ? hitMonsters : hitMonsters.slice(0, 1);

    for (const monster of targets) {
      this.dealDamageToMonster(player, monster, damage, isMagic);
    }

    // Create projectile for ranged/magic
    if (style === 'ranged' || style === 'magic' || style === 'necromancer') {
      const dx = Math.cos(attackAngle);
      const dy = Math.sin(attackAngle);
      this.projectiles.push({
        x: player.x, y: player.y,
        vx: dx * 300, vy: dy * 300,
        damage, isMagic,
        owner: 'player',
        life: 0.8,
        size: style === 'magic' ? 8 : style === 'necromancer' ? 10 : 4,
        color: style === 'magic' ? '#8b5cf6' : style === 'necromancer' ? '#8b00ff' : '#d4a050',
        trail: []
      });
    }

    eventBus.emit('playerAttack', { style, direction: player.direction });
  }

  useSkill(player, skill, monsters) {
    if (player.skillCooldowns[skill.id] > 0) return false;
    if (player.mp < skill.manaCost) {
      eventBus.emit('notification', { text: 'Mana insuficiente!', type: 'warning' });
      return false;
    }

    player.mp -= skill.manaCost;
    player.skillCooldowns[skill.id] = skill.cooldown;

    const isMagicStyle = player.combatStyle === 'magic' || player.combatStyle === 'necromancer';
    const baseDamage = isMagicStyle ? player.mAtk : player.atk;

    const elemColor = skill.element === 'fire' ? '#ff4500'
      : skill.element === 'ice' ? '#4fc3f7'
      : skill.element === 'dark' ? '#8b00ff'
      : skill.element === 'lightning' ? '#fffb91'
      : skill.element === 'arcane' ? '#c084fc'
      : player.combatStyle === 'necromancer' ? '#a855f7'
      : '#ffd700';

    if (skill.type === 'buff') {
      player.activeBuffs.push({
        id: skill.id, name: skill.name, icon: skill.icon,
        remaining: skill.duration,
        effects: {
          atkBonus: skill.atkBonus || 0,
          defBonus: skill.defBonus || 0,
          evasionBonus: skill.evasionBonus || 0,
          speedBonus: skill.speedBonus || 0,
        }
      });
      eventBus.emit('notification', { text: `${skill.name} ativado!`, type: 'buff' });
      return true;
    }

    if (skill.type === 'summon') {
      const minionCount = skill.minionCount || 1;
      if (!player.minions) player.minions = [];
      const minionBonus = 1 + (player.passiveLevels?.minion_master || 0) * 0.15;
      for (let i = 0; i < minionCount; i++) {
        const angle = (i / minionCount) * Math.PI * 2;
        player.minions.push({
          type: skill.minionType || 'skeleton',
          x: player.x + Math.cos(angle) * 80,
          y: player.y + Math.sin(angle) * 80,
          hp: Math.floor((skill.minionHp || 60) * minionBonus),
          maxHp: Math.floor((skill.minionHp || 60) * minionBonus),
          atk: Math.floor((skill.minionAtk || 20) * minionBonus),
          alive: true,
          lifetime: skill.duration || 60,
          skillId: skill.id,
        });
      }
      eventBus.emit('notification', { text: `${skill.name}: servos invocados!`, type: 'skill' });
      this.aoeEffects.push({ x: player.x, y: player.y, radius: 60, color: '#8b00ff', life: 0.4, maxLife: 0.4 });
      return true;
    }

    if (skill.type === 'active' && skill.healPercent) {
      const healAmount = Math.floor(player.maxHp * skill.healPercent);
      player.hp = Math.min(player.maxHp, player.hp + healAmount);
      this.addDamageNumber(player.x, player.y - 20, `+${healAmount}`, '#22c55e');
      return true;
    }

    if (skill.type === 'active') {
      const hits = skill.hits || 1;
      const skillDamage = Math.floor(baseDamage * (skill.damage || 1));
      const totalDamage = skillDamage * hits;
      const aoeRadius = skill.range || 100;

      if (skill.aoe) {
        let totalLifesteal = 0;
        for (const monster of monsters) {
          if (!monster.alive) continue;
          const dist = distance(player.x, player.y, monster.x, monster.y);
          if (dist < aoeRadius) {
            const dmgDealt = this.dealDamageToMonster(player, monster, totalDamage, isMagicStyle);
            if (skill.lifesteal) totalLifesteal += (dmgDealt || 0) * skill.lifesteal;
            if (skill.dot) {
              if (!monster.dots) monster.dots = [];
              monster.dots.push({ damage: skill.dot.damage || skill.dot, duration: skill.dot.duration || 5, tick: 0 });
            }
          }
        }
        if (totalLifesteal > 0) {
          const healAmt = Math.floor(totalLifesteal);
          player.hp = Math.min(player.maxHp, player.hp + healAmt);
          this.addDamageNumber(player.x, player.y - 20, `+${healAmt}`, '#22c55e');
        }
        this.aoeEffects.push({ x: player.x, y: player.y, radius: aoeRadius, color: elemColor, life: 0.5, maxLife: 0.5 });
      } else {
        let nearest = null, nearestDist = (skill.range || 220) + 50;
        for (const monster of monsters) {
          if (!monster.alive) continue;
          const dist = distance(player.x, player.y, monster.x, monster.y);
          if (dist < nearestDist) { nearest = monster; nearestDist = dist; }
        }
        if (nearest) {
          const dmgDealt = this.dealDamageToMonster(player, nearest, totalDamage, isMagicStyle);
          if (skill.lifesteal && dmgDealt > 0) {
            const heal = Math.floor(dmgDealt * skill.lifesteal);
            player.hp = Math.min(player.maxHp, player.hp + heal);
            if (heal > 0) this.addDamageNumber(player.x, player.y - 20, `+${heal}`, '#22c55e');
          }
          if (skill.dot && nearest.alive) {
            if (!nearest.dots) nearest.dots = [];
            nearest.dots.push({ damage: skill.dot.damage || skill.dot, duration: skill.dot.duration || 5, tick: 0 });
          }
        }
        const attackAngle = this.dirToAngle(player.direction);
        this.projectiles.push({
          x: player.x, y: player.y,
          vx: Math.cos(attackAngle) * 380, vy: Math.sin(attackAngle) * 380,
          damage: skillDamage, isMagic: isMagicStyle,
          owner: 'player', life: 0.7, size: player.combatStyle === 'necromancer' ? 12 : 10,
          color: elemColor, trail: [],
          lifesteal: skill.lifesteal || 0,
        });
      }
    }

    return true;
  }

  // =========================================================================
  // Sistema de habilidades das SKILLS INDEPENDENTES
  // Disparado por engine.useIndependentAbility(skillId, abilityId)
  // =========================================================================
  useIndependentAbility(player, skillId, ability, monsters) {
    const focus = hasBuff(player, 'magic_arcane_focus');
    const manaCostMul = focus ? 0.5 : 1;
    const manaCost = Math.ceil((ability.manaCost || 0) * manaCostMul);

    // Checa nível mínimo
    const lvl = player.independentSkills?.[skillId]?.level || 1;
    if (ability.minLevel && lvl < ability.minLevel) {
      eventBus.emit('notification', { text: `Requer ${INDEPENDENT_SKILLS[skillId].short} Nv ${ability.minLevel}`, type: 'warning' });
      return false;
    }
    if (player.independentCooldowns[ability.id] > 0) return false;
    if (player.mp < manaCost) {
      eventBus.emit('notification', { text: 'Mana insuficiente!', type: 'warning' });
      return false;
    }

    player.mp -= manaCost;
    player.independentCooldowns[ability.id] = ability.cooldown || 1;

    // -------- POWER ESPECIAL / HABILIDADE --------
    if (ability.kind === 'special' || ability.kind === 'ability') {
      // Invulnerabilidade
      if (ability.type === 'invulnerability') {
        player.invulnerable = ability.duration;
        eventBus.emit('notification', { text: `🛡️ ${ability.name}!`, type: 'buff' });
        return true;
      }
      // Buff genérico (Olhos de Falcão, Foco Arcano, Reflexo, Provocar...)
      if (ability.type === 'buff' || ability.type === 'utility') {
        const buff = {
          id: ability.id, name: ability.name, icon: ability.icon,
          remaining: ability.duration || 5,
          effects: {
            accuracyBonus: ability.accuracyBonus || 0,
            rangeBonus: ability.rangeBonus || 0,
            manaCostMul: ability.manaCostMul,
            reflect: ability.reflect || 0
          }
        };
        // Substitui existente do mesmo id
        player.activeIndependentBuffs = player.activeIndependentBuffs.filter(b => b.id !== buff.id);
        player.activeIndependentBuffs.push(buff);
        eventBus.emit('notification', { text: `${ability.icon} ${ability.name}!`, type: 'buff' });

        // Provocar — força aggro nos monstros próximos
        if (ability.id === 'melee_taunt') {
          for (const m of monsters) {
            if (!m.alive) continue;
            const d = distance(player.x, player.y, m.x, m.y);
            if (d < (ability.radius || 200)) {
              m.state = 'chase';
              m.targetX = player.x; m.targetY = player.y;
            }
          }
        }
        return true;
      }
      // AOE com dano (Tempestade de Lâminas / Aniquilação / Chuva)
      if (ability.aoe) {
        const radius = ability.radius || 130;
        const ticks = ability.ticks || 1;
        const isMagic = skillId === 'magic';
        const base = isMagic ? player.mAtk : player.atk;
        const dmg = Math.floor(base * (ability.damage || 1));
        const tick = () => {
          for (const m of monsters) {
            if (!m.alive) continue;
            const d = distance(player.x, player.y, m.x, m.y);
            if (d < radius) {
              this.dealDamageToMonster(player, m, dmg, isMagic, { ranged: skillId === 'distance' });
            }
          }
          this.aoeEffects.push({
            x: player.x, y: player.y, radius,
            color: ability.element === 'fire' ? '#ff4500'
                 : ability.element === 'ice' ? '#4fc3f7'
                 : ability.element === 'arcane' ? '#c084fc'
                 : skillId === 'distance' ? '#22c55e' : '#ffd700',
            life: 0.6, maxLife: 0.6
          });
        };
        for (let i = 0; i < ticks; i++) {
          if (i === 0) tick();
          else setTimeout(tick, i * 250);
        }
        return true;
      }
    }

    // -------- ATAQUE 1/2/3 --------
    if (ability.kind === 'attack' || !ability.kind) {
      const isMagic = !!ability.magic;
      const isRanged = !!ability.ranged;
      const styleKey = isMagic ? 'magic' : (isRanged ? 'ranged' : 'melee');
      const base = isMagic ? player.mAtk : player.atk;
      const dmg = Math.floor(base * (ability.damage || 1));
      const range = ability.range || 50;

      player.attacking = true;
      player.attackTimer = 0.3;
      player.attackCooldown = 0.3;

      // Aponta na direção do alvo mais próximo
      let nearest = null, nd = Infinity;
      for (const m of monsters) {
        if (!m.alive) continue;
        const d = distance(player.x, player.y, m.x, m.y);
        if (d < range && d < nd) { nearest = m; nd = d; }
      }
      if (nearest) {
        const dx = nearest.x - player.x, dy = nearest.y - player.y;
        if (Math.abs(dx) > Math.abs(dy)) player.direction = dx > 0 ? 'right' : 'left';
        else player.direction = dy > 0 ? 'down' : 'up';
      }

      const opts = {
        critBonus: ability.critBonus, stun: ability.stun,
        slow: ability.slow, knockback: ability.knockback,
        defPierce: ability.defPierce, ranged: isRanged
      };

      // Guarda Inflexível — define flag de bloqueio
      if (ability.blockNext) {
        player.blockNextAttack = true;
        eventBus.emit('notification', { text: `⚜️ Guarda em posição!`, type: 'buff' });
        return true;
      }

      if (isMagic || isRanged) {
        // Múltiplos projéteis (Flecha Tripla)
        const n = ability.projectiles || 1;
        const baseAngle = this.dirToAngle(player.direction);
        for (let i = 0; i < n; i++) {
          const offset = n > 1 ? ((i - (n - 1) / 2) * (ability.spread || 0.3)) : 0;
          const angle = baseAngle + offset;
          this.projectiles.push({
            x: player.x, y: player.y,
            vx: Math.cos(angle) * 350, vy: Math.sin(angle) * 350,
            damage: dmg, isMagic, owner: 'player', life: 0.9, size: isMagic ? 10 : 5,
            color: ability.element === 'fire' ? '#ff4500'
                 : ability.element === 'ice' ? '#4fc3f7'
                 : ability.element === 'lightning' ? '#fffb91'
                 : isMagic ? '#a855f7' : '#d4a050',
            trail: [], pierce: !!ability.pierce, hitSet: new Set(),
            opts
          });
        }
        // Tiro instantâneo (Trovão Divino) atinge direto
        if (ability.instant && nearest) {
          this.dealDamageToMonster(player, nearest, dmg, isMagic, opts);
        }
      } else {
        // Melee em arco
        const attackAngle = this.dirToAngle(player.direction);
        for (const m of monsters) {
          if (!m.alive) continue;
          const d = distance(player.x, player.y, m.x, m.y);
          if (d > range) continue;
          const a = Math.atan2(m.y - player.y, m.x - player.x);
          let diff = Math.abs(a - attackAngle);
          if (diff > Math.PI) diff = Math.PI * 2 - diff;
          if (diff < Math.PI / 2) {
            this.dealDamageToMonster(player, m, dmg, false, opts);
          }
        }
      }
      return true;
    }

    return false;
  }

  dealDamageToMonster(player, monster, rawDamage, isMagic, opts = {}) {
    const defPierce = opts.defPierce || 0;
    let defense = isMagic ? 0 : monster.def;
    defense = Math.floor(defense * (1 - defPierce));
    let damage = Math.max(1, rawDamage - defense);

    // Multiplicador da skill independente (Melee/Distance/Magic)
    const styleKey = isMagic ? 'magic' : (opts.ranged ? 'ranged' : player.combatStyle);
    damage = Math.floor(damage * getAttackMultiplier(player, styleKey));

    // Mecânica Distance: alvos longe ganham +25% dano
    if (styleKey === 'ranged') {
      const d = distance(player.x, player.y, monster.x, monster.y);
      if (d > 120) damage = Math.floor(damage * 1.25);
    }

    // Accuracy check
    let acc = player.accuracy;
    // Habilidade Distance (Olhos de Falcão) adiciona precisão
    const falcon = getBuff(player, 'distance_falcon_eye');
    if (falcon?.effects?.accuracyBonus) acc += falcon.effects.accuracyBonus;
    const hitChance = Math.min(99, acc - 10);
    if (Math.random() * 100 > hitChance) {
      this.addDamageNumber(monster.x, monster.y - 20, 'MISS', '#888');
      return;
    }

    // Critical hit
    let isCrit = false;
    let critChance = player.critChance + getCritBonus(player, styleKey);
    if (opts.critBonus) critChance += opts.critBonus;
    if (Math.random() * 100 < critChance) {
      damage = Math.floor(damage * player.critDamage / 100);
      isCrit = true;
      player.stats.criticalHits++;
    }

    // Buff bonuses (sistema antigo)
    for (const buff of player.activeBuffs) {
      if (buff.effects.atkBonus) damage = Math.floor(damage * (1 + buff.effects.atkBonus));
    }

    monster.hp -= damage;
    monster.hitFlash = 0.15;
    monster.state = 'chase';
    monster.targetX = player.x;
    monster.targetY = player.y;

    // Status effects no monstro
    if (opts.stun) {
      monster.stunUntil = Math.max(monster.stunUntil || 0, performance.now() / 1000 + opts.stun);
    }
    if (opts.slow) {
      monster.slowUntil = performance.now() / 1000 + opts.slow.duration;
      monster.slowFactor = opts.slow.factor;
    }
    if (opts.knockback) {
      const ang = Math.atan2(monster.y - player.y, monster.x - player.x);
      monster.x += Math.cos(ang) * opts.knockback;
      monster.y += Math.sin(ang) * opts.knockback;
    }

    player.stats.totalDamageDealt += damage;

    // Recompensa XP de skill independente
    rewardCombatXp(player, styleKey, damage);

    const color = isCrit ? '#ffd700' : '#ff4444';
    const text = isCrit ? `${damage}!` : `${damage}`;
    this.addDamageNumber(monster.x, monster.y - monster.size, text, color);

    if (monster.hp <= 0) {
      this.killMonster(player, monster);
    }

    // Mecânica Magic: Eco Mágico — 15% chance de hit duplo
    if (styleKey === 'magic' && !opts._echoed && Math.random() < 0.15 && monster.hp > 0) {
      this.dealDamageToMonster(player, monster, Math.floor(rawDamage * 0.6), true, { ...opts, _echoed: true });
    }
  }

  monsterAttack(monster, player) {
    if (monster.lastAttack > 0) return;

    // Monstro atordoado não ataca
    const now = performance.now() / 1000;
    if (monster.stunUntil && monster.stunUntil > now) return;

    const dist = distance(monster.x, monster.y, player.x, player.y);
    const attackRange = monster.isMagic ? 120 : 35;

    if (dist > attackRange) return;
    if (player.invincibleTimer > 0) return;
    if (player.invulnerable && player.invulnerable > 0) {
      this.addDamageNumber(player.x, player.y - 20, 'INVUL', '#ffd700');
      return;
    }

    monster.lastAttack = monster.attackCooldown / 1000;

    const defense = monster.isMagic ? player.mDef : player.def;
    const rawDamage = monster.isMagic ? monster.mAtk : monster.atk;
    let damage = Math.max(1, rawDamage - defense);

    // Evasion
    let totalEvasion = player.evasion;
    for (const buff of player.activeBuffs) {
      if (buff.effects.evasionBonus) totalEvasion += buff.effects.evasionBonus * 100;
    }
    if (Math.random() * 100 < totalEvasion) {
      this.addDamageNumber(player.x, player.y - 20, 'ESQUIVA', '#4fc3f7');
      return;
    }

    // Defense buff (sistema antigo)
    for (const buff of player.activeBuffs) {
      if (buff.effects.defBonus) damage = Math.floor(damage * (1 - buff.effects.defBonus * 0.5));
    }

    // === Skills Independentes: redução percentual (Defense) ===
    damage = Math.floor(damage * (1 - getDamageReductionPct(player)));

    // === Guarda Inflexível: bloqueia 1 ataque e contra-ataca ===
    if (player.blockNextAttack) {
      player.blockNextAttack = false;
      this.addDamageNumber(player.x, player.y - 20, 'BLOQUEADO', '#ffd700');
      const counter = Math.floor(player.atk * 2.8);
      this.dealDamageToMonster(player, monster, counter, false, {});
      return;
    }

    damage = Math.max(1, damage);
    player.hp -= damage;
    player.hitFlash = 0.15;
    player.invincibleTimer = 0.3;
    player.stats.totalDamageTaken += damage;

    // === Defense XP ===
    rewardDefenseXp(player, damage);

    // === Reflexo de Aço ===
    if (hasBuff(player, 'defense_steel_reflex')) {
      const buff = getBuff(player, 'defense_steel_reflex');
      const refl = Math.floor(damage * (buff?.effects?.reflect || 0.6));
      if (refl > 0) {
        monster.hp -= refl;
        monster.hitFlash = 0.15;
        this.addDamageNumber(monster.x, monster.y - monster.size, `↩${refl}`, '#4fc3f7');
        if (monster.hp <= 0) this.killMonster(player, monster);
      }
    }

    this.addDamageNumber(player.x, player.y - 20, `-${damage}`, '#ff6b6b');

    if (player.hp <= 0) {
      this.playerDeath(player);
    }

    // Projétil para monstros mágicos
    if (monster.isMagic && dist > 50) {
      const angle = Math.atan2(player.y - monster.y, player.x - monster.x);
      this.projectiles.push({
        x: monster.x, y: monster.y,
        vx: Math.cos(angle) * 200, vy: Math.sin(angle) * 200,
        damage, owner: 'monster', life: 0.8, size: 6,
        color: '#cc22cc', trail: []
      });
    }
  }

  killMonster(player, monster) {
    monster.alive = false;
    monster.deathTimer = 1;

    gainExp(player, monster.exp);
    player.stats.monstersKilled++;

    // === Bestiário ===
    try { recordMonsterKill(player, monster); } catch (e) {}

    // === Mecânica Melee: Sede de Sangue (+2% HP por kill em melee) ===
    if (player.combatStyle === 'melee') {
      const heal = Math.floor(player.maxHp * 0.02);
      if (heal > 0) {
        player.hp = Math.min(player.maxHp, player.hp + heal);
        this.addDamageNumber(player.x, player.y - 25, `+${heal}`, '#22c55e');
      }
    }

    if (monster.isBoss) {
      player.stats.bossesKilled++;
      eventBus.emit('notification', { text: `CHEFE DERROTADO: ${monster.name}!`, type: 'boss' });
    }

    const goldDrop = randomInt(monster.level, monster.level * 3);
    player.gold += goldDrop;
    player.stats.totalGoldEarned += goldDrop;
    eventBus.emit('goldDrop', goldDrop);

    const lootChance = monster.isBoss ? 1 : 0.25;
    if (Math.random() < lootChance) {
      const count = monster.isBoss ? (monster.lootBonus || 3) : 1;
      const loot = generateLoot(monster.level, count);
      for (const item of loot) {
        if (player.inventory.length < player.inventorySize) {
          player.inventory.push(item);
          player.stats.itemsCollected++;
          try { recordEquipmentFound(player, item); } catch (e) {}
          eventBus.emit('lootDrop', item);
        }
      }
    }

    const family = MONSTER_FAMILIES[monster.familyKey];
    const monsterBiome = family && family.biomes ? family.biomes[0] : null;
    if (monsterBiome && Math.random() < biomeDropChance(monster.level, monster.isBoss)) {
      const biomeItem = generateBiomeLoot(monsterBiome, monster.level);
      if (biomeItem && player.inventory.length < player.inventorySize) {
        player.inventory.push(biomeItem);
        player.stats.itemsCollected++;
        try { recordEquipmentFound(player, biomeItem); } catch (e) {}
        eventBus.emit('lootDrop', biomeItem);
      }
    }

    this.updateQuestProgress(player, 'kill', monster.familyKey, monster.isBoss);
    eventBus.emit('monsterKilled', monster);
  }

  playerDeath(player) {
    player.stats.deaths++;
    // Respawn at town with 50% hp
    player.hp = player.maxHp * 0.5;
    player.mp = player.maxMp * 0.5;
    // Lose 10% gold
    const goldLost = Math.floor(player.gold * 0.1);
    player.gold -= goldLost;
    eventBus.emit('playerDeath', { goldLost });
    eventBus.emit('notification', { text: `Você morreu! Perdeu ${goldLost} de ouro.`, type: 'death' });
  }

  updateQuestProgress(player, type, key, isBoss) {
    for (const quest of player.activeQuests) {
      if (!player.questProgress[quest.id]) player.questProgress[quest.id] = {};
      const progress = player.questProgress[quest.id];

      if (quest.type === 'kill' || quest.type === 'kill_boss') {
        for (const target of quest.targets) {
          const targetKey = target.family || target.boss;
          if (targetKey === key) {
            if (!progress[targetKey]) progress[targetKey] = 0;
            progress[targetKey]++;
          }
        }
      }
    }
  }

  update(dt, player, monsters) {
    // Update projectiles
    this.projectiles = this.projectiles.filter(p => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      p.trail.push({ x: p.x, y: p.y, alpha: 1 });
      if (p.trail.length > 8) p.trail.shift();

      // Hit detection
      if (p.owner === 'player') {
        for (const m of monsters) {
          if (!m.alive) continue;
          if (p.hitSet && p.hitSet.has(m.id)) continue;
          if (distance(p.x, p.y, m.x, m.y) < m.size + p.size) {
            this.dealDamageToMonster(player, m, p.damage, p.isMagic, p.opts || {});
            if (p.pierce) {
              if (p.hitSet) p.hitSet.add(m.id);
              continue;
            }
            return false;
          }
        }
      } else if (p.owner === 'monster') {
        if (distance(p.x, p.y, player.x, player.y) < 16) {
          const defense = p.isMagic ? player.mDef : player.def;
          const dmg = Math.max(1, p.damage - defense);
          player.hp -= dmg;
          player.hitFlash = 0.15;
          this.addDamageNumber(player.x, player.y - 20, `-${dmg}`, '#ff6b6b');
          if (player.hp <= 0) this.playerDeath(player);
          return false;
        }
      }

      return p.life > 0;
    });

    // Update AOE effects
    this.aoeEffects = this.aoeEffects.filter(e => {
      e.life -= dt;
      return e.life > 0;
    });

    // Update damage numbers
    this.damageNumbers = this.damageNumbers.filter(n => {
      n.timer -= dt;
      n.y -= 25 * dt;
      n.alpha = n.timer / n.maxTimer;
      return n.timer > 0;
    });

    // Update attack timer
    if (player.attackTimer > 0) {
      player.attackTimer -= dt;
      if (player.attackTimer <= 0) player.attacking = false;
    }
  }

  addDamageNumber(x, y, text, color) {
    this.damageNumbers.push({
      x: x + (Math.random() - 0.5) * 20,
      y,
      text,
      color,
      timer: 1.2,
      maxTimer: 1.2,
      alpha: 1
    });
  }

  dirToAngle(dir) {
    switch (dir) {
      case 'right': return 0;
      case 'down': return Math.PI / 2;
      case 'left': return Math.PI;
      case 'up': return -Math.PI / 2;
      default: return 0;
    }
  }

  render(ctx, cameraX, cameraY, canvasWidth, canvasHeight) {
    const halfW = canvasWidth / 2;
    const halfH = canvasHeight / 2;

    // Render projectiles
    for (const p of this.projectiles) {
      // Trail
      for (let i = 0; i < p.trail.length; i++) {
        const t = p.trail[i];
        const alpha = i / p.trail.length * 0.5;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha;
        const sx = t.x - cameraX + halfW;
        const sy = t.y - cameraY + halfH;
        ctx.beginPath();
        ctx.arc(sx, sy, p.size * (i / p.trail.length), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      
      const sx = p.x - cameraX + halfW;
      const sy = p.y - cameraY + halfH;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(sx, sy, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(sx, sy, p.size * 0.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Render AOE effects
    for (const e of this.aoeEffects) {
      const sx = e.x - cameraX + halfW;
      const sy = e.y - cameraY + halfH;
      const alpha = e.life / e.maxLife;
      ctx.globalAlpha = alpha * 0.4;
      ctx.fillStyle = e.color;
      ctx.beginPath();
      ctx.arc(sx, sy, e.radius * (1 - alpha * 0.3), 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // Render damage numbers
    for (const n of this.damageNumbers) {
      const sx = n.x - cameraX + halfW;
      const sy = n.y - cameraY + halfH;
      ctx.globalAlpha = n.alpha;
      ctx.font = n.text.includes('!') ? 'bold 16px sans-serif' : 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#000';
      ctx.fillText(n.text, sx + 1, sy + 1);
      ctx.fillStyle = n.color;
      ctx.fillText(n.text, sx, sy);
    }
    ctx.globalAlpha = 1;
  }
}
