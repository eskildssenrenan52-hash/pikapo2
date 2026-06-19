import React, { useState, useEffect, useCallback, useMemo, useRef, JSX } from 'react';
import { useGame } from '../../store/gameStore';
import { Monster, Biome, Dungeon, Item, Mount, Pet, Title, Position } from '../../types/game';
import { BIOMES, DUNGEONS, MONSTERS, ITEMS, MOUNTS, PETS, TITLES, FACTIONS, QUESTS } from '../../data/gameData';
import {
  X, Map, User, Sword, Shield, Package, Award, Compass, Star, Heart, Zap, Coins, ChevronRight, ChevronDown, Lock, Unlock, Search, Filter, Volume2, VolumeX, Eye, EyeOff, Settings, HelpCircle, MessageCircle, Send, XCircle, CheckCircle, AlertCircle, Minus, Plus, Globe, MapPin, Castle, TreePine, Mountain as MountainIcon, Cloud, Sun, Moon, CloudRain, CloudSnow, Winds, Layers, Grid3x3, Maximize2, Minimize2, Scroll, Crown, Trophy, Target, Users, ShoppingBag, Gift, Sparkles, Flame, AlertTriangle, Swords, Skull, Ghost, Eye as EyeIcon, Wand2
} from 'lucide-react';

const RARITY_COLORS: Record<string, string> = {
  common: 'text-gray-400 border-gray-500',
  uncommon: 'text-emerald-400 border-emerald-500',
  rare: 'text-blue-400 border-blue-500',
  epic: 'text-purple-400 border-purple-500',
  legendary: 'text-amber-400 border-amber-500',
  mythic: 'text-rose-400 border-rose-500',
};

const RARITY_BG: Record<string, string> = {
  common: 'from-gray-800/90 to-gray-900/90',
  uncommon: 'from-emerald-900/90 to-gray-900/90',
  rare: 'from-blue-900/90 to-gray-900/90',
  epic: 'from-purple-900/90 to-gray-900/90',
  legendary: 'from-amber-900/90 to-gray-900/90',
  mythic: 'from-rose-900/90 to-gray-900/90',
};

// Time of day helper
function getTimeColor(timeOfDay: number) {
  if (timeOfDay >= 6 && timeOfDay < 12) { // Morning
    return 'from-sky-400 via-blue-500 to-blue-700';
  } else if (timeOfDay >= 12 && timeOfDay < 17) { // Afternoon
    return 'from-blue-400 via-blue-600 to-blue-900';
  } else if (timeOfDay >= 17 && timeOfDay < 20) { // Sunset
    return 'from-orange-400 via-rose-500 to-purple-700';
  } else { // Night
    return 'from-indigo-900 via-slate-900 to-slate-950';
  }
}

// Weather component for game world
function WeatherOverlay({ weather }: { weather: string }) {
  switch (weather) {
    case 'rain':
      return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-0.5 h-4 bg-blue-300 animate-rain"
              style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random()}s` }}
            />
          ))}
        </div>
      );
    case 'snow':
      return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-50">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="absolute w-2 h-2 bg-white rounded-full animate-snow"
              style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 4}s` }} />
          ))}
        </div>
      );
    default:
      return null;
  }
}

// Minimap Component
function Minimap() {
  const { state, dispatch } = useGame();
  const biome = BIOMES[state.currentBiome];

  if (!state.showMinimap) return null;

  const biomeSize = { width: 800, height: 600 };
  const playerPos = state.position;
  const scale = 0.15;

  return (
    <div className="absolute top-4 left-4 bg-slate-900/95 backdrop-blur-sm rounded-lg border border-gray-700/50 p-2 shadow-xl z-40">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-xs text-gray-400 font-medium">{biome?.name || 'Unknown'}</h4>
        <button onClick={() => dispatch({ type: 'TOGGLE_MINIMAP' })} className="text-gray-500 hover:text-gray-300">
          <Minimize2 className="w-3 h-3" />
        </button>
      </div>

      <div className="relative w-40 h-28 bg-slate-800 rounded overflow-hidden border border-gray-600">
        {/* Minimap terrain */}
        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${biome?.color || '#4ade80'}30, ${biome?.color || '#4ade80'}10)` }} />

        {/* Player position */}
        <div
          className="absolute w-3 h-3 bg-white rounded-full border-2 border-amber-400 animate-pulse z-10"
          style={{
            left: `${50 + (playerPos.x / biomeSize.width) * 70}%`,
            top: `${50 + (playerPos.y / biomeSize.height) * 70}%`,
          }}
        />

        {/* Dungeon entrances */}
        {biome?.dungeons.map((dungeonId, i) => {
          const dungeon = DUNGEONS.find(d => d.id === dungeonId);
          const discovered = state.character?.discoveredBiomes.includes(biome?.id || '');
          return (
            <div
              key={dungeonId}
              className={`absolute text-xs cursor-pointer ${discovered ? 'opacity-100' : 'opacity-30'}`}
              style={{
                left: `${15 + i * 25}%`,
                top: `${20 + (i % 2) * 15}%`,
              }}
              title={discovered ? dungeon?.name : '???'}
            >
              <Castle className="w-3 h-3 text-red-400" />
            </div>
          );
        })}

        {/* Monsters (approximate positions) */}
        {state.currentEnemy && (
          <div className="absolute text-center" style={{ left: '70%', top: '60%' }}>
            <Skull className="w-3 h-3 text-red-500 animate-pulse" />
          </div>
        )}
      </div>
    </div>
  );
}

// Quest Tracker
function QuestTracker() {
  const { state } = useGame();

  return (
    <div className="absolute top-4 right-4 w-64 bg-slate-900/95 backdrop-blur-sm rounded-lg border border-gray-700/50 p-3 shadow-xl z-40">
      <h4 className="text-sm text-amber-400 font-semibold mb-2 flex items-center gap-2">
        <Scroll className="w-4 h-4" />
        Active Quests
      </h4>

      <div className="space-y-2 max-h-32 overflow-y-auto">
        <div className="bg-slate-800/50 rounded p-2 text-xs">
          <p className="text-gray-300">First Steps</p>
          <p className="text-gray-500">Defeat wild creatures: 0/3</p>
          <div className="h-1 bg-slate-700 rounded-full mt-1 overflow-hidden">
            <div className="h-full bg-amber-500 w-0" />
          </div>
        </div>
      </div>
    </div>
  );
}

// Main Menu System
function MainMenu() {
  const { state, dispatch } = useGame();
  const [activeTab, setActiveTab] = useState(state.activeMenuTab);
  const [searchQuery, setSearchQuery] = useState('');

  if (!state.showMenu) return null;

  const tabs: { id: string; name: string; icon: JSX.Element }[] = [
    { id: 'character', name: 'Character', icon: <User className="w-4 h-4" /> },
    { id: 'inventory', name: 'Inventory', icon: <Package className="w-4 h-4" /> },
    { id: 'equipment', name: 'Equipment', icon: <Shield className="w-4 h-4" /> },
    { id: 'skills', name: 'Skills', icon: <Sword className="w-4 h-4" /> },
    { id: 'mounts', name: 'Mounts', icon: <Compass className="w-4 h-4" /> },
    { id: 'pets', name: 'Pets', icon: <Heart className="w-4 h-4" /> },
    { id: 'bestiary', name: 'Bestiary', icon: <Wand2 className="w-4 h-4" /> },
    { id: 'dungeons', name: 'Dungeons', icon: <Castle className="w-4 h-4" /> },
    { id: 'world', name: 'World Map', icon: <Globe className="w-4 h-4" /> },
    { id: 'factions', name: 'Factions', icon: <Users className="w-4 h-4" /> },
    { id: 'titles', name: 'Titles', icon: <Crown className="w-4 h-4" /> },
    { id: 'achievements', name: 'Achievements', icon: <Trophy className="w-4 h-4" /> },
    { id: 'quests', name: 'Quests', icon: <Scroll className="w-4 h-4" /> },
    { id: 'shop', name: 'Shop', icon: <ShoppingBag className="w-4 h-4" /> },
  ];

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-xl w-full max-w-5xl h-[85vh] mx-4 border border-amber-500/20 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700/50 bg-slate-900/50">
          <h2 className="text-xl font-bold text-amber-400" style={{ fontFamily: "'Cinzel', serif" }}>Menu</h2>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="bg-slate-800 border border-gray-600 rounded pl-8 pr-3 py-1 text-sm text-gray-300 w-48 focus:border-amber-500 focus:outline-none"
              />
            </div>
            <button onClick={() => dispatch({ type: 'TOGGLE_MENU' })} className="text-gray-400 hover:text-red-400 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex overflow-x-auto border-b border-gray-700/50 bg-slate-900/30">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 text-sm whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'text-amber-400 border-b-2 border-amber-400 bg-amber-500/10'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-slate-800/50'
              }`}
            >
              {tab.icon}
              {tab.name}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4">
          {activeTab === 'character' && <CharacterPanel />}
          {activeTab === 'inventory' && <InventoryPanel searchQuery={searchQuery} />}
          {activeTab === 'equipment' && <EquipmentPanel />}
          {activeTab === 'mounts' && <MountsPanel />}
          {activeTab === 'pets' && <PetsPanel />}
          {activeTab === 'bestiary' && <BestiaryPanel />}
          {activeTab === 'dungeons' && <DungeonsPanel />}
          {activeTab === 'world' && <WorldMapPanel />}
          {activeTab === 'factions' && <FactionsPanel />}
          {activeTab === 'titles' && <TitlesPanel />}
          {activeTab === 'achievements' && <AchievementsPanel />}
          {activeTab === 'quests' && <QuestsPanel />}
        </div>
      </div>
    </div>
  );
}

// Character Panel
function CharacterPanel() {
  const { state } = useGame();
  const character = state.character;

  if (!character) return null;

  return (
    <div className="grid grid-cols-3 gap-4">
      {/* Left: Character Info */}
      <div className="col-span-1 space-y-4">
        <div className="bg-slate-800/50 rounded-xl p-4 border border-gray-700/30">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-3xl">
              ⚔️
            </div>
            <div>
              <h3 className="text-lg font-bold text-amber-400">{character.name}</h3>
              <p className="text-gray-400">Level {character.level} Adventurer</p>
              {character.activeTitle && (
                <p className="text-xs text-purple-400 mt-1">~{character.activeTitle.name}~</p>
              )}
            </div>
          </div>

          {/* XP Bar */}
          <div className="mb-4">
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>Experience</span>
              <span>{character.xp}/{character.xpToLevel}</span>
            </div>
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all" style={{ width: `${(character.xp / character.xpToLevel) * 100}%` }} />
            </div>
          </div>

          {/* Resources */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-red-500" />
              <div className="flex-1 h-3 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-red-500 to-red-400" style={{ width: `${(character.stats.health / character.stats.maxHealth) * 100}%` }} />
              </div>
              <span className="text-xs text-gray-400 w-20 text-right">{character.stats.health}/{character.stats.maxHealth}</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-blue-500" />
              <div className="flex-1 h-3 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-blue-400" style={{ width: `${(character.stats.mana / character.stats.maxMana) * 100}%` }} />
              </div>
              <span className="text-xs text-gray-400 w-20 text-right">{character.stats.mana}/{character.stats.maxMana}</span>
            </div>
          </div>
        </div>

        {/* Active Companions */}
        <div className="bg-slate-800/50 rounded-xl p-4 border border-gray-700/30">
          <h4 className="text-sm font-semibold text-gray-300 mb-2">Active Companions</h4>
          <div className="flex gap-3">
            {character.activeMount && (
              <div className="text-center">
                <div className="text-2xl">{character.activeMount.icon}</div>
                <p className="text-xs text-gray-400">{character.activeMount.name}</p>
              </div>
            )}
            {character.activePet && (
              <div className="text-center">
                <div className="text-2xl">{character.activePet.icon}</div>
                <p className="text-xs text-gray-400">{character.activePet.name}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Middle: Stats */}
      <div className="col-span-1 space-y-4">
        <div className="bg-slate-800/50 rounded-xl p-4 border border-gray-700/30">
          <h4 className="text-sm font-semibold text-gray-300 mb-3">Base Stats</h4>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-700/50 rounded-lg p-2">
              <p className="text-xs text-gray-400">Attack</p>
              <p className="text-lg font-bold text-red-400">{character.stats.attack}</p>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-2">
              <p className="text-xs text-gray-400">Defense</p>
              <p className="text-lg font-bold text-blue-400">{character.stats.defense}</p>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-2">
              <p className="text-xs text-gray-400">Speed</p>
              <p className="text-lg font-bold text-emerald-400">{character.stats.speed}</p>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-2">
              <p className="text-xs text-gray-400">Crit%</p>
              <p className="text-lg font-bold text-amber-400">{character.stats.critChance}%</p>
            </div>
            <div className="bg-slate-700/50 rounded-lg p-2 col-span-2">
              <p className="text-xs text-gray-400">Crit Damage</p>
              <p className="text-lg font-bold text-purple-400">{character.stats.critDamage}%</p>
            </div>
          </div>
        </div>

        {/* Currencies */}
        <div className="bg-slate-800/50 rounded-xl p-4 border border-gray-700/30">
          <h4 className="text-sm font-semibold text-gray-300 mb-3">Currencies</h4>
          <div className="flex items-center gap-2">
            <Coins className="w-5 h-5 text-amber-400" />
            <span className="text-lg font-bold text-amber-400">{character.gold.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Right: Progress Summary */}
      <div className="col-span-1 space-y-4">
        <div className="bg-slate-800/50 rounded-xl p-4 border border-gray-700/30">
          <h4 className="text-sm font-semibold text-gray-300 mb-3">Progress</h4>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Total Kills</span>
              <span className="text-gray-200">{character.totalKills.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Bosses Defeated</span>
              <span className="text-amber-400">{character.bossesDefeated}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Biomes Explored</span>
              <span className="text-emerald-400">{character.discoveredBiomes.length}/{Object.keys(BIOMES).length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Dungeons Cleared</span>
              <span className="text-purple-400">{character.completedDungeons.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Secrets Found</span>
              <span className="text-blue-400">{character.secretsFound}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Inventory Panel
function InventoryPanel({ searchQuery }: { searchQuery: string }) {
  const { state, dispatch, actions } = useGame();
  const character = state.character;
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);

  if (!character) return null;

  const filteredItems = character.inventory.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="grid grid-cols-4 gap-4">
      <div className="col-span-3 bg-slate-800/50 rounded-xl p-4 border border-gray-700/30">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-sm font-semibold text-gray-300">Items ({filteredItems.length})</h4>
        </div>

        {filteredItems.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No items found</p>
        ) : (
          <div className="grid grid-cols-6 gap-2 max-h-96 overflow-y-auto">
            {filteredItems.map((item, idx) => (
              <button
                key={`${item.id}-${idx}`}
                onClick={() => setSelectedItem(item)}
                className={`aspect-square rounded-lg bg-gradient-to-br ${RARITY_BG[item.rarity]} border ${RARITY_COLORS[item.rarity]} hover:scale-105 transition-transform p-2 flex flex-col items-center justify-center`}
              >
                <span className="text-2xl">{item.icon}</span>
                {item.quantity && item.quantity > 1 && (
                  <span className="absolute bottom-1 right-1 text-xs bg-black/50 px-1 rounded">{item.quantity}</span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Item Details */}
      <div className="col-span-1 bg-slate-800/50 rounded-xl p-4 border border-gray-700/30">
        {selectedItem ? (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{selectedItem.icon}</span>
              <div>
                <h5 className={`font-bold text-sm ${RARITY_COLORS[selectedItem.rarity]}`}>{selectedItem.name}</h5>
                <p className="text-xs text-gray-400 capitalize">{selectedItem.type} • Lv.{selectedItem.level}</p>
              </div>
            </div>

            <p className="text-xs text-gray-400">{selectedItem.description}</p>

            {selectedItem.stats && (
              <div className="space-y-1">
                <h6 className="text-xs text-gray-300 font-medium">Stats:</h6>
                {Object.entries(selectedItem.stats).map(([stat, value]) => (
                  <p key={stat} className="text-xs text-emerald-400">+{value} {stat}</p>
                ))}
              </div>
            )}

            <div className="pt-2 border-t border-gray-700/50 space-y-2">
              <button
                onClick={() => {
                  actions.useItem(selectedItem);
                  setSelectedItem(null);
                }}
                disabled={selectedItem.type !== 'consumable'}
                className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-gray-700 disabled:cursor-not-allowed text-white text-xs py-2 rounded transition-colors"
              >
                Use
              </button>
              <button
                onClick={() => {
                  if (selectedItem.type === 'weapon' || selectedItem.type === 'armor' || selectedItem.type === 'accessory') {
                    actions.equipItem(selectedItem);
                    setSelectedItem(null);
                  }
                }}
                disabled={selectedItem.type !== 'weapon' && selectedItem.type !== 'armor' && selectedItem.type !== 'accessory'}
                className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 disabled:cursor-not-allowed text-white text-xs py-2 rounded transition-colors"
              >
                Equip
              </button>
            </div>
          </div>
        ) : (
          <p className="text-gray-500 text-center text-sm py-8">Select an item</p>
        )}
      </div>
    </div>
  );
}

// Equipment Panel
function EquipmentPanel() {
  const { state, actions } = useGame();
  const character = state.character;

  if (!character) return null;

  const slots: { key: keyof typeof character.equipment; name: string }[] = [
    { key: 'helmet', name: 'Helmet' },
    { key: 'chest', name: 'Chest' },
    { key: 'legs', name: 'Legs' },
    { key: 'boots', name: 'Boots' },
    { key: 'weapon', name: 'Weapon' },
    { key: 'ring1', name: 'Ring' },
    { key: 'ring2', name: 'Ring' },
    { key: 'amulet', name: 'Amulet' },
  ];

  return (
    <div className="grid grid-cols-3 gap-4">
      {/* Character Visual */}
      <div className="bg-slate-800/50 rounded-xl p-6 border border-gray-700/30 flex flex-col items-center justify-center">
        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 border-4 border-amber-500/30 flex items-center justify-center text-6xl mb-4">
          🧙
        </div>
        <h4 className="text-lg font-bold text-amber-400">{character.name}</h4>
        <p className="text-gray-400">Level {character.level}</p>

        {/* Power rating */}
        <div className="mt-4 text-center">
          <p className="text-xs text-gray-500">Power Rating</p>
          <p className="text-2xl font-bold text-amber-400">{character.stats.attack + character.stats.defense}</p>
        </div>
      </div>

      {/* Equipment Slots */}
      <div className="bg-slate-800/50 rounded-xl p-4 border border-gray-700/30 col-span-2">
        <h4 className="text-sm font-semibold text-gray-300 mb-4">Equipped Items</h4>
        <div className="grid grid-cols-4 gap-3">
          {slots.map(slot => {
            const item = character.equipment[slot.key];
            return (
              <div
                key={slot.key}
                className={`aspect-square rounded-lg bg-gradient-to-br ${item ? RARITY_BG[item.rarity] : 'from-slate-700 to-slate-800'} border ${item ? RARITY_COLORS[item.rarity] : 'border-gray-600'} p-3 flex flex-col items-center justify-center cursor-pointer hover:scale-105 transition-transform`}
              >
                {item ? (
                  <>
                    <span className="text-2xl">{item.icon}</span>
                    <p className="text-xs text-gray-300 mt-1 truncate w-full text-center">{item.name}</p>
                  </>
                ) : (
                  <>
                    <span className="text-gray-600 text-2xl">+</span>
                    <p className="text-xs text-gray-500 mt-1">{slot.name}</p>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// Mounts Panel
function MountsPanel() {
  const { state, actions } = useGame();
  const [activeType, setActiveType] = useState<'all' | 'terrestrial' | 'aquatic' | 'flying' | 'legendary'>('all');

  const filteredMounts = MOUNTS.filter(m =>
    activeType === 'all' || m.type === activeType
  );

  return (
    <div className="space-y-4">
      {/* Type Filters */}
      <div className="flex gap-2 flex-wrap">
        {['all', 'terrestrial', 'aquatic', 'flying', 'legendary'].map(type => (
          <button
            key={type}
            onClick={() => setActiveType(type as typeof activeType)}
            className={`px-3 py-1 rounded text-sm transition-colors ${activeType === type ? 'bg-amber-600 text-white' : 'bg-slate-700 text-gray-300 hover:bg-slate-600'}`}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>

      {/* Mounts Grid */}
      <div className="grid grid-cols-4 gap-3 max-h-96 overflow-y-auto">
        {filteredMounts.map(mount => {
          const isUnlocked = state.character?.unlockedMounts.includes(mount.id) || mount.unlocked;
          const isActive = state.character?.activeMount?.id === mount.id;

          return (
            <div
              key={mount.id}
              className={`rounded-lg bg-gradient-to-br ${RARITY_BG[mount.rarity]} border ${RARITY_COLORS[mount.rarity]} p-3 ${isUnlocked ? 'cursor-pointer hover:scale-105' : 'opacity-50'} transition-transform`}
            >
              <div className="text-center">
                <span className={`text-3xl ${!isUnlocked ? 'grayscale' : ''}`}>{mount.icon}</span>
                <h5 className={`text-sm font-semibold mt-2 ${RARITY_COLORS[mount.rarity].split(' ')[0]}`}>{mount.name}</h5>

                {isUnlocked ? (
                  isActive ? (
                    <span className="text-xs text-amber-400">Active</span>
                  ) : (
                    <button
                      onClick={() => actions.equipMount(mount)}
                      className="text-xs text-emerald-400 hover:underline"
                    >
                      Select
                    </button>
                  )
                ) : (
                  <span className="text-xs text-gray-500">🔒 {mount.source}</span>
                )}
              </div>

              <div className="mt-2 text-xs text-gray-400 space-y-0.5">
                <p>Speed: x{mount.speed}</p>
                {mount.abilities[0] && <p className="text-emerald-400">{mount.abilities[0]}</p>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Pets Panel
function PetsPanel() {
  const { state, actions } = useGame();

  return (
    <div className="grid grid-cols-5 gap-3 max-h-96 overflow-y-auto">
      {PETS.map(pet => {
        const isUnlocked = state.character?.unlockedPets.includes(pet.id) || pet.unlocked;
        const isActive = state.character?.activePet?.id === pet.id;

        return (
          <div
            key={pet.id}
            className={`rounded-lg bg-gradient-to-br ${RARITY_BG[pet.rarity]} border ${RARITY_COLORS[pet.rarity]} p-3 ${isUnlocked ? 'cursor-pointer hover:scale-105' : 'opacity-50'} transition-transform`}
          >
            <div className="text-center">
              <span className={`text-3xl ${!isUnlocked ? 'grayscale' : ''}`}>{pet.icon}</span>
              <h5 className={`text-sm font-semibold mt-2 ${RARITY_COLORS[pet.rarity].split(' ')[0]}`}>{pet.name}</h5>

              {isUnlocked ? (
                isActive ? (
                  <span className="text-xs text-amber-400">Active</span>
                ) : (
                  <button onClick={() => actions.equipPet(pet)} className="text-xs text-emerald-400 hover:underline">
                    Select
                  </button>
                )
              ) : (
                <p className="text-xs text-gray-500">Locked</p>
              )}
            </div>

            {pet.passive && (
              <p className="text-xs text-gray-400 mt-2 text-center">
                +{pet.passive.value}% {pet.passive.type}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

// Bestiary Panel
function BestiaryPanel() {
  const { state } = useGame();

  const groupedMonsters = MONSTERS.reduce((acc, monster) => {
    if (!acc[monster.biome]) acc[monster.biome] = [];
    acc[monster.biome].push(monster);
    return acc;
  }, {} as Record<string, Monster[]>);

  return (
    <div className="space-y-4 max-h-96 overflow-y-auto">
      {Object.entries(groupedMonsters).map(([biomeId, monsters]) => {
        const biome = BIOMES[biomeId];
        const discoveredMonsters = monsters.filter(m => state.character?.discoveredMonsters[m.id]);

        return biome ? (
          <div key={biomeId} className="bg-slate-800/50 rounded-lg p-3 border border-gray-700/30">
            <div className="flex items-center justify-between mb-2">
              <h5 className="text-sm font-semibold text-gray-300">{biome.name}</h5>
              <span className="text-xs text-gray-500">{discoveredMonsters.length}/{monsters.length}</span>
            </div>

            <div className="grid grid-cols-6 gap-2">
              {monsters.map(monster => {
                const discovered = state.character?.discoveredMonsters[monster.id];
                const kills = state.character?.killedMonsters[monster.id] || 0;

                return (
                  <div
                    key={monster.id}
                    className={`aspect-square rounded ${monster.type === 'boss' || monster.type === 'worldboss' ? 'bg-red-900/30' : 'bg-slate-700/30'} p-2 flex flex-col items-center justify-center ${discovered ? '' : 'opacity-30'}`}
                  >
                    <span className="text-xl">{discovered ? monster.icon : '❓'}</span>
                    <p className="text-xs text-gray-400 mt-1 truncate w-full text-center">
                      {discovered ? monster.name : '???'}
                    </p>
                    {discovered && (
                      <p className="text-xs text-gray-600">x{kills}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ) : null;
      })}
    </div>
  );
}

// Dungeons Panel
function DungeonsPanel() {
  const { state, actions, dispatch } = useGame();

  const groupedDungeons = DUNGEONS.reduce((acc, dungeon) => {
    if (!acc[dungeon.biome]) acc[dungeon.biome] = [];
    acc[dungeon.biome].push(dungeon);
    return acc;
  }, {} as Record<string, Dungeon[]>);

  return (
    <div className="grid grid-cols-3 gap-4 max-h-96 overflow-y-auto">
      {DUNGEONS.map(dungeon => {
        const biome = BIOMES[dungeon.biome];
        const discovered = state.character?.discoveredBiomes.includes(dungeon.biome);

        return (
          <div
            key={dungeon.id}
            className={`rounded-lg bg-gradient-to-br ${discovered ? 'from-slate-800 to-slate-900' : 'from-gray-800 to-gray-900'} border ${discovered ? 'border-amber-500/30' : 'border-gray-700/30'} p-4 ${discovered ? 'cursor-pointer hover:scale-[1.02]' : ''} transition-transform`}
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">{discovered ? dungeon.icon : '❓'}</span>
              <div>
                <h5 className={discovered ? 'text-amber-400 font-semibold' : 'text-gray-500'}>{discovered ? dungeon.name : '??? Dungeon'}</h5>
                <p className="text-xs text-gray-500">Lv.{dungeon.level} • {dungeon.floors} floors</p>
              </div>
            </div>

            {discovered ? (
              <div className="space-y-2">
                <p className="text-xs text-gray-400">{dungeon.description}</p>
                <p className="text-xs text-gray-400">Boss: <span className="text-red-400">{dungeon.boss}</span></p>
                <p className="text-xs text-gray-400">Location: <span className="text-emerald-400">{biome?.name}</span></p>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-gray-500">{dungeon.completed}/{dungeon.floors} cleared</span>
                  <button
                    onClick={() => actions.teleportToBiome(dungeon.biome)}
                    className="bg-amber-600 hover:bg-amber-500 text-white text-xs px-3 py-1 rounded"
                  >
                    Enter
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-xs text-gray-500 italic">Discover the {biome?.name} first</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

// World Map Panel - Huge detailed map
function WorldMapPanel() {
  const { state, actions, dispatch } = useGame();
  const [selectedBiome, setSelectedBiome] = useState<Biome | null>(null);
  const [hoveredBiome, setHoveredBiome] = useState<Biome | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [activeLayer, setActiveLayer] = useState<'all' | 'monsters' | 'dungeons' | 'resources'>('all');
  const mapRef = useRef<HTMLDivElement>(null);

  // Biome positions on the world map (arranged like continents)
  const biomePositions: Record<string, { x: number; y: number; size: number }> = {
    // Central continent - Lower area
    verdant_hills: { x: 38, y: 55, size: 100 },
    emerald_forest: { x: 25, y: 50, size: 90 },
    crystal_forest: { x: 18, y: 35, size: 85 },
    // Eastern continent
    scorched_desert: { x: 58, y: 60, size: 95 },
    obsidian_desert: { x: 72, y: 70, size: 80 },
    tropical_archipelago: { x: 78, y: 45, size: 85 },
    // Northern landmass
    frozen_plains: { x: 45, y: 20, size: 90 },
    corrupted_swamp: { x: 52, y: 45, size: 75 },
    ancestral_jungle: { x: 32, y: 70, size: 85 },
    // Extreme areas
    volcanic_realm: { x: 60, y: 85, size: 75 },
    dragon_valley: { x: 85, y: 55, size: 70 },
    celestial_realm: { x: 48, y: 8, size: 65 },
    shadow_abyss: { x: 88, y: 88, size: 60 },
    // New expansion biomes
    nebula_highlands: { x: 12, y: 12, size: 90 },
    eternal_glacier: { x: 65, y: 25, size: 85 },
    abyssal_depths: { x: 8, y: 75, size: 80 },
    machine_wasteland: { x: 75, y: 95, size: 90 },
    dream_realm: { x: 42, y: 38, size: 95 },
  };

  // Connection paths between biomes - expanded network
  const connections = [
    { from: 'verdant_hills', to: 'emerald_forest' },
    { from: 'verdant_hills', to: 'scorched_desert' },
    { from: 'emerald_forest', to: 'crystal_forest' },
    { from: 'emerald_forest', to: 'frozen_plains' },
    { from: 'scorched_desert', to: 'obsidian_desert' },
    { from: 'scorched_desert', to: 'tropical_archipelago' },
    { from: 'crystal_forest', to: 'celestial_realm' },
    { from: 'frozen_plains', to: 'celestial_realm' },
    { from: 'corrupted_swamp', to: 'volcanic_realm' },
    { from: 'corrupted_swamp', to: 'ancestral_jungle' },
    { from: 'tropical_archipelago', to: 'dragon_valley' },
    { from: 'dragon_valley', to: 'shadow_abyss' },
    { from: 'volcanic_realm', to: 'shadow_abyss' },
    { from: 'ancestral_jungle', to: 'dragon_valley' },
    { from: 'obsidian_desert', to: 'volcanic_realm' },
    // New biome connections
    { from: 'celestial_realm', to: 'nebula_highlands' },
    { from: 'nebula_highlands', to: 'eternal_glacier' },
    { from: 'eternal_glacier', to: 'frozen_plains' },
    { from: 'tropical_archipelago', to: 'abyssal_depths' },
    { from: 'abyssal_depths', to: 'emerald_forest' },
    { from: 'shadow_abyss', to: 'machine_wasteland' },
    { from: 'machine_wasteland', to: 'volcanic_realm' },
    { from: 'dream_realm', to: 'corrupted_swamp' },
    { from: 'dream_realm', to: 'crystal_forest' },
    { from: 'dream_realm', to: 'ancestral_jungle' },
    { from: 'eternal_glacier', to: 'dream_realm' },
  ];

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Generate terrain pattern for biome
  const getTerrainPattern = (biomeId: string) => {
    const elements: JSX.Element[] = [];
    const count = Math.floor(Math.random() * 15) + 10;

    const terrainIcons: Record<string, string[]> = {
      forest: ['🌲', '🌳', '🌿', '🍃'],
      desert: ['🏜️', '🌵', '🌵', '☀️'],
      frozen: ['❄️', '🏔️', '🧊', '☃️'],
      swamp: ['🌿', '🍄', '🐸', '💀'],
      volcanic: ['🌋', '🔥', '💨', '☄️'],
      dragon: ['🐉', '💎', '🔥', '🦴'],
      celestial: ['⭐', '☁️', '✨', '🌟'],
      abyss: ['👁️', '🌑', '🌀', '🌑'],
      tropical: ['🌴', '🏝️', '🌊', '🥥'],
      hills: ['🌾', '🌻', '⛰️', '🐑'],
      jungle: ['🌴', '🦜', '🐆', '🌺'],
      crystal: ['💎', '✨', '🔮', '💠'],
      nebula: ['🌌', '⭐', '💫', '🌟'],
      eternal: ['🧊', '❄️', '⏰', '🏔️'],
      abyssal: ['🦑', '🦈', '🐙', '🐋'],
      machine: ['⚙️', '🤖', '🔋', '💻'],
      dream: ['💭', '🌙', '✨', '🌈'],
      shadow: ['🌑', '👤', '👁️', '🌀'],
    };

    const icons = terrainIcons[biomeId] || ['❓', '❔'];

    for (let i = 0; i < count; i++) {
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const size = Math.random() * 20 + 5;
      const icon = icons[Math.floor(Math.random() * icons.length)];
      elements.push(
        <div
          key={`terrain-${biomeId}-${i}`}
          className="absolute opacity-30"
          style={{ left: `${x}%`, top: `${y}%`, fontSize: `${size}px` }}
        >
          {icon}
        </div>
      );
    }
    return elements;
  };

  return (
    <div className="space-y-4">
      {/* Map Controls */}
      <div className="flex items-center justify-between bg-slate-800/50 rounded-lg p-2 border border-gray-700/30">
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400">Layers:</span>
          {(['all', 'monsters', 'dungeons', 'resources'] as const).map(layer => (
            <button
              key={layer}
              onClick={() => setActiveLayer(layer)}
              className={`px-3 py-1 text-xs rounded transition-colors ${
                activeLayer === layer ? 'bg-amber-600 text-white' : 'bg-slate-700 text-gray-400 hover:bg-slate-600'
              }`}
            >
              {layer.charAt(0).toUpperCase() + layer.slice(1)}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setZoom(z => Math.max(0.5, z - 0.25))} className="bg-slate-700 hover:bg-slate-600 p-1 rounded text-gray-300">
            <Minus className="w-4 h-4" />
          </button>
          <span className="text-xs text-gray-400 w-12 text-center">{Math.round(zoom * 100)}%</span>
          <button onClick={() => setZoom(z => Math.min(3, z + 0.25))} className="bg-slate-700 hover:bg-slate-600 p-1 rounded text-gray-300">
            <Plus className="w-4 h-4" />
          </button>
          <button onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }} className="bg-slate-700 hover:bg-slate-600 px-2 py-1 rounded text-xs text-gray-300">
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {/* Main Map Area */}
        <div className="col-span-3 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-xl border border-gray-700/30 overflow-hidden relative">
          <div
            ref={mapRef}
            className="relative w-full h-[500px] cursor-grab active:cursor-grabbing overflow-hidden"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {/* Ocean background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-slate-900 to-cyan-950">
              {/* Animated waves */}
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="absolute text-blue-500/20 animate-pulse"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 3}s`
                  }}
                >
                  〰️
                </div>
              ))}
            </div>

            {/* Pannable and zoomable map content */}
            <div
              className="absolute inset-0"
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                transformOrigin: 'center center',
                transition: isDragging ? 'none' : 'transform 0.1s ease-out'
              }}
            >
              {/* Connection lines between biomes */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 5 }}>
                {connections.map((conn, i) => {
                  const from = biomePositions[conn.from];
                  const to = biomePositions[conn.to];
                  if (!from || !to) return null;
                  const fromDiscovered = state.character?.discoveredBiomes.includes(conn.from);
                  const toDiscovered = state.character?.discoveredBiomes.includes(conn.to);
                  const discovered = fromDiscovered && toDiscovered;

                  return (
                    <g key={i}>
                      <line
                        x1={`${from.x}%`}
                        y1={`${from.y}%`}
                        x2={`${to.x}%`}
                        y2={`${to.y}%`}
                        stroke={discovered ? 'rgba(251, 191, 36, 0.4)' : 'rgba(71, 85, 105, 0.3)'}
                        strokeWidth={discovered ? 3 : 2}
                        strokeDasharray={discovered ? 'none' : '5,5'}
                      />
                      {discovered && (
                        <line
                          x1={`${from.x}%`}
                          y1={`${from.y}%`}
                          x2={`${to.x}%`}
                          y2={`${to.y}%`}
                          stroke="rgba(251, 191, 36, 0.1)"
                          strokeWidth={8}
                        />
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Biome regions */}
              {Object.values(BIOMES).map(biome => {
                const pos = biomePositions[biome.id];
                if (!pos) return null;
                const discovered = state.character?.discoveredBiomes.includes(biome.id);
                const isCurrent = state.currentBiome === biome.id;
                const isHovered = hoveredBiome?.id === biome.id;
                const isAdjacent = connections.some(c =>
                  (c.from === biome.id && state.character?.discoveredBiomes.includes(c.to)) ||
                  (c.to === biome.id && state.character?.discoveredBiomes.includes(c.from))
                );

                // Get monsters in this biome
                const biomeMonsters = MONSTERS.filter(m => m.biome === biome.id);
                const biomeDungeons = DUNGEONS.filter(d => d.biome === biome.id);

                return (
                  <div
                    key={biome.id}
                    className="absolute cursor-pointer group"
                    style={{
                      left: `${pos.x}%`,
                      top: `${pos.y}%`,
                      width: `${pos.size}px`,
                      height: `${pos.size}px`,
                      transform: 'translate(-50%, -50%)',
                      zIndex: isHovered || isCurrent ? 20 : 10,
                    }}
                    onMouseEnter={() => setHoveredBiome(biome)}
                    onMouseLeave={() => setHoveredBiome(null)}
                    onClick={() => setSelectedBiome(biome)}
                  >
                    {/* Biome glow effect */}
                    {isCurrent && (
                      <div
                        className="absolute inset-0 rounded-full animate-pulse"
                        style={{
                          background: `radial-gradient(circle, ${biome.color}40 0%, transparent 70%)`,
                          transform: 'scale(1.5)',
                        }}
                      />
                    )}

                    {/* Biome region */}
                    <div
                      className={`relative w-full h-full rounded-xl border-2 transition-all duration-300 overflow-hidden ${
                        isCurrent
                          ? 'border-amber-400 shadow-lg shadow-amber-500/50 scale-110'
                          : discovered
                            ? isHovered
                              ? 'border-white scale-105 shadow-xl'
                              : 'border-gray-500 hover:border-gray-400'
                            : isAdjacent
                              ? 'border-gray-600 opacity-70'
                              : 'border-gray-700 opacity-40'
                      }`}
                      style={{
                        background: discovered
                          ? `radial-gradient(ellipse at center, ${biome.color}30 0%, ${biome.color}10 50%, transparent 100%)`
                          : 'linear-gradient(135deg, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.9))',
                      }}
                    >
                      {/* Terrain decoration */}
                      {discovered && (
                        <div className="absolute inset-0 opacity-30">
                          {getTerrainPattern(biome.id)}
                        </div>
                      )}

                      {/* Center icon */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span
                          className={`text-3xl transition-transform ${isHovered ? 'scale-125' : ''} ${!discovered ? 'grayscale opacity-50' : ''}`}
                          style={{ fontSize: `${pos.size * 0.35}px` }}
                        >
                          {discovered ? biome.icon : '❓'}
                        </span>
                      </div>

                      {/* Layer indicators */}
                      {discovered && activeLayer === 'monsters' && biomeMonsters.length > 0 && (
                        <div className="absolute top-1 right-1 flex gap-0.5">
                          {biomeMonsters.slice(0, 3).map((m, i) => (
                            <span key={i} className="text-xs">{m.type === 'boss' ? '💀' : m.type === 'elite' ? '⚠️' : '👹'}</span>
                          ))}
                          {biomeMonsters.length > 3 && (
                            <span className="text-[8px] text-gray-400">+{biomeMonsters.length - 3}</span>
                          )}
                        </div>
                      )}

                      {discovered && activeLayer === 'dungeons' && biomeDungeons.length > 0 && (
                        <div className="absolute top-1 right-1">
                          <Castle className="w-4 h-4 text-red-400" />
                        </div>
                      )}

                      {/* Player marker if current */}
                      {isCurrent && (
                        <div className="absolute -top-2 -right-2 bg-amber-500 rounded-full p-1 animate-bounce shadow-lg">
                          <MapPin className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </div>

                    {/* Hover tooltip */}
                    {isHovered && (
                      <div
                        className="absolute -top-20 left-1/2 -translate-x-1/2 bg-slate-900/95 backdrop-blur-md rounded-lg p-3 border border-gray-600 shadow-2xl min-w-[200px]"
                        style={{ zIndex: 100 }}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-2xl">{biome.icon}</span>
                          <div>
                            <h4 className="text-sm font-bold text-amber-400">{biome.name}</h4>
                            <p className="text-xs text-gray-500">Lv.{biome.levelRange[0]}-{biome.levelRange[1]}</p>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          <div className="bg-slate-800 rounded p-1 text-center">
                            <Skull className="w-3 h-3 mx-auto text-red-400" />
                            <span className="text-gray-400">{biomeMonsters.length}</span>
                          </div>
                          <div className="bg-slate-800 rounded p-1 text-center">
                            <Castle className="w-3 h-3 mx-auto text-purple-400" />
                            <span className="text-gray-400">{biomeDungeons.length}</span>
                          </div>
                          <div className="bg-slate-800 rounded p-1 text-center">
                            <Gift className="w-3 h-3 mx-auto text-amber-400" />
                            <span className="text-gray-400">{biome.secrets}</span>
                          </div>
                        </div>
                        {discovered && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              actions.teleportToBiome(biome.id);
                            }}
                            className="w-full mt-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs py-1.5 rounded transition-colors"
                          >
                            Teleport
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Compass */}
              <div className="absolute top-4 left-4 w-12 h-12 bg-slate-900/80 rounded-full border border-gray-600 flex items-center justify-center shadow-xl">
                <div className="text-yellow-400 text-xl">🧭</div>
              </div>

              {/* Scale indicator */}
              <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-slate-900/80 px-2 py-1 rounded border border-gray-600">
                <div className="w-16 h-1 bg-gray-400 rounded" />
                <span className="text-xs text-gray-400">100km</span>
              </div>
            </div>
          </div>
        </div>

        {/* Selected Biome Details Panel */}
        <div className="col-span-1 space-y-3">
          {/* Selected Biome Info */}
          <div className="bg-slate-800/50 rounded-xl p-4 border border-gray-700/30">
            {selectedBiome ? (
              <div className="space-y-4">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 border-2 border-amber-500/30 mb-2">
                    <span className="text-4xl">{selectedBiome.icon}</span>
                  </div>
                  <h4 className="text-lg font-bold text-amber-400">{selectedBiome.name}</h4>
                  <div className="flex items-center justify-center gap-2 mt-1">
                    <span className="text-xs bg-slate-700 px-2 py-0.5 rounded text-gray-400">
                      Lv.{selectedBiome.levelRange[0]}-{selectedBiome.levelRange[1]}
                    </span>
                    {state.character?.discoveredBiomes.includes(selectedBiome.id) && (
                      <span className="text-xs bg-emerald-600/20 px-2 py-0.5 rounded text-emerald-400">
                        Discovered
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-sm text-gray-400 leading-relaxed">{selectedBiome.description}</p>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-slate-700/50 rounded-lg p-2 text-center">
                    <Cloud className="w-4 h-4 mx-auto text-blue-400 mb-1" />
                    <p className="text-xs text-gray-400 capitalize">{selectedBiome.weather.join(', ')}</p>
                  </div>
                  <div className="bg-slate-700/50 rounded-lg p-2 text-center">
                    <Skull className="w-4 h-4 mx-auto text-red-400 mb-1" />
                    <p className="text-xs text-gray-400">
                      {MONSTERS.filter(m => m.biome === selectedBiome.id).length} monsters
                    </p>
                  </div>
                  <div className="bg-slate-700/50 rounded-lg p-2 text-center">
                    <Castle className="w-4 h-4 mx-auto text-purple-400 mb-1" />
                    <p className="text-xs text-gray-400">
                      {DUNGEONS.filter(d => d.biome === selectedBiome.id).length} dungeons
                    </p>
                  </div>
                  <div className="bg-slate-700/50 rounded-lg p-2 text-center">
                    <Gift className="w-4 h-4 mx-auto text-amber-400 mb-1" />
                    <p className="text-xs text-gray-400">{selectedBiome.secrets} secrets</p>
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h5 className="text-xs font-medium text-gray-300 mb-2">Features</h5>
                  <div className="flex flex-wrap gap-1">
                    {selectedBiome.features.map((feature, i) => (
                      <span key={i} className="text-[10px] bg-slate-700/30 px-2 py-0.5 rounded text-gray-400">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Monsters list */}
                {MONSTERS.filter(m => m.biome === selectedBiome.id).length > 0 && (
                  <div>
                    <h5 className="text-xs font-medium text-gray-300 mb-2">Monsters</h5>
                    <div className="max-h-24 overflow-y-auto space-y-1">
                      {MONSTERS.filter(m => m.biome === selectedBiome.id).map(monster => {
                        const discovered = state.character?.discoveredMonsters[monster.id];
                        return (
                          <div key={monster.id} className="flex items-center gap-2 text-xs bg-slate-700/30 rounded px-2 py-1">
                            <span>{discovered ? monster.icon : '❓'}</span>
                            <span className={discovered ? 'text-gray-300' : 'text-gray-500'}>
                              {discovered ? monster.name : '???'}
                            </span>
                            <span className="ml-auto text-gray-500">Lv.{monster.level}</span>
                            {monster.type === 'boss' && <Crown className="w-3 h-3 text-amber-400" />}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Teleport button */}
                {state.character?.discoveredBiomes.includes(selectedBiome.id) ? (
                  <button
                    onClick={() => {
                      actions.teleportToBiome(selectedBiome.id);
                      dispatch({ type: 'ADD_NOTIFICATION', message: `Teleported to ${selectedBiome.name}!`, notificationType: 'success' });
                    }}
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-2.5 rounded-lg transition-all shadow-lg hover:shadow-emerald-500/25"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <Globe className="w-4 h-4" />
                      Teleport to {selectedBiome.name}
                    </div>
                  </button>
                ) : (
                  <div className="w-full bg-slate-700/50 text-gray-500 text-sm py-2.5 rounded-lg text-center">
                    <Lock className="w-4 h-4 mx-auto mb-1" />
                    Discover via exploration
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8">
                <Globe className="w-12 h-12 mx-auto text-gray-600 mb-3" />
                <p className="text-gray-400 text-sm">Select a biome on the map</p>
                <p className="text-gray-600 text-xs mt-1">Click on any region for details</p>
              </div>
            )}
          </div>

          {/* Legend */}
          <div className="bg-slate-800/50 rounded-xl p-3 border border-gray-700/30">
            <h5 className="text-xs font-medium text-gray-300 mb-2">Legend</h5>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs">
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="text-gray-400">Current Location</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-3 h-3 rounded border-2 border-white" />
                <span className="text-gray-400">Discovered Region</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-3 h-3 rounded border border-gray-600 opacity-50" />
                <span className="text-gray-400">Undiscovered</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-8 h-0.5 bg-amber-500" />
                <span className="text-gray-400">Travel Route</span>
              </div>
            </div>
          </div>

          {/* World Stats */}
          <div className="bg-slate-800/50 rounded-xl p-3 border border-gray-700/30">
            <h5 className="text-xs font-medium text-gray-300 mb-2">World Progress</h5>
            <div className="space-y-2">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-400">Biomes Discovered</span>
                  <span className="text-amber-400">{state.character?.discoveredBiomes.length || 0}/{Object.keys(BIOMES).length}</span>
                </div>
                <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all"
                    style={{ width: `${((state.character?.discoveredBiomes.length || 0) / Object.keys(BIOMES).length) * 100}%` }}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-slate-700/30 rounded p-2 text-center">
                  <p className="text-lg font-bold text-purple-400">{DUNGEONS.length}</p>
                  <p className="text-gray-500">Dungeons</p>
                </div>
                <div className="bg-slate-700/30 rounded p-2 text-center">
                  <p className="text-lg font-bold text-red-400">{MONSTERS.length}</p>
                  <p className="text-gray-500">Monsters</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Factions Panel
function FactionsPanel() {
  const { state } = useGame();

  return (
    <div className="grid grid-cols-2 gap-4 max-h-96 overflow-y-auto">
      {FACTIONS.map(faction => {
        const reputation = state.character?.factionReputation[faction.id] || 0;
        const level = reputation < 0 ? 'Hostile' :
                      reputation < 500 ? 'Unfriendly' :
                      reputation < 1000 ? 'Neutral' :
                      reputation < 5000 ? 'Friendly' :
                      reputation < 10000 ? 'Honored' :
                      'Revered';

        return (
          <div
            key={faction.id}
            className="rounded-lg bg-gradient-to-br from-slate-800 to-slate-900 border border-gray-700/30 p-4"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl" style={{ color: faction.color }}>{faction.icon}</span>
              <div>
                <h5 className="font-semibold" style={{ color: faction.color }}>{faction.name}</h5>
                <p className="text-xs text-gray-500">{level}</p>
              </div>
            </div>

            <p className="text-xs text-gray-400 mb-3">{faction.description}</p>

            <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full transition-all"
                style={{
                  width: `${Math.min(100, (Math.abs(reputation) / 10000) * 100)}%`,
                  backgroundColor: faction.color
                }}
              />
            </div>

            <p className="text-xs text-gray-500 mt-1 text-right">{reputation.toLocaleString()}/10,000</p>
          </div>
        );
      })}
    </div>
  );
}

// Titles Panel
function TitlesPanel() {
  const { state, actions } = useGame();

  const categories = ['exploration', 'combat', 'collection', 'achievements'];
  const titlesByCategory = categories.reduce((acc, cat) => {
    acc[cat] = TITLES.filter(t => t.progress && t.progress.required > 0); // Simplified
    return acc;
  }, {} as Record<string, Title[]>);

  return (
    <div className="grid grid-cols-4 gap-3 max-h-96 overflow-y-auto">
      {TITLES.map(title => {
        const isActive = state.character?.activeTitle?.id === title.id;

        return (
          <div
            key={title.id}
            className={`rounded-lg bg-gradient-to-br ${RARITY_BG[title.rarity]} border ${RARITY_COLORS[title.rarity]} p-3 cursor-pointer hover:scale-105 transition-transform`}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{title.icon}</span>
              <h5 className={`text-sm font-semibold ${RARITY_COLORS[title.rarity].split(' ')[0]}`}>{title.name}</h5>
            </div>

            <p className="text-xs text-gray-400 mb-2">{title.description}</p>

            {title.bonus && (
              <p className="text-xs text-emerald-400">+{title.bonus.value}% {title.bonus.type}</p>
            )}

            <button
              onClick={() => actions.equipTitle(title)}
              disabled={isActive}
              className={`w-full text-xs py-1 rounded mt-2 ${isActive ? 'bg-amber-600 text-white' : 'bg-slate-700 text-gray-300 hover:bg-slate-600'}`}
            >
              {isActive ? 'Active' : 'Equip'}
            </button>
          </div>
        );
      })}
    </div>
  );
}

// Achievements Panel
function AchievementsPanel() {
  return (
    <div className="grid grid-cols-3 gap-4 max-h-96 overflow-y-auto">
      {[...Array(12)].map((_, i) => (
        <div key={i} className="rounded-lg bg-slate-800/50 border border-gray-700/30 p-3">
          <div className="flex items-center gap-2 mb-2">
            <Star className="w-5 h-5 text-amber-500" />
            <h5 className="text-sm font-semibold text-gray-300">Achievement {i + 1}</h5>
          </div>
          <p className="text-xs text-gray-400 mb-2">Complete this task to unlock.</p>
          <div className="h-1 bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full bg-amber-500" style={{ width: `${Math.random() * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

// Quests Panel
function QuestsPanel() {
  const { state } = useGame();

  return (
    <div className="space-y-4 max-h-96 overflow-y-auto">
      {QUESTS.map(quest => {
        const biome = quest.biome ? BIOMES[quest.biome] : null;

        return (
          <div
            key={quest.id}
            className="rounded-lg bg-slate-800/50 border border-gray-700/30 p-4"
          >
            <div className="flex items-center justify-between mb-2">
              <div>
                <span className={`text-xs px-2 py-0.5 rounded ${
                  quest.type === 'main' ? 'bg-amber-600' :
                  quest.type === 'daily' ? 'bg-blue-600' :
                  quest.type === 'weekly' ? 'bg-purple-600' :
                  'bg-gray-600'
                } text-white`}>
                  {quest.type.charAt(0).toUpperCase() + quest.type.slice(1)}
                </span>
                <h5 className="text-sm font-semibold text-gray-200 mt-1">{quest.title}</h5>
              </div>
              <span className="text-xs text-amber-400">+{quest.rewards.xp} XP</span>
            </div>

            <p className="text-xs text-gray-400 mb-3">{quest.description}</p>

            <div className="space-y-2">
              {quest.objectives.map((obj, i) => (
                <div key={i} className="flex items-center gap-2">
                  {obj.completed ? (
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Circle className="w-4 h-4 text-gray-500" />
                  )}
                  <span className="text-xs text-gray-400">{obj.description}</span>
                  <span className="text-xs text-gray-500 ml-auto">{obj.current}/{obj.required}</span>
                </div>
              ))}
            </div>

            {biome && (
              <p className="text-xs text-gray-500 mt-3">Location: {biome.name}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

// Battle Screen
function BattleScreen() {
  const { state, dispatch } = useGame();
  const [playerTurn, setPlayerTurn] = useState(true);
  const [battleLog, setBattleLog] = useState<string[]>([]);
  const [enemyHp, setEnemyHp] = useState(state.currentEnemy?.health || 0);

  const enemy = state.currentEnemy;
  const character = state.character;
  const isImmortal = state.devMode && state.devModeImmortal;

  useEffect(() => {
    if (enemy) {
      setEnemyHp(enemy.health);
    }
  }, [enemy]);

  if (!state.showBattle || !enemy || !character) return null;

  const handleAttack = () => {
    const crit = Math.random() * 100 < character.stats.critChance;
    const damage = crit
      ? character.stats.attack * (character.stats.critDamage / 100)
      : character.stats.attack;

    // DevMode: multiply damage
    const finalDamage = state.devMode ? damage * 10 : damage;

    const newEnemyHp = Math.max(0, enemyHp - finalDamage);
    setEnemyHp(newEnemyHp);

    setBattleLog(prev => [...prev, `You dealt ${Math.floor(finalDamage)} damage${crit ? ' (CRITICAL!)' : ''}${state.devMode ? ' [DEV x10]' : ''}`]);

    if (newEnemyHp <= 0) {
      setTimeout(() => {
        setBattleLog(prev => [...prev, `Victory! Gained ${enemy.xp} XP`]);
        dispatch({ type: 'END_BATTLE', victory: true });
      }, 1000);
    } else {
      setPlayerTurn(false);
      setTimeout(() => {
        // Immortality check - no damage taken
        if (!isImmortal) {
          const enemyDamage = Math.max(1, enemy.damage - character.stats.defense / 2);
          setBattleLog(prev => [...prev, `${enemy.name} dealt ${Math.floor(enemyDamage)} damage`]);
        } else {
          setBattleLog(prev => [...prev, `${enemy.name} attacked but you are IMMORTAL!`]);
        }
        setPlayerTurn(true);
      }, 1000);
    }
  };

  const handleFlee = () => {
    dispatch({ type: 'END_BATTLE', victory: false });
  };

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl w-full max-w-lg mx-4 border border-gray-700 shadow-2xl overflow-hidden">
        {/* Dev Mode Immortality Badge */}
        {isImmortal && (
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 text-center">
            <span className="text-xs text-white font-bold flex items-center justify-center gap-2">
              <Shield className="w-4 h-4" />
              IMMORTALITY ACTIVE
              <Shield className="w-4 h-4" />
            </span>
          </div>
        )}

        {/* Enemy */}
        <div className="bg-gradient-to-b from-red-900/30 to-transparent p-6 text-center border-b border-gray-700/50">
          <span className={`text-6xl ${enemy.type === 'boss' || enemy.type === 'worldboss' ? 'animate-pulse' : ''}`}>
            {enemy.icon}
          </span>
          <h3 className="text-xl font-bold text-red-400 mt-2">{enemy.name}</h3>
          <p className="text-sm text-gray-400">Level {enemy.level} {enemy.type}</p>

          <div className="flex items-center gap-2 justify-center mt-4">
            <Heart className="w-4 h-4 text-red-500" />
            <div className="flex-1 max-w-xs h-3 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-red-500 to-red-400 transition-all"
                style={{ width: `${(enemyHp / enemy.maxHealth) * 100}%` }}
              />
            </div>
            <span className="text-sm text-gray-400">{enemyHp}/{enemy.maxHealth}</span>
          </div>
        </div>

        {/* Battle Log */}
        <div className="p-4 bg-slate-900/50 h-24 overflow-y-auto">
          {battleLog.map((log, i) => (
            <p key={i} className="text-xs text-gray-400">{log}</p>
          ))}
        </div>

        {/* Actions */}
        <div className="p-4 flex gap-2">
          <button
            onClick={handleAttack}
            disabled={!playerTurn}
            className="flex-1 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg transition-all"
          >
            Attack
          </button>
          <button
            onClick={handleFlee}
            className="flex-1 bg-slate-700 hover:bg-slate-600 text-gray-300 font-bold py-3 rounded-lg transition-all"
          >
            Flee
          </button>
        </div>
      </div>
    </div>
  );
}

// Notifications
function Notifications() {
  const { state, dispatch } = useGame();

  return (
    <div className="absolute bottom-24 right-4 z-50 space-y-2">
      {state.notifications.map(notif => {
        const colors = {
          success: 'bg-emerald-600/90 border-emerald-500',
          error: 'bg-red-600/90 border-red-500',
          info: 'bg-blue-600/90 border-blue-500',
        };
        const icons = {
          success: <CheckCircle className="w-4 h-4" />,
          error: <XCircle className="w-4 h-4" />,
          info: <AlertCircle className="w-4 h-4" />,
        };

        return (
          <div
            key={notif.id}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${colors[notif.type]} text-white text-sm animate-slide-in`}
          >
            {icons[notif.type]}
            {notif.message}
          </div>
        );
      })}
    </div>
  );
}

// Quick Action Bar
function QuickActionBar() {
  const { state, actions } = useGame();
  const items = state.character?.inventory.filter(i => i.type === 'consumable').slice(0, 6) || [];

  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1 bg-slate-900/90 backdrop-blur-sm rounded-lg p-2 border border-gray-700/30 z-40">
      {items.map((item, i) => (
        <button
          key={i}
          onClick={() => actions.useItem(item)}
          className="w-10 h-10 bg-slate-800 hover:bg-slate-700 rounded border border-gray-600 flex items-center justify-center text-xl transition-colors"
          title={item.name}
        >
          {item.icon}
        </button>
      ))}
    </div>
  );
}

// Main Game Screen Component
export default function GameScreen() {
  const { state, dispatch, actions } = useGame();
  const gameAreaRef = useRef<HTMLDivElement>(null);

  const biome = BIOMES[state.currentBiome];

  // Dev mode toggle - use F1 key for reliability
  useEffect(() => {
    const handleDevMode = (e: KeyboardEvent) => {
      // F1 key or backtick or ç (for different keyboard layouts)
      if (e.key === 'F1' || e.key === '`' || e.key === 'ç' || e.key === 'Ç' || e.code === 'Backquote') {
        e.preventDefault();
        dispatch({ type: 'TOGGLE_DEV_MODE' });
      }
    };

    window.addEventListener('keydown', handleDevMode);
    return () => window.removeEventListener('keydown', handleDevMode);
  }, [dispatch]);

  // Movement
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (state.screen === 'game' && !state.showBattle && !state.showMenu) {
        const speed = 15;
        if (e.key === 'w' || e.key === 'ArrowUp') actions.move({ x: 0, y: -speed });
        if (e.key === 's' || e.key === 'ArrowDown') actions.move({ x: 0, y: speed });
        if (e.key === 'a' || e.key === 'ArrowLeft') actions.move({ x: -speed, y: 0 });
        if (e.key === 'd' || e.key === 'ArrowRight') actions.move({ x: speed, y: 0 });
      }
    };

    const handleKeyDownMenu = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (state.screen === 'game') {
        if (e.key === 'Escape') {
          dispatch({ type: 'TOGGLE_MENU' });
        }
        if (e.key === 'm') {
          dispatch({ type: 'TOGGLE_MINIMAP' });
        }
        if (e.key === 'i') {
          dispatch({ type: 'TOGGLE_MENU', tab: 'inventory' });
        }
        if (e.key === 'c') {
          dispatch({ type: 'TOGGLE_MENU', tab: 'character' });
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keydown', handleKeyDownMenu);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keydown', handleKeyDownMenu);
    };
  }, [state.screen, state.showBattle, state.showMenu, actions, dispatch]);

  // Generate world entities
  const worldEntities = useMemo(() => {
    const entities: JSX.Element[] = [];
    const biomeData = BIOMES[state.currentBiome];

    // Random monsters based on biome
    if (biomeData) {
      for (let i = 0; i < 8; i++) {
        const monsterIds = biomeData.monsters;
        const monsterId = monsterIds[Math.floor(Math.random() * monsterIds.length)];
        const monsterData = MONSTERS.find(m => m.id === monsterId);

        if (monsterData) {
          const x = Math.random() * 80 + 10;
          const y = Math.random() * 60 + 15;

          entities.push(
            <button
              key={`monster-${i}`}
              onClick={() => {
                const scaledMonster = {
                  ...monsterData,
                  health: monsterData.health * (1 + Math.random() * 0.2),
                  maxHealth: monsterData.health * (1 + Math.random() * 0.2),
                };
                dispatch({ type: 'ATTACK_MONSTER', monster: scaledMonster });
              }}
              className="absolute text-3xl hover:scale-110 transition-transform cursor-pointer animate-float"
              style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.5}s` }}
              title={`${monsterData.name} (Lv.${monsterData.level})`}
            >
              {monsterData.icon}
            </button>
          );
        }
      }

      // Terrain features
      for (let i = 0; i < 20; i++) {
        const icons = ['🌲', '🌳', '🪨', '🌿', '🍄', '🌱', '🌻'];
        entities.push(
          <span
            key={`terrain-${i}`}
            className="absolute text-2xl opacity-80"
            style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
          >
            {icons[Math.floor(Math.random() * icons.length)]}
          </span>
        );
      }

      // Dungeon entrances
      biomeData.dungeons.forEach((dungeonId, i) => {
        const dungeon = DUNGEONS.find(d => d.id === dungeonId);
        entities.push(
          <button
            key={`dungeon-${dungeonId}`}
            className="absolute text-4xl animate-pulse cursor-pointer hover:scale-110"
            style={{ left: `${20 + i * 25}%`, top: '25%' }}
            title={dungeon?.name || 'Dungeon'}
          >
            🏰
          </button>
        );
      });

      // Secret spots
      for (let i = 0; i < 3; i++) {
        entities.push(
          <button
            key={`secret-${i}`}
            onClick={() => {
              dispatch({ type: 'ADD_NOTIFICATION', message: 'You found a hidden treasure!', notificationType: 'success' });
            }}
            className="absolute text-xl opacity-0 hover:opacity-100 transition-opacity cursor-pointer"
            style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
          >
            💎
          </button>
        );
      }
    }

    return entities;
  }, [state.currentBiome, dispatch]);

  const currentBiome = BIOMES[state.currentBiome];

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Sky gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-b ${getTimeColor(state.timeOfDay)} transition-all duration-1000`}
      />

      {/* Weather overlay */}
      <WeatherOverlay weather={state.weather} />

      {/* Game world */}
      <div
        ref={gameAreaRef}
        className="absolute inset-0 overflow-hidden"
      >
        {/* Ground layer */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to bottom, ${currentBiome?.color}20, ${currentBiome?.color}40)`,
          }}
        />

        {/* World entities */}
        <div className="absolute inset-0">
          {worldEntities}
        </div>

        {/* Player */}
        <div
          className="absolute w-12 h-12 -translate-x-1/2 -translate-y-1/2 z-30 transition-all duration-100"
          style={{
            left: '50%',
            top: '50%',
          }}
        >
          <div className="relative">
            <span className="text-3xl">🧙</span>
            {state.character?.activeMount && (
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-xl">{state.character.activeMount.icon}</span>
            )}
            {state.character?.activePet && (
              <span className="absolute -right-4 top-2 text-lg">{state.character.activePet.icon}</span>
            )}
          </div>
        </div>
      </div>

      {/* Minimap */}
      <Minimap />

      {/* Quest Tracker */}
      <QuestTracker />

      {/* Top Bar */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-slate-900/90 backdrop-blur-sm rounded-full px-6 py-2 border border-gray-700/30 flex items-center gap-6 z-40">
        {/* Time */}
        <div className="flex items-center gap-2">
          {state.timeOfDay > 6 && state.timeOfDay < 18 ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-slate-200" />
          )}
          <span className="text-sm text-gray-300">{Math.floor(state.timeOfDay).toString().padStart(2, '0')}:00</span>
        </div>

        {/* Biome */}
        <div className="flex items-center gap-2">
          <span>{currentBiome?.icon}</span>
          <span className="text-sm text-gray-300">{currentBiome?.name}</span>
        </div>

        {/* Weather */}
        <div className="flex items-center gap-2">
          {state.weather === 'rain' && <CloudRain className="w-4 h-4 text-blue-400" />}
          {state.weather === 'snow' && <CloudSnow className="w-4 h-4 text-blue-200" />}
          {state.weather === 'storm' && <CloudLightning className="w-4 h-4 text-amber-400" />}
          {state.weather === 'clear' && <Cloud className="w-4 h-4 text-gray-400" />}
        </div>

        {/* Gold */}
        <div className="flex items-center gap-1">
          <Coins className="w-4 h-4 text-amber-400" />
          <span className="text-sm text-amber-400">{state.character?.gold.toLocaleString()}</span>
        </div>
      </div>

      {/* Left side: HP/MP bars */}
      <div className="absolute bottom-4 left-4 space-y-2 z-40">
        <div className="flex items-center gap-2 bg-slate-900/90 backdrop-blur-sm rounded-lg px-3 py-2 border border-gray-700/30">
          <Heart className="w-4 h-4 text-red-500" />
          <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-red-500 to-red-400 transition-all"
              style={{ width: `${((state.character?.stats.health || 100) / (state.character?.stats.maxHealth || 100)) * 100}%` }}
            />
          </div>
          <span className="text-xs text-gray-400">{state.character?.stats.health}/{state.character?.stats.maxHealth}</span>
        </div>

        <div className="flex items-center gap-2 bg-slate-900/90 backdrop-blur-sm rounded-lg px-3 py-2 border border-gray-700/30">
          <Zap className="w-4 h-4 text-blue-500" />
          <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-blue-400 transition-all"
              style={{ width: `${((state.character?.stats.mana || 50) / (state.character?.stats.maxMana || 50)) * 100}%` }}
            />
          </div>
          <span className="text-xs text-gray-400">{state.character?.stats.mana}/{state.character?.stats.maxMana}</span>
        </div>

        {/* XP Bar */}
        <div className="flex items-center gap-2 bg-slate-900/90 backdrop-blur-sm rounded-lg px-3 py-2 border border-gray-700/30">
          <Star className="w-4 h-4 text-amber-500" />
          <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-orange-400 transition-all"
              style={{ width: `${((state.character?.xp || 0) / (state.character?.xpToLevel || 100)) * 100}%` }}
            />
          </div>
          <span className="text-xs text-gray-400">Lv.{state.character?.level}</span>
        </div>
      </div>

      {/* Menu Button */}
      <div className="absolute bottom-4 right-4 flex gap-2 z-40">
        <button
          onClick={() => dispatch({ type: 'TOGGLE_MENU', tab: 'world' })}
          className="bg-slate-900/90 backdrop-blur-sm rounded-lg p-3 border border-gray-700/30 hover:bg-slate-800 transition-colors"
        >
          <Globe className="w-5 h-5 text-gray-300" />
        </button>
        <button
          onClick={() => dispatch({ type: 'TOGGLE_MENU' })}
          className="bg-slate-900/90 backdrop-blur-sm rounded-lg p-3 border border-gray-700/30 hover:bg-slate-800 transition-colors"
        >
          <Menu className="w-5 h-5 text-gray-300" />
        </button>
      </div>

      {/* Quick Action Bar */}
      <QuickActionBar />

      {/* Main Menu Modal */}
      <MainMenu />

      {/* Battle Screen */}
      <BattleScreen />

      {/* Notifications */}
      <Notifications />

      {/* Dev Mode Panel */}
      <DevModePanel />

      {/* Controls hint */}
      <div className="absolute bottom-4 left-1/2 translate-x-16 text-xs text-gray-500 flex items-center gap-2 z-40">
        WASD to move • Click monsters to attack • ESC for menu
      </div>
    </div>
  );
}

// Missing import for Menu icon
function Menu({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}

function Circle({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
    </svg>
  );
}

// DevMode Panel
function DevModePanel() {
  const { state, dispatch, actions } = useGame();
  const [expanded, setExpanded] = useState(true);

  if (!state.devMode) return null;

  return (
    <div className="absolute top-16 right-4 z-50">
      <div className="bg-gradient-to-br from-slate-900/95 via-purple-900/90 to-slate-900/95 backdrop-blur-md rounded-xl border border-purple-500/40 shadow-2xl shadow-purple-500/20 overflow-hidden w-72">
        {/* Header */}
        <div
          className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-purple-600/30 to-pink-600/30 border-b border-purple-500/30 cursor-pointer"
          onClick={() => setExpanded(!expanded)}
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-sm font-bold text-purple-300 uppercase tracking-wider">Dev Mode</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-purple-400 bg-purple-500/20 px-2 py-0.5 rounded">Active</span>
            {expanded ? (
              <ChevronDown className="w-4 h-4 text-purple-400" />
            ) : (
              <ChevronRight className="w-4 h-4 text-purple-400" />
            )}
          </div>
        </div>

        {expanded && (
          <div className="p-4 space-y-4">
            {/* Immortality Toggle */}
            <div className="bg-slate-800/60 rounded-lg p-3 border border-slate-700/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-emerald-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-200">Immortality</p>
                    <p className="text-xs text-gray-500">Never take damage</p>
                  </div>
                </div>
                <button
                  onClick={() => dispatch({ type: 'SET_DEV_MODE_IMMORTAL', value: !state.devModeImmortal })}
                  className={`relative w-12 h-6 rounded-full transition-colors ${
                    state.devModeImmortal ? 'bg-emerald-500' : 'bg-slate-600'
                  }`}
                >
                  <div
                    className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                      state.devModeImmortal ? 'translate-x-7' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  if (state.character) {
                    dispatch({ type: 'GAIN_XP', amount: 1000 });
                    dispatch({ type: 'ADD_NOTIFICATION', message: '+1000 XP', notificationType: 'success' });
                  }
                }}
                disabled={!state.character}
                className="flex items-center justify-center gap-2 bg-amber-500/20 hover:bg-amber-500/30 disabled:opacity-50 disabled:cursor-not-allowed border border-amber-500/30 rounded-lg px-3 py-2 transition-colors"
              >
                <Star className="w-4 h-4 text-amber-400" />
                <span className="text-xs text-amber-300">+1000 XP</span>
              </button>
              <button
                onClick={() => {
                  if (state.character) {
                    dispatch({ type: 'GAIN_GOLD', amount: 10000 });
                    dispatch({ type: 'ADD_NOTIFICATION', message: '+10000 Gold', notificationType: 'success' });
                  }
                }}
                disabled={!state.character}
                className="flex items-center justify-center gap-2 bg-yellow-500/20 hover:bg-yellow-500/30 disabled:opacity-50 disabled:cursor-not-allowed border border-yellow-500/30 rounded-lg px-3 py-2 transition-colors"
              >
                <Coins className="w-4 h-4 text-yellow-400" />
                <span className="text-xs text-yellow-300">+10k Gold</span>
              </button>
            </div>

            {/* Teleport Section */}
            <div className="bg-slate-800/60 rounded-lg p-3 border border-slate-700/50">
              <div className="flex items-center gap-2 mb-3">
                <Globe className="w-4 h-4 text-purple-400" />
                <span className="text-sm font-medium text-gray-200">Teleport to Biome</span>
              </div>
              <div className="grid grid-cols-3 gap-1 max-h-40 overflow-y-auto">
                {Object.values(BIOMES).map(biome => (
                  <button
                    key={biome.id}
                    onClick={() => {
                      actions.teleportToBiome(biome.id);
                      dispatch({ type: 'ADD_NOTIFICATION', message: `Teleported to ${biome.name}`, notificationType: 'info' });
                    }}
                    className="flex flex-col items-center gap-0.5 p-1.5 rounded bg-slate-700/50 hover:bg-purple-500/30 border border-transparent hover:border-purple-500/30 transition-all text-center"
                  >
                    <span className="text-lg">{biome.icon}</span>
                    <span className="text-[10px] text-gray-400 truncate w-full">{biome.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Time Control */}
            <div className="bg-slate-800/60 rounded-lg p-3 border border-slate-700/50">
              <div className="flex items-center gap-2 mb-3">
                {state.timeOfDay > 6 && state.timeOfDay < 18 ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-blue-300" />
                )}
                <span className="text-sm font-medium text-gray-200">Time Control</span>
                <span className="text-xs text-gray-500 ml-auto">
                  {Math.floor(state.timeOfDay).toString().padStart(2, '0')}:00
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => dispatch({ type: 'UPDATE_TIME', hours: -2 })}
                  className="flex-1 text-xs bg-slate-700/50 hover:bg-slate-600 text-gray-300 py-1.5 rounded transition-colors"
                >
                  -2h
                </button>
                <button
                  onClick={() => dispatch({ type: 'UPDATE_TIME', hours: -1 })}
                  className="flex-1 text-xs bg-slate-700/50 hover:bg-slate-600 text-gray-300 py-1.5 rounded transition-colors"
                >
                  -1h
                </button>
                <button
                  onClick={() => dispatch({ type: 'UPDATE_TIME', hours: 6 })}
                  className="flex-1 text-xs bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 py-1.5 rounded transition-colors"
                >
                  Day
                </button>
                <button
                  onClick={() => dispatch({ type: 'UPDATE_TIME', hours: 12 })}
                  className="flex-1 text-xs bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 py-1.5 rounded transition-colors"
                >
                  Night
                </button>
              </div>
            </div>

            {/* Weather Control */}
            <div className="bg-slate-800/60 rounded-lg p-3 border border-slate-700/50">
              <div className="flex items-center gap-2 mb-3">
                <Cloud className="w-4 h-4 text-gray-400" />
                <span className="text-sm font-medium text-gray-200">Weather</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {(['clear', 'rain', 'snow', 'storm', 'fog', 'aurora'] as const).map(w => (
                  <button
                    key={w}
                    onClick={() => dispatch({ type: 'SET_WEATHER', weather: w })}
                    className={`px-2 py-1 text-xs rounded transition-colors ${
                      state.weather === w
                        ? 'bg-purple-500/30 border border-purple-500/50 text-purple-300'
                        : 'bg-slate-700/50 hover:bg-slate-600 text-gray-400'
                    }`}
                  >
                    {w.charAt(0).toUpperCase() + w.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="px-4 py-2 bg-slate-900/50 border-t border-purple-500/20 text-center">
          <p className="text-[10px] text-purple-400/60">Press "Cedilha" (ç) to toggle dev mode</p>
        </div>
      </div>
    </div>
  );
}
