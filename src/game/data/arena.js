// Infinite Arena System - Endless wave-based PvE combat

export const ARENA_MODES = {
  standard: {
    name: 'Standard Arena',
    description: 'Classic wave-based survival. How far can you go?',
    difficulty: 'normal',
    modifiers: [],
    rewards: { multiplier: 1.0 },
  },
  nightmare: {
    name: 'Nightmare Arena',
    description: 'Increased enemy damage and health. Not for the faint of heart.',
    difficulty: 'hard',
    modifiers: ['enemy_damage_1.5', 'enemy_hp_2.0'],
    requirements: { waves: 25 },
    rewards: { multiplier: 2.0 },
  },
  hellish: {
    name: 'Hellish Arena',
    description: 'Extreme difficulty. Only true masters survive.',
    difficulty: 'extreme',
    modifiers: ['enemy_damage_2.0', 'enemy_hp_3.0', 'player_healing_0.5'],
    requirements: { waves: 50 },
    rewards: { multiplier: 5.0 },
  },
  void: {
    name: 'Void Arena',
    description: 'Reality itself warps. Unknown horrors await.',
    difficulty: 'legendary',
    modifiers: ['random_modifiers', 'void_monsters', 'reality_distortion'],
    requirements: { waves: 100 },
    rewards: { multiplier: 10.0 },
  },
};

export const ARENA_WAVE_TYPES = {
  standard: {
    name: 'Standard Wave',
    description: 'Normal enemies swarm you.',
    spawnPattern: 'random',
    duration: 60,
  },
  boss: {
    name: 'Boss Wave',
    description: 'A powerful boss with minions!',
    spawnPattern: 'boss_with_adds',
    duration: 120,
  },
  elite: {
    name: 'Elite Wave',
    description: 'Fewer enemies, but much stronger.',
    spawnPattern: 'elite_pack',
    duration: 90,
  },
  swarm: {
    name: 'Swarm Wave',
    description: 'Hundreds of weak enemies. Dont get overwhelmed!',
    spawnPattern: 'swarm',
    duration: 45,
  },
  gauntlet: {
    name: 'Gauntlet Wave',
    description: 'Multiple waves without break!',
    spawnPattern: 'sequential',
    duration: 180,
  },
  treasure: {
    name: 'Treasure Wave',
    description: 'Defeat monsters protecting treasure.',
    spawnPattern: 'guarded_chest',
    duration: 90,
    specialReward: true,
  },
};

export const ARENA_ENEMY_TYPES = [
  // Basic enemies (waves 1-10)
  {
    id: 'arena_grunt',
    name: 'Arena Grunt',
    baseHp: 100,
    baseDamage: 10,
    speed: 50,
    behavior: 'chase',
    spawnWeight: 100,
    minWave: 1,
    maxWave: 50,
  },
  {
    id: 'arena_archer',
    name: 'Arena Archer',
    baseHp: 60,
    baseDamage: 15,
    speed: 40,
    behavior: 'kite',
    attackRange: 200,
    spawnWeight: 40,
    minWave: 3,
  },
  {
    id: 'arena_mage',
    name: 'Arena Mage',
    baseHp: 80,
    baseDamage: 25,
    speed: 35,
    behavior: 'cast',
    attackRange: 250,
    spawnWeight: 30,
    minWave: 5,
  },

  // Medium enemies (waves 10-30)
  {
    id: 'arena_knight',
    name: 'Arena Knight',
    baseHp: 300,
    baseDamage: 30,
    speed: 45,
    behavior: 'chase',
    armor: 20,
    spawnWeight: 30,
    minWave: 10,
  },
  {
    id: 'arena_assassin',
    name: 'Arena Assassin',
    baseHp: 150,
    baseDamage: 50,
    speed: 80,
    behavior: 'stealth',
    spawnWeight: 20,
    minWave: 12,
  },
  {
    id: 'arena_berserker',
    name: 'Arena Berserker',
    baseHp: 400,
    baseDamage: 40,
    speed: 60,
    behavior: 'berserk',
    enrageAt: 0.3,
    spawnWeight: 25,
    minWave: 15,
  },

  // Hard enemies (waves 30-60)
  {
    id: 'arena_giant',
    name: 'Arena Giant',
    baseHp: 1000,
    baseDamage: 80,
    speed: 25,
    behavior: 'tank',
    aoeRadius: 100,
    spawnWeight: 15,
    minWave: 30,
  },
  {
    id: 'arena_necromancer',
    name: 'Arena Necromancer',
    baseHp: 400,
    baseDamage: 35,
    speed: 30,
    behavior: 'summon',
    maxSummons: 5,
    spawnWeight: 10,
    minWave: 35,
  },
  {
    id: 'arena_elemental',
    name: 'Arena Elemental',
    baseHp: 600,
    baseDamage: 60,
    speed: 40,
    behavior: 'element_attack',
    elements: ['fire', 'ice', 'lightning'],
    spawnWeight: 15,
    minWave: 40,
  },

  // Extreme enemies (waves 60-100)
  {
    id: 'arena_demon',
    name: 'Arena Demon',
    baseHp: 1500,
    baseDamage: 100,
    speed: 50,
    behavior: 'demon',
    abilities: ['fireball', 'charge', 'fear'],
    spawnWeight: 10,
    minWave: 60,
  },
  {
    id: 'arena_construct',
    name: 'Arena Construct',
    baseHp: 2000,
    baseDamage: 70,
    speed: 30,
    behavior: 'construct',
    armor: 50,
    reflect: 0.1,
    spawnWeight: 8,
    minWave: 70,
  },
  {
    id: 'arena_phantom',
    name: 'Arena Phantom',
    baseHp: 800,
    baseDamage: 120,
    speed: 70,
    behavior: 'phase',
    phasable: true,
    spawnWeight: 10,
    minWave: 80,
  },

  // Legendary enemies (waves 100+)
  {
    id: 'arena_horror',
    name: 'Arena Horror',
    baseHp: 3000,
    baseDamage: 150,
    speed: 40,
    behavior: 'horror',
    abilities: ['terror', 'devour', 'regenerate'],
    spawnWeight: 5,
    minWave: 100,
  },
  {
    id: 'arena_titan',
    name: 'Arena Titan',
    baseHp: 5000,
    baseDamage: 200,
    speed: 20,
    behavior: 'titan',
    abilities: ['earthquake', 'meteor', 'stomp'],
    spawnWeight: 4,
    minWave: 120,
  },
];

export const ARENA_BOSSES = [
  {
    id: 'gladiator_king',
    name: 'The Gladiator King',
    description: 'Former champion, now eternal guardian of the arena.',
    hp: 50000,
    damage: 200,
    abilities: ['war_cry', 'cleave', 'charge', 'execute'],
    phases: 3,
    waveInterval: 10, // Appears every 10 waves
    loot: { guaranteed: ['arena_medal'], chance: { relic: 0.1 } },
    title: { id: 'gladiator_slayer', name: 'Gladiator Slayer' },
  },
  {
    id: 'beast_master',
    name: 'The Beast Master',
    description: 'Controls the monsters of the arena.',
    hp: 40000,
    damage: 150,
    abilities: ['summon_beasts', 'whip_strike', 'cage_trap', 'beast_frenzy'],
    phases: 2,
    waveInterval: 15,
    loot: { guaranteed: ['beast_collar'], chance: { pet: 0.2 } },
  },
  {
    id: 'iron_colossus',
    name: 'The Iron Colossus',
    description: 'A massive construct of pure iron.',
    hp: 100000,
    damage: 300,
    abilities: ['slam', 'spin', 'iron_wall', 'earthquake'],
    phases: 4,
    waveInterval: 20,
    loot: { guaranteed: ['iron_core'], chance: { artifact: 0.05 } },
  },
  {
    id: 'shadow_duelist',
    name: 'The Shadow Duelist',
    description: 'Fights with shadows and deception.',
    hp: 35000,
    damage: 250,
    abilities: ['shadow_strike', 'clone', 'vanish', 'shadow_prison'],
    phases: 2,
    waveInterval: 25,
    loot: { guaranteed: ['shadow_blade'], chance: { relic: 0.15 } },
  },
  {
    id: 'primordial_horror',
    name: 'The Primordial Horror',
    description: 'Something ancient and terrible dwells below.',
    hp: 200000,
    damage: 400,
    abilities: ['void_blast', 'reality_tear', 'consume', 'existential_dread'],
    phases: 5,
    waveInterval: 50,
    loot: { guaranteed: ['void_essence'], chance: { legendary: 0.1 } },
  },
  {
    id: 'arena_champion',
    name: 'The Eternal Champion',
    description: 'The one who mastered the arena. Now you must face them.',
    hp: 500000,
    damage: 500,
    abilities: ['mirrored_skills', 'adaptation', 'perfect_timing', 'ultimate_strike'],
    phases: 7,
    waveInterval: 100,
    loot: { guaranteed: ['champion_crown'], chance: { mythic: 0.01 } },
  },
];

export const ARENA_MODIFIERS = [
  // Positive modifiers (buffs)
  { id: 'strength_surge', name: 'Strength Surge', effect: 'damage_1.2', type: 'positive' },
  { id: 'swiftness', name: 'Swiftness', effect: 'speed_1.2', type: 'positive' },
  { id: 'iron_skin', name: 'Iron Skin', effect: 'defense_1.3', type: 'positive' },
  { id: 'vampiric_edge', name: 'Vampiric Edge', effect: 'lifesteal_0.15', type: 'positive' },
  { id: 'critical_fury', name: 'Critical Fury', effect: 'crit_chance_0.2', type: 'positive' },

  // Negative modifiers (debuffs)
  { id: 'weakness', name: 'Weakness', effect: 'damage_0.8', type: 'negative' },
  { id: 'sluggish', name: 'Sluggish', effect: 'speed_0.8', type: 'negative' },
  { id: 'frail', name: 'Frail', effect: 'defense_0.7', type: 'negative' },
  { id: 'mana_drought', name: 'Mana Drought', effect: 'mp_regen_0.5', type: 'negative' },
  { id: 'curse_of_bleeding', name: 'Curse of Bleeding', effect: 'dot_bleed', type: 'negative' },

  // Neutral modifiers (gameplay changes)
  { id: 'fog_of_war', name: 'Fog of War', effect: 'visibility_0.5', type: 'neutral' },
  { id: 'slippery_ground', name: 'Slippery Ground', effect: 'slip_chance', type: 'neutral' },
  { id: 'gravity_shift', name: 'Gravity Shift', effect: 'jump_mod', type: 'neutral' },
  { id: 'time_warp', name: 'Time Warp', effect: 'cooldown_1.5', type: 'neutral' },
  { id: 'shrink_arena', name: 'Shrinking Arena', effect: 'arena_shrink', type: 'neutral' },
];

export const ARENA_POWERUPS = [
  {
    id: 'heal_orb',
    name: 'Healing Orb',
    effect: { hp: 0.3 },
    duration: 'instant',
    spawnRate: 0.05,
    icon: '💚',
  },
  {
    id: 'mana_orb',
    name: 'Mana Orb',
    effect: { mp: 0.5 },
    duration: 'instant',
    spawnRate: 0.04,
    icon: '💙',
  },
  {
    id: 'damage_boost',
    name: 'Damage Boost',
    effect: { damage: 1.5 },
    duration: 15,
    spawnRate: 0.02,
    icon: '🔴',
  },
  {
    id: 'invulnerability',
    name: 'Invulnerability Shield',
    effect: { invulnerable: true },
    duration: 5,
    spawnRate: 0.01,
    icon: '🛡️',
  },
  {
    id: 'speed_boost',
    name: 'Speed Boost',
    effect: { speed: 1.5 },
    duration: 20,
    spawnRate: 0.03,
    icon: '⚡',
  },
  {
    id: 'bomb',
    name: 'Explosive Bomb',
    effect: { aoe_damage: 500, radius: 200 },
    duration: 'instant',
    spawnRate: 0.015,
    icon: '💣',
  },
  {
    id: 'freeze_trap',
    name: 'Freeze Trap',
    effect: { freeze_enemies: 5, radius: 150 },
    duration: 'instant',
    spawnRate: 0.01,
    icon: '❄️',
  },
];

export const ARENA_MILESTONES = [
  { wave: 10, name: 'First Steps', rewards: { gold: 500, xp: 1000, title: 'Arena Initiate' } },
  { wave: 25, name: 'Getting Serious', rewards: { gold: 2000, xp: 5000, item: 'uncommon' } },
  { wave: 50, name: 'Half Century', rewards: { gold: 5000, xp: 15000, item: 'rare', title: 'Arena Veteran' } },
  { wave: 75, name: 'Three Quarters', rewards: { gold: 10000, xp: 30000, item: 'epic' } },
  { wave: 100, name: 'Century', rewards: { gold: 25000, xp: 75000, item: 'legendary', title: 'Arena Centurion' } },
  { wave: 150, name: 'Arena Master', rewards: { gold: 50000, xp: 150000, artifact: true } },
  { wave: 200, name: 'Double Century', rewards: { gold: 100000, xp: 300000, item: 'mythic', title: 'Arena Legend' } },
  { wave: 300, name: 'Triple Century', rewards: { gold: 250000, xp: 750000, relic: 'mythic' } },
  { wave: 500, name: 'Arena Immortal', rewards: { gold: 1000000, xp: 3000000, title: 'Arena Immortal' } },
  { wave: 1000, name: 'True Arena God', rewards: { gold: 10000000, xp: 10000000, title: 'True Arena God', uniqueCosmetic: 'arena_god_aura' } },
];

export const ARENA_LEADERBOARDS = {
  highest_wave: {
    name: 'Highest Wave',
    description: 'Highest wave reached in a single run',
  },
  fastest_50: {
    name: 'Speed Run (Wave 50)',
    description: 'Fastest time to reach wave 50',
  },
  fastest_100: {
    name: 'Speed Run (Wave 100)',
    description: 'Fastest time to reach wave 100',
  },
  total_kills: {
    name: 'Total Arena Kills',
    description: 'Lifetime kills in the arena',
  },
  total_waves: {
    name: 'Total Waves Cleared',
    description: 'Lifetime waves cleared in the arena',
  },
};

export const generateArenaWave = (waveNumber, mode) => {
  const modeData = ARENA_MODES[mode] || ARENA_MODES.standard;
  const waveType = determineWaveType(waveNumber);
  const enemies = [];

  // Scale based on wave number
  const scaling = {
    hpMultiplier: 1 + (waveNumber * 0.05),
    damageMultiplier: 1 + (waveNumber * 0.03),
    countMultiplier: Math.min(5, 1 + (waveNumber * 0.02)),
  };

  // Apply mode modifiers
  for (const mod of modeData.modifiers) {
    if (mod === 'enemy_hp_2.0') scaling.hpMultiplier *= 2;
    if (mod === 'enemy_damage_2.0') scaling.damageMultiplier *= 2;
    if (mod === 'enemy_hp_3.0') scaling.hpMultiplier *= 3;
    if (mod === 'enemy_damage_1.5') scaling.damageMultiplier *= 1.5;
  }

  // Check for boss wave
  const isBossWave = checkBossWave(waveNumber);
  if (isBossWave) {
    const boss = getArenaBossForWave(waveNumber);
    return {
      type: 'boss',
      boss,
      minions: generateMinions(boss, waveNumber),
      scaling,
      rewards: { bonus: waveNumber * 10 },
    };
  }

  // Generate regular enemies
  const eligibleEnemies = ARENA_ENEMY_TYPES.filter((e) => e.minWave <= waveNumber && (!e.maxWave || e.maxWave >= waveNumber));
  const totalWeight = eligibleEnemies.reduce((sum, e) => sum + e.spawnWeight, 0);
  const enemyCount = Math.floor(5 + waveNumber * 0.2) * scaling.countMultiplier;

  for (let i = 0; i < enemyCount; i++) {
    const selectedEnemy = selectEnemyByWeight(eligibleEnemies, totalWeight);
    enemies.push({
      id: selectedEnemy.id,
      name: selectedEnemy.name,
      hp: Math.floor(selectedEnemy.baseHp * scaling.hpMultiplier),
      damage: Math.floor(selectedEnemy.baseDamage * scaling.damageMultiplier),
      speed: selectedEnemy.speed,
      behavior: selectedEnemy.behavior,
    });
  }

  // Apply random modifiers for void mode
  let modifiers = [];
  if (mode === 'void' && waveNumber > 20) {
    const modifierCount = Math.floor(waveNumber / 20);
    modifiers = shuffleArray([...ARENA_MODIFIERS]).slice(0, modifierCount);
  }

  return {
    type: waveType,
    enemies,
    scaling,
    modifiers,
    rewards: calculateWaveRewards(waveNumber, mode),
  };
};

const determineWaveType = (waveNumber) => {
  // Every 10 waves is special
  if (waveNumber % 50 === 0) return ARENA_WAVE_TYPES.boss;
  if (waveNumber % 25 === 0) return ARENA_WAVE_TYPES.gauntlet;
  if (waveNumber % 15 === 0) return ARENA_WAVE_TYPES.elite;
  if (waveNumber % 10 === 0) return ARENA_WAVE_TYPES.treasure;
  if (waveNumber % 5 === 0) return ARENA_WAVE_TYPES.swarm;
  return ARENA_WAVE_TYPES.standard;
};

const checkBossWave = (waveNumber) => {
  for (const boss of ARENA_BOSSES) {
    if (waveNumber % boss.waveInterval === 0) {
      return boss;
    }
  }
  return null;
};

const getArenaBossForWave = (waveNumber) => {
  const eligible = ARENA_BOSSES.filter((b) => b.waveInterval <= waveNumber);
  return eligible[Math.floor(Math.random() * eligible.length)];
};

const generateMinions = (boss, waveNumber) => {
  const count = Math.floor(waveNumber / 10) + 3;
  const minions = [];

  for (let i = 0; i < count; i++) {
    const grunt = ARENA_ENEMY_TYPES[0];
    minions.push({
      id: `${boss.id}_minion`,
      name: `${boss.name}'s Minion`,
      hp: Math.floor(grunt.baseHp * (1 + waveNumber * 0.03)),
      damage: Math.floor(grunt.baseDamage * (1 + waveNumber * 0.02)),
      speed: grunt.speed,
    });
  }

  return minions;
};

const selectEnemyByWeight = (enemies, totalWeight) => {
  let random = Math.random() * totalWeight;
  for (const enemy of enemies) {
    random -= enemy.spawnWeight;
    if (random <= 0) return enemy;
  }
  return enemies[0];
};

const calculateWaveRewards = (waveNumber, mode) => {
  const modeData = ARENA_MODES[mode] || ARENA_MODES.standard;
  const baseGold = 10 + waveNumber * 5;
  const baseXP = 20 + waveNumber * 10;

  return {
    gold: Math.floor(baseGold * modeData.rewards.multiplier),
    xp: Math.floor(baseXP * modeData.rewards.multiplier),
    medals: Math.floor(waveNumber / 10),
  };
};

const shuffleArray = (array) => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

export const calculateArenaStats = (playerArenaData) => {
  const stats = playerArenaData || {};

  return {
    highestWave: stats.highestWave || 0,
    totalWaves: stats.totalWaves || 0,
    totalKills: stats.totalKills || 0,
    bossesDefeated: stats.bossesDefeated || 0,
    timeSpent: stats.timeSpent || 0,
    medalsEarned: stats.medalsEarned || 0,
    achievements: checkArenaAchievements(stats),
  };
};

const checkArenaAchievements = (stats) => {
  const achievements = [];

  if ((stats.highestWave || 0) >= 50) achievements.push('arena_veteran');
  if ((stats.highestWave || 0) >= 100) achievements.push('arena_centurion');
  if ((stats.highestWave || 0) >= 200) achievements.push('arena_legend');
  if ((stats.totalKills || 0) >= 10000) achievements.push('arena_slayer');
  if ((stats.bossesDefeated || 0) >= 10) achievements.push('boss_hunter');

  return achievements;
};
