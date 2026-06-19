export interface Position {
  x: number;
  y: number;
}

export interface Stats {
  health: number;
  maxHealth: number;
  mana: number;
  maxMana: number;
  attack: number;
  defense: number;
  speed: number;
  critChance: number;
  critDamage: number;
}

export interface Equipment {
  weapon: Item | null;
  helmet: Item | null;
  chest: Item | null;
  legs: Item | null;
  boots: Item | null;
  ring1: Item | null;
  ring2: Item | null;
  amulet: Item | null;
}

export interface Item {
  id: string;
  name: string;
  description: string;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic';
  type: 'weapon' | 'armor' | 'accessory' | 'consumable' | 'material' | 'quest';
  subtype?: string;
  icon: string;
  stats?: Partial<Stats>;
  level: number;
  value: number;
  quantity?: number;
  transmog?: string;
}

export interface Mount {
  id: string;
  name: string;
  description: string;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  type: 'terrestrial' | 'aquatic' | 'flying' | 'legendary';
  icon: string;
  speed: number;
  abilities: string[];
  level: number;
  exp: number;
  maxExp: number;
  unlocked: boolean;
  source: string;
}

export interface Pet {
  id: string;
  name: string;
  description: string;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  icon: string;
  level: number;
  exp: number;
  maxExp: number;
  passive?: {
    type: 'loot' | 'exp' | 'health' | 'mana' | 'speed' | 'damage' | 'defense';
    value: number;
  };
  evolution?: string;
  unlocked: boolean;
}

export interface Monster {
  id: string;
  name: string;
  level: number;
  health: number;
  maxHealth: number;
  damage: number;
  defense: number;
  xp: number;
  drops: { itemId: string; chance: number }[];
  icon: string;
  type: 'normal' | 'elite' | 'boss' | 'worldboss';
  biome: string;
  discovered: boolean;
  abilities?: string[];
  weaknesses?: string[];
}

export interface Biome {
  id: string;
  name: string;
  description: string;
  levelRange: [number, number];
  color: string;
  icon: string;
  weather: ('clear' | 'rain' | 'snow' | 'storm' | 'fog' | 'aurora')[];
  features: string[];
  discovered: boolean;
  monsters: string[];
  resources: string[];
  dungeons: string[];
  secrets: number;
  discoveredSecrets: number;
}

export interface Dungeon {
  id: string;
  name: string;
  description: string;
  level: number;
  biome: string;
  icon: string;
  floors: number;
  completed: number;
  boss: string;
  rewards: string[];
  discovered: boolean;
}

export interface Faction {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  reputation: number; // -1000 to 10000
  level: 'Hostile' | 'Unfriendly' | 'Neutral' | 'Friendly' | 'Honored' | 'Revered' | 'Exalted' | 'Legendary';
}

export interface Title {
  id: string;
  name: string;
  description: string;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  icon: string;
  unlocked: boolean;
  progress?: { current: number; required: number };
  bonus?: { type: string; value: number };
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  reward: string;
  unlocked: boolean;
  progress: number;
  maxProgress: number;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  objectives: { description: string; current: number; required: number; completed: boolean }[];
  rewards: { xp: number; gold: number; items?: string[] };
  type: 'main' | 'side' | 'daily' | 'weekly' | 'faction';
  completed: boolean;
  biome?: string;
}

export interface WorldEvent {
  id: string;
  name: string;
  description: string;
  type: 'invasion' | 'meteor' | 'portal' | 'boss' | 'caravan' | 'treasure';
  position: Position;
  biome: string;
  duration: number;
  remaining: number;
  reward: string;
}

export interface TreasureMap {
  id: string;
  name: string;
  hint: string;
  position: Position;
  biome: string;
  collected: boolean;
  rarity: 'common' | 'rare' | 'legendary';
}

export interface PlayerSkin {
  id: string;
  name: string;
  preview: React.ReactNode;
  unlocked: boolean;
}

export interface GameCharacter {
  name: string;
  level: number;
  xp: number;
  xpToLevel: number;
  gold: number;
  stats: Stats;
  equipment: Equipment;
  inventory: Item[];
  mounts: Mount[];
  activeMount: Mount | null;
  pets: Pet[];
  activePet: Pet | null;
  unlockedTitles: Title[];
  activeTitle: Title | null;
  factionReputation: Record<string, number>;
  discoveredBiomes: string[];
  discoveredMonsters: Record<string, boolean>;
  killedMonsters: Record<string, number>;
  completedDungeons: string[];
  achievements: string[];
  unlockedMounts: string[];
  unlockedPets: string[];
  highestArena: number;
  explorationPoints: number;
  totalKills: number;
  bossesDefeated: number;
  secretsFound: number;
  treasureFound: number;
  playTime: number;
}

export interface GameState {
  screen: 'title' | 'game';
  character: GameCharacter | null;
  currentBiome: string;
  position: Position;
  paused: boolean;
  timeOfDay: number; // 0-24
  weather: 'clear' | 'rain' | 'snow' | 'storm' | 'fog' | 'aurora';
  worldEvents: WorldEvent[];
  activeQuests: Quest[];
  currentDungeon: Dungeon | null;
  showMinimap: boolean;
  showMenu: boolean;
  activeMenuTab: string;
  showBattle: boolean;
  currentEnemy: Monster | null;
  notifications: { id: string; message: string; type: 'success' | 'error' | 'info' }[];
  devMode: boolean;
  devModeImmortal: boolean;
}

export type GameAction =
  | { type: 'SET_SCREEN'; screen: 'title' | 'game' }
  | { type: 'CREATE_CHARACTER'; name: string }
  | { type: 'MOVE'; delta: Position }
  | { type: 'TELEPORT'; position: Position; biome: string }
  | { type: 'ATTACK_MONSTER'; monster: Monster }
  | { type: 'EQUIP_ITEM'; item: Item; slot: keyof Equipment }
  | { type: 'UNEQUIP_ITEM'; slot: keyof Equipment }
  | { type: 'USE_ITEM'; item: Item }
  | { type: 'ADD_ITEM'; item: Item }
  | { type: 'REMOVE_ITEM'; itemId: string; quantity?: number }
  | { type: 'GAIN_XP'; amount: number }
  | { type: 'GAIN_GOLD'; amount: number }
  | { type: 'UNLOCK_MOUNT'; mountId: string }
  | { type: 'SET_ACTIVE_MOUNT'; mountId: string | null }
  | { type: 'UNLOCK_PET'; petId: string }
  | { type: 'SET_ACTIVE_PET'; petId: string | null }
  | { type: 'SET_ACTIVE_TITLE'; titleId: string | null }
  | { type: 'COMPLETE_QUEST'; questId: string }
  | { type: 'START_QUEST'; questId: string }
  | { type: 'DISCOVER_BIOME'; biomeId: string }
  | { type: 'DISCOVER_MONSTER'; monsterId: string }
  | { type: 'DISCOVER_DUNGEON'; dungeonId: string }
  | { type: 'UPDATE_TIME'; hours: number }
  | { type: 'SET_WEATHER'; weather: GameState['weather'] }
  | { type: 'ADD_NOTIFICATION'; message: string; notificationType: 'success' | 'error' | 'info' }
  | { type: 'CLEAR_NOTIFICATION'; id: string }
  | { type: 'TOGGLE_MINIMAP' }
  | { type: 'TOGGLE_MENU'; tab?: string }
  | { type: 'START_BATTLE'; enemy: Monster }
  | { type: 'END_BATTLE'; victory: boolean }
  | { type: 'DISCOVER_SECRET'; biomeId: string }
  | { type: 'COMPLETE_ACHIEVEMENT'; achievementId: string }
  | { type: 'TOGGLE_DEV_MODE' }
  | { type: 'SET_DEV_MODE_IMMORTAL'; value: boolean };
