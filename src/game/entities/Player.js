import { TILE_SIZE, PLAYER_SPEED, PLAYER_SPRINT_SPEED, PLAYER_SPEED_PER_LEVEL, EQUIPMENT_SLOTS } from '../constants';
import { clamp, distance, normalize } from '../utils/math';
import { eventBus } from '../core/EventBus';
import { ensureIndependentSkills, getMaxHpBonus, getEvasionBonus, getMpRegenBonus } from '../systems/IndependentSkillsSystem';
import { ensureBestiary } from '../systems/BestiarySystem';

export function createPlayer(x, y) {
  return {
    x, y,
    vx: 0, vy: 0,
    width: 24, height: 24,
    direction: 'down',
    moving: false,
    sprinting: false,
    attacking: false,
    attackTimer: 0,
    attackCooldown: 0,
    castTimer: 0,

    // Core Stats
    level: 1,
    exp: 0,
    expToNext: 100,
    statPoints: 0,
    skillPoints: 0,

    hp: 100, maxHp: 100,
    mp: 50, maxMp: 50,
    energy: 100, maxEnergy: 100,

    // Attributes
    baseAtk: 5,
    baseMAtk: 3,
    baseDef: 2,
    baseMDef: 1,
    baseSpeed: PLAYER_SPEED,
    baseAccuracy: 90,
    baseEvasion: 5,
    baseCritChance: 5,
    baseCritDamage: 150,
    baseHpRegen: 1,
    baseMpRegen: 0.5,

    // Computed stats (updated when equipment changes)
    atk: 5,
    mAtk: 3,
    def: 2,
    mDef: 1,
    speed: PLAYER_SPEED,
    accuracy: 90,
    evasion: 5,
    critChance: 5,
    critDamage: 150,
    hpRegen: 1,
    mpRegen: 0.5,

    // Combat style
    combatStyle: 'melee', // melee, ranged, magic, necromancer
    skillLevels: {}, // skillId -> level
    passiveLevels: {}, // passiveId -> level
    skillCooldowns: {}, // skillId -> remaining cooldown
    activeBuffs: [], // { id, remaining, effects }

    // Equipment
    equipment: {
      helmet: null, armor: null, pants: null, boots: null, gloves: null,
      ring1: null, ring2: null, necklace: null, weapon: null, offhand: null
    },

    // Inventory
    inventory: [],
    inventorySize: 40,

    // Gold
    gold: 100,

    // Quests
    activeQuests: [],
    completedQuests: [],
    questProgress: {}, // questId -> { targets: { key: count } }

    // Professions
    professions: {
      mining: { level: 1, exp: 0 },
      woodcutting: { level: 1, exp: 0 },
      fishing: { level: 1, exp: 0 },
      herbalism: { level: 1, exp: 0 },
      smithing: { level: 1, exp: 0 },
      alchemy: { level: 1, exp: 0 }
    },

    // Mounts
    mounts: {
      owned: [], // Array of mount IDs
      active: null, // Currently active mount ID
      affinity: {}, // mountId -> affinity level (0-10)
      skins: {}, // mountId -> current skin
      experience: {} // mountId -> experience earned
    },

    // Stats tracking
    stats: {
      monstersKilled: 0,
      bossesKilled: 0,
      totalDamageDealt: 0,
      totalDamageTaken: 0,
      totalGoldEarned: 100,
      totalExpEarned: 0,
      distanceTraveled: 0,
      questsCompleted: 0,
      itemsCollected: 0,
      criticalHits: 0,
      deaths: 0,
      playTime: 0,
      mapExplored: 0,
      level: 1
    },

    // Achievements
    unlockedAchievements: [],

    // Explored chunks
    exploredChunks: new Set(),

    // Visual
    animFrame: 0,
    animTimer: 0,
    hitFlash: 0,
    invincibleTimer: 0,

    // Combat numbers
    floatingNumbers: [],

    // ---- Extensões aditivas (Skills Independentes, Bestiário, Status) ----
    independentSkills: undefined,
    independentCooldowns: {},
    activeIndependentBuffs: [],
    damageReduction: 0,
    reflectDamage: 0,
    invulnerable: 0,
    blockNextAttack: false,
    bestiary: {},
    collections: { monsters: {}, bosses: {}, equipment: {}, regions: {} }
  };
}

// Inicialização tardia chamada após createPlayer e após load de save antigo.
export function initPlayerExtensions(player) {
  ensureIndependentSkills(player);
  ensureBestiary(player);
}

export function recalculateStats(player) {
  let bonusAtk = 0, bonusMAtk = 0, bonusDef = 0, bonusMDef = 0;
  let bonusHp = 0, bonusMp = 0, bonusSpd = 0;
  let bonusAccuracy = 0, bonusEvasion = 0, bonusCrit = 0, bonusCritDmg = 0;

  for (const slot of EQUIPMENT_SLOTS) {
    const item = player.equipment[slot];
    if (!item) continue;
    bonusAtk += item.stats.atk || 0;
    bonusMAtk += item.stats.mAtk || 0;
    bonusDef += item.stats.def || 0;
    bonusMDef += item.stats.mDef || 0;
    bonusHp += item.stats.hp || 0;
    bonusMp += item.stats.mp || 0;
    bonusSpd += item.stats.spd || 0;
    bonusAccuracy += item.stats.accuracy || 0;
    bonusEvasion += item.stats.evasion || 0;
    bonusCrit += item.stats.critChance || 0;
    bonusCritDmg += item.stats.critDamage || 0;
  }

  // Level scaling
  const levelBonus = (player.level - 1) * 2;

  player.maxHp = 100 + player.level * 10 + bonusHp;
  player.maxMp = 50 + player.level * 5 + bonusMp;
  player.atk = player.baseAtk + levelBonus + bonusAtk;
  player.mAtk = player.baseMAtk + levelBonus + bonusMAtk;
  player.def = player.baseDef + Math.floor(levelBonus / 2) + bonusDef;
  player.mDef = player.baseMDef + Math.floor(levelBonus / 2) + bonusMDef;
  // Speed increases with level (3 speed per level by default)
  player.speed = player.baseSpeed + (player.level - 1) * PLAYER_SPEED_PER_LEVEL + bonusSpd;
  player.accuracy = player.baseAccuracy + bonusAccuracy;
  player.evasion = player.baseEvasion + bonusEvasion;
  player.critChance = player.baseCritChance + bonusCrit;
  player.critDamage = player.baseCritDamage + bonusCritDmg;

  // Passive bonuses
  const meleeMastery = player.passiveLevels.melee_mastery || 0;
  const rangedMastery = player.passiveLevels.ranged_mastery || 0;
  const magicMastery = player.passiveLevels.magic_mastery || 0;
  const toughSkin = player.passiveLevels.tough_skin || 0;
  const critEdge = player.passiveLevels.critical_edge || 0;

  player.atk = Math.floor(player.atk * (1 + meleeMastery * 0.05));
  player.atk = Math.floor(player.atk * (1 + rangedMastery * 0.05));
  player.mAtk = Math.floor(player.mAtk * (1 + magicMastery * 0.05));
  player.def = Math.floor(player.def * (1 + toughSkin * 0.03));
  player.critChance += critEdge * 2;

  // === Bônus das Skills Independentes (aditivos, sem remover nada) ===
  if (player.independentSkills) {
    player.maxHp += getMaxHpBonus(player);
    player.evasion += getEvasionBonus(player);
    player.mpRegen = player.mpRegen * (1 + (player.independentSkills.magic.level - 1) * 0.005);
  }
}

export function gainExp(player, amount) {
  player.exp += amount;
  player.stats.totalExpEarned += amount;

  while (player.exp >= player.expToNext) {
    player.exp -= player.expToNext;
    player.level++;
    player.statPoints += 3;
    player.skillPoints += 1;
    player.expToNext = Math.floor(100 * Math.pow(1.15, player.level - 1));
    player.hp = player.maxHp;
    player.mp = player.maxMp;
    player.stats.level = player.level;
    recalculateStats(player);
    eventBus.emit('levelUp', player.level);
    eventBus.emit('notification', { text: `Nível ${player.level}!`, type: 'level' });
  }
}

export function updatePlayer(player, dt, world, input) {
  // Movement
  const move = input.getMovementVector();
  let dx = move.x;
  let dy = move.y;

  // Mouse movement
  if (input.mouseDown && !player.attacking && dx === 0 && dy === 0) {
    const mdx = input.mouseWorldPos.x - player.x;
    const mdy = input.mouseWorldPos.y - player.y;
    const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
    if (mdist > 8) {
      const norm = normalize(mdx, mdy);
      dx = norm.x;
      dy = norm.y;
    }
  }

  player.sprinting = input.isKeyDown('ShiftLeft') || input.isKeyDown('ShiftRight');
  const currentSpeed = player.sprinting ? player.speed * 1.5 : player.speed;

  if (dx !== 0 || dy !== 0) {
    player.moving = true;
    // Direction
    if (Math.abs(dx) > Math.abs(dy)) {
      player.direction = dx > 0 ? 'right' : 'left';
    } else {
      player.direction = dy > 0 ? 'down' : 'up';
    }

    const newX = player.x + dx * currentSpeed * dt;
    const newY = player.y + dy * currentSpeed * dt;

    // Collision detection
    const halfW = player.width / 2;
    const halfH = player.height / 2;

    // Try X movement
    if (world.isWalkable(newX - halfW, player.y - halfH) &&
        world.isWalkable(newX + halfW, player.y - halfH) &&
        world.isWalkable(newX - halfW, player.y + halfH) &&
        world.isWalkable(newX + halfW, player.y + halfH)) {
      player.x = newX;
    }

    // Try Y movement
    if (world.isWalkable(player.x - halfW, newY - halfH) &&
        world.isWalkable(player.x + halfW, newY - halfH) &&
        world.isWalkable(player.x - halfW, newY + halfH) &&
        world.isWalkable(player.x + halfW, newY + halfH)) {
      player.y = newY;
    }

    // Clamp to world bounds
    player.x = clamp(player.x, halfW, world.width * TILE_SIZE - halfW);
    player.y = clamp(player.y, halfH, world.height * TILE_SIZE - halfH);

    // Track distance
    player.stats.distanceTraveled += Math.sqrt(dx * dx + dy * dy) * currentSpeed * dt / TILE_SIZE;
    
    // Track explored area
    const chunkKey = `${Math.floor(player.x / TILE_SIZE / 8)},${Math.floor(player.y / TILE_SIZE / 8)}`;
    player.exploredChunks.add(chunkKey);
    const totalChunks = Math.ceil(world.width / 8) * Math.ceil(world.height / 8);
    player.stats.mapExplored = Math.floor((player.exploredChunks.size / totalChunks) * 100);
  } else {
    player.moving = false;
  }

  // Sprinting energy cost
  if (player.sprinting && player.moving) {
    player.energy = Math.max(0, player.energy - 15 * dt);
    if (player.energy <= 0) player.sprinting = false;
  } else {
    player.energy = Math.min(player.maxEnergy, player.energy + 10 * dt);
  }

  // Regeneration
  player.hp = Math.min(player.maxHp, player.hp + player.hpRegen * dt);
  player.mp = Math.min(player.maxMp, player.mp + player.mpRegen * dt);

  // Animation
  if (player.moving) {
    player.animTimer += dt;
    if (player.animTimer > 0.15) {
      player.animTimer = 0;
      player.animFrame = (player.animFrame + 1) % 4;
    }
  } else {
    player.animFrame = 0;
    player.animTimer = 0;
  }

  // Attack cooldown
  if (player.attackCooldown > 0) {
    player.attackCooldown -= dt;
  }

  // Hit flash
  if (player.hitFlash > 0) player.hitFlash -= dt;
  if (player.invincibleTimer > 0) player.invincibleTimer -= dt;

  // Buff timers
  player.activeBuffs = player.activeBuffs.filter(buff => {
    buff.remaining -= dt;
    return buff.remaining > 0;
  });

  // Skill cooldowns
  for (const id in player.skillCooldowns) {
    player.skillCooldowns[id] -= dt;
    if (player.skillCooldowns[id] <= 0) delete player.skillCooldowns[id];
  }

  // Floating numbers
  player.floatingNumbers = player.floatingNumbers.filter(fn => {
    fn.timer -= dt;
    fn.y -= 30 * dt;
    fn.alpha = Math.max(0, fn.timer / fn.maxTimer);
    return fn.timer > 0;
  });

  // Play time
  player.stats.playTime += dt;

  // Skills Independentes: cooldowns/buffs/invulnerabilidade
  if (player.independentSkills) {
    for (const id in player.independentCooldowns) {
      player.independentCooldowns[id] -= dt;
      if (player.independentCooldowns[id] <= 0) delete player.independentCooldowns[id];
    }
    player.activeIndependentBuffs = player.activeIndependentBuffs.filter(b => {
      b.remaining -= dt;
      return b.remaining > 0;
    });
    if (player.invulnerable > 0) player.invulnerable -= dt;
  }
}
