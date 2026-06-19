// World Events System - Dynamic events that occur across the game world

export const WORLD_EVENTS = {
  // City Invasions
  city_invasion: {
    id: 'city_invasion',
    name: 'City Invasion',
    icon: '🏰',
    description: 'Monsters are attacking a city! Defend the citizens!',
    type: 'invasion',
    duration: 600, // seconds
    difficulty: 'hard',
    requirements: { level: 10 },
    rewards: {
      gold: [100, 500],
      xp: [500, 2000],
      items: [{ type: 'equipment', rarity: 'rare', chance: 0.3 }],
      reputation: { faction: 'order_of_dawn', amount: 100 },
    },
    spawns: ['invasion_soldier', 'invasion_commander', 'siege_monster'],
    phases: [
      { name: 'Scouts Spotted', waves: 2, monsters: ['invasion_scout'] },
      { name: 'Vanguard Arrives', waves: 3, monsters: ['invasion_soldier', 'invasion_archer'] },
      { name: 'Main Force', waves: 5, monsters: ['invasion_soldier', 'invasion_mage', 'invasion_commander'] },
      { name: 'Boss Wave', waves: 1, monsters: ['siege_monster'] },
    ],
    failureConsequences: { destroyed: 'outpost', respawn: 300 },
  },

  demon_rift: {
    id: 'demon_rift',
    name: 'Demon Rift',
    icon: '🌀',
    description: 'A rift to the demon realm has opened! Close it before too many escape!',
    type: 'invasion',
    duration: 480,
    difficulty: 'extreme',
    requirements: { level: 30 },
    rewards: {
      gold: [300, 1000],
      xp: [1500, 5000],
      items: [
        { type: 'equipment', rarity: 'epic', chance: 0.2 },
        { type: 'material', id: 'demon_essence', chance: 0.8 },
      ],
      title: { id: 'rift_closer', name: 'Rift Closer' },
    },
    spawns: ['demon_imp', 'demon_warrior', 'demon_mage', 'demon_lord'],
    phases: [
      { name: 'Rift Opens', waves: 3, monsters: ['demon_imp'] },
      { name: 'Demon Legion', waves: 5, monsters: ['demon_warrior', 'demon_imp'] },
      { name: 'Chaos Spreads', waves: 4, monsters: ['demon_warrior', 'demon_mage'] },
      { name: 'Rift Lord', waves: 1, monsters: ['demon_lord'] },
    ],
  },

  // World Bosses
  world_boss: {
    id: 'world_boss',
    name: 'World Boss',
    icon: '🐉',
    description: 'A legendary creature has awakened! All players needed!',
    type: 'world_boss',
    duration: 900,
    difficulty: 'legendary',
    requirements: { level: 40 },
    rewards: {
      gold: [1000, 5000],
      xp: [5000, 20000],
      items: [{ type: 'equipment', rarity: 'legendary', chance: 0.1 }],
      achievements: ['world_boss_slayer'],
    },
    bosses: [
      {
        id: 'ancient_dragon',
        name: 'Azhugal the Ancient',
        biome: 'volcanic_realm',
        hp: 1000000,
        attacks: ['fire_breath', 'tail_sweep', 'wing_buffet', 'inferno'],
        phases: 4,
        loot: ['dragon_scale', 'dragon_heart', 'ancient_dragon_claw'],
      },
      {
        id: 'ocean_titan',
        name: 'Morgath of the Depths',
        biome: 'tropical_archipelago',
        hp: 800000,
        attacks: ['tidal_wave', 'whirlpool', 'tsunami', 'drown'],
        phases: 3,
        loot: ['titan_core', 'ocean_pearl', 'tidal_gem'],
      },
      {
        id: 'forest_spirit',
        name: 'Yggdrasil Guardian',
        biome: 'ancestral_jungle',
        hp: 1200000,
        attacks: ['root_bind', 'life_drain', 'nature_wrath', 'regrowth'],
        phases: 4,
        loot: ['world_tree_leaf', 'nature_heart', 'ancient_seed'],
      },
      {
        id: 'void_horror',
        name: 'The Unnameable',
        biome: 'shadow_abyss',
        hp: 1500000,
        attacks: ['void_tear', 'madness', 'reality_shatter', 'ultimate_void'],
        phases: 5,
        loot: ['void_fragment', 'essence_chaos', 'reality_crystal'],
      },
    ],
  },

  // Meteor Events
  meteor_strike: {
    id: 'meteor_strike',
    name: 'Meteor Strike',
    icon: '☄️',
    description: 'A meteor is falling! Gather the rare materials before they disappear!',
    type: 'gathering',
    duration: 300,
    difficulty: 'medium',
    requirements: { level: 5 },
    rewards: {
      materials: [
        { id: 'meteorite_ore', minCount: 3, maxCount: 10 },
        { id: 'star_fragment', minCount: 1, maxCount: 3, chance: 0.3 },
        { id: 'cosmic_dust', minCount: 5, maxCount: 20 },
      ],
      xp: [100, 500],
    },
    aftermath: {
      crater: true,
      spawns: ['meteor_golem', 'cosmic_elemental'],
      duration: 600,
    },
  },

  // Caravan Events
  merchant_caravan: {
    id: 'merchant_caravan',
    name: 'Merchant Caravan',
    icon: '🚗',
    description: 'A rare merchant caravan with exotic goods is passing through!',
    type: 'trading',
    duration: 600,
    difficulty: 'easy',
    requirements: { level: 1 },
    features: {
      rareItems: true,
      discounts: 0.5,
      limitedStock: true,
      reputationBonus: true,
    },
    stock: [
      { type: 'consumable', id: 'rare_potion', quantity: 10 },
      { type: 'material', id: 'exotic_ore', quantity: 5 },
      { type: 'recipe', id: 'secret_recipe', quantity: 1 },
      { type: 'equipment', rarity: 'rare', quantity: 3 },
    ],
    attack: {
      chance: 0.4,
      bandits: ['bandit_leader', 'bandit_archer', 'bandit_warrior'],
      defenseReward: { gold: 200, xp: 300 },
    },
  },

  escort_mission: {
    id: 'escort_mission',
    name: 'Escort Mission',
    icon: '🛡️',
    description: 'Guard a VIP through dangerous territory!',
    type: 'escort',
    duration: 480,
    difficulty: 'medium',
    requirements: { level: 15 },
    rewards: {
      gold: [200, 800],
      xp: [400, 1500],
      reputation: [
        { faction: 'merchants_consortium', amount: 50 },
        { faction: 'order_of_dawn', amount: 30 },
      ],
    },
    spawns: ['ambush_bandit', 'road_monster', 'hired_assassin'],
    protect: { name: 'VIP', hp: 500, speed: 50 },
  },

  // Portal Events
  dimensional_portal: {
    id: 'dimensional_portal',
    name: 'Dimensional Portal',
    icon: '🌀',
    description: 'A portal to another dimension has appeared! Explore the unknown!',
    type: 'portal',
    duration: 720,
    difficulty: 'hard',
    requirements: { level: 25 },
    rewards: {
      gold: [500, 2000],
      xp: [2000, 8000],
      items: [
        { type: 'equipment', rarity: 'epic', chance: 0.15 },
        { type: 'material', id: 'dimension_shard', chance: 0.6 },
        { type: 'artifact', chance: 0.05 },
      ],
    },
    dimensions: [
      {
        id: 'mirror_realm',
        name: 'Mirror Realm',
        description: 'Everything is reflected... including you!',
        monsters: ['mirror_clone', 'reflected_horror'],
        resources: ['mirror_crystal', 'reflection_essence'],
      },
      {
        id: 'time_nexus',
        name: 'Time Nexus',
        description: 'Past, present, and future collide.',
        monsters: ['time_wraith', 'temporal_guardian', 'chrono_beast'],
        resources: ['time_fragment', 'aged_artifact'],
      },
      {
        id: 'elemental_plane',
        name: 'Elemental Plane',
        description: 'Raw elemental energy in its purest form.',
        monsters: ['fire_lord', 'water_titan', 'earth_giant', 'air_elemental'],
        resources: ['pure_fire', 'pure_water', 'pure_earth', 'pure_air'],
      },
    ],
  },

  // Weather Events
  primal_surge: {
    id: 'primal_surge',
    name: 'Primal Surge',
    icon: '??',
    description: 'The world itself mutates, reshaping biomes and empowering ancient beasts.',
    type: 'world',
    duration: 900,
    difficulty: 'hard',
    requirements: { level: 40 },
    effects: { biomeMutationChance: 0.35, bossSpawnChance: 0.15, eliteSpawnMultiplier: 2.0 },
    spawns: ['volcano_primordius', 'atlantis_leviathan', 'sky_archon'],
    rewards: { xp: [5000, 20000], gold: [2500, 12000], items: [{ type: 'equipment', rarity: 'epic', chance: 0.25 }] },
  },
  mirror_apocalypse: {
    id: 'mirror_apocalypse',
    name: 'Mirror Apocalypse',
    icon: '??',
    description: 'A mirrored world overlays the map, duplicating threats and loot alike.',
    type: 'world',
    duration: 720,
    difficulty: 'hard',
    requirements: { level: 45 },
    effects: { duplicateMonsters: true, realityShifts: true, expMultiplier: 1.5 },
    spawns: ['void_emperor', 'plasma_wraith', 'chaos_hydra_king'],
    rewards: { xp: [8000, 22000], gold: [4000, 15000], artifacts: true },
  },
  skyfall_reckoning: {
    id: 'skyfall_reckoning',
    name: 'Skyfall Reckoning',
    icon: '??',
    description: 'Floating continents break loose and crash into the land below.',
    type: 'cataclysm',
    duration: 600,
    difficulty: 'legendary',
    requirements: { level: 60 },
    effects: { meteorShower: true, terrainBreaks: true, bossSpawnChance: 0.25 },
    spawns: ['celestial_emperor', 'dragon_king'],
    rewards: { xp: [12000, 30000], gold: [6000, 20000], relics: [{ chance: 0.2 }] },
  },

  magical_storm: {
    id: 'magical_storm',
    name: 'Magical Storm',
    icon: '⛈️',
    description: 'A storm infused with magic is raging! Buffed magic, reduced visibility!',
    type: 'weather',
    duration: 240,
    difficulty: 'variable',
    effects: {
      magicPower: 1.5,
      visibility: 0.5,
      movementSpeed: 0.8,
      healing: 0.7,
    },
    spawns: ['storm_elemental', 'lightning_wraith', 'gale_spirit'],
    loot: ['charged_crystal', 'storm_essence', 'lightning_in_a_bottle'],
  },

  blood_moon: {
    id: 'blood_moon',
    name: 'Blood Moon',
    icon: '🌑',
    description: 'The moon turns red... monsters grow stronger!',
    type: 'weather',
    duration: 600,
    difficulty: 'extreme',
    effects: {
      monsterDamage: 1.5,
      monsterHp: 1.5,
      monsterSpawnRate: 2.0,
      playerDamage: 1.2,
      lootChance: 2.0,
      goldDrop: 2.0,
    },
    spawns: ['blood_wolf', 'vampire_bat', 'ghoul', 'hemomancer'],
    exclusiveLoot: ['blood_crystal', 'crimson_gem', 'hemoglobine'],
  },

  aurora_night: {
    id: 'aurora_night',
    name: 'Aurora Night',
    icon: '🌌',
    description: 'Magical aurora lights fill the sky! Increased luck and rare finds!',
    type: 'weather',
    duration: 480,
    difficulty: 'easy',
    effects: {
      luckBoost: 3.0,
      rareFindChance: 2.5,
      craftingSuccess: 1.2,
      xpBonus: 1.5,
    },
    exclusiveEvents: ['wish_upon_star', 'aurora_treasure'],
  },

  // Treasure Events
  treasure_ship: {
    id: 'treasure_ship',
    name: 'Treasure Ship',
    icon: '🚢',
    description: 'A legendary treasure ship has crashed! But pirates approach!',
    type: 'treasure',
    duration: 420,
    difficulty: 'hard',
    requirements: { level: 20 },
    rewards: {
      gold: [2000, 10000],
      items: [
        { type: 'equipment', rarity: 'epic', chance: 0.25 },
        { type: 'artifact', chance: 0.1 },
      ],
    },
    waves: [
      { time: 60, enemies: ['shipwreck_crew'] },
      { time: 180, enemies: ['pirate_raider', 'pirate_mage'] },
      { time: 300, enemies: ['pirate_captain', 'first_mate'] },
    ],
    treasure: ['sunken_chest', 'captains_log', 'ancient_map'],
  },

  // Special Events
  wandering_merchant: {
    id: 'wandering_merchant',
    name: 'Wandering Merchant',
    icon: '🧙',
    description: 'A mysterious merchant appears with rare wares!',
    type: 'special',
    duration: 300,
    difficulty: 'none',
    stock: {
      guaranteed: [{ type: 'consumable', id: 'elixir', quantity: 5 }],
      rare: [
        { type: 'mount', chance: 0.1 },
        { type: 'pet', chance: 0.15 },
        { type: 'artifact', chance: 0.05 },
        { type: 'recipe', rarity: 'legendary', chance: 0.08 },
      ],
    },
    prices: { min: 1000, max: 50000 },
    currencies: ['gold', 'rare_materials', 'reputation_points'],
  },

  ancient_awakening: {
    id: 'ancient_awakening',
    name: 'Ancient Awakening',
    icon: '👁️',
    description: 'An ancient being stirs from its slumber!',
    type: 'special',
    duration: 1200,
    difficulty: 'legendary',
    requirements: { level: 50 },
    phases: [
      { name: 'Stirring', duration: 300, spawn: 'nothing', effects: { screenShake: true } },
      { name: 'Warning', duration: 300, spawn: ['ancient_minion'], effects: { atmosphere: true } },
      { name: 'Awakening', duration: 600, spawn: ['ancient_guardian', 'ancient_minion'] },
    ],
    rewards: {
      gold: [10000, 50000],
      xp: [50000, 200000],
      title: { id: 'ancient_slayer', name: 'Ancient Slayer' },
      achievements: ['awakening_survivor'],
      legendaryItem: true,
    },
  },

  // Festival Events
  harvest_festival: {
    id: 'harvest_festival',
    name: 'Harvest Festival',
    icon: '🍂',
    description: 'Celebrate the harvest! Double gathering and festive activities!',
    type: 'festival',
    duration: 3600, // 1 hour
    difficulty: 'none',
    effects: {
      gatheringYield: 2.0,
      craftingQuality: 1.2,
      petExpBonus: 2.0,
    },
    activities: ['pumpkin_carving', 'feast', 'competition'],
    rewards: {
      items: [{ type: 'consumable', id: 'festival_treat' }],
      titles: [{ id: 'harvester', name: 'Harvester' }],
    },
  },

  // Crisis Events
  plague: {
    id: 'plague',
    name: 'The Plague',
    icon: '☠️',
    description: 'A deadly plague spreads! Find the cure before it is too late!',
    type: 'crisis',
    duration: 1800,
    difficulty: 'extreme',
    effects: {
      playerHpRegen: 0.5,
      playerDamage: 0.8,
      npcDying: true,
    },
    objectives: [
      { type: 'collect', item: 'plague_sample', count: 10 },
      { type: 'deliver', item: 'cure_ingredients', destination: 'healer' },
      { type: 'defeat', monster: 'plague_bearer', count: 1 },
    ],
    rewards: {
      title: { id: 'plague_curer', name: 'Plague Curer' },
      reputation: { faction: 'all', amount: 500 },
      achievement: 'saved_the_realm',
    },
    failurePenalty: {
      npcDeaths: true,
      economyDamage: -0.3,
      reputationLoss: -200,
    },
  },
};

// Event spawn locations and conditions
export const EVENT_SPAWN_CONDITIONS = {
  city_invasion: {
    locations: ['outposts', 'cities', 'villages'],
    minPlayerLevel: 10,
    minPlayers: 1,
    maxEvents: 1,
    cooldown: 7200, // 2 hours
  },
  demon_rift: {
    locations: ['corrupted_swamp', 'shadow_abyss'],
    minPlayerLevel: 30,
    minPlayers: 3,
    maxEvents: 1,
    cooldown: 86400, // 24 hours
  },
  world_boss: {
    locations: ['specific_boss_biomes'],
    minPlayerLevel: 40,
    minPlayers: 5,
    maxEvents: 1,
    cooldown: 604800, // 7 days
  },
  meteor_strike: {
    locations: ['any'],
    minPlayerLevel: 5,
    random: true,
    chance: 0.01, // per tick
    cooldown: 3600,
  },
  merchant_caravan: {
    locations: ['roads', 'highways', 'trade_routes'],
    minPlayerLevel: 1,
    random: true,
    chance: 0.02,
    cooldown: 1800,
  },
  dimensional_portal: {
    locations: ['magical_areas', 'ruins'],
    minPlayerLevel: 25,
    random: true,
    chance: 0.005,
    cooldown: 10800,
  },
  city_invasion: {
    locations: ['any'],
    scheduled: true,
    schedule: { days: [0, 3], hour: 18 }, // Wed and Sun at 6 PM
    cooldown: 172800,
  },
};

// Event notification templates
export const EVENT_NOTIFICATIONS = {
  starting: {
    city_invasion: '🚨 ALARM! {location} is under attack! Defend the citizens!',
    demon_rift: '🌀 A DEMON RIFT has opened near {location}!',
    world_boss: '🐉 {boss_name} has awakened in {biome}!',
    meteor_strike: '☄️ A METEOR is falling! Rare materials incoming!',
    merchant_caravan: '🚗 A rare MERCHANT CARAVAN approaches!',
    dimensional_portal: '🌀 A DIMENSIONAL PORTAL has materialized!',
    blood_moon: '🌑 The BLOOD MOON rises... monsters grow stronger!',
    ancient_awakening: '👁️ Something ANCIENT stirs... preparation begins!',
  },
  warning: {
    time_remaining: '⏰ {event_name} ends in {time}!',
    phase_change: '⚠️ {event_name}: {phase_name} begins!',
    low_participation: '📢 {event_name} needs more participants!',
  },
  completion: {
    success: '✅ {event_name} completed! Great work heroes!',
    failure: '❌ {event_name} failed... {consequence}',
    partial: '🔶 {event_name} partially completed. Some rewards granted.',
  },
};

// Helper functions for events
export const getEventDifficulty = (playerLevel, event) => {
  const eventData = WORLD_EVENTS[event];
  if (!eventData.requirements) return 'suitable';

  const minLevel = eventData.requirements.level || 1;
  const levelDiff = playerLevel - minLevel;

  if (levelDiff < 0) return 'too_hard';
  if (levelDiff < 5) return 'challenging';
  if (levelDiff < 10) return 'suitable';
  return 'easy';
};

export const calculateEventRewards = (event, participation, playerLevel) => {
  const baseRewards = event.rewards;
  const multiplier = Math.min(1, participation / 100);

  return {
    gold: Math.floor(baseRewards.gold[0] + (baseRewards.gold[1] - baseRewards.gold[0]) * multiplier),
    xp: Math.floor(baseRewards.xp[0] + (baseRewards.xp[1] - baseRewards.xp[0]) * multiplier),
    items: baseRewards.items?.map(item => ({
      ...item,
      obtained: Math.random() < item.chance * multiplier,
    })) || [],
  };
};

export const getActiveEventIcons = () => {
  return Object.entries(WORLD_EVENTS).map(([id, event]) => ({
    id,
    name: event.name,
    icon: event.icon,
    type: event.type,
  }));
};
