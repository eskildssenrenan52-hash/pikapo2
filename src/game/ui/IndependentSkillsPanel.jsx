import React, { useState } from 'react';
import { INDEPENDENT_SKILLS, INDEPENDENT_SKILL_IDS } from '../data/independentSkills';
import { ensureIndependentSkills } from '../systems/IndependentSkillsSystem';

export default function IndependentSkillsPanel({ player, engine }) {
  ensureIndependentSkills(player);
  const [selected, setSelected] = useState('melee');
  const def = INDEPENDENT_SKILLS[selected];
  const s = player.independentSkills[selected];

  const cdOf = (id) => Math.max(0, player.independentCooldowns?.[id] || 0);

  return (
    <div className="text-white text-xs space-y-3" style={{ fontFamily: 'monospace' }}>
      {/* Resumo das 4 skills */}
      <div className="grid grid-cols-4 gap-2">
        {INDEPENDENT_SKILL_IDS.map(id => {
          const sk = player.independentSkills[id];
          const d = INDEPENDENT_SKILLS[id];
          const pct = Math.min(100, (sk.xp / sk.xpToNext) * 100);
          const active = selected === id;
          return (
            <button
              key={id}
              onClick={() => setSelected(id)}
              className={`pixel-slot p-2 text-left transition ${active ? 'border-yellow-400' : ''}`}
              style={{ borderColor: active ? '#facc15' : d.color }}
            >
              <div className="flex items-center justify-between">
                <span className="text-lg">{d.icon}</span>
                <span className="font-bold text-sm" style={{ color: d.color }}>Nv {sk.level}</span>
              </div>
              <div className="text-[10px] text-white/70 truncate">{d.short}</div>
              <div className="h-1.5 mt-1 bg-black/50 overflow-hidden rounded">
                <div className="h-full" style={{ width: `${pct}%`, backgroundColor: d.color }} />
              </div>
              <div className="text-[9px] text-white/40 mt-0.5">{sk.xp}/{sk.xpToNext}</div>
            </button>
          );
        })}
      </div>

      {/* Detalhe da skill selecionada */}
      <div className="pixel-slot p-3 space-y-2" style={{ borderColor: def.color }}>
        <div className="flex items-center gap-2">
          <span className="text-2xl">{def.icon}</span>
          <div>
            <div className="font-bold text-base" style={{ color: def.color }}>{def.name}</div>
            <div className="text-[10px] text-white/60">{def.desc}</div>
          </div>
          <div className="ml-auto text-right">
            <div className="font-bold text-lg">Nv {s.level}</div>
            <div className="text-[10px] text-white/50">{s.xp}/{s.xpToNext} XP</div>
          </div>
        </div>
        <div className="text-[10px] text-green-300">📈 {def.bonusDescription}</div>
        <div className="text-[10px] text-white/40 italic">XP: {def.xpRule}</div>

        {/* Mecânica passiva */}
        <div className="pixel-slot p-2 mt-2 bg-black/30" style={{ borderColor: 'rgba(255,215,0,0.4)' }}>
          <div className="font-bold text-yellow-300">{def.mechanic.icon} Mecânica · {def.mechanic.name}</div>
          <div className="text-[10px] text-white/70">{def.mechanic.desc}</div>
        </div>

        {/* Habilidade */}
        <AbilityCard def={def} ability={def.ability} kind="ability"
          locked={s.level < (def.ability.minLevel || 1)}
          cd={cdOf(def.ability.id)} hotkey="G" engine={engine} />

        {/* Poder Especial */}
        <AbilityCard def={def} ability={def.special} kind="special"
          locked={s.level < (def.special.minLevel || 1)}
          cd={cdOf(def.special.id)} hotkey="X" engine={engine} />

        {/* Ataques 1/2/3 */}
        <div className="grid grid-cols-3 gap-2 mt-1">
          {def.attacks.map((atk, i) => {
            const locked = s.level < (atk.minLevel || 1);
            const cd = cdOf(atk.id);
            const hk = ['Q', 'R', 'Z'][i];
            return (
              <button
                key={atk.id}
                disabled={locked || cd > 0}
                onClick={() => engine.useIndependentAbility(def.id, atk.id)}
                className={`pixel-slot p-2 text-left ${locked ? 'opacity-40' : 'hover:border-yellow-300'}`}
                style={{ borderColor: locked ? undefined : def.color }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold">{atk.icon} Atq {i + 1}</span>
                  <span className="text-[9px] text-white/40">[{hk}]</span>
                </div>
                <div className="text-[10px] truncate">{atk.name}</div>
                <div className="text-[9px] text-white/60 line-clamp-2 h-7">{atk.desc}</div>
                <div className="text-[9px] text-blue-300 mt-1">
                  💧 {atk.manaCost} · ⏱ {atk.cooldown}s
                </div>
                {locked && <div className="text-[9px] text-red-400 mt-0.5">🔒 Nv {atk.minLevel}</div>}
                {!locked && cd > 0 && <div className="text-[9px] text-orange-400 mt-0.5">CD {cd.toFixed(1)}s</div>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Auto-train config */}
      <AutoTrainControls engine={engine} />
    </div>
  );
}

function AbilityCard({ def, ability, kind, locked, cd, hotkey, engine }) {
  const titleColor = kind === 'special' ? '#ff9100' : '#4fc3f7';
  const titleLabel = kind === 'special' ? '⭐ Poder Especial' : '🌀 Habilidade';
  return (
    <button
      disabled={locked || cd > 0}
      onClick={() => engine.useIndependentAbility(def.id, ability.id)}
      className={`pixel-slot p-2 w-full text-left mt-1 ${locked ? 'opacity-50' : 'hover:border-yellow-300'}`}
      style={{ borderColor: titleColor }}
    >
      <div className="flex items-center justify-between">
        <span className="font-bold" style={{ color: titleColor }}>{titleLabel}</span>
        <span className="text-[9px] text-white/40">[{hotkey}]</span>
      </div>
      <div className="font-bold mt-0.5">{ability.icon} {ability.name}</div>
      <div className="text-[10px] text-white/70">{ability.desc}</div>
      <div className="text-[10px] text-blue-300 mt-1">
        💧 {ability.manaCost} · ⏱ {ability.cooldown}s
        {ability.duration ? ` · ${ability.duration}s` : ''}
      </div>
      {locked && <div className="text-[10px] text-red-400">🔒 Requer nível {ability.minLevel}</div>}
      {!locked && cd > 0 && <div className="text-[10px] text-orange-400">⏳ {cd.toFixed(1)}s</div>}
    </button>
  );
}

function AutoTrainControls({ engine }) {
  const at = engine.autoTrainSystem;
  const [, force] = useState(0);
  const refresh = () => force(x => x + 1);
  if (!at) return null;
  return (
    <div className="pixel-slot p-2 space-y-1" style={{ borderColor: '#22c55e' }}>
      <div className="flex items-center justify-between">
        <span className="font-bold text-green-400">🎯 Treinamento Automático</span>
        <button
          className={`pixel-btn-sm ${at.enabled ? 'border-green-400 text-green-300' : ''}`}
          onClick={() => { at.toggle(); refresh(); }}
        >
          {at.enabled ? 'ATIVO' : 'INATIVO'} [T]
        </button>
      </div>
      <div className="text-[10px] text-white/60">
        Raio: <input type="range" min={80} max={500} value={at.radius}
          onChange={e => { at.setRadius(+e.target.value); refresh(); }} className="align-middle" />
        <span className="text-white ml-1">{at.radius}px</span>
      </div>
      <div className="text-[10px] text-white/60">
        Pausar com HP &lt; <input type="range" min={5} max={95} value={Math.floor(at.minHpPct * 100)}
          onChange={e => { at.setMinHpPct(+e.target.value / 100); refresh(); }} className="align-middle" />
        <span className="text-white ml-1">{Math.floor(at.minHpPct * 100)}%</span>
      </div>
      <div className="text-[10px] text-white/60">
        Pausar com MP &lt; <input type="range" min={0} max={95} value={Math.floor(at.minMpPct * 100)}
          onChange={e => { at.setMinMpPct(+e.target.value / 100); refresh(); }} className="align-middle" />
        <span className="text-white ml-1">{Math.floor(at.minMpPct * 100)}%</span>
      </div>
    </div>
  );
}
