import React from 'react';
import { RARITIES, BIOMES, COMBAT_STYLES } from '../constants';
import HudIndependentSkillBars from './HudIndependentSkillBars';

const BIOME_NAMES = {
  town: 'Cidade', plains: 'Planícies', forest: 'Floresta', hills: 'Colinas',
  swamp: 'Pântano', desert: 'Deserto', mountains: 'Montanhas', darklands: 'Terras Sombrias',
  taiga: 'Taiga', savanna: 'Savana', jungle: 'Selva', volcanic: 'Vulcânicas',
  tundra: 'Tundra', canyon: 'Cânion', enchanted: 'Floresta Encantada',
  wasteland: 'Ermo', crystal: 'Campos de Cristal', underworld: 'Submundo',
  tropical_archipelago: 'Arquipélago Tropical',
  corrupted_swamp: 'Pântano Corrompido',
  crystal_forest: 'Floresta Cristalina',
  volcanic_kingdom: 'Reino Vulcânico',
  frozen_plains: 'Planícies Congeladas',
  ancestral_jungle: 'Selva Ancestral',
  obsidian_desert: 'Deserto de Obsidiana',
  dragon_valley: 'Vale dos Dragões',
  celestial_kingdom: 'Reino Celestial',
  shadow_abyss: 'Abismo Sombrio',
  atlantis: 'Atlântida',
  sky_fortress: 'Fortaleza dos Céus',
  aurora_meadows: 'Campos da Aurora',
  crystal_titan: 'Titã de Cristal',
  frozen_ocean: 'Oceano Congelado',
  lava_seas: 'Mares de Lava',
  ancient_ruins: 'Ruínas Ancestrais',
  dragon_peak: 'Pico do Dragão',
  celestial_sea: 'Mar Celestial',
  shadow_cathedral: 'Catedral Sombria',
  mushroom_grove: 'Bosque de Cogumelos',
  sand_clock: 'Deserto do Tempo',
  mirror_lakes: 'Lagos Espelho',
  thunder_plains: 'Planícies do Trovão',
  coral_archipelago: 'Arquipélago de Coral',
  eternal_ice: 'Gelo Eterno',
  hollow_woods: 'Bosque Oco',
  obsidian_canyon: 'Canyon de Obsidiana',
  golden_empire: 'Império Dourado'
};

const STYLE_ICONS = { melee: '⚔️', ranged: '🏹', magic: '✨', necromancer: '💀' };
const STYLE_NAMES = { melee: 'Corpo a Corpo', ranged: 'Longo Alcance', magic: 'Magia', necromancer: 'Necromante' };

function BarFill({ current, max, color, label, showText = true }) {
  const pct = Math.max(0, Math.min(100, (current / max) * 100));
  return (
    <div className="relative h-5 bg-black/40 rounded-sm overflow-hidden border border-white/10">
      <div className="h-full transition-all duration-200 ease-out rounded-sm" style={{ width: `${pct}%`, backgroundColor: color }} />
      {showText && <span className="absolute inset-0 flex items-center justify-center text-white text-xs font-bold drop-shadow">{label || `${current}/${max}`}</span>}
    </div>
  );
}

export default function GameHUD({ uiState, onDevModeToggle, onDevTeleport, onDevToggleInvulnerability }) {
  if (!uiState) return null;

  const {
    playerHp, playerMaxHp, playerMp, playerMaxMp,
    playerEnergy, playerMaxEnergy, playerLevel, playerExp, playerExpToNext,
    playerGold, combatStyle, biome, timeOfDay, weather, period,
    fps, notifications, showLevelUp, nearNPC,
    independentSkills, activeIndependentBuffs, autoTrain,
    devMode, devModalOpen
  } = uiState;

  const playerLike = { independentSkills };

  return (
    <div className="absolute inset-0 pointer-events-none select-none" style={{ zIndex: 10 }}>
      <div className="absolute top-3 left-3 w-52 space-y-1">
        <div className="bg-black/60 backdrop-blur-sm rounded-lg p-2 border border-white/10">
          <div className="flex items-center justify-between mb-1">
            <span className="text-white text-xs font-bold">Nv. {playerLevel}</span>
            <span className="text-yellow-400 text-xs font-bold">💰 {playerGold.toLocaleString()}</span>
          </div>
          <BarFill current={playerHp} max={playerMaxHp} color="#ef4444" label={`❤️ ${playerHp}/${playerMaxHp}`} />
          <div className="h-0.5" />
          <BarFill current={playerMp} max={playerMaxMp} color="#3b82f6" label={`💧 ${playerMp}/${playerMaxMp}`} />
          <div className="h-0.5" />
          <BarFill current={playerEnergy} max={playerMaxEnergy} color="#eab308" label={`⚡ ${Math.floor(playerEnergy)}/${playerMaxEnergy}`} />
          <div className="h-0.5" />
          <BarFill current={playerExp} max={playerExpToNext} color="#a855f7" label={`XP ${playerExp}/${playerExpToNext}`} />
        </div>
        <HudIndependentSkillBars player={playerLike} />
        {activeIndependentBuffs && activeIndependentBuffs.length > 0 && (
          <div className="bg-black/60 backdrop-blur-sm rounded-lg p-2 border border-cyan-500/30 mt-1">
            <div className="text-[10px] text-cyan-300 font-bold mb-1">BUFFS ATIVOS</div>
            {activeIndependentBuffs.map(b => (
              <div key={b.id} className="flex items-center justify-between text-[10px] text-white"><span>{b.icon} {b.name}</span><span className="text-cyan-300">{b.remaining.toFixed(1)}s</span></div>
            ))}
          </div>
        )}
        {autoTrain && <div className="bg-green-600/30 backdrop-blur-sm rounded-lg p-1.5 border border-green-400 mt-1 text-center"><span className="text-green-300 text-[11px] font-bold animate-pulse">🎯 AUTO-TREINO ATIVO [T]</span></div>}
      </div>

      <div className="absolute top-3 right-3">
        <div className="bg-black/60 backdrop-blur-sm rounded-lg p-2 border border-white/10 text-white text-xs space-y-0.5">
          <div className="flex items-center gap-2"><span>{STYLE_ICONS[combatStyle]}</span><span className="font-semibold">{STYLE_NAMES[combatStyle]}</span><span className="text-white/50">[Tab]</span></div>
          <div className="text-white/70">📍 {BIOME_NAMES[biome] || biome}</div>
          <div className="text-white/70">🕐 {timeOfDay} · {period}</div>
          <div className="text-white/70">{weather}</div>
          <div className="text-white/40">{fps} FPS</div>
          <div className={`mt-1 inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold ${devMode ? 'bg-fuchsia-500/30 text-fuchsia-100' : 'bg-white/10 text-white/50'}`}>DEV {devMode ? 'ON' : 'OFF'}</div>
        </div>
      </div>

      {devModalOpen && (
        <div className="absolute inset-0 pointer-events-auto flex items-center justify-center bg-black/65 backdrop-blur-md">
          <div className="w-[min(92vw,900px)] rounded-[28px] border border-fuchsia-400/30 bg-gradient-to-br from-slate-950 via-slate-900 to-fuchsia-950 shadow-[0_0_80px_rgba(168,85,247,0.35)] overflow-hidden">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-fuchsia-200 text-xs uppercase tracking-[0.4em]">Modo Dev</div>
                  <h2 className="text-white text-3xl font-black">Console celestial</h2>
                </div>
                <button className="px-4 py-2 rounded-full bg-white/10 text-white hover:bg-white/20" onClick={onDevModeToggle}>Fechar</button>
              </div>
              <div className="mt-2 text-white/70 text-sm">Imortalidade, teleporte livre e atalhos instantâneos com a tecla `ç`.</div>
            </div>
            <div className="grid md:grid-cols-[1.2fr_0.8fr] gap-0">
              <div className="p-6 space-y-4">
                <div className={`rounded-2xl p-4 border ${devMode ? 'border-emerald-400/50 bg-emerald-400/10' : 'border-white/10 bg-white/5'}`}>
                  <div className="flex items-center justify-between">
                    <div><div className="text-white font-semibold">Imortalidade</div><div className="text-white/60 text-xs">Mantém vida, mana e energia no máximo.</div></div>
                    <button className="px-4 py-2 rounded-full bg-fuchsia-500 text-white font-bold" onClick={onDevToggleInvulnerability}>{devMode ? 'Ativo' : 'Ativar'}</button>
                  </div>
                </div>
                <div className="rounded-2xl p-4 border border-white/10 bg-white/5">
                  <div className="text-white font-semibold mb-3">Teleporte rápido</div>
                  <div className="grid grid-cols-2 gap-2 max-h-[280px] overflow-y-auto pr-1">
                    {Object.entries(BIOME_NAMES).map(([key, label]) => (
                      <button key={key} className="text-left rounded-xl border border-white/10 bg-slate-950/60 px-3 py-3 hover:border-fuchsia-300/70 hover:bg-fuchsia-500/10 transition" onClick={() => onDevTeleport?.(key)}>
                        <div className="text-white font-medium">{label}</div>
                        <div className="text-white/45 text-[11px]">{key}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-6 border-t md:border-t-0 md:border-l border-white/10 bg-black/20">
                <div className="text-white font-semibold mb-3">Atalhos</div>
                <div className="space-y-3 text-sm">
                  <div className="rounded-2xl p-4 bg-white/5 border border-white/10"><div className="text-fuchsia-200 font-bold">ç</div><div className="text-white/70">Abre e fecha este painel dev.</div></div>
                  <div className="rounded-2xl p-4 bg-white/5 border border-white/10"><div className="text-fuchsia-200 font-bold">Clique em um bioma</div><div className="text-white/70">Teleporta você para a região escolhida instantaneamente.</div></div>
                  <div className="rounded-2xl p-4 bg-white/5 border border-white/10"><div className="text-fuchsia-200 font-bold">Imortalidade</div><div className="text-white/70">Você não morre, mas ainda pode testar combate e mapa.</div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2">
        <div className="bg-black/50 backdrop-blur-sm rounded-lg px-3 py-1.5 border border-white/10 text-white/60 text-[10px] flex gap-3 flex-wrap justify-center max-w-[95vw]">
          <span>WASD: Mover</span><span>Espaço/Clique: Atacar</span><span>Tab: Estilo</span><span className="text-yellow-300">Q/R/Z: Ataques 1/2/3</span><span className="text-orange-300">X: Especial</span><span className="text-cyan-300">G: Habilidade</span><span className="text-green-300">T: Auto-treino</span><span>N: Painel Skills</span><span>I/C/J/K/M: Painéis</span><span className="text-fuchsia-300">ç: Dev</span>
        </div>
      </div>

      {nearNPC && <div className="absolute bottom-16 left-1/2 -translate-x-1/2 pointer-events-auto"><div className="bg-black/80 backdrop-blur-sm rounded-lg px-4 py-2 border-2 border-yellow-400 text-center"><div className="text-yellow-400 text-sm font-bold">{nearNPC.name}</div><div className="text-white/80 text-xs mt-0.5">[ESPAÇO] para conversar</div></div></div>}

      <div className="absolute top-20 left-1/2 -translate-x-1/2 space-y-1">
        {notifications.map((n, i) => (<div key={i} className="text-center animate-fade-up" style={{ opacity: Math.min(1, n.timer) }}><span className={`px-3 py-1 rounded-full text-sm font-bold shadow-lg ${n.type === 'level' ? 'bg-yellow-500 text-black' : n.type === 'death' ? 'bg-red-600 text-white' : n.type === 'quest' ? 'bg-green-600 text-white' : n.type === 'achievement' ? 'bg-purple-600 text-white' : n.type === 'boss' ? 'bg-red-500 text-white' : n.type === 'warning' ? 'bg-orange-500 text-white' : 'bg-black/70 text-white'}`}>{n.text}</span></div>))}
      </div>

      {showLevelUp && <div className="absolute inset-0 flex items-center justify-center"><div className="text-5xl font-black text-yellow-400 animate-bounce drop-shadow-lg">⬆️ NÍVEL {playerLevel}!</div></div>}
    </div>
  );
}
