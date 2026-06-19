import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { GameState, GameAction, GameCharacter, Item, Monster, Mount, Pet, Title } from '../types/game';
import { createDefaultCharacter, ITEMS, BIOMES, MONSTERS, MOUNTS, PETS, TITLES, DUNGEONS } from '../data/gameData';
import { engineTeleportToBiome } from '../game/engineBridge';

type GameContextType = {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  actions: {
    createCharacter: (name: string) => void;
    move: (delta: { x: number; y: number }) => void;
    attackMonster: (monster: Monster) => void;
    teleportToBiome: (biomeId: string) => void;
    equipItem: (item: Item) => void;
    equipMount: (mount: Mount | null) => void;
    equipPet: (pet: Pet | null) => void;
    equipTitle: (title: Title | null) => void;
    useItem: (item: Item) => void;
    sellItem: (itemId: string) => void;
    getMonsterById: (id: string) => Monster | undefined;
    getActiveBiome: () => typeof BIOMES[keyof typeof BIOMES];
    isDungeonDiscovered: (dungeonId: string) => boolean;
    isMonsterDiscovered: (monsterId: string) => boolean;
  };
};

const initialState: GameState = {
  screen: 'title',
  character: null,
  currentBiome: 'verdant_hills',
  position: { x: 0, y: 0 },
  paused: true,
  timeOfDay: 8,
  weather: 'clear',
  worldEvents: [],
  activeQuests: [],
  currentDungeon: null,
  showMinimap: true,
  showMenu: false,
  activeMenuTab: 'character',
  showBattle: false,
  currentEnemy: null,
  notifications: [],
  devMode: false,
  devModeImmortal: false,
};

function calculateXpToLevel(level: number): number {
  return Math.floor(100 * Math.pow(1.5, level - 1));
}

function updateStatsFromEquipment(character: GameCharacter): GameCharacter {
  const baseStats = {
    health: 100 + (character.level * 10),
    maxHealth: 100 + (character.level * 10),
    mana: 50 + (character.level * 5),
    maxMana: 50 + (character.level * 5),
    attack: 10 + (character.level * 2),
    defense: 5 + character.level,
    speed: 10,
    critChance: 5,
    critDamage: 150,
  };

  const equipSlots = ['weapon', 'helmet', 'chest', 'legs', 'boots', 'ring1', 'ring2', 'amulet'] as const;
  const equipment = character.equipment;

  for (const slot of equipSlots) {
    const item = equipment[slot];
    if (item?.stats) {
      for (const [stat, value] of Object.entries(item.stats)) {
        if (stat in baseStats && typeof value === 'number') {
          baseStats[stat as keyof typeof baseStats] += value;
        }
      }
    }
  }

  // Mount speed bonus
  if (character.activeMount) {
    baseStats.speed = Math.floor(baseStats.speed * character.activeMount.speed);
  }

  // Title bonus
  if (character.activeTitle?.bonus) {
    const bonus = character.activeTitle.bonus;
    if (bonus.type === 'damage') baseStats.attack += (baseStats.attack * bonus.value / 100);
    if (bonus.type === 'defense') baseStats.defense += (baseStats.defense * bonus.value / 100);
    if (bonus.type === 'speed') baseStats.speed += bonus.value;
    if (bonus.type === 'critDamage') baseStats.critDamage += bonus.value;
  }

  // Pet bonus
  if (character.activePet?.passive) {
    const passive = character.activePet.passive;
    if (passive.type === 'damage') baseStats.attack += (baseStats.attack * passive.value / 100);
    if (passive.type === 'defense') baseStats.defense += passive.value;
    if (passive.type === 'health') baseStats.health += passive.value;
  }

  return { ...character, stats: baseStats };
}

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'SET_SCREEN':
      return { ...state, screen: action.screen };

    case 'CREATE_CHARACTER': {
      const character = createDefaultCharacter(action.name);
      return {
        ...state,
        screen: 'game',
        character,
        paused: false,
        position: { x: 0, y: 0 },
      };
    }

    case 'MOVE': {
      const speed = state.character?.stats.speed || 1;
      const mountBonus = state.character?.activeMount?.speed || 1;
      const totalSpeed = speed * mountBonus;
      return {
        ...state,
        position: {
          x: state.position.x + action.delta.x * totalSpeed,
          y: state.position.y + action.delta.y * totalSpeed,
        },
      };
    }

    case 'TELEPORT': {
      return {
        ...state,
        position: action.position,
        currentBiome: action.biome,
      };
    }

    case 'ATTACK_MONSTER': {
      if (!state.character) return state;
      // Start battle
      return {
        ...state,
        showBattle: true,
        currentEnemy: action.monster,
      };
    }

    case 'END_BATTLE': {
      if (!state.character) return state;

      if (action.victory && state.currentEnemy) {
        const enemy = state.currentEnemy;
        let newGold = state.character.gold + Math.floor(enemy.xp * 0.5);
        let newXp = state.character.xp + enemy.xp;
        let newLevel = state.character.level;
        let newXpToLevel = state.character.xpToLevel;

        while (newXp >= newXpToLevel) {
          newXp -= newXpToLevel;
          newLevel++;
          newXpToLevel = calculateXpToLevel(newLevel);
        }

        let newKills = { ...state.character.killedMonsters };
        newKills[enemy.id] = (newKills[enemy.id] || 0) + 1;

        let newDiscoveredMonsters = { ...state.character.discoveredMonsters };
        newDiscoveredMonsters[enemy.id] = true;

        const bossesDefeated = enemy.type === 'boss' || enemy.type === 'worldboss'
          ? state.character.bossesDefeated + 1
          : state.character.bossesDefeated;

        let updatedCharacter = {
          ...state.character,
          gold: newGold,
          xp: newXp,
          level: newLevel,
          xpToLevel: newXpToLevel,
          killedMonsters: newKills,
          discoveredMonsters: newDiscoveredMonsters,
          totalKills: state.character.totalKills + 1,
          bossesDefeated,
        };

        updatedCharacter = updateStatsFromEquipment(updatedCharacter);

        return {
          ...state,
          showBattle: false,
          currentEnemy: null,
          character: updatedCharacter,
        };
      }

      return {
        ...state,
        showBattle: false,
        currentEnemy: null,
      };
    }

    case 'EQUIP_ITEM': {
      if (!state.character) return state;
      const slot = action.item.type === 'weapon' ? 'weapon' :
                   action.item.subtype === 'helmet' ? 'helmet' :
                   action.item.subtype === 'chest' ? 'chest' :
                   action.item.subtype === 'legs' ? 'legs' :
                   action.item.subtype === 'boots' ? 'boots' : undefined;

      if (!slot) return state;

      const oldItem = state.character.equipment[slot];
      let inventory = [...state.character.inventory];
      inventory = inventory.filter(i => i.id !== action.item.id);
      if (oldItem) inventory.push(oldItem);

      const newEquipment = { ...state.character.equipment, [slot]: action.item };
      let updatedCharacter = { ...state.character, equipment: newEquipment, inventory };
      updatedCharacter = updateStatsFromEquipment(updatedCharacter);

      return { ...state, character: updatedCharacter };
    }

    case 'USE_ITEM': {
      if (!state.character) return state;

      let inventory = [...state.character.inventory];
      const idx = inventory.findIndex(i => i.id === action.item.id);
      if (idx === -1) return state;

      if (action.item.type === 'consumable') {
        let stats = { ...state.character.stats };
        if (action.item.id === 'health_potion') {
          stats.health = Math.min(stats.maxHealth, stats.health + 50);
        } else if (action.item.id === 'mana_potion') {
          stats.mana = Math.min(stats.maxMana, stats.mana + 30);
        }

        if (inventory[idx].quantity && inventory[idx].quantity! > 1) {
          inventory[idx] = { ...inventory[idx], quantity: inventory[idx].quantity! - 1 };
        } else {
          inventory = inventory.filter(i => i.id !== action.item.id);
        }

        return { ...state, character: { ...state.character, inventory, stats } };
      }

      return state;
    }

    case 'ADD_ITEM': {
      if (!state.character) return state;
      const existingIdx = state.character.inventory.findIndex(i => i.id === action.item.id);
      let inventory = [...state.character.inventory];

      if (existingIdx >= 0 && action.item.type === 'consumable') {
        inventory[existingIdx] = {
          ...inventory[existingIdx],
          quantity: (inventory[existingIdx].quantity || 1) + (action.item.quantity || 1)
        };
      } else {
        inventory.push(action.item);
      }

      return { ...state, character: { ...state.character, inventory } };
    }

    case 'GAIN_XP': {
      if (!state.character) return state;
      let newXp = state.character.xp + action.amount;
      let newLevel = state.character.level;
      let newXpToLevel = state.character.xpToLevel;

      while (newXp >= newXpToLevel) {
        newXp -= newXpToLevel;
        newLevel++;
        newXpToLevel = calculateXpToLevel(newLevel);
      }

      let updatedCharacter = { ...state.character, xp: newXp, level: newLevel, xpToLevel: newXpToLevel };
      updatedCharacter = updateStatsFromEquipment(updatedCharacter);

      return { ...state, character: updatedCharacter };
    }

    case 'GAIN_GOLD': {
      if (!state.character) return state;
      return { ...state, character: { ...state.character, gold: state.character.gold + action.amount } };
    }

    case 'SET_ACTIVE_MOUNT': {
      if (!state.character) return state;
      const mount = action.mountId ? MOUNTS.find(m => m.id === action.mountId && m.unlocked) : null;
      let updatedCharacter = { ...state.character, activeMount: mount || null };
      updatedCharacter = updateStatsFromEquipment(updatedCharacter);
      return { ...state, character: updatedCharacter };
    }

    case 'SET_ACTIVE_PET': {
      if (!state.character) return state;
      const pet = action.petId ? PETS.find(p => p.id === action.petId && p.unlocked) : null;
      let updatedCharacter = { ...state.character, activePet: pet || null };
      updatedCharacter = updateStatsFromEquipment(updatedCharacter);
      return { ...state, character: updatedCharacter };
    }

    case 'SET_ACTIVE_TITLE': {
      if (!state.character) return state;
      const title = action.titleId ? TITLES.find(t => t.id === action.titleId && t.unlocked) : null;
      let updatedCharacter = { ...state.character, activeTitle: title || null };
      updatedCharacter = updateStatsFromEquipment(updatedCharacter);
      return { ...state, character: updatedCharacter };
    }

    case 'DISCOVER_BIOME': {
      if (!state.character) return state;
      const discoveredBiomes = [...new Set([...state.character.discoveredBiomes, action.biomeId])];
      return { ...state, character: { ...state.character, discoveredBiomes } };
    }

    case 'DISCOVER_DUNGEON': {
      if (!state.character) return state;
      // Mark dungeon as discovered
      return { ...state };
    }

    case 'UPDATE_TIME': {
      const newTime = (state.timeOfDay + action.hours) % 24;
      return { ...state, timeOfDay: newTime };
    }

    case 'SET_WEATHER': {
      return { ...state, weather: action.weather };
    }

    case 'ADD_NOTIFICATION': {
      const notification = {
        id: Math.random().toString(36).substr(2, 9),
        message: action.message,
        type: action.notificationType,
      };
      return {
        ...state,
        notifications: [...state.notifications, notification],
      };
    }

    case 'CLEAR_NOTIFICATION': {
      return {
        ...state,
        notifications: state.notifications.filter(n => n.id !== action.id),
      };
    }

    case 'TOGGLE_MINIMAP': {
      return { ...state, showMinimap: !state.showMinimap };
    }

    case 'TOGGLE_MENU': {
      return {
        ...state,
        showMenu: !state.showMenu || (action.tab !== undefined ? true : state.showMenu),
        activeMenuTab: action.tab || state.activeMenuTab,
      };
    }

    case 'TOGGLE_DEV_MODE': {
      return { ...state, devMode: !state.devMode };
    }

    case 'SET_DEV_MODE_IMMORTAL': {
      return { ...state, devModeImmortal: action.value };
    }

    default:
      return state;
  }
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  // Time progression
  useEffect(() => {
    if (state.screen === 'game' && !state.paused) {
      const interval = setInterval(() => {
        dispatch({ type: 'UPDATE_TIME', hours: 0.1 });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [state.screen, state.paused]);

  // Auto-clear notifications
  useEffect(() => {
    if (state.notifications.length > 0) {
      const timeout = setTimeout(() => {
        dispatch({ type: 'CLEAR_NOTIFICATION', id: state.notifications[0].id });
      }, 3000);
      return () => clearTimeout(timeout);
    }
  }, [state.notifications]);

  const actions = {
    createCharacter: (name: string) => dispatch({ type: 'CREATE_CHARACTER', name }),
    move: (delta: { x: number; y: number }) => dispatch({ type: 'MOVE', delta }),
    attackMonster: (monster: Monster) => dispatch({ type: 'ATTACK_MONSTER', monster }),
    teleportToBiome: (biomeId: string) => {
      dispatch({ type: 'DISCOVER_BIOME', biomeId });
      // Chama o engine para mover o player fisicamente para uma tile do bioma
      engineTeleportToBiome(biomeId);
    },
    equipItem: (item: Item) => dispatch({ type: 'EQUIP_ITEM', item }),
    equipMount: (mount: Mount | null) => {
      if (mount && mount.unlocked) {
        dispatch({ type: 'SET_ACTIVE_MOUNT', mountId: mount.id });
      }
    },
    equipPet: (pet: Pet | null) => {
      if (pet && pet.unlocked) {
        dispatch({ type: 'SET_ACTIVE_PET', petId: pet.id });
      }
    },
    equipTitle: (title: Title | null) => {
      if (title && title.unlocked) {
        dispatch({ type: 'SET_ACTIVE_TITLE', titleId: title.id });
      }
    },
    useItem: (item: Item) => dispatch({ type: 'USE_ITEM', item }),
    sellItem: (itemId: string) => {
      const item = ITEMS[itemId];
      if (item) {
        dispatch({ type: 'REMOVE_ITEM', itemId });
        dispatch({ type: 'GAIN_GOLD', amount: Math.floor(item.value * 0.5) });
      }
    },
    getMonsterById: (id: string) => MONSTERS.find(m => m.id === id),
    getActiveBiome: () => BIOMES[state.currentBiome] || BIOMES.verdant_hills,
    isDungeonDiscovered: (dungeonId: string) => {
      const dungeon = DUNGEONS.find(d => d.id === dungeonId);
      return dungeon?.discovered || state.character?.discoveredBiomes.includes(dungeon?.biome || '') || false;
    },
    isMonsterDiscovered: (monsterId: string) => {
      return state.character?.discoveredMonsters[monsterId] || false;
    },
  };

  return (
    <GameContext.Provider value={{ state, dispatch, actions }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
