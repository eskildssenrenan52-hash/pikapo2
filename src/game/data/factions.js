// Faction Reputation System

export const FACTIONS = {
  order_of_dawn: {
    id: 'order_of_dawn',
    name: 'Order of Dawn',
    icon: '☀️',
    description: 'Ancient order dedicated to protecting the realm from shadows. Knights, paladins, and righteous warriors gather here.',
    headquarters: 'Dawn Citadel',
    leader: 'High Paladin Aurelius',
    color: '#FFD700',
    oppositeFaction: 'shadow_syndicate',
    bonuses: {
      combat: { damage: 0.02, defense: 0.02 },
      reputation: { gain: 0.1 },
      shops: { discount: 0.05 },
    },
    lore: 'Founded after the First Shadow Wars, the Order of Dawn has stood as the first line of defense against darkness for over a thousand years.',
  },
  shadow_syndicate: {
    id: 'shadow_syndicate',
    name: 'Shadow Syndicate',
    icon: '🌑',
    description: 'Underground network of assassins, thieves, and spies. They operate in the shadows, dealing in secrets and rare artifacts.',
    headquarters: 'Midnight Bazaar',
    leader: 'The Phantom',
    color: '#4B0082',
    oppositeFaction: 'order_of_dawn',
    bonuses: {
      combat: { criticalChance: 0.02, criticalDamage: 0.1 },
      reputation: { gain: 0.05 },
      shops: { discount: 0.1 },
    },
    lore: 'Born from the refugees of the Shadow Wars, the Syndicate found power in secrecy. Their network spans every kingdom.',
  },
  scholars_guild: {
    id: 'scholars_guild',
    name: "Scholars' Guild",
    icon: '📚',
    description: 'Keepers of ancient knowledge and magical secrets. Mages, alchemists, and researchers united by thirst for knowledge.',
    headquarters: 'Arcaneum Tower',
    leader: 'Archmage Seraphina',
    color: '#00CED1',
    oppositeFaction: null,
    bonuses: {
      crafting: { bonus: 0.15 },
      materials: { rareDropRate: 0.1 },
      shops: { discount: 0.15 },
    },
    lore: 'The oldest surviving institution in the realm, the Guild has preserved knowledge through countless ages of darkness.',
  },
  wild_hunt: {
    id: 'wild_hunt',
    name: 'Wild Hunt',
    icon: '🏹',
    description: 'Nomadic hunters who roam the wilderness. Masters of tracking, survival, and beast taming.',
    headquarters: 'Wandering Camp',
    leader: 'Huntmaster Theron',
    color: '#228B22',
    oppositeFaction: null,
    bonuses: {
      combat: { beastDamage: 0.2 },
      gathering: { speed: 0.1, yield: 0.1 },
      pets: { expBonus: 0.2 },
    },
    lore: 'When civilization fell, the Wild Hunt thrived. They carry the old ways of harmony between hunter and prey.',
  },
  merchants_consortium: {
    id: 'merchants_consortium',
    name: "Merchants' Consortium",
    icon: '💎',
    description: 'Wealthy trading organization controlling most commerce. Their caravans reach every corner of the world.',
    headquarters: 'Golden Exchange',
    leader: 'Trade Prince Varian',
    color: '#FFD700',
    oppositeFaction: null,
    bonuses: {
      shops: { discount: 0.2 },
      selling: { bonus: 0.15 },
      gold: { findBonus: 0.1 },
    },
    lore: 'From humble market stalls to controlling the world\'s economy, the Consortium proves gold is the true power.',
  },
};

export const REPUTATION_LEVELS = [
  { name: 'Hated', minRep: -3000, maxRep: -2001, color: '#8B0000', modifier: -0.5, shops: false, quests: false },
  { name: 'Hostile', minRep: -2000, maxRep: -1001, color: '#B22222', modifier: -0.3, shops: false, quests: false },
  { name: 'Unfriendly', minRep: -1000, maxRep: -1, color: '#CD5C5C', modifier: -0.1, shops: false, quests: false },
  { name: 'Neutral', minRep: 0, maxRep: 999, color: '#808080', modifier: 0, shops: true, quests: false },
  { name: 'Friendly', minRep: 1000, maxRep: 2999, color: '#90EE90', modifier: 0.1, shops: true, quests: true },
  { name: 'Honored', minRep: 3000, maxRep: 5999, color: '#32CD32', modifier: 0.2, shops: true, quests: true },
  { name: 'Revered', minRep: 6000, maxRep: 11999, color: '#00CED1', modifier: 0.3, shops: true, quests: true },
  { name: 'Exalted', minRep: 12000, maxRep: 99999, color: '#FFD700', modifier: 0.5, shops: true, quests: true },
];

export const getReputationLevel = (reputation) => {
  if (reputation < 0) {
    if (reputation >= -1000) return REPUTATION_LEVELS[2]; // Unfriendly
    if (reputation >= -2000) return REPUTATION_LEVELS[1]; // Hostile
    return REPUTATION_LEVELS[0]; // Hated
  }
  for (const level of REPUTATION_LEVELS.slice(3)) {
    if (reputation >= level.minRep && reputation <= level.maxRep) {
      return level;
    }
  }
  return REPUTATION_LEVELS[7]; // Exalted
};

export const getReputationProgress = (reputation) => {
  const level = getReputationLevel(reputation);
  const range = level.maxRep - level.minRep + 1;
  const progress = reputation - level.minRep;
  return {
    level,
    current: progress,
    needed: range,
    percentage: Math.max(0, Math.min(100, (progress / range) * 100)),
    nextLevel: reputation >= level.maxRep ? null : getNextLevel(level),
  };
};

const getNextLevel = (currentLevel) => {
  const index = REPUTATION_LEVELS.indexOf(currentLevel);
  return index < REPUTATION_LEVELS.length - 1 ? REPUTATION_LEVELS[index + 1] : null;
};

export const FACTION_QUESTS = {
  order_of_dawn: [
    {
      id: 'hunt_shadows',
      name: 'Hunt the Shadows',
      description: 'Defeat shadow creatures to cleanse the land.',
      type: 'kill',
      target: ['shadow_lord', 'shadow_minion'],
      count: 10,
      reputation: 150,
      gold: 100,
      items: [{ type: 'material', id: 'holy_essence', count: 3 }],
      repeatable: true,
      cooldown: 24, // hours
    },
    {
      id: 'escort_caravan',
      name: 'Escort the Caravan',
      description: 'Protect a merchant caravan from bandits.',
      type: 'escort',
      duration: 300, // seconds
      reputation: 200,
      gold: 250,
      items: [{ type: 'equipment', rarity: 'uncommon' }],
      repeatable: true,
      cooldown: 48,
    },
    {
      id: 'purify_shrine',
      name: 'Purify the Corrupted Shrine',
      description: 'Cleanse an ancient shrine of dark corruption.',
      type: 'explore',
      target: 'corrupted_shrine',
      reputation: 300,
      gold: 150,
      items: [{ type: 'artifact', id: 'dawn_blessing' }],
      repeatable: false,
    },
    {
      id: 'defend_village',
      name: 'Defend the Village',
      description: 'Protect an outpost from a monster raid.',
      type: 'defense',
      waves: 5,
      reputation: 500,
      gold: 500,
      items: [{ type: 'equipment', rarity: 'rare' }],
      repeatable: true,
      cooldown: 72,
    },
  ],
  shadow_syndicate: [
    {
      id: 'steal_artifact',
      name: 'Steal the Artifact',
      description: 'Infiltrate a noble house and steal a rare artifact.',
      type: 'heist',
      difficulty: 'medium',
      reputation: 200,
      gold: 400,
      items: [{ type: 'material', id: 'shadow_essence', count: 5 }],
      repeatable: true,
      cooldown: 24,
    },
    {
      id: 'eliminate_target',
      name: 'Eliminate the Target',
      description: 'A powerful enemy must be removed quietly.',
      type: 'assassination',
      target: ['elite_guard', 'corrupt_noble'],
      reputation: 250,
      gold: 350,
      items: [{ type: 'equipment', rarity: 'rare' }],
      repeatable: true,
      cooldown: 48,
    },
    {
      id: 'smuggle_goods',
      name: 'Smuggle Contraband',
      description: 'Transport illegal goods past the guards.',
      type: 'delivery',
      risk: 'high',
      reputation: 150,
      gold: 600,
      items: [{ type: 'consumable', id: 'invisibility_potion', count: 3 }],
      repeatable: true,
      cooldown: 12,
    },
    {
      id: 'acquire_secrets',
      name: 'Acquire Secrets',
      description: 'Gather intelligence on a rival faction.',
      type: 'spy',
      duration: 180,
      reputation: 400,
      gold: 300,
      items: [{ type: 'artifact', id: 'shadow_key' }],
      repeatable: true,
      cooldown: 72,
    },
  ],
  scholars_guild: [
    {
      id: 'retrieve_tome',
      name: 'Retrieve the Ancient Tome',
      description: 'Recover a lost magical manuscript from ruins.',
      type: 'explore',
      target: 'ancient_library',
      reputation: 200,
      gold: 150,
      items: [{ type: 'material', id: 'arcane_essence', count: 5 }],
      repeatable: true,
      cooldown: 24,
    },
    {
      id: 'craft_experiment',
      name: 'Enchanting Experiment',
      description: 'Assist with magical experiments.',
      type: 'craft',
      items: ['enchanted_gem', 'magic_crystal'],
      count: 3,
      reputation: 150,
      gold: 100,
      items: [{ type: 'consumable', id: 'mana_potion', count: 10 }],
      repeatable: true,
      cooldown: 12,
    },
    {
      id: 'study_creature',
      name: 'Study the Magbeast',
      description: 'Document unusual magical creatures.',
      type: 'hunt',
      targets: ['crystal_golem', 'mana_elemental', 'arcane_beast'],
      count: 5,
      reputation: 300,
      gold: 200,
      items: [{ type: 'artifact', id: 'knowledge_crystal' }],
      repeatable: true,
      cooldown: 48,
    },
    {
      id: 'decode_cipher',
      name: 'Decode the Cipher',
      description: 'Translate an ancient coded message.',
      type: 'puzzle',
      difficulty: 'hard',
      reputation: 500,
      gold: 400,
      items: [{ type: 'artifact', id: 'ancient_codex' }],
      repeatable: false,
    },
  ],
  wild_hunt: [
    {
      id: 'hunt_beast',
      name: 'Hunt the Alpha',
      description: 'Track and defeat a powerful alpha beast.',
      type: 'hunt',
      target: ['alpha_wolf', 'alpha_bear', 'alpha_deer'],
      count: 1,
      reputation: 250,
      gold: 200,
      items: [{ type: 'material', id: 'alpha_pelt', count: 1 }],
      repeatable: true,
      cooldown: 24,
    },
    {
      id: 'track_migration',
      name: 'Track the Migration',
      description: 'Follow a herd across the wilderness.',
      type: 'track',
      distance: 2000,
      reputation: 150,
      gold: 100,
      items: [{ type: 'consumable', id: 'trail_rations', count: 10 }],
      repeatable: true,
      cooldown: 12,
    },
    {
      id: 'tame_spirit',
      name: 'Tame the Spirit Beast',
      description: 'Find and bond with a spirit animal.',
      type: 'special',
      target: 'spirit_beast',
      reputation: 400,
      gold: 250,
      items: [{ type: 'pet', id: 'spirit_wolf' }],
      repeatable: false,
    },
    {
      id: 'clear_infestation',
      name: 'Clear the Infestation',
      description: 'Remove invasive monsters from a region.',
      type: 'clear',
      count: 30,
      region: 'forest',
      reputation: 350,
      gold: 300,
      items: [{ type: 'equipment', rarity: 'rare' }],
      repeatable: true,
      cooldown: 48,
    },
  ],
  merchants_consortium: [
    {
      id: 'deliver_goods',
      name: 'Deliver the Goods',
      description: 'Transport valuable cargo safely.',
      type: 'delivery',
      distance: 1000,
      reputation: 100,
      gold: 200,
      items: [{ type: 'consumable', id: 'speed_elixir', count: 3 }],
      repeatable: true,
      cooldown: 6,
    },
    {
      id: 'find_buyer',
      name: 'Find the Buyer',
      description: 'Locate a buyer for rare merchandise.',
      type: 'trade',
      itemValue: 500,
      reputation: 150,
      gold: 350,
      items: [{ type: 'material', id: 'trade_coin', count: 5 }],
      repeatable: true,
      cooldown: 12,
    },
    {
      id: 'negotiate_deal',
      name: 'Negotiate the Deal',
      description: 'Broker a trade agreement between factions.',
      type: 'negotiation',
      factions: 2,
      reputation: 250,
      gold: 500,
      items: [{ type: 'artifact', id: 'merchant_seal' }],
      repeatable: true,
      cooldown: 48,
    },
    {
      id: 'recover_shipment',
      name: 'Recover the Lost Shipment',
      description: 'Find a lost caravan in dangerous territory.',
      type: 'explore',
      target: 'lost_caravan',
      reputation: 350,
      gold: 450,
      items: [{ type: 'equipment', rarity: 'epic' }],
      repeatable: true,
      cooldown: 72,
    },
  ],
};

export const FACTION_REWARDS = {
  order_of_dawn: {
    friendly: [
      { type: 'recipe', id: 'holy_water', name: 'Holy Water Recipe' },
      { type: 'title', id: 'dawn_initiate', name: 'Dawn Initiate' },
    ],
    honored: [
      { type: 'equipment', id: 'dawnblade', name: 'Dawnblade', rarity: 'rare' },
      { type: 'mount', id: 'dawn_charger', name: 'Dawn Charger' },
      { type: 'title', id: 'dawn_knight', name: 'Dawn Knight' },
    ],
    revered: [
      { type: 'equipment', id: 'dawn_fullplate', name: 'Dawn Fullplate', rarity: 'epic' },
      { type: 'pet', id: 'dawn_falcon', name: 'Dawn Falcon' },
      { type: 'title', id: 'dawn_champion', name: 'Dawn Champion' },
    ],
    exalted: [
      { type: 'equipment', id: 'dawn_kings_blade', name: "Dawn King's Blade", rarity: 'legendary' },
      { type: 'artifact', id: 'dawn_sigil', name: 'Sigil of Dawn' },
      { type: 'title', id: 'hero_of_dawn', name: 'Hero of Dawn' },
      { type: 'skin', id: 'dawn_aurelia', name: 'Aurelia Resplendent' },
    ],
  },
  shadow_syndicate: {
    friendly: [
      { type: 'recipe', id: 'smoke_bomb', name: 'Smoke Bomb Recipe' },
      { type: 'title', id: 'shadow_apprentice', name: 'Shadow Apprentice' },
    ],
    honored: [
      { type: 'equipment', id: 'shadow_daggers', name: 'Shadow Daggers', rarity: 'rare' },
      { type: 'mount', id: 'shadow_steed', name: 'Shadow Steed' },
      { type: 'title', id: 'shadow_agent', name: 'Shadow Agent' },
    ],
    revered: [
      { type: 'equipment', id: 'phantom_cloak', name: 'Phantom Cloak', rarity: 'epic' },
      { type: 'pet', id: 'shadow_sprite', name: 'Shadow Sprite' },
      { type: 'title', id: 'shadow_master', name: 'Shadow Master' },
    ],
    exalted: [
      { type: 'equipment', id: 'phantom_edge', name: 'Phantom Edge', rarity: 'legendary' },
      { type: 'artifact', id: 'eye_of_phantom', name: 'Eye of the Phantom' },
      { type: 'title', id: 'phantoms_hand', name: "Phantom's Hand" },
      { type: 'skin', id: 'shadow_lord', name: 'Shadow Lord Regalia' },
    ],
  },
  scholars_guild: {
    friendly: [
      { type: 'recipe', id: 'mana_crystal', name: 'Mana Crystal Crafting' },
      { type: 'title', id: 'scholar_novice', name: 'Scholar Novice' },
    ],
    honored: [
      { type: 'equipment', id: 'arcane_staff', name: 'Arcane Staff', rarity: 'rare' },
      { type: 'mount', id: 'arcane_construct', name: 'Arcane Construct' },
      { type: 'title', id: 'arcane_researcher', name: 'Arcane Researcher' },
    ],
    revered: [
      { type: 'equipment', id: 'archmage_robe', name: 'Archmage Robes', rarity: 'epic' },
      { type: 'pet', id: 'familiar', name: 'Magical Familiar' },
      { type: 'title', id: 'master_scholar', name: 'Master Scholar' },
    ],
    exalted: [
      { type: 'equipment', id: 'staff_of_ages', name: 'Staff of Ages', rarity: 'legendary' },
      { type: 'artifact', id: 'infinite_codex', name: 'Infinite Codex' },
      { type: 'title', id: 'archmage', name: 'Archmage' },
      { type: 'skin', id: 'seraphina', name: 'Seraphina Vestments' },
    ],
  },
  wild_hunt: {
    friendly: [
      { type: 'recipe', id: 'hunter_tonic', name: 'Hunter Tonic Recipe' },
      { type: 'title', id: 'tracker', name: 'Tracker' },
    ],
    honored: [
      { type: 'equipment', id: 'hunters_bow', name: "Hunter's Bow", rarity: 'rare' },
      { type: 'mount', id: 'great_stag', name: 'Great Stag' },
      { type: 'title', id: 'beast_hunter', name: 'Beast Hunter' },
    ],
    revered: [
      { type: 'equipment', id: 'beastmaster_armor', name: 'Beastmaster Armor', rarity: 'epic' },
      { type: 'pet', id: 'spirit_wolf', name: 'Spirit Wolf' },
      { type: 'title', id: 'beastmaster', name: 'Beastmaster' },
    ],
    exalted: [
      { type: 'equipment', id: 'throns_spear', name: "Theron's Spear", rarity: 'legendary' },
      { type: 'artifact', id: 'soul_of_hunt', name: 'Soul of the Hunt' },
      { type: 'title', id: 'huntmaster', name: 'Huntmaster' },
      { type: 'skin', id: 'wild_king', name: 'Wild King Regalia' },
    ],
  },
  merchants_consortium: {
    friendly: [
      { type: 'recipe', id: 'trade_contract', name: 'Trade Contract Template' },
      { type: 'title', id: 'trader', name: 'Trader' },
    ],
    honored: [
      { type: 'equipment', id: 'merchant_outfit', name: "Merchant's Finery", rarity: 'rare' },
      { type: 'mount', id: 'trade_caravan', name: 'Trade Caravan' },
      { type: 'title', id: 'merchant', name: 'Merchant' },
    ],
    revered: [
      { type: 'equipment', id: 'golden_scale', name: 'Golden Scales', rarity: 'epic' },
      { type: 'pet', id: 'golden_monkey', name: 'Golden Monkey' },
      { type: 'title', id: 'wealthy', name: 'Wealthy' },
    ],
    exalted: [
      { type: 'equipment', id: 'coin_kings_ring', name: "Coin King's Ring", rarity: 'legendary' },
      { type: 'artifact', id: 'golden_scepter', name: 'Golden Scepter' },
      { type: 'title', id: 'trade_prince', name: 'Trade Prince' },
      { type: 'skin', id: 'varian', name: "Varian's Regalia" },
    ],
  },
};

export const FACTION_EVENTS = [
  {
    id: 'faction_war',
    name: 'Faction War',
    description: 'War breaks out between rival factions!',
    type: 'conflict',
    factions: ['order_of_dawn', 'shadow_syndicate'],
    duration: 60, // minutes
    bonuses: { reputation: 2.0, xp: 1.5 },
    spawns: ['faction_soldier', 'faction_elite'],
  },
  {
    id: 'trade_festival',
    name: 'Trade Festival',
    description: "Merchants' Consortium hosts a grand festival!",
    type: 'celebration',
    faction: 'merchants_consortium',
    duration: 30,
    bonuses: { gold: 2.0, prices: 0.7 },
    activities: ['trading', 'auctions', 'games'],
  },
  {
    id: 'hunt_season',
    name: 'Great Hunt Season',
    description: 'The Wild Hunt calls all hunters to the wild!',
    type: 'event',
    faction: 'wild_hunt',
    duration: 45,
    bonuses: { beastDamage: 1.5, dropRate: 2.0 },
    activities: ['tracking', 'hunting', 'taming'],
  },
  {
    id: 'arcane_surge',
    name: 'Arcane Surge',
    description: "The Scholars' Guild detects a magical surge!",
    type: 'event',
    faction: 'scholars_guild',
    duration: 40,
    bonuses: { magicDamage: 1.5, crafting: 1.5 },
    spawns: ['mana_elemental', 'arcane_horror'],
  },
];

export const calculateFactionBonus = (faction, reputation, bonusType) => {
  const factionData = FACTIONS[faction];
  const level = getReputationLevel(reputation);
  const levelModifier = level.modifier;

  if (!factionData.bonuses[bonusType]) return 0;

  const baseBonus = factionData.bonuses[bonusType];
  let totalModifier = 0;

  for (const stat in baseBonus) {
    totalModifier += baseBonus[stat] * (1 + levelModifier);
  }

  return totalModifier;
};

export const getAvailableRewards = (faction, reputation) => {
  const level = getReputationLevel(reputation);
  const rewards = FACTION_REWARDS[faction];
  const available = [];

  const levelIndex = REPUTATION_LEVELS.indexOf(level);

  if (levelIndex >= 4) available.push(...(rewards.friendly || []));
  if (levelIndex >= 5) available.push(...(rewards.honored || []));
  if (levelIndex >= 6) available.push(...(rewards.revered || []));
  if (levelIndex >= 7) available.push(...(rewards.exalted || []));

  return available;
};
