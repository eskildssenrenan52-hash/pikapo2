// Treasure Maps and Hidden Treasures System

export const TREASURE_RARITIES = {
  common: {
    name: 'Worn Map',
    color: '#9CA3AF',
    goldMin: 50,
    goldMax: 200,
    itemChance: 0.3,
    xp: 100,
  },
  uncommon: {
    name: 'Faded Map',
    color: '#22C55E',
    goldMin: 200,
    goldMax: 800,
    itemChance: 0.5,
    xp: 300,
  },
  rare: {
    name: 'Antique Map',
    color: '#3B82F6',
    goldMin: 800,
    goldMax: 3000,
    itemChance: 0.7,
    xp: 800,
  },
  epic: {
    name: 'Ancient Map',
    color: '#A855F7',
    goldMin: 3000,
    goldMax: 10000,
    itemChance: 0.85,
    xp: 2000,
  },
  legendary: {
    name: 'Mythic Map',
    color: '#F59E0B',
    goldMin: 10000,
    goldMax: 50000,
    itemChance: 1.0,
    xp: 5000,
  },
};

export const TREASURE_MAPS = [
  // Common Maps
  {
    id: 'buried_coins',
    name: 'Buried Coins',
    description: 'A simple map showing where a traveler buried their savings.',
    rarity: 'common',
    biome: ['forest', 'plains'],
    clues: [
      'Start at the old oak tree',
      'Walk 50 paces north',
      'Look for the mossy stone',
    ],
    treasure: {
      type: 'gold',
      amount: { min: 100, max: 300 },
    },
    guardian: null,
    timeLimit: null,
  },
  {
    id: 'lost_supplies',
    name: 'Lost Supplies',
    description: 'An abandoned wagon was seen near this location.',
    rarity: 'common',
    biome: ['plains', 'desert'],
    clues: ['The broken wheel shows the way', 'Behind the large rock'],
    treasure: {
      type: 'items',
      items: [{ category: 'consumable', count: { min: 5, max: 15 } }],
    },
    guardian: ['scavenger_beast'],
    timeLimit: 600,
  },

  // Uncommon Maps
  {
    id: 'miners_cache',
    name: "Miner's Cache",
    description: 'An old miner hid his best findings before the cave-in.',
    rarity: 'uncommon',
    biome: ['mountains', 'crystal_forest'],
    clues: [
      'Enter through the collapsed tunnel',
      'Follow the sound of dripping water',
      'The third stalactite marks the spot',
    ],
    treasure: {
      type: 'mixed',
      gold: { min: 300, max: 800 },
      materials: [{ id: 'raw_ore', count: { min: 5, max: 15 } }],
    },
    guardian: ['cave_spider', 'giant_bat'],
    requiredSkill: { name: 'mining', level: 10 },
  },
  {
    id: 'smugglers_stash',
    name: "Smuggler's Stash",
    description: 'Contraband hidden from the authorities long ago.',
    rarity: 'uncommon',
    biome: ['tropical_archipelago', 'swamp'],
    clues: [
      'The smugglers mark: a skull in a circle',
      'From the old watchtower, walk southeast',
      'At the cross of two palm trees',
    ],
    treasure: {
      type: 'items',
      items: [
        { category: 'consumable', rarity: 'uncommon', count: 3 },
        { category: 'material', rarity: 'uncommon', count: 5 },
        { category: 'equipment', rarity: 'uncommon', chance: 0.5 },
      ],
    },
    guardian: ['bandit_ghost', 'cursed_skeleton'],
    timeLimit: 900,
  },
  {
    id: 'hermits_legacy',
    name: "Hermit's Legacy",
    description: 'A reclusive wizard left behind valuable knowledge.',
    rarity: 'uncommon',
    biome: ['crystal_forest', 'frozen_plains'],
    clues: [
      'Find the hermits tower ruins',
      'The constellation pattern on the floor',
      'Speak the password: "Lumina"',
    ],
    treasure: {
      type: 'knowledge',
      recipes: [{ category: 'alchemy', rarity: 'uncommon' }],
      gold: { min: 500, max: 1000 },
    },
    guardian: ['animated_armor', 'magical_trap'],
  },

  // Rare Maps
  {
    id: 'knight_tomb',
    name: "Knight's Tomb",
    description: 'A fallen knight buried with his sacred armor.',
    rarity: 'rare',
    biome: ['badlands', 'ruins'],
    clues: [
      'The statue of the weeping angel',
      'Descend into the crypt',
      'Answer the riddle: "What grows when shared?"',
      'The sarcophagus of Sir Galahad',
    ],
    treasure: {
      type: 'equipment',
      items: [{ slot: 'armor', rarity: 'rare', guaranteed: true }],
      gold: { min: 1000, max: 2500 },
    },
    guardian: ['skeleton_knight', 'spectral_warhorse', 'vengeful_spirit'],
    requirements: { combatLevel: 20 },
    timeLimit: 1800,
  },
  {
    id: 'dragon_hoard_shard',
    name: 'Dragon Hoard Fragment',
    description: 'A piece of a legendary dragon hoard scattered long ago.',
    rarity: 'rare',
    biome: ['volcanic_realm', 'mountains'],
    clues: [
      'Burn marks leading into the cavern',
      'The echo of gold coins',
      'Scales embedded in the wall',
      'The dragons mark: three claw marks',
    ],
    treasure: {
      type: 'gold',
      gold: { min: 2500, max: 5000 },
      materials: [{ id: 'dragon_scale', count: { min: 1, max: 3 } }],
      artifact: { chance: 0.15 },
    },
    guardian: ['drake', 'fire_elemental', 'obsidian_golem'],
  },
  {
    id: 'pirate_chest',
    name: 'Pirate Captains Chest',
    description: "The legendary Chest of Captain Bloodbeard's fleet.",
    rarity: 'rare',
    biome: ['tropical_archipelago'],
    clues: [
      'The island marked with skull cliff',
      'Walk 100 paces from the shipwreck',
      'X marks the spot beneath the palm grove',
      'Dont disturb the cursed coins',
    ],
    treasure: {
      type: 'mixed',
      gold: { min: 3000, max: 8000 },
      items: [
        { category: 'equipment', rarity: 'rare', count: 2 },
        { category: 'artifact', chance: 0.2 },
      ],
    },
    guardian: ['pirate_ghost', 'cursed_crew_member', 'captain_bloodbeard_ghost'],
    timeLimit: 1200,
  },
  {
    id: 'mage_tower_vault',
    name: "Mage Tower's Secret Vault",
    description: 'Hidden within the ruins of a destroyed wizard tower.',
    rarity: 'rare',
    biome: ['enchanted_forest', 'crystal_forest'],
    clues: [
      'The tower fell 300 years ago',
      'Mana residue still lingers',
      'Solve the elemental puzzle',
      'Only those with magical affinity may enter',
    ],
    treasure: {
      type: 'knowledge',
      recipes: [{ category: 'enchanting', rarity: 'rare' }],
      materials: [{ id: 'arcane_essence', count: { min: 10, max: 30 } }],
      equipment: [{ slot: 'weapon', rarity: 'rare', type: 'magic' }],
    },
    guardian: ['mana_elemental', 'animated_book', 'tower_guardian'],
    requirements: { magicLevel: 25 },
  },

  // Epic Maps
  {
    id: 'ancient_vault',
    name: 'The Ancient Vault',
    description: 'A vault from the First Age containing treasures of the ancestors.',
    rarity: 'epic',
    biome: ['ruins', 'shadow_abyss'],
    clues: [
      'The five keys of the ancestors',
      'Pass the trial of strength',
      'Pass the trial of wisdom',
      'Pass the trial of courage',
      'The vault door only opens at midnight',
    ],
    treasure: {
      type: 'legendary_cache',
      gold: { min: 8000, max: 20000 },
      artifacts: [{ rarity: 'epic', guaranteed: true }],
      equipment: [{ rarity: 'epic', count: 2 }],
      titles: [{ id: 'vault_seeker' }],
    },
    guardian: ['ancient_guardian', 'clockwork_sentinel', 'shade_of_ancestor'],
    requirements: { level: 35 },
    timeLimit: 3600,
    puzzle: {
      type: 'multi_stage',
      stages: 3,
      failuresAllowed: 3,
    },
  },
  {
    id: 'pharaohs_curse',
    name: "Pharaoh's Cursed Tomb",
    description: 'Ancient kings burial filled with treasures cursed for millennia.',
    rarity: 'epic',
    biome: ['obsidian_desert'],
    clues: [
      'The pyramid of the Nameless Pharaoh',
      'The riddle of the sphinx guardian',
      'Navigate the tomb without touching gold',
      'The pharaohs canopic jars',
      'The inner sanctum',
    ],
    treasure: {
      type: 'cursed',
      gold: { min: 5000, max: 15000 },
      cursedItems: [{ rarity: 'epic', count: 1 }],
      artifacts: [{ id: 'pharaohs_scepter', chance: 0.3 }],
      titles: [{ id: 'tomb_raider' }],
    },
    guardian: ['mummy_lord', 'pharaoh_guard', 'cursed_scarab_swarm', 'nameless_pharaoh'],
    requirements: { level: 40 },
    timeLimit: 2400,
    curse: {
      effects: ['hp_regen_negative', 'damage_reflect'],
      cureItems: ['holy_water', 'purification_scroll'],
    },
  },
  {
    id: 'elven_sanctuary',
    name: 'The Lost Elven Sanctuary',
    description: 'Hidden realm of the ancient elves, lost to time.',
    rarity: 'epic',
    biome: ['ancestral_jungle', 'enchanted_forest'],
    clues: [
      'Follow the path of moonflowers',
      'The oldest tree in the forest',
      'Sing the elven melody at the stream',
      'The sanctuary reveals itself to friends of nature',
    ],
    treasure: {
      type: 'ancient',
      gold: { min: 3000, max: 10000 },
      elvenArtifacts: [{ count: 1 }],
      recipes: [{ category: 'elven_crafting', count: 3 }],
      pets: [{ id: 'spirit_deer', chance: 0.1 }],
    },
    guardian: ['treant_elder', 'elven_wraith', 'ancient_dryad'],
    requirements: { natureAffinity: 30 },
  },

  // Legendary Maps
  {
    id: 'world_treasure',
    name: 'The World Treasure',
    description: 'Treasures gathered from across all lands, hidden by the greatest explorer ever known.',
    rarity: 'legendary',
    biome: ['any'],
    clues: [
      'The first explorer left marks across all biomes',
      'Collect nine fragments from nine distant lands',
      'Assemble the complete map',
      'The location shifts with the winds',
      'Only the worthy may claim it',
    ],
    treasure: {
      type: 'world_class',
      gold: { min: 50000, max: 100000 },
      artifacts: [{ rarity: 'legendary', count: 2 }],
      equipment: [{ rarity: 'legendary', count: 1 }],
      titles: [{ id: 'world_explorer', name: 'World Explorer' }],
      achievements: ['treasure_master'],
    },
    guardian: ['guardian_of_treasures'],
    requirements: { level: 50, exploration: 90 },
    isMultiStage: true,
    stages: [
      { biome: 'forest', fragment: 'forest_fragment' },
      { biome: 'desert', fragment: 'desert_fragment' },
      { biome: 'mountains', fragment: 'mountain_fragment' },
      { biome: 'ocean', fragment: 'ocean_fragment' },
      { biome: 'volcanic', fragment: 'volcanic_fragment' },
      { biome: 'frozen', fragment: 'frozen_fragment' },
      { biome: 'crystal', fragment: 'crystal_fragment' },
      { biome: 'shadow', fragment: 'shadow_fragment' },
      { biome: 'celestial', fragment: 'celestial_fragment' },
    ],
  },
  {
    id: 'void_treasure',
    name: 'The Void Cache',
    description: 'A treasure from beyond reality, collected by void walkers.',
    rarity: 'legendary',
    biome: ['shadow_abyss', 'celestial_realm'],
    clues: [
      'The void whispers coordinates',
      'Reality bends around the cache',
      'Pass through the dimensional tear',
      'Survive the void trial',
      'Claim what even gods fear',
    ],
    treasure: {
      type: 'void',
      voidMaterials: [{ id: 'void_essence', count: 50 }],
      artifacts: [{ id: 'void_relic', guaranteed: true }],
      cosmetics: ['void_aura', 'void_wings'],
      titles: [{ id: 'void_walker', name: 'Void Walker' }],
    },
    guardian: ['void_horror', 'reality_shatterer'],
    requirements: { level: 60, voidKnowledge: true },
    timeLimit: 1800,
  },
];

export const HIDDEN_TREASURES = [
  {
    id: 'hidden_shrine',
    name: 'Hidden Shrine',
    type: 'discovery',
    description: 'An ancient shrine hidden from common sight.',
    biomes: ['forest', 'mountains', 'desert'],
    discoverMethod: 'exploration',
    requirements: {
      perception: 10,
      time: 'night',
    },
    rewards: {
      xp: 500,
      buff: { stat: 'luck', duration: 3600, value: 0.1 },
      title: { id: 'shrine_finder', name: 'Shrine Finder' },
    },
  },
  {
    id: 'fairy_ring',
    name: 'Fairy Ring',
    type: 'magical',
    description: 'A circle of mushrooms teleporting to fairy realm.',
    biomes: ['enchanted_forest', 'ancestral_jungle'],
    discoverMethod: 'random',
    requirements: {
      time: 'dawn_or_dusk',
      weather: 'mist',
    },
    rewards: {
      teleport: 'fairy_realm',
      buff: { stat: 'magicResist', duration: 600 },
      gift: { type: 'material', id: 'fairy_dust' },
    },
  },
  {
    id: 'sunken_ship',
    name: 'Sunken Ship',
    type: 'underwater',
    description: 'A ship that sank centuries ago.',
    biomes: ['tropical_archipelago', 'ocean'],
    discoverMethod: 'diving',
    requirements: {
      skill: 'swimming',
      level: 20,
    },
    rewards: {
      gold: { min: 1000, max: 5000 },
      items: [{ type: 'equipment', rarity: 'rare', chance: 0.5 }],
      achievement: 'deep_diver',
    },
  },
  {
    id: 'secret_waterfall',
    name: 'Secret Waterfall Cave',
    type: 'hidden_area',
    description: 'A cave hidden behind a magnificent waterfall.',
    biomes: ['forest', 'jungle', 'mountains'],
    discoverMethod: 'interaction',
    requirements: {
      interact: 'waterfall',
    },
    rewards: {
      dungeon: 'waterfall_cave',
      xp: 1000,
      title: { id: 'waterfall_seeker', name: 'Waterfall Seeker' },
    },
  },
  {
    id: 'ancient_ruins',
    name: 'Ancient Ruins',
    type: 'exploration',
    description: 'Remaining structures of an ancient civilization.',
    biomes: ['any'],
    discoverMethod: 'random',
    requirements: {
      exploration: 10,
    },
    rewards: {
      materials: [{ id: 'ancient_coins' }, { id: 'old_parchment' }],
      dungeon: 'ruins_dungeon',
      xp: 2000,
    },
  },
  {
    id: 'whispering_tree',
    name: 'The Whispering Tree',
    type: 'legendary',
    description: 'A tree that speaks ancient secrets.',
    biomes: ['enchanted_forest'],
    discoverMethod: 'luck',
    requirements: {
      luck: 20,
    },
    rewards: {
      lore: 'ancient_secret',
      skill: 'ancient_language',
      pet: { id: 'tree_spirit', chance: 0.05 },
    },
  },
  {
    id: 'shadow_crystal',
    name: 'Shadow Crystal Formation',
    type: 'magical',
    description: 'Crystals absorbing and storing shadow energy.',
    biomes: ['shadow_abyss', 'corrupted_swamp'],
    discoverMethod: 'night_only',
    requirements: {
      time: 'night',
    },
    rewards: {
      materials: [{ id: 'shadow_crystal', count: { min: 3, max: 10 } }],
      buff: { stat: 'shadowDamage', duration: 600 },
    },
  },
  {
    id: 'celestial_pool',
    name: 'Celestial Pool',
    type: 'holy',
    description: 'A pool blessed by celestial beings.',
    biomes: ['celestial_realm'],
    discoverMethod: 'purity',
    requirements: {
      alignment: 'good',
    },
    rewards: {
      heal: 'full',
      buff: { stat: 'holyDamage', duration: 1800 },
      removeCurse: true,
    },
  },
];

export const TREASURE_HUNT_TYPES = [
  {
    id: 'standard',
    name: 'Standard Hunt',
    description: 'Follow clues to find the treasure.',
    timeLimit: null,
    hints: 3,
  },
  {
    id: 'timed',
    name: 'Timed Challenge',
    description: 'Find the treasure before time runs out!',
    timeLimit: 1800,
    hints: 1,
    bonusReward: 1.5,
  },
  {
    id: 'competitive',
    name: 'Competitive Race',
    description: 'Race against other players to claim the treasure!',
    timeLimit: 900,
    hints: 0,
    firstBlood: true,
  },
  {
    id: 'mystery',
    name: 'Mystery Hunt',
    description: 'No clues - solve the mystery yourself!',
    timeLimit: null,
    hints: 0,
    bonusReward: 3.0,
    achievement: 'mystery_solver',
  },
];

export const CLUE_TYPES = {
  location: 'Location clue - points to a specific place',
  riddle: 'Riddle clue - must be solved to progress',
  item: 'Item clue - bring a specific item to reveal next clue',
  skill: 'Skill clue - use a skill to reveal next clue',
  time: 'Time clue - only visible during specific time',
  combat: 'Combat clue - defeat enemies to reveal next clue',
  puzzle: 'Puzzle clue - solve to progress',
  observation: 'Observation clue - spot something in the environment',
};

export const generateTreasureMap = (playerLevel, biome) => {
  const rarityWeights = {
    common: 50,
    uncommon: 30,
    rare: 15,
    epic: 4,
    legendary: 1,
  };

  const adjustedWeights = {};
  let totalWeight = 0;

  for (const [rarity, weight] of Object.entries(rarityWeights)) {
    const levelBonus = Math.max(0, playerLevel - 20) * 0.5;
    adjustedWeights[rarity] = weight + (rarity !== 'common' ? levelBonus : 0);
    totalWeight += adjustedWeights[rarity];
  }

  let random = Math.random() * totalWeight;
  let selectedRarity = 'common';

  for (const [rarity, weight] of Object.entries(adjustedWeights)) {
    random -= weight;
    if (random <= 0) {
      selectedRarity = rarity;
      break;
    }
  }

  const eligibleMaps = TREASURE_MAPS.filter(
    (map) => map.rarity === selectedRarity && (!biome || map.biome.includes(biome) || map.biome.includes('any'))
  );

  if (eligibleMaps.length === 0) {
    return TREASURE_MAPS[0];
  }

  return eligibleMaps[Math.floor(Math.random() * eligibleMaps.length)];
};

export const calculateTreasureRewards = (mapRarity, bonuses = {}) => {
  const rarityData = TREASURE_RARITIES[mapRarity];
  const goldMin = rarityData.goldMin * (bonuses.goldMultiplier || 1);
  const goldMax = rarityData.goldMax * (bonuses.goldMultiplier || 1);
  const xp = rarityData.xp * (bonuses.xpMultiplier || 1);

  return {
    gold: Math.floor(Math.random() * (goldMax - goldMin + 1) + goldMin),
    xp: Math.floor(xp),
    guaranteedItem: Math.random() < rarityData.itemChance,
    bonusItems: bonuses.bonusItems || [],
  };
};

export const getClueHint = (clue, currentIndex, totalClues) => {
  const directions = ['north', 'south', 'east', 'west', 'northeast', 'northwest', 'southeast', 'southwest'];
  const distances = ['very close', 'nearby', 'some distance', 'far'];

  return {
    clue,
    progress: `${currentIndex + 1}/${totalClues}`,
    hint: directions[Math.floor(Math.random() * directions.length)],
    distance: distances[Math.floor(Math.random() * distances.length)],
  };
};
