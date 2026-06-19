import React, { useRef, useEffect, useState, useCallback, useMemo } from 'react';
import { Map as MapIcon, Sword, Shield, Target, Zap, Trophy, MapPin, Users, Star, Crown, Timer } from 'lucide-react';
import { GameEngine } from '@/game/GameEngine';
import GameHUD from '@/game/ui/GameHUD';
import Minimap from '@/game/ui/Minimap';
import GamePanels from '@/game/ui/GamePanels';
import WorldMap from '@/game/ui/WorldMap';
import NPCModal from '@/game/ui/NPCModal';
import { TITLE_CATEGORIES } from '@/game/data/titles';
import { FACTIONS, getReputationLevel } from '@/game/data/factions';
import { BOSS_TEMPLATES } from '@/game/data/monsters';
import { registerEngineTeleport, unregisterEngineTeleport } from '@/game/engineBridge';

const getSaveData = () => {
  try {
    const saved = localStorage.getItem('rpg_adventure_save');
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    return null;
  }
  return null;
};

export default function Home() {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [loadingText, setLoadingText] = useState('Gerando mundo...');
  const [uiState, setUiState] = useState(null);
  const [engineReady, setEngineReady] = useState(false);
  const [showMenu, setShowMenu] = useState(true);
  const [showWorldMap, setShowWorldMap] = useState(false);
  const [timeOfDay, setTimeOfDay] = useState(0);
  const saveData = useMemo(() => getSaveData(), []);

  const startGame = useCallback(async () => {
    setShowMenu(false);
    setLoading(true);
    setLoadingText('Gerando mundo...');

    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    setLoadingText('Inicializando sistemas...');
    const engine = new GameEngine(canvas);
    engineRef.current = engine;

    engine.onUIUpdate((state) => {
      setUiState(state);
    });

    setLoadingText('Gerando terreno com 28 biomas...');
    await new Promise(r => setTimeout(r, 50));

    await engine.init();

    setLoadingText('Preparando aventura...');
    await new Promise(r => setTimeout(r, 200));

    setLoading(false);
    setEngineReady(true);
    engine.start();

    // Registra callback de teleporte para o gameStore poder mover o player fisicamente
    registerEngineTeleport((biomeKey) => {
      const biomeIndex = engine.world?.BIOME_INDEX?.[biomeKey];
      const center = engine.world?.townCenter;
      if (typeof biomeIndex === 'number') {
        for (let i = 0; i < 5000; i++) {
          const x = Math.floor(Math.random() * engine.world.width);
          const y = Math.floor(Math.random() * engine.world.height);
          if (engine.world.getBiomeIndex(x, y) === biomeIndex && !engine.world.isSolid(x, y)) {
            engine.teleportToTile(x, y);
            return;
          }
        }
      }
      // Fallback: vai para o centro da cidade se o bioma nao for encontrado
      if (center) engine.teleportToTile(center.x, center.y);
    });

    return () => {
      engine.stop();
      unregisterEngineTeleport();
      window.removeEventListener('resize', resize);
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeOfDay(prev => (prev + 0.5) % 24);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const getDayNightColors = () => {
    if (timeOfDay >= 6 && timeOfDay < 12) {
      return { sky: 'from-orange-400 via-amber-300 to-yellow-200', ambient: 'bg-orange-500/10' };
    } else if (timeOfDay >= 12 && timeOfDay < 18) {
      return { sky: 'from-blue-400 via-cyan-300 to-sky-200', ambient: 'bg-blue-500/10' };
    } else if (timeOfDay >= 18 && timeOfDay < 21) {
      return { sky: 'from-orange-600 via-purple-500 to-indigo-900', ambient: 'bg-purple-500/20' };
    } else {
      return { sky: 'from-slate-900 via-indigo-950 to-purple-950', ambient: 'bg-indigo-900/20' };
    }
  };

  useEffect(() => {
    return () => {
      if (engineRef.current) {
        engineRef.current.stop();
      }
    };
  }, []);

  useEffect(() => {
    const prevent = (e) => e.preventDefault();
    document.addEventListener('contextmenu', prevent);
    return () => document.removeEventListener('contextmenu', prevent);
  }, []);

  const engine = engineRef.current;
  const player = engine?.getPlayer?.();
  const world = engine?.getWorld?.();

  return (
    <div className="fixed inset-0 bg-black overflow-hidden">
      {/* Game Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ imageRendering: 'pixelated', cursor: showMenu ? 'default' : 'crosshair' }}
      />

      {/* Title Screen - Epic MMORPG Style */}
      {showMenu && (
        <div className="absolute inset-0 flex items-center justify-center z-50 overflow-hidden">
          {/* Animated Background with Day/Night Cycle */}
          <div
            className={`absolute inset-0 bg-gradient-to-b ${getDayNightColors().sky} transition-all`}
            style={{ transitionDuration: '30000ms' }}
          >
            {/* Dynamic Sky Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-transparent via-blue-900/20 to-transparent animate-pulse" />

            {/* Pixel Art Clouds */}
            <div className="absolute inset-0 overflow-hidden opacity-30">
              {Array.from({ length: 15 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute bg-white/10 rounded-full blur-xl"
                  style={{
                    left: `${-20 + (i * 8)}%`,
                    top: `${10 + (i * 5) % 40}%`,
                    width: `${200 + Math.random() * 300}px`,
                    height: `${80 + Math.random() * 120}px`,
                    animationName: 'float',
                    animationDuration: `${30 + Math.random() * 20}s`,
                    animationIterationCount: 'infinite',
                    animationTimingFunction: 'linear',
                    animationDelay: `${-i * 2}s`
                  }}
                />
              ))}
            </div>

            {/* Stars/Particles */}
            <div className="absolute inset-0 overflow-hidden">
              {Array.from({ length: 150 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute rounded-full bg-white animate-twinkle"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 60}%`,
                    width: `${1 + Math.random() * 3}px`,
                    height: `${1 + Math.random() * 3}px`,
                    opacity: 0.2 + Math.random() * 0.8,
                    animationDelay: `${Math.random() * 5}s`,
                    animationDuration: `${2 + Math.random() * 3}s`
                  }}
                />
              ))}
            </div>

            {/* Distant Mountains Silhouette */}
            <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-slate-950 to-transparent">
              <svg className="absolute bottom-0 w-full h-full opacity-20" viewBox="0 0 1440 320" preserveAspectRatio="none">
                <path fill="currentColor" d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"/>
              </svg>
            </div>

            {/* Walking Characters Silhouettes */}
            <div className="absolute bottom-20 left-0 right-0 h-32 overflow-hidden opacity-15">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute bottom-0 text-4xl animate-walk"
                  style={{
                    left: `${-10 + (i * 15)}%`,
                    animationDelay: `${-i * 1.5}s`,
                    fontSize: `${20 + Math.random() * 30}px`
                  }}
                >
                  {['⚔️', '🛡️', '🏹', '🪄', '🗡️', '👑', '🐉', '🦅'][i % 8]}
                </div>
              ))}
            </div>

            {/* Weather Effects */}
            <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
              {Array.from({ length: 50 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute bg-cyan-300/30 rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `-10px`,
                    width: '2px',
                    height: '20px',
                    animationName: 'rain',
                    animationDuration: `${1 + Math.random() * 2}s`,
                    animationIterationCount: 'infinite',
                    animationTimingFunction: 'linear',
                    animationDelay: `${Math.random() * 2}s`
                  }}
                />
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">

            {/* Left Panel - Character Preview & Stats */}
            <div className="hidden lg:block space-y-4">
              <div className="bg-black/40 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                <div className="text-center mb-4">
                  <div className="text-6xl mb-2 animate-bounce">
                    {saveData?.combatStyle === 'magic' ? '🪄' : saveData?.combatStyle === 'ranged' ? '🏹' : saveData?.combatStyle === 'necromancer' ? '💀' : '⚔️'}
                  </div>
                  <div className="text-white/60 text-sm">Previa do Personagem</div>
                  {saveData && (
                    <div className="text-yellow-400 font-bold mt-1">Nivel {saveData.level || 1}</div>
                  )}
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-white/70">
                    <span>Estilo:</span>
                    <span className="text-white">
                      {saveData?.combatStyle === 'magic' ? 'Magia' : saveData?.combatStyle === 'ranged' ? 'Longo Alcance' : saveData?.combatStyle === 'necromancer' ? 'Necromante' : 'Corpo a Corpo'}
                    </span>
                  </div>
                  <div className="flex justify-between text-white/70">
                    <span>Ouro:</span>
                    <span className="text-yellow-400">{saveData?.gold?.toLocaleString() || 0}</span>
                  </div>
                  {saveData?.equippedTitle && (
                    <div className="flex justify-between text-white/70">
                      <span>Titulo:</span>
                      <span className="text-purple-400">{saveData.equippedTitle}</span>
                    </div>
                  )}
                  {saveData?.unlockedTitles && (
                    <div className="flex justify-between text-white/70">
                      <span>Titulos:</span>
                      <span className="text-white">{saveData.unlockedTitles.length}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Recent Achievements */}
              <div className="bg-black/40 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                <div className="text-purple-400 font-bold text-sm mb-3 flex items-center gap-2">
                  <Trophy size={16} /> Estatisticas
                </div>
                <div className="space-y-2">
                  {saveData?.stats && (
                    <>
                      <div className="flex items-center gap-2 text-xs text-white/60">
                        <span className="text-red-400"><Sword size={12} /></span>
                        <span>{saveData.stats.monstersKilled?.toLocaleString() || 0} monstros</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-white/60">
                        <span className="text-orange-400"><Crown size={12} /></span>
                        <span>{saveData.stats.bossesKilled || 0} chefes</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-white/60">
                        <span className="text-blue-400"><MapPin size={12} /></span>
                        <span>{saveData.completedQuests?.length || 0} missoes</span>
                      </div>
                      {saveData.arenaStats && (
                        <div className="flex items-center gap-2 text-xs text-white/60">
                          <span className="text-green-400"><Target size={12} /></span>
                          <span>Arena: Wave {saveData.arenaStats.highestWave || 0}</span>
                        </div>
                      )}
                    </>
                  )}
                  {!saveData?.stats && (
                    <div className="text-white/40 text-xs">Nenhum dado salvo</div>
                  )}
                </div>
              </div>
            </div>

            {/* Center Panel - Logo & Main Menu */}
            <div className="text-center space-y-8">
              {/* Animated Logo */}
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-yellow-500/20 via-amber-500/20 to-yellow-500/20 rounded-full blur-3xl animate-pulse" />
                <h1 className="relative text-7xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 drop-shadow-2xl tracking-tight animate-logo-glow">
                  REALM
                </h1>
                <h2 className="relative text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 -mt-4 drop-shadow-lg tracking-wider">
                  OF LEGENDS
                </h2>
                <div className="relative mt-4 flex justify-center gap-2">
                  <span className="px-3 py-1 bg-purple-500/20 border border-purple-400/30 rounded-full text-purple-300 text-xs font-bold">RPG</span>
                  <span className="px-3 py-1 bg-blue-500/20 border border-blue-400/30 rounded-full text-blue-300 text-xs font-bold">EXPLORACAO</span>
                  <span className="px-3 py-1 bg-yellow-500/20 border border-yellow-400/30 rounded-full text-yellow-300 text-xs font-bold">AVENTURA</span>
                </div>
              </div>

              {/* Main Buttons */}
              <div className="space-y-4">
                <button
                  onClick={startGame}
                  className="group relative w-full max-w-sm mx-auto py-5 bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-600 hover:from-yellow-400 hover:via-amber-400 hover:to-yellow-500 text-black font-black text-xl rounded-2xl shadow-2xl shadow-yellow-500/40 transition-all transform hover:scale-105 active:scale-95 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  <span className="relative flex items-center justify-center gap-3">
                    {localStorage.getItem('rpg_adventure_save') ? 'CONTINUAR AVENTURA' : 'INICIAR JORNADA'}
                  </span>
                </button>

                <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
                  <button className="py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-white font-bold text-sm transition-all hover:scale-105">
                    Como Jogar
                  </button>
                  <button className="py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-white font-bold text-sm transition-all hover:scale-105">
                    Opcoes
                  </button>
                </div>

                <button
                  onClick={() => {
                    if (confirm('Tem certeza? Isso apagara todo o progresso!')) {
                      localStorage.removeItem('rpg_adventure_save');
                      localStorage.removeItem('rpg_adventure_backup');
                      window.location.reload();
                    }
                  }}
                  className="block mx-auto text-white/30 hover:text-red-400 text-xs transition-colors"
                >
                  Apagar progresso
                </button>
              </div>

              {/* Controls Hint */}
              <div className="bg-black/30 backdrop-blur-sm rounded-xl px-6 py-3 border border-white/10">
                <div className="text-white/50 text-xs space-y-1">
                  <p><span className="text-yellow-400 font-bold">WASD</span> - Mover - <span className="text-yellow-400 font-bold">ESPACO</span> - Atacar</p>
                  <p><span className="text-yellow-400 font-bold">TAB</span> - Estilo - <span className="text-yellow-400 font-bold">1-8</span> - Habilidades</p>
                  <p><span className="text-yellow-400 font-bold">E</span> - Masmorras - <span className="text-yellow-400 font-bold">I/C/J/K/M</span> - Paineis</p>
                  <p><span className="text-yellow-400 font-bold">Y/U/O/P/L</span> - Titulos/Facoes/Reliquias/Eventos/Arena</p>
                </div>
              </div>
            </div>

            {/* Right Panel - Progress & Bosses */}
            <div className="hidden lg:block space-y-4">
              {/* Exploration Progress */}
              <div className="bg-black/40 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                <div className="text-green-400 font-bold text-sm mb-3 flex items-center gap-2">
                  <MapIcon size={16} /> Progresso de Exploracao
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs text-white/70 mb-1">
                      <span>Mundo Descoberto</span>
                      <span>{Math.min(100, Math.floor((saveData?.stats?.tilesExplored || 0) / 900))}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-green-500 to-emerald-400" style={{ width: `${Math.min(100, (saveData?.stats?.tilesExplored || 0) / 9)}%` }} />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-white/5 rounded-lg p-2">
                      <div className="text-lg">🏰</div>
                      <div className="text-xs text-white/60">{saveData?.biomesExplored?.length || 0}/28 Biomas</div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2">
                      <div className="text-lg">🕳️</div>
                      <div className="text-xs text-white/60">{saveData?.dungeonsCompleted || 0} Masmorras</div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2">
                      <div className="text-lg">👹</div>
                      <div className="text-xs text-white/60">{saveData?.stats?.bossesKilled || 0} Chefes</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Boss Showcase */}
              <div className="bg-black/40 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                <div className="text-red-400 font-bold text-sm mb-3">Chefes Derrotados</div>
                <div className="grid grid-cols-4 gap-2">
                  {Object.entries(BOSS_TEMPLATES || {}).slice(0, 8).map(([key, boss], i) => {
                    const defeated = saveData?.bossKills?.[key] > 0;
                    return (
                      <div
                        key={key}
                        className={`aspect-square rounded-lg flex items-center justify-center text-2xl transition-all ${defeated ? 'bg-red-500/20 border border-red-500/50' : 'bg-white/5 opacity-30 grayscale'}`}
                        title={defeated ? `${boss?.name || key} (${saveData?.bossKills?.[key]}x)` : '???'}
                      >
                        {['🐉', '👹', '💀', '🦇', '🐺', '🕷️', '🧙', '👻'][i % 8]}
                      </div>
                    );
                  })}
                  {Object.keys(BOSS_TEMPLATES || {}).length === 0 && Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="aspect-square bg-white/5 rounded-lg flex items-center justify-center text-2xl opacity-30 grayscale">
                      {['🐉', '👹', '💀', '🦇', '🐺', '🕷️', '🧙', '👻'][i]}
                    </div>
                  ))}
                </div>
              </div>

              {/* Faction Reputation */}
              {saveData?.factionReputations && Object.values(saveData.factionReputations).some(v => v > 0) && (
                <div className="bg-black/40 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                  <div className="text-blue-400 font-bold text-sm mb-3 flex items-center gap-2">
                    <Users size={16} /> Facoes
                  </div>
                  <div className="space-y-2">
                    {Object.entries(saveData.factionReputations).slice(0, 3).map(([fId, rep]) => {
                      const faction = FACTIONS?.[fId];
                      if (!faction || rep <= 0) return null;
                      const level = getReputationLevel?.(rep);
                      return (
                        <div key={fId} className="flex items-center justify-between text-xs">
                          <span className="text-white/70">{faction.icon} {faction.name}</span>
                          <span style={{ color: level?.color || '#888' }}>{level?.name || 'Neutro'}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Server/Version Info */}
              <div className="bg-black/40 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                <div className="flex items-center justify-between text-xs text-white/40">
                  <span>v3.0 - Realm of Legends</span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    Online
                  </span>
                </div>
                <div className="mt-2 text-xs text-white/30 flex items-center gap-2">
                  <Timer size={12} />
                  <span>
                    {Math.floor(timeOfDay).toString().padStart(2, '0')}:00
                    {timeOfDay >= 6 && timeOfDay < 18 ? ' (Dia)' : ' (Noite)'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Loading Screen */}
      {loading && !showMenu && (
        <div className="absolute inset-0 flex items-center justify-center z-40 bg-black">
          <div className="text-center space-y-4">
            <div className="w-12 h-12 border-4 border-yellow-500/30 border-t-yellow-500 rounded-full animate-spin mx-auto" />
            <div className="text-white/70 text-lg font-light">{loadingText}</div>
          </div>
        </div>
      )}

      {/* Game UI */}
      {engineReady && !loading && (
        <>
          <GameHUD
            uiState={uiState}
            onDevModeToggle={() => engineRef.current?.toggleDevModal()}
            onDevToggleInvulnerability={() => engineRef.current?.setDevModeEnabled(!engineRef.current?.devMode)}
            onDevTeleport={(biomeKey) => {
              const engine = engineRef.current;
              if (!engine) return;
              const biomeIndex = engine.world?.BIOME_INDEX?.[biomeKey];
              const center = engine.world?.townCenter;
              if (typeof biomeIndex === 'number') {
                for (let i = 0; i < 5000; i++) {
                  const x = Math.floor(Math.random() * engine.world.width);
                  const y = Math.floor(Math.random() * engine.world.height);
                  if (engine.world.getBiomeIndex(x, y) === biomeIndex && !engine.world.isSolid(x, y)) {
                    engine.teleportToTile(x, y);
                    engine.setDevModeEnabled(true);
                    return;
                  }
                }
              }
              if (center) engine.teleportToTile(center.x, center.y);
              engine.setDevModeEnabled(true);
            }}
          />
          <Minimap
            world={engine.inDungeon ? engine.dungeonWorld : world}
            playerX={player?.x || 0}
            playerY={player?.y || 0}
            monsters={engine.inDungeon ? engine.dungeonMonsterAI?.monsters : engine.monsterAI?.monsters}
            isDungeon={engine.inDungeon}
            worldEvents={engine.activeWorldEvents}
          />
          <GamePanels engine={engine} />
          <NPCModal engine={engine} modal={uiState?.activeModal} />

          {/* World Map Button */}
          <button
            onClick={() => setShowWorldMap(true)}
            className="absolute top-20 right-3 z-20 pointer-events-auto bg-black/60 hover:bg-black/80 text-white/80 hover:text-white p-2 rounded-lg border border-white/10 transition-colors"
            title="Mapa Mundi"
          >
            <MapIcon size={20} />
          </button>

          {/* World Map */}
          {showWorldMap && (
            <WorldMap
              world={world}
              playerX={player?.x}
              playerY={player?.y}
              dungeonEntrances={world?.dungeonEntrances}
              onClose={() => setShowWorldMap(false)}
              isDungeon={engine.inDungeon}
            />
          )}

          {/* Dungeon interaction prompt */}
          {/* Ore mining prompt */}
          {uiState?.nearOre && !engine.inDungeon && (
            <div className="absolute bottom-40 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
              <div className="bg-orange-900/90 text-white px-4 py-2 rounded-lg border border-orange-500/50 text-sm">
                <span className="font-bold">E</span> - Minerar {uiState.nearOre.name || uiState.nearOre.oreId}
              </div>
            </div>
          )}

          {uiState?.nearDungeon && !engine.inDungeon && (
            <div className="absolute bottom-32 left-1/2 -translate-x-1/2 z-20 pointer-events-auto">
              <div className="bg-purple-900/90 text-white px-4 py-2 rounded-lg border border-purple-500/50 text-sm animate-fade-up">
                <span className="font-bold">E</span> - Entrar na {uiState.nearDungeon.name}
              </div>
            </div>
          )}

          {/* Dungeon floor indicator */}
          {engine.inDungeon && (
            <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
              <div className="bg-red-900/80 text-white px-4 py-1.5 rounded-lg border border-red-500/40 text-xs font-bold">
                Andar {engine.dungeonFloor} - {engine.dungeonBiomeName?.charAt(0).toUpperCase() + engine.dungeonBiomeName?.slice(1)}
              </div>
            </div>
          )}

          {/* Arena indicator */}
          {engine.inArena && (
            <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
              <div className="bg-green-900/80 text-white px-4 py-1.5 rounded-lg border border-green-500/40 text-xs font-bold">
                Arena - Wave {engine.arenaWave}
              </div>
            </div>
          )}

          {/* World Events indicator */}
          {engine.activeWorldEvents?.length > 0 && (
            <div className="absolute top-16 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
              <div className="flex gap-2">
                {engine.activeWorldEvents.slice(0, 3).map((event, i) => (
                  <div key={i} className="bg-yellow-900/80 text-white px-3 py-1 rounded-lg border border-yellow-500/40 text-xs flex items-center gap-1">
                    <span>{event.icon}</span>
                    <span>{event.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
