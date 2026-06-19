// Relics and Artifacts System - Powerful collectible items with unique effects

export const RELIC_TYPES = {
  passive: 'Passive Effect - Always active when equipped',
  active: 'Active Ability - Must be triggered',
  set: 'Set Bonus - Requires multiple relics',
  conditional: 'Conditional - Activates under specific circumstances',
};

export const ARTIFACT_RARITIES = {
  uncommon: { color: '#22C55E', power: 1.0, setSlots: 1 },
  rare: { color: '#3B82F6', power: 1.5, setSlots: 2 },
  epic: { color: '#A855F7', power: 2.0, setSlots: 3 },
  legendary: { color: '#F59E0B', power: 3.0, setSlots: 4 },
  mythic: { color: '#EF4444', power: 5.0, setSlots: 5 },
};

export const RELICS = [
  // Combat Relics
  {
    id: 'warrior_pendant',
    name: "Warrior's Pendant",
    description: 'A pendant worn by ancient warriors, radiating battle energy.',
    type: 'passive',
    rarity: 'uncommon',
    category: 'combat',
    icon: '📿',
    effect: {
      stat: 'damage',
      value: 0.05,
      description: '+5% Physical Damage',
    },
    obtain: { source: 'boss', name: 'forest_guardian', chance: 0.1 },
    lore: 'Forged in the fires of the First War, this pendant has drunk the blood of countless battles.',
  },
  {
    id: 'blood_amulet',
    name: 'Blood Amulet',
    description: 'Pulses with the heartbeat of fallen warriors.',
    type: 'passive',
    rarity: 'rare',
    category: 'combat',
    icon: '🩸',
    effect: {
      stat: 'lifesteal',
      value: 0.08,
      description: '+8% Lifesteal on hit',
    },
    obtain: { source: 'boss', name: 'blood_knight', chance: 0.05 },
    lore: 'The crimson stone at its center seems to glow brighter after each battle.',
  },
  {
    id: 'berserker_trophy',
    name: "Berserker's Trophy",
    description: 'The tooth of an ancient berserker, still hungry for battle.',
    type: 'conditional',
    rarity: 'rare',
    category: 'combat',
    icon: '🦷',
    effect: {
      trigger: 'low_health',
      threshold: 0.3,
      stat: 'damage',
      value: 0.5,
      duration: 10,
      description: '+50% Damage when below 30% HP for 10 seconds',
    },
    cooldown: 60,
    obtain: { source: 'mega_dungeon', name: 'berserker_tomb' },
    lore: 'Eat or be eaten. This tooth chose to eat.',
  },
  {
    id: 'crit_gem',
    name: 'Prismatic Crit Gem',
    description: 'Refracts light into deadly rainbow beams.',
    type: 'passive',
    rarity: 'epic',
    category: 'combat',
    icon: '💎',
    effect: {
      stat: 'criticalChance',
      value: 0.1,
      secondary: { stat: 'criticalDamage', value: 0.25 },
      description: '+10% Critical Chance, +25% Critical Damage',
    },
    obtain: { source: 'treasure_map', rarity: 'epic' },
    lore: 'Each facet shows a different death. All are beautiful.',
  },
  {
    id: 'executioner_mark',
    name: "Executioner's Mark",
    description: 'A brand from ancient execution rituals.',
    type: 'conditional',
    rarity: 'epic',
    category: 'combat',
    icon: '⚡',
    effect: {
      trigger: 'enemy_low_health',
      threshold: 0.2,
      action: 'execute',
      bonusDamage: 0.5,
      description: 'Instant kill enemies below 20% HP (bosses: +50% damage)',
    },
    cooldown: 30,
    obtain: { source: 'world_boss', name: 'executioner_demon' },
  },

  // Magic Relics
  {
    id: 'arcane_orb',
    name: 'Arcane Orb',
    description: 'Contains condensed magical energy.',
    type: 'passive',
    rarity: 'uncommon',
    category: 'magic',
    icon: '🔮',
    effect: {
      stat: 'magicDamage',
      value: 0.08,
      description: '+8% Magic Damage',
    },
    obtain: { source: 'dungeon', name: 'mage_tower', chance: 0.2 },
  },
  {
    id: 'mana_well',
    name: 'Mana Well Stone',
    description: 'A stone fragment from the Well of Eternity.',
    type: 'passive',
    rarity: 'rare',
    category: 'magic',
    icon: '💠',
    effect: {
      stat: 'mpRegen',
      value: 0.15,
      secondary: { stat: 'mpCost', value: -0.1 },
      description: '+15% MP Regen, -10% MP Costs',
    },
    obtain: { source: 'world_event', name: 'arcane_surge' },
  },
  {
    id: 'elemental_core',
    name: 'Elemental Core',
    description: 'The heart of an elemental primordial.',
    type: 'active',
    rarity: 'epic',
    category: 'magic',
    icon: '🔥',
    effect: {
      action: 'elemental_burst',
      damage: 500,
      element: 'random',
      radius: 100,
      description: 'Release elemental burst dealing 500 damage (random element)',
    },
    cooldown: 45,
    obtain: { source: 'boss', name: 'elemental_lord', chance: 0.03 },
  },
  {
    id: 'chronoshard',
    name: 'Chronoshard',
    description: 'A fragment of fractured time.',
    type: 'active',
    rarity: 'legendary',
    category: 'magic',
    icon: '⏳',
    effect: {
      action: 'time_stop',
      duration: 5,
      description: 'Stop time for 5 seconds (you can act freely)',
    },
    cooldown: 180,
    obtain: { source: 'mega_dungeon', name: 'time_nexus' },
  },
  {
    id: 'spellblade_gem',
    name: 'Spellblade Gem',
    description: 'Converts magical energy into physical attacks.',
    type: 'passive',
    rarity: 'epic',
    category: 'hybrid',
    icon: '🗡️',
    effect: {
      conversion: { from: 'magicDamage', to: 'attackDamage', ratio: 0.3 },
      bonus: { stat: 'spellblade_damage', value: 0.2 },
      description: 'Convert 30% Magic Damage to Attack Damage, +20% Spellblade Damage',
    },
    obtain: { source: 'boss', name: 'spellblade_master', chance: 0.05 },
  },

  // Defense Relics
  {
    id: 'turtle_shell',
    name: 'Ancient Turtle Shell',
    description: 'A fragment of the World Turtle shell.',
    type: 'passive',
    rarity: 'uncommon',
    category: 'defense',
    icon: '🐢',
    effect: {
      stat: 'defense',
      value: 0.05,
      description: '+5% Defense',
    },
    obtain: { source: 'rare_spawn', name: 'ancient_turtle' },
  },
  {
    id: 'thorn_crown',
    name: 'Thorn Crown',
    description: 'Pain shared is pain doubled.',
    type: 'conditional',
    rarity: 'rare',
    category: 'defense',
    icon: '👑',
    effect: {
      trigger: 'take_damage',
      action: 'reflect',
      value: 0.15,
      description: 'Reflect 15% of damage taken to attacker',
    },
    obtain: { source: 'boss', name: 'nature_guardian', chance: 0.08 },
  },
  {
    id: 'phoenix_heart',
    name: 'Phoenix Heart',
    description: 'Burning eternally, never consumed.',
    type: 'active',
    rarity: 'legendary',
    category: 'defense',
    icon: '💜',
    effect: {
      trigger: 'death',
      action: 'resurrect',
      hpPercent: 0.5,
      invulnerability: 3,
      description: 'Resurrect with 50% HP and 3s invulnerability on death',
    },
    cooldown: 600,
    obtain: { source: 'world_boss', name: 'phoenix_lord', chance: 0.01 },
  },
  {
    id: 'stone_heart',
    name: 'Stone Heart',
    description: 'Rock solid determination crystallized.',
    type: 'active',
    rarity: 'epic',
    category: 'defense',
    icon: '🪨',
    effect: {
      action: 'stone_form',
      duration: 8,
      defenseBonus: 1.0,
      immobile: true,
      regenPercent: 0.05,
      description: 'Become stone for 8s (+100% DEF, immobile, +5% HP/s)',
    },
    cooldown: 90,
    obtain: { source: 'treasure_map', rarity: 'epic' },
  },

  // Utility Relics
  {
    id: 'speed_boots',
    name: 'Windrunner Boots',
    description: 'Light as air, swift as wind.',
    type: 'passive',
    rarity: 'uncommon',
    category: 'utility',
    icon: '👟',
    effect: {
      stat: 'moveSpeed',
      value: 0.1,
      description: '+10% Movement Speed',
    },
    obtain: { source: 'quest', name: 'speed_trial' },
  },
  {
    id: 'treasure_compass',
    name: 'Treasure Compass',
    description: 'Points toward nearby hidden treasures.',
    type: 'passive',
    rarity: 'rare',
    category: 'utility',
    icon: '🧭',
    effect: {
      action: 'treasure_detection',
      range: 200,
      description: 'Detects hidden treasures within 200 units',
    },
    obtain: { source: 'faction', name: 'merchants_consortium', reputation: 'honored' },
  },
  {
    id: 'portal_stone',
    name: 'Portal Stone',
    description: 'Tears holes in space-time for quick travel.',
    type: 'active',
    rarity: 'epic',
    category: 'utility',
    icon: '🌀',
    effect: {
      action: 'portal',
      duration: 30,
      bidirectional: true,
      description: 'Create a portal to your current location (30s duration)',
    },
    cooldown: 300,
    obtain: { source: 'mega_dungeon', name: 'void_realm' },
  },
  {
    id: 'ghost_lantern',
    name: 'Ghost Lantern',
    description: 'Reveals what mortal eyes cannot see.',
    type: 'passive',
    rarity: 'rare',
    category: 'utility',
    icon: '🏮',
    effect: {
      action: 'truesight',
      range: 150,
      description: 'Reveal invisible enemies and secrets within 150 units',
    },
    obtain: { source: 'world_event', name: 'blood_moon' },
  },

  // Economy Relics
  {
    id: 'greed_ring',
    name: "Midas' Ring",
    description: 'Everything you touch turns to gold... slightly.',
    type: 'passive',
    rarity: 'rare',
    category: 'economy',
    icon: '💍',
    effect: {
      stat: 'goldFind',
      value: 0.25,
      description: '+25% Gold from all sources',
    },
    obtain: { source: 'boss', name: 'gold_dragon', chance: 0.1 },
  },
  {
    id: 'soul_gem',
    name: 'Soul Gem',
    description: 'Captures essence of defeated foes.',
    type: 'conditional',
    rarity: 'epic',
    category: 'economy',
    icon: '💜',
    effect: {
      trigger: 'kill',
      action: 'soul_capture',
      chance: 0.1,
      value: 'level * 5',
      description: '10% chance to capture soul worth (enemy level x 5) gold',
    },
    obtain: { source: 'dungeon', name: 'soul_crypt' },
  },
  {
    id: 'merchant_seal',
    name: "Merchant's Seal",
    description: 'The Consortiums blessing for trade.',
    type: 'passive',
    rarity: 'uncommon',
    category: 'economy',
    icon: '📜',
    effect: {
      stat: 'shopPrice',
      value: -0.1,
      secondary: { stat: 'sellPrice', value: 0.1 },
      description: '-10% Shop Prices, +10% Sell Prices',
    },
    obtain: { source: 'faction', name: 'merchants_consortium', reputation: 'friendly' },
  },

  // Experience Relics
  {
    id: 'scholar_quill',
    name: "Scholar's Quill",
    description: 'Every experience is a lesson worth learning.',
    type: 'passive',
    rarity: 'uncommon',
    category: 'progression',
    icon: '🪶',
    effect: {
      stat: 'xpGain',
      value: 0.1,
      description: '+10% Experience Gain',
    },
    obtain: { source: 'quest', name: 'scholar_test' },
  },
  {
    id: 'wisdom_crown',
    name: 'Crown of Wisdom',
    description: 'Ages of knowledge compressed into one circlet.',
    type: 'passive',
    rarity: 'legendary',
    category: 'progression',
    icon: '👑',
    effect: {
      stat: 'xpGain',
      value: 0.5,
      secondary: { stat: 'skillXpGain', value: 0.25 },
      description: '+50% XP, +25% Skill XP',
    },
    obtain: { source: 'achievement', name: 'grandmaster scholar' },
  },

  // Set Relics (Must equip multiple for set bonus)
];

export const RELIC_SETS = [
  {
    id: 'warlords_might',
    name: "Warlord's Might",
    pieces: ['warrior_pendant', 'blood_amulet', 'berserker_trophy', 'crit_gem', 'executioner_mark'],
    bonuses: {
      2: { stat: 'damage', value: 0.1, description: '+10% Damage' },
      3: { stat: 'attackSpeed', value: 0.15, description: '+15% Attack Speed' },
      4: { trigger: 'kill', action: 'heal', value: 0.1, description: 'Heal 10% HP on kill' },
      5: { stat: 'damage', value: 0.25, description: '+25% Damage (Total: +40%)' },
    },
    lore: 'The complete armaments of the legendary Warlord Kael, who single-handedly held the Eternal Bridge.',
  },
  {
    id: 'archmages_power',
    name: "Archmage's Power",
    pieces: ['arcane_orb', 'mana_well', 'elemental_core', 'chronoshard', 'spellblade_gem'],
    bonuses: {
      2: { stat: 'magicDamage', value: 0.15, description: '+15% Magic Damage' },
      3: { stat: 'mpRegen', value: 0.2, description: '+20% MP Regen' },
      4: { trigger: 'cast', action: 'free_cast', chance: 0.1, description: '10% chance for free spell cast' },
      5: { stat: 'magicDamage', value: 0.3, description: '+30% Magic Damage (Total: +45%)' },
    },
  },
  {
    id: 'guardian_aegis',
    name: "Guardian's Aegis",
    pieces: ['turtle_shell', 'thorn_crown', 'phoenix_heart', 'stone_heart'],
    bonuses: {
      2: { stat: 'defense', value: 0.15, description: '+15% Defense' },
      3: { stat: 'hpRegen', value: 0.1, description: '+10% HP Regen' },
      4: { trigger: 'damage_below', threshold: 0.2, action: 'shield', value: 500, duration: 5, description: 'Shield for 500 when below 20% HP' },
    },
  },
];

export const ARTIFACTS = [
  // Legendary Artifacts
  {
    id: 'sword_of_ages',
    name: 'Sword of Ages',
    type: 'weapon',
    rarity: 'legendary',
    icon: '⚔️',
    description: 'A blade that has seen every war in history.',
    stats: {
      damage: [150, 200],
      criticalChance: 0.15,
      criticalDamage: 0.5,
    },
    unique: {
      name: 'Ages Strike',
      description: 'Each hit accumulates power, unleashing on the 10th strike.',
      effect: { damage: 500, aoe: true },
    },
    obtain: {
      method: 'forge',
      materials: ['ancient_blade_fragment', 'essence_of_war', 'dragon_scale', 'star_metal'],
      count: { ancient_blade_fragment: 10, essence_of_war: 5, dragon_scale: 3, star_metal: 1 },
    },
  },
  {
    id: 'staff_of_creation',
    name: 'Staff of Creation',
    type: 'weapon',
    rarity: 'legendary',
    icon: '🪄',
    description: 'Once used to shape the world itself.',
    stats: {
      magicDamage: [200, 300],
      mp: 500,
      mpRegen: 0.2,
    },
    unique: {
      name: 'Create Reality',
      description: 'Temporarily alter terrain and summon constructs.',
      cooldown: 120,
    },
    obtain: {
      method: 'boss',
      boss: 'creator_avatar',
      chance: 0.01,
    },
  },
  {
    id: 'world_treasure_chest',
    name: 'World Treasure',
    type: 'treasure',
    rarity: 'legendary',
    icon: '📦',
    description: 'The combined wealth of a thousand kingdoms.',
    contents: {
      gold: 100000,
      legendaryItems: 3,
      relics: 1,
      cosmetics: 1,
    },
    obtain: {
      method: 'treasure_map',
      map: 'world_treasure',
    },
  },
  {
    id: 'void_cloak',
    name: 'Void Cloak',
    type: 'armor',
    rarity: 'mythic',
    icon: '🧥',
    description: 'Woven from the fabric of nothingness.',
    stats: {
      defense: [80, 120],
      dodge: 0.15,
      shadowDamage: 0.3,
    },
    unique: {
      name: 'Void Walk',
      description: 'Phase through reality, becoming invulnerable for 3 seconds.',
      cooldown: 60,
    },
    obtain: {
      method: 'mega_dungeon',
      dungeon: 'void_dimension',
      floor: 100,
      chance: 0.005,
    },
  },
  {
    id: 'dragon_heart',
    name: 'Heart of the Eternal Dragon',
    type: 'artifact',
    rarity: 'mythic',
    icon: '❤️',
    description: 'Pounding with primordial power.',
    stats: {
      hp: 1000,
      hpRegen: 0.05,
      fireResist: 0.5,
    },
    unique: {
      name: 'Dragon Form',
      description: 'Transform into a dragon for 30 seconds.',
      effects: { damage: 2.0, defense: 1.5, flight: true, fireBreath: true },
      cooldown: 600,
    },
    obtain: {
      method: 'world_boss',
      boss: 'ancient_dragon',
      contribution: 0.3,
    },
  },
  {
    id: 'timekeepers_watch',
    name: "Timekeeper's Watch",
    type: 'artifact',
    rarity: 'mythic',
    icon: '⌚',
    description: 'Controls the flow of time itself.',
    stats: {
      cooldownReduction: 0.3,
      attackSpeed: 0.2,
      moveSpeed: 0.2,
    },
    unique: {
      name: 'Chronomancy',
      description: 'Rewind time 10 seconds, restoring all HP/MP/position.',
      cooldown: 300,
    },
    obtain: {
      method: 'mega_dungeon',
      dungeon: 'time_nexus',
      floor: 50,
    },
  },
];

export const calculateSetBonus = (equippedRelics, setId) => {
  const setData = RELIC_SETS.find((s) => s.id === setId);
  if (!setData) return null;

  const equippedPieces = equippedRelics.filter((r) => setData.pieces.includes(r.id));
  const activeBonuses = [];

  for (let i = 2; i <= equippedPieces.length; i++) {
    if (setData.bonuses[i]) {
      activeBonuses.push({
        count: i,
        bonus: setData.bonuses[i],
      });
    }
  }

  return {
    setId,
    setName: setData.name,
    piecesOwned: equippedPieces.length,
    totalPieces: setData.pieces.length,
    activeBonuses,
    missingPieces: setData.pieces.filter((p) => !equippedRelics.find((r) => r.id === p)),
  };
};

export const getRelicEffect = (relic, playerStats) => {
  const effect = relic.effect;

  if (relic.type === 'passive') {
    if (effect.secondary) {
      return {
        main: { stat: effect.stat, value: effect.value },
        secondary: { stat: effect.secondary.stat, value: effect.secondary.value },
      };
    }
    return { main: { stat: effect.stat, value: effect.value } };
  }

  if (relic.type === 'conditional') {
    return {
      trigger: effect.trigger,
      threshold: effect.threshold,
      effect: effect.action,
      value: effect.value,
      cooldown: relic.cooldown || 0,
    };
  }

  if (relic.type === 'active') {
    return {
      action: effect.action,
      description: effect.description,
      cooldown: relic.cooldown || 0,
      castable: true,
    };
  }

  return null;
};

export const checkRelicUnlock = (relic, playerData) => {
  const obtain = relic.obtain;

  switch (obtain.source) {
    case 'boss':
      return playerData.bossKills?.[obtain.name] || 0;
    case 'dungeon':
      return playerData.dungeonsCompleted?.[obtain.name] || false;
    case 'faction':
      return playerData.factionReputation?.[obtain.name] >= obtain.reputation;
    case 'quest':
      return playerData.questsCompleted?.includes(obtain.name) || false;
    case 'achievement':
      return playerData.achievements?.includes(obtain.name) || false;
    case 'treasure_map':
      return playerData.treasureMapsCompleted?.some((m) => m.rarity === obtain.rarity) || false;
    case 'world_boss':
      return playerData.worldBossContributions?.[obtain.name] || 0;
    case 'mega_dungeon':
      return playerData.megaDungeonsCompleted?.[obtain.name] || false;
    default:
      return 0;
  }
};
