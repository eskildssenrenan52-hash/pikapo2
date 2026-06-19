import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { useGame } from '../../store/gameStore';
import { Mountain, Swords, Shield, Sparkles, Sun, Moon, Cloud, CloudRain, CloudSnow, CloudLightning, Compass, Backpack, Users, Scroll, BookOpen, Star, Eye, EyeOff } from 'lucide-react';
import { BIOMES, MOUNTS, PETS, TITLES, DUNGEONS, MONSTERS } from '../../data/gameData';

const RARITY_COLORS: Record<string, string> = {
  common: 'text-gray-300',
  uncommon: 'text-emerald-400',
  rare: 'text-blue-400',
  epic: 'text-purple-500',
  legendary: 'text-amber-400',
  mythic: 'text-rose-500',
};

const RARITY_BG: Record<string, string> = {
  common: 'from-gray-800/50 to-gray-800/30',
  uncommon: 'from-emerald-900/50 to-emerald-800/30',
  rare: 'from-blue-900/50 to-blue-800/30',
  epic: 'from-purple-900/50 to-purple-800/30',
  legendary: 'from-amber-900/50 to-amber-800/30',
  mythic: 'from-rose-900/50 to-rose-800/30',
};

// Animated Pixel Art Background
function PixelArtBackground({ timeOfDay }: { timeOfDay: number }) {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; vx: number; vy: number; size: number; opacity: number; color: string }>>([]);
  const [characters, setCharacters] = useState<Array<{ id: number; x: number; y: number; sprite: string; vx: number }>>([]);
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const initialParticles = Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -Math.random() * 0.2 - 0.1,
      size: Math.random() * 4 + 2,
      opacity: Math.random() * 0.5 + 0.2,
      color: timeOfDay > 6 && timeOfDay < 18
        ? `rgba(255, 215, 0, ${Math.random() * 0.5})`
        : `rgba(147, 197, 253, ${Math.random() * 0.4})`,
    }));
    setParticles(initialParticles);
  }, [timeOfDay]);

  useEffect(() => {
    const interval = setInterval(() => {
      setParticles(prev => prev.map(p => ({
        ...p,
        x: (p.x + p.vx + 100) % 100,
        y: p.y < 0 ? 100 : p.y + p.vy,
      })));
      setFrame(f => (f + 1) % 60);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCharacters(prev => {
        const newChars = prev.map(c => ({ ...c, x: c.x + c.vx }));
        const filtered = newChars.filter(c => c.x < 105 && c.x > -5);
        if (Math.random() < 0.05) {
          const side = Math.random() > 0.5;
          filtered.push({
            id: Date.now(),
            x: side ? -5 : 105,
            y: Math.random() * 30 + 50,
            sprite: ['🧙', '🗡️', '🛡️', '🧝', '🏹'][Math.floor(Math.random() * 5)],
            vx: side ? 0.1 : -0.1,
          });
        }
        return filtered;
      });
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const isNight = timeOfDay < 6 || timeOfDay > 20;
  const isSunset = (timeOfDay >= 17 && timeOfDay <= 20) || (timeOfDay >= 4 && timeOfDay <= 6);

  const gradientTop = isNight
    ? 'rgba(15, 23, 42, 0.98)'
    : isSunset
      ? 'rgba(180, 83, 9, 0.4)'
      : 'rgba(59, 130, 246, 0.3)';

  const gradientBottom = isNight
    ? 'rgba(30, 41, 59, 0.98)'
    : isSunset
      ? 'rgba(124, 58, 237, 0.4)'
      : 'rgba(147, 197, 253, 0.3)';

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Dynamic gradient based on time */}
      <div
        className="absolute inset-0 transition-all duration-1000"
        style={{
          background: `linear-gradient(180deg, ${gradientTop}, ${gradientBottom})`,
        }}
      />

      {/* Pixel art mountains layer 1 */}
      <div className="absolute bottom-0 left-0 right-0 h-[40%]">
        <svg viewBox="0 0 1200 300" className="absolute bottom-0 w-full h-full" preserveAspectRatio="none">
          <path
            d="M0,300 L0,200 L100,180 L150,220 L200,120 L300,100 L400,180 L500,80 L600,150 L700,90 L800,160 L900,70 L1000,130 L1100,100 L1200,150 L1200,300"
            fill={isNight ? 'rgba(15, 23, 42, 0.9)' : 'rgba(55, 65, 81, 0.6)'}
            className="transition-all duration-1000"
          />
          <path
            d="M0,300 L0,220 L80,200 L180,240 L280,140 L380,200 L480,100 L580,170 L680,110 L780,180 L880,90 L980,150 L1080,130 L1200,180 L1200,300"
            fill={isNight ? 'rgba(30, 41, 59, 0.9)' : 'rgba(88, 101, 131, 0.6)'}
            className="transition-all duration-1000"
          />
          {/* Crystal spires */}
          <path
            d="M900,70 L905,30 L915,20 L920,60 Z"
            fill="rgba(168, 85, 247, 0.3)"
          />
          <path
            d="M910,40 L920,10 L925,35 Z"
            fill="rgba(217, 70, 239, 0.4)"
          />
        </svg>
      </div>

      {/* Pixel art ground */}
      <div className={`absolute bottom-0 left-0 right-0 h-[10%] ${isNight ? 'bg-slate-900/95' : 'bg-emerald-950/95'}`} />

      {/* Trees */}
      {[...Array(15)].map((_, i) => (
        <div
          key={`tree-${i}`}
          className="absolute bottom-[8%] text-4xl"
          style={{ left: `${(i * 7) + Math.sin(i) * 3}%` }}
        >
          {i % 3 === 0 ? '🌲' : i % 3 === 1 ? '🌳' : '🌴'}
        </div>
      ))}

      {/* Particles */}
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute pointer-events-none rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            opacity: p.opacity,
            boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
          }}
        />
      ))}

      {/* Walking characters */}
      {characters.map(c => (
        <div
          key={c.id}
          className="absolute text-2xl animate-pulse"
          style={{ left: `${c.x}%`, bottom: `${c.y}%` }}
        >
          {c.sprite}
        </div>
      ))}

      {/* Stars at night */}
      {isNight && [...Array(80)].map((_, i) => (
        <div
          key={`star-${i}`}
          className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 40}%`,
            animationDelay: `${Math.random() * 2}s`,
            opacity: Math.random() * 0.8 + 0.2,
          }}
        />
      ))}

      {/* Celestial body */}
      <div
        className={`absolute w-16 h-16 rounded-full transition-all duration-1000 ${isSunset ? 'animate-pulse' : ''}`}
        style={{
          left: `${50 + Math.cos((timeOfDay / 24) * Math.PI * 2 - Math.PI / 2) * 30}%`,
          bottom: `${50 + Math.sin((timeOfDay / 24) * Math.PI * 2 - Math.PI / 2) * 40}%`,
          background: isNight
            ? 'radial-gradient(circle, rgba(250, 250, 250, 0.95), rgba(226, 232, 240, 0.8))'
            : 'radial-gradient(circle, rgba(251, 191, 36, 1), rgba(245, 158, 11, 0.8))',
          boxShadow: isNight
            ? '0 0 60px rgba(250, 250, 250, 0.3)'
            : '0 0 80px rgba(251, 191, 36, 0.6)',
        }}
      />
    </div>
  );
}

// Weather Effects
function WeatherEffects({ weather }: { weather: string }) {
  switch (weather) {
    case 'rain':
      return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-0.5 h-4 bg-blue-400/40 animate-rain"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${0.5 + Math.random() * 0.5}s`,
              }}
            />
          ))}
        </div>
      );
    case 'snow':
      return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(40)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white/60 rounded-full animate-snow"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`,
              }}
            />
          ))}
        </div>
      );
    case 'storm':
      return (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-slate-900/20 animate-flash" />
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-0.5 h-6 bg-blue-300/60 animate-rain"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random()}s`,
                animationDuration: `${0.3 + Math.random() * 0.3}s`,
              }}
            />
          ))}
        </div>
      );
    default:
      return null;
  }
}

// Animated Logo
function AnimatedLogo() {
  return (
    <div className="relative mb-8">
      {/* Glow effect */}
      <div className="absolute inset-0 blur-3xl bg-gradient-to-r from-amber-500/30 via-rose-500/20 to-purple-500/30 scale-150" />

      {/* Main title */}
      <div className="relative">
        <h1
          className="text-7xl md:text-8xl font-bold tracking-wider animate-pulse"
          style={{
            fontFamily: "'Cinzel', serif",
            background: 'linear-gradient(180deg, #fbbf24 0%, #f59e0b 50%, #d97706 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 40px rgba(251, 191, 36, 0.5)',
            letterSpacing: '0.1em',
          }}
        >
          LEGENDARY
        </h1>
        <h2
          className="text-4xl md:text-5xl font-semibold tracking-[0.3em] text-center mt-2"
          style={{
            fontFamily: "'Cinzel', serif",
            background: 'linear-gradient(180deg, #e0e7ff 0%, #c7d2fe 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          REALMS
        </h2>
      </div>

      {/* Decorative elements */}
      <div className="flex items-center justify-center gap-4 mt-4">
        <div className="h-px w-16 bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
        <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
        <div className="h-px w-16 bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
      </div>
    </div>
  );
}

// Stats Preview for returning players
function CharacterPreview({ character }: { character: NonNullable<ReturnType<typeof useGame>['state']['character']> }) {
  return (
    <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md rounded-lg p-4 border border-amber-500/20">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-2xl">
          ⚔️
        </div>
        <div>
          <h3 className="text-amber-400 font-semibold">{character.name}</h3>
          <p className="text-gray-400 text-sm">Level {character.level} Adventurer</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="bg-slate-800/50 rounded px-2 py-1">
          <span className="text-gray-400">Health</span>
          <span className="text-green-400 ml-1">{character.stats.health}/{character.stats.maxHealth}</span>
        </div>
        <div className="bg-slate-800/50 rounded px-2 py-1">
          <span className="text-gray-400">Attack</span>
          <span className="text-red-400 ml-1">{character.stats.attack}</span>
        </div>
        <div className="bg-slate-800/50 rounded px-2 py-1">
          <span className="text-gray-400">Gold</span>
          <span className="text-amber-400 ml-1">{character.gold}</span>
        </div>
        <div className="bg-slate-800/50 rounded px-2 py-1">
          <span className="text-gray-400">Kills</span>
          <span className="text-purple-400 ml-1">{character.totalKills}</span>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-gray-700/50">
        <p className="text-xs text-gray-400 mb-1">Exploration Progress</p>
        <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all"
            style={{ width: `${(character.discoveredBiomes.length / Object.keys(BIOMES).length) * 100}%` }}
          />
        </div>
        <p className="text-xs text-gray-500 mt-1">{character.discoveredBiomes.length}/{Object.keys(BIOMES).length} biomes</p>
      </div>
    </div>
  );
}

// Recent achievements
function RecentAchievements({ character }: { character: NonNullable<ReturnType<typeof useGame>['state']['character']> }) {
  const recentTitles = TITLES.filter(t => t.unlocked).slice(0, 3);
  const bossesDefeated = character.bossesDefeated;

  return (
    <div className="absolute top-4 right-4 bg-slate-900/90 backdrop-blur-md rounded-lg p-4 border border-purple-500/20 w-64">
      <h4 className="text-purple-400 font-semibold mb-3 flex items-center gap-2">
        <Scroll className="w-4 h-4" />
        Recent Conquests
      </h4>

      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2 bg-slate-800/50 rounded p-2">
          <span className="text-lg">👑</span>
          <div>
            <p className="text-amber-400">Bosses Defeated</p>
            <p className="text-gray-400 text-xs">{bossesDefeated} legendary foes vanquished</p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-800/50 rounded p-2">
          <span className="text-lg">🗺️</span>
          <div>
            <p className="text-emerald-400">Biomes Explored</p>
            <p className="text-gray-400 text-xs">{character.discoveredBiomes.length} unique lands discovered</p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-800/50 rounded p-2">
          <span className="text-lg">🐉</span>
          <div>
            <p className="text-blue-400">Secrets Found</p>
            <p className="text-gray-400 text-xs">{character.secretsFound} hidden treasures</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Vanquished Bosses Showcase
function BossShowcase({ character }: { character: NonNullable<ReturnType<typeof useGame>['state']['character']> }) {
  const defeatedBosses = MONSTERS.filter(m =>
    (m.type === 'boss' || m.type === 'worldboss') &&
    character.killedMonsters[m.id] > 0
  );

  if (defeatedBosses.length === 0) return null;

  return (
    <div className="absolute bottom-24 left-4 right-4 bg-slate-900/80 backdrop-blur-md rounded-lg p-4 border border-red-500/20">
      <h4 className="text-red-400 font-semibold mb-3 flex items-center gap-2">
        <Swords className="w-4 h-4" />
        Legendary Foes Vanquished ({defeatedBosses.length})
      </h4>

      <div className="flex gap-3 overflow-x-auto pb-2">
        {defeatedBosses.map(boss => (
          <div
            key={boss.id}
            className="flex-shrink-0 w-20 text-center"
          >
            <div className="text-3xl mb-1">{boss.icon}</div>
            <p className="text-xs text-gray-300 truncate">{boss.name}</p>
            <p className="text-xs text-amber-400">Lv.{boss.level}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// Main Title Screen Component
export default function TitleScreen() {
  const { state, actions, dispatch } = useGame();
  const [characterName, setCharacterName] = useState('');
  const [showNewGame, setShowNewGame] = useState(false);
  const [timeOfDay, setTimeOfDay] = useState(8);
  const [weather, setWeather] = useState<'clear' | 'rain' | 'snow' | 'storm'>('clear');

  // Day/night cycle
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeOfDay(prev => (prev + 0.02) % 24);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  // Weather changes
  useEffect(() => {
    const interval = setInterval(() => {
      const rand = Math.random();
      if (rand < 0.6) setWeather('clear');
      else if (rand < 0.8) setWeather('rain');
      else if (rand < 0.95) setWeather('snow');
      else setWeather('storm');
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const handleStartGame = useCallback(() => {
    if (characterName.trim()) {
      actions.createCharacter(characterName.trim());
    }
  }, [characterName, actions]);

  const handleContinue = useCallback(() => {
    if (state.character) {
      dispatch({ type: 'SET_SCREEN', screen: 'game' });
    }
  }, [state.character, dispatch]);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Animated pixel art background */}
      <PixelArtBackground timeOfDay={timeOfDay} />

      {/* Weather effects */}
      <WeatherEffects weather={weather} />

      {/* Time indicator */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 flex items-center gap-2 bg-slate-900/50 backdrop-blur-sm rounded-full px-4 py-2 border border-gray-700/30">
        {timeOfDay > 6 && timeOfDay < 18 ? (
          <Sun className="w-5 h-5 text-amber-400" />
        ) : (
          <Moon className="w-5 h-5 text-slate-200" />
        )}
        <span className="text-gray-300 text-sm font-medium">
          {Math.floor(timeOfDay).toString().padStart(2, '0')}:00
        </span>
      </div>

      {/* Character preview if returning */}
      {state.character && <CharacterPreview character={state.character} />}
      {state.character && <RecentAchievements character={state.character} />}
      {state.character && state.character.bossesDefeated > 0 && <BossShowcase character={state.character} />}

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        {/* Animated Logo */}
        <AnimatedLogo />

        {/* Tagline */}
        <p className="text-gray-300 text-lg mb-8 text-center max-w-xl" style={{ fontFamily: "'Cinzel', serif" }}>
          Embark on an epic journey through mystical lands, battle legendary creatures, and become a legend.
        </p>

        {/* Menu buttons */}
        <div className="flex flex-col gap-4 w-full max-w-sm">
          {state.character ? (
            <button
              onClick={handleContinue}
              className="relative group bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-amber-500/30 border border-amber-400/30"
              style={{ fontFamily: "'Cinzel', serif" }}
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                <Shield className="w-5 h-5" />
                Continue Adventure
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400/20 to-orange-400/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg" />
            </button>
          ) : null}

          <button
            onClick={() => setShowNewGame(true)}
            className="relative group bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/30 border border-emerald-400/30"
            style={{ fontFamily: "'Cinzel', serif" }}
          >
            <span className="relative z-10 flex items-center justify-center gap-3">
              <Swords className="w-5 h-5" />
              New Adventure
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-teal-400/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg" />
          </button>

          <div className="grid grid-cols-2 gap-3 mt-2">
            <button className="group bg-slate-800/80 hover:bg-slate-700/80 text-gray-300 hover:text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 border border-gray-600/30 hover:border-gray-500/50">
              <span className="flex items-center justify-center gap-2">
                <BookOpen className="w-4 h-4" />
                Lore
              </span>
            </button>
            <button className="group bg-slate-800/80 hover:bg-slate-700/80 text-gray-300 hover:text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 border border-gray-600/30 hover:border-gray-500/50">
              <span className="flex items-center justify-center gap-2">
                <Compass className="w-4 h-4" />
                World Map
              </span>
            </button>
          </div>
        </div>

        {/* Version */}
        <div className="absolute bottom-4 left-4 text-gray-500 text-xs">
          Legendário Realms v2.0.0
        </div>

        {/* Credits */}
        <div className="absolute bottom-4 right-4 text-gray-500 text-xs">
          Press ENTER to start
        </div>
      </div>

      {/* New Game Modal */}
      {showNewGame && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div
            className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-6 max-w-md w-full mx-4 border border-amber-500/20 shadow-2xl shadow-black/50"
            onClick={e => e.stopPropagation()}
          >
            <h3 className="text-2xl font-bold text-amber-400 mb-4 text-center" style={{ fontFamily: "'Cinzel', serif" }}>
              Create Your Legend
            </h3>

            <input
              type="text"
              value={characterName}
              onChange={e => setCharacterName(e.target.value)}
              placeholder="Enter your name..."
              className="w-full bg-slate-950/50 border-2 border-gray-600 focus:border-amber-500 rounded-lg px-4 py-3 text-white placeholder-gray-400 outline-none transition-colors mb-4"
              onKeyDown={e => e.key === 'Enter' && handleStartGame()}
              autoFocus
            />

            <div className="flex gap-3">
              <button
                onClick={() => setShowNewGame(false)}
                className="flex-1 bg-slate-700 hover:bg-slate-600 text-gray-300 font-medium py-3 px-4 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleStartGame}
                disabled={!characterName.trim()}
                className="flex-1 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all"
              >
                Begin Journey
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
