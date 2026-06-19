// Weekly Challenges System - Time-limited challenges with leaderboards and rewards

export const CHALLENGE_CATEGORIES = {
  combat: { name: 'Combat', icon: '⚔️', color: '#EF4444' },
  exploration: { name: 'Exploration', icon: '🗺️', color: '#22C55E' },
  gathering: { name: 'Gathering', icon: '⛏️', color: '#F59E0B' },
  crafting: { name: 'Crafting', icon: '🔨', color: '#A855F7' },
  social: { name: 'Social', icon: '👥', color: '#3B82F6' },
  endurance: { name: 'Endurance', icon: '⏱️', color: '#EC4899' },
  speed: { name: 'Speed', icon: '⚡', color: '#F97316' },
  special: { name: 'Special', icon: '⭐', color: '#FFD700' },
};

export const CHALLENGE_DIFFICULTIES = {
  bronze: { name: 'Bronze', icon: '🥉', multiplier: 1.0, tier: 1 },
  silver: { name: 'Silver', icon: '🥈', multiplier: 1.5, tier: 2 },
  gold: { name: 'Gold', icon: '🥇', multiplier: 2.0, tier: 3 },
  platinum: { name: 'Platinum', icon: '💎', multiplier: 3.0, tier: 4 },
  diamond: { name: 'Diamond', icon: '💠', multiplier: 5.0, tier: 5 },
};

export const WEEKLY_CHALLENGES = [
  // Combat Challenges
  {
    id: 'monster_hunter',
    name: 'Monster Hunter',
    description: 'Defeat as many monsters as possible this week.',
    category: 'combat',
    difficulty: 'gold',
    objective: { type: 'monster_kills', target: 1000 },
    rewards: {
      xp: 10000,
      gold: 5000,
      items: [{ type: 'equipment', rarity: 'rare' }],
      title: { id: 'weekly_hunter', name: 'Weekly Hunter', duration: 7 },
    },
    leaderboard: true,
    ranks: {
      top1: { reward: { title: { id: 'top_hunter', name: 'Top Hunter' }, legendaryItem: true } },
      top10: { reward: { xp: 50000, gold: 25000 } },
      top100: { reward: { xp: 20000, gold: 10000 } },
    },
  },
  {
    id: 'boss_slayer',
    name: 'Boss Slayer',
    description: 'Defeat as many bosses as possible this week.',
    category: 'combat',
    difficulty: 'platinum',
    objective: { type: 'boss_kills', target: 50 },
    requirements: { minLevel: 30 },
    rewards: {
      xp: 50000,
      gold: 25000,
      items: [{ type: 'equipment', rarity: 'epic' }],
      relics: [{ chance: 0.1 }],
    },
    leaderboard: true,
  },
  {
    id: 'critical_master',
    name: 'Critical Master',
    description: 'Land 500 critical hits this week.',
    category: 'combat',
    difficulty: 'silver',
    objective: { type: 'critical_hits', target: 500 },
    rewards: {
      xp: 5000,
      gold: 2500,
      items: [{ type: 'equipment', rarity: 'uncommon' }],
    },
  },
  {
    id: 'damage_dealer',
    name: 'Damage Dealer',
    description: 'Deal 1,000,000 damage total this week.',
    category: 'combat',
    difficulty: 'gold',
    objective: { type: 'total_damage', target: 1000000 },
    rewards: {
      xp: 15000,
      gold: 7500,
      items: [{ type: 'equipment', rarity: 'rare' }],
    },
    leaderboard: true,
  },
  {
    id: 'flawless_victories',
    name: 'Flawless Victories',
    description: 'Win 20 battles without taking damage.',
    category: 'combat',
    difficulty: 'platinum',
    objective: { type: 'flawless_wins', target: 20 },
    requirements: { minLevel: 25 },
    rewards: {
      xp: 30000,
      gold: 15000,
      titles: [{ id: 'flawless_champion', name: 'Flawless Champion' }],
    },
  },

  // Exploration Challenges
  {
    id: 'world_explorer',
    name: 'World Explorer',
    description: 'Discover 50 new locations this week.',
    category: 'exploration',
    difficulty: 'gold',
    objective: { type: 'locations_discovered', target: 50 },
    rewards: {
      xp: 8000,
      gold: 4000,
      items: [{ type: 'treasure_map', rarity: 'rare' }],
    },
    leaderboard: true,
  },
  {
    id: 'distance_traveler',
    name: 'Distance Traveler',
    description: 'Travel 100,000 units this week.',
    category: 'exploration',
    difficulty: 'silver',
    objective: { type: 'distance_traveled', target: 100000 },
    rewards: {
      xp: 3000,
      gold: 1500,
      mounts: [{ chance: 0.05 }],
    },
  },
  {
    id: 'biome_champion',
    name: 'Biome Champion',
    description: 'Fully explore every biome this week.',
    category: 'exploration',
    difficulty: 'diamond',
    objective: { type: 'biomes_explored', target: 'all' },
    requirements: { minLevel: 40 },
    rewards: {
      xp: 100000,
      gold: 50000,
      artifacts: true,
      titles: [{ id: 'world_master', name: 'World Master' }],
    },
  },
  {
    id: 'dungeon_delver',
    name: 'Dungeon Delver',
    description: 'Complete 20 dungeons this week.',
    category: 'exploration',
    difficulty: 'gold',
    objective: { type: 'dungeons_completed', target: 20 },
    rewards: {
      xp: 12000,
      gold: 6000,
      items: [{ type: 'equipment', rarity: 'rare', count: 2 }],
    },
  },

  // Gathering Challenges
  {
    id: 'ore_collector',
    name: 'Ore Collector',
    description: 'Mine 500 ore nodes this week.',
    category: 'gathering',
    difficulty: 'silver',
    objective: { type: 'ore_mined', target: 500 },
    rewards: {
      xp: 4000,
      gold: 2000,
      materials: [{ id: 'rare_ore', count: 10 }],
    },
  },
  {
    id: 'woodcutter',
    name: 'Master Woodcutter',
    description: 'Chop down 300 trees this week.',
    category: 'gathering',
    difficulty: 'silver',
    objective: { type: 'trees_chopped', target: 300 },
    rewards: {
      xp: 4000,
      gold: 2000,
      materials: [{ id: 'ancient_wood', count: 5 }],
    },
  },
  {
    id: 'fisher_supreme',
    name: 'Fisher Supreme',
    description: 'Catch 200 fish this week.',
    category: 'gathering',
    difficulty: 'silver',
    objective: { type: 'fish_caught', target: 200 },
    rewards: {
      xp: 3000,
      gold: 1500,
      pets: [{ id: 'golden_fish', chance: 0.1 }],
    },
  },
  {
    id: 'resource_gatherer',
    name: 'Resource Gatherer',
    description: 'Collect 5,000 resources total this week.',
    category: 'gathering',
    difficulty: 'gold',
    objective: { type: 'total_resources', target: 5000 },
    rewards: {
      xp: 10000,
      gold: 5000,
      storageUpgrade: true,
    },
  },

  // Crafting Challenges
  {
    id: 'master_craftsman',
    name: 'Master Craftsman',
    description: 'Craft 100 items this week.',
    category: 'crafting',
    difficulty: 'gold',
    objective: { type: 'items_crafted', target: 100 },
    rewards: {
      xp: 8000,
      gold: 4000,
      recipes: [{ rarity: 'rare' }],
    },
  },
  {
    id: 'enchanter',
    name: 'Enchanter',
    description: 'Enchant 20 items this week.',
    category: 'crafting',
    difficulty: 'platinum',
    objective: { type: 'items_enchanted', target: 20 },
    requirements: { craftingLevel: 30 },
    rewards: {
      xp: 25000,
      gold: 12500,
      materials: [{ id: 'enchanting_essence', count: 20 }],
    },
  },
  {
    id: 'quality_crafter',
    name: 'Quality Crafter',
    description: 'Craft 10 rare or better items.',
    category: 'crafting',
    difficulty: 'platinum',
    objective: { type: 'rare_crafts', target: 10 },
    rewards: {
      xp: 20000,
      gold: 10000,
      titles: [{ id: 'quality_crafter', name: 'Quality Crafter' }],
    },
  },

  // Endurance Challenges
  {
    id: 'survivor',
    name: 'Survivor',
    description: 'Survive 10 hours of gameplay without dying this week.',
    category: 'endurance',
    difficulty: 'gold',
    objective: { type: 'survival_time', target: 36000 }, // seconds
    rewards: {
      xp: 10000,
      gold: 5000,
      titles: [{ id: 'survivor', name: 'Survivor' }],
    },
    leaderboard: true,
  },
  {
    id: 'arena_wave_clear',
    name: 'Arena Master',
    description: 'Clear wave 50 in the Infinite Arena.',
    category: 'endurance',
    difficulty: 'diamond',
    objective: { type: 'arena_wave', target: 50 },
    requirements: { minLevel: 50 },
    rewards: {
      xp: 100000,
      gold: 50000,
      artifacts: true,
      titles: [{ id: 'arena_champion', name: 'Arena Champion' }],
    },
    leaderboard: true,
  },

  // Speed Challenges
  {
    id: 'speed_runner',
    name: 'Speed Runner',
    description: 'Complete a dungeon in under 5 minutes.',
    category: 'speed',
    difficulty: 'platinum',
    objective: { type: 'dungeon_speed', target: 300 },
    rewards: {
      xp: 15000,
      gold: 7500,
      mounts: [{ id: 'speedster', chance: 0.2 }],
    },
  },
  {
    id: 'rush_hour',
    name: 'Rush Hour',
    description: 'Defeat 100 enemies in 10 minutes.',
    category: 'speed',
    difficulty: 'gold',
    objective: { type: 'kills_speed', target: 100, timeLimit: 600 },
    rewards: {
      xp: 8000,
      gold: 4000,
      buffs: [{ stat: 'attackSpeed', duration: 86400, value: 0.1 }],
    },
  },

  // Social Challenges
  {
    id: 'good_samaritan',
    name: 'Good Samaritan',
    description: 'Help 20 times in world events this week.',
    category: 'social',
    difficulty: 'silver',
    objective: { type: 'event_participation', target: 20 },
    rewards: {
      xp: 5000,
      gold: 2500,
      reputation: { faction: 'all', amount: 100 },
    },
  },
  {
    id: 'team_player',
    name: 'Team Player',
    description: 'Participate in 10 group events.',
    category: 'social',
    difficulty: 'gold',
    objective: { type: 'group_events', target: 10 },
    rewards: {
      xp: 10000,
      gold: 5000,
      cosmetics: [{ type: 'aura', id: 'teamwork' }],
    },
  },

  // Special Challenges
  {
    id: 'pet_master',
    name: 'Pet Master',
    description: 'Level up pets 20 times this week.',
    category: 'special',
    difficulty: 'gold',
    objective: { type: 'pet_levels', target: 20 },
    rewards: {
      xp: 8000,
      gold: 4000,
      pets: [{ rarity: 'rare', chance: 0.3 }],
    },
  },
  {
    id: 'mount_trainer',
    name: 'Mount Trainer',
    description: 'Increase mount affinity by 500 total this week.',
    category: 'special',
    difficulty: 'silver',
    objective: { type: 'mount_affinity', target: 500 },
    rewards: {
      xp: 4000,
      gold: 2000,
      mountSkins: [{ chance: 0.1 }],
    },
  },
  {
    id: 'treasure_seeker',
    name: 'Treasure Seeker',
    description: 'Complete 5 treasure hunts this week.',
    category: 'special',
    difficulty: 'gold',
    objective: { type: 'treasure_maps_completed', target: 5 },
    rewards: {
      xp: 10000,
      gold: 5000,
      treasureMaps: [{ rarity: 'epic', count: 1 }],
    },
  },
];

export const CHALLENGE_TIERS = [
  { name: 'Weekly Starter', challenges: 3, rewards: { gold: 1000, xp: 2000 } },
  { name: 'Weekly Challenger', challenges: 5, rewards: { gold: 3000, xp: 6000, item: 'uncommon' } },
  { name: 'Weekly Champion', challenges: 8, rewards: { gold: 8000, xp: 16000, item: 'rare' } },
  { name: 'Weekly Master', challenges: 12, rewards: { gold: 20000, xp: 40000, item: 'epic' } },
  { name: 'Weekly Legend', challenges: 18, rewards: { gold: 50000, xp: 100000, item: 'legendary', title: 'Weekly Legend' } },
];

export const LEADERBOARD_TYPES = {
  global: {
    name: 'Global',
    description: 'Compete against all players worldwide',
    rewards: [100, 50, 25, 10, 5], // percentage bonuses for top ranks
  },
  region: {
    name: 'Regional',
    description: 'Compete against players in your region',
    rewards: [50, 25, 15, 10, 5],
  },
  friends: {
    name: 'Friends',
    description: 'Compete with your friends list',
    rewards: [20, 15, 10],
  },
};

export const calculateChallengeProgress = (challenge, playerData) => {
  const objective = challenge.objective;
  let current = 0;
  let target = objective.target;

  switch (objective.type) {
    case 'monster_kills':
      current = playerData.weeklyStats?.monsterKills || 0;
      break;
    case 'boss_kills':
      current = playerData.weeklyStats?.bossKills || 0;
      break;
    case 'critical_hits':
      current = playerData.weeklyStats?.criticalHits || 0;
      break;
    case 'total_damage':
      current = playerData.weeklyStats?.totalDamage || 0;
      break;
    case 'flawless_wins':
      current = playerData.weeklyStats?.flawlessWins || 0;
      break;
    case 'locations_discovered':
      current = playerData.weeklyStats?.locationsDiscovered || 0;
      break;
    case 'distance_traveled':
      current = playerData.weeklyStats?.distanceTraveled || 0;
      break;
    case 'biomes_explored':
      current = playerData.weeklyStats?.biomesExplored?.length || 0;
      target = 28; // Total biomes
      break;
    case 'dungeons_completed':
      current = playerData.weeklyStats?.dungeonsCompleted || 0;
      break;
    case 'ore_mined':
      current = playerData.weeklyStats?.oreMined || 0;
      break;
    case 'trees_chopped':
      current = playerData.weeklyStats?.treesChopped || 0;
      break;
    case 'fish_caught':
      current = playerData.weeklyStats?.fishCaught || 0;
      break;
    case 'total_resources':
      current = playerData.weeklyStats?.totalResources || 0;
      break;
    case 'items_crafted':
      current = playerData.weeklyStats?.itemsCrafted || 0;
      break;
    case 'items_enchanted':
      current = playerData.weeklyStats?.itemsEnchanted || 0;
      break;
    case 'rare_crafts':
      current = playerData.weeklyStats?.rareCrafts || 0;
      break;
    case 'survival_time':
      current = playerData.weeklyStats?.survivalTime || 0;
      break;
    case 'arena_wave':
      current = playerData.weeklyStats?.highestArenaWave || 0;
      break;
    case 'dungeon_speed':
      current = playerData.weeklyStats?.bestDungeonTime || Infinity;
      // For speed runs, lower is better
      return {
        current,
        target,
        progress: current <= target ? 100 : Math.max(0, 100 - ((current - target) / target) * 100),
        completed: current <= target,
      };
    case 'kills_speed':
      current = playerData.weeklyStats?.speedKills || 0;
      break;
    case 'event_participation':
      current = playerData.weeklyStats?.eventParticipation || 0;
      break;
    case 'group_events':
      current = playerData.weeklyStats?.groupEvents || 0;
      break;
    case 'pet_levels':
      current = playerData.weeklyStats?.petLevels || 0;
      break;
    case 'mount_affinity':
      current = playerData.weeklyStats?.mountAffinity || 0;
      break;
    case 'treasure_maps_completed':
      current = playerData.weeklyStats?.treasureMapsCompleted || 0;
      break;
  }

  return {
    current,
    target,
    progress: Math.min(100, (current / target) * 100),
    completed: current >= target,
  };
};

export const getWeeklyChallengeSet = (weekNumber) => {
  const baseChallenges = WEEKLY_CHALLENGES.length;
  const setCount = 15; // Challenges per week

  // Select challenges based on week number for variety
  const startIndex = (weekNumber % Math.floor(baseChallenges / setCount)) * setCount;
  const selected = [];

  // Ensure variety in categories
  const categoryCount = {};
  for (const challenge of WEEKLY_CHALLENGES) {
    const cat = challenge.category;
    if (!categoryCount[cat]) categoryCount[cat] = 0;

    // Limit 3 per category
    if (categoryCount[cat] < 3) {
      selected.push(challenge);
      categoryCount[cat]++;
    }

    if (selected.length >= setCount) break;
  }

  // Fill remaining slots
  for (const challenge of WEEKLY_CHALLENGES) {
    if (!selected.includes(challenge) && selected.length < setCount) {
      selected.push(challenge);
    }
  }

  return selected;
};

export const calculateTierReward = (completedChallenges) => {
  let totalRewards = { gold: 0, xp: 0 };

  for (const tier of CHALLENGE_TIERS) {
    if (completedChallenges >= tier.challenges) {
      totalRewards.gold += tier.rewards.gold;
      totalRewards.xp += tier.rewards.xp;
      totalRewards.tier = tier.name;
    }
  }

  return totalRewards;
};

export const getChallengeRemainder = () => {
  const now = new Date();
  const dayOfWeek = now.getDay();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  // Calculate seconds until next Monday midnight
  const daysUntilMonday = (7 - dayOfWeek) % 7 || 7;
  const totalSeconds = (daysUntilMonday * 86400) - (hours * 3600) - (minutes * 60) - seconds;

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    totalSeconds,
  };
};
