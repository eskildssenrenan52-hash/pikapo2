import React, { useState } from 'react';
import { MONSTER_FAMILIES } from '../data/monsters';
import { getBestiaryProgress } from '../systems/BestiarySystem';

export default function BestiaryPanel({ player }) {
  const [filter, setFilter] = useState('all');
  const progress = getBestiaryProgress(player);
  const bestiary = player.bestiary || {};

  const families = Object.entries(MONSTER_FAMILIES);
  const filtered = families.filter(([k]) => {
    if (filter === 'discovered') return !!bestiary[k];
    if (filter === 'unknown') return !bestiary[k];
    return true;
  });

  return (
    <div className="text-white text-xs space-y-2" style={{ fontFamily: 'monospace' }}>
      <div className="flex items-center justify-between">
        <span className="font-bold text-yellow-300">📖 Bestiário</span>
        <span className="text-white/60">{progress.discovered}/{progress.total} ({progress.pct}%)</span>
      </div>
      <div className="flex gap-1">
        {['all', 'discovered', 'unknown'].map(k => (
          <button key={k} onClick={() => setFilter(k)}
            className={`pixel-btn-sm ${filter === k ? 'border-yellow-400 text-yellow-300' : ''}`}>
            {k === 'all' ? 'Todos' : k === 'discovered' ? 'Vistos' : 'Desconhecidos'}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2 max-h-96 overflow-y-auto">
        {filtered.map(([key, fam]) => {
          const entry = bestiary[key];
          const seen = !!entry;
          return (
            <div key={key} className={`pixel-slot p-2 ${seen ? '' : 'opacity-50'}`}>
              <div className="font-bold flex items-center justify-between">
                <span>{fam.icon || '👹'} {seen ? fam.name : '???'}</span>
                {seen && <span className="text-yellow-300">×{entry.killed}</span>}
              </div>
              {seen ? (
                <>
                  <div className="text-[10px] text-white/60">Nv. máx visto: {entry.level}</div>
                  <div className="text-[10px] text-white/40">{fam.desc || ''}</div>
                </>
              ) : (
                <div className="text-[10px] text-white/40">Derrote para revelar</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
