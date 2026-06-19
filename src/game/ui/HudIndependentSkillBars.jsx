import React from 'react';
import { INDEPENDENT_SKILLS, INDEPENDENT_SKILL_IDS } from '../data/independentSkills';

export default function HudIndependentSkillBars({ player }) {
  if (!player?.independentSkills) return null;
  return (
    <div className="bg-black/60 backdrop-blur-sm rounded-lg p-2 border border-white/10 space-y-1 mt-1">
      <div className="text-[10px] text-white/50 font-bold tracking-widest">SKILLS</div>
      {INDEPENDENT_SKILL_IDS.map(id => {
        const d = INDEPENDENT_SKILLS[id];
        const s = player.independentSkills[id];
        const pct = Math.min(100, (s.xp / s.xpToNext) * 100);
        return (
          <div key={id} className="flex items-center gap-1.5">
            <span className="text-sm w-5 text-center">{d.icon}</span>
            <span className="text-[10px] text-white w-8 font-bold">Nv{s.level}</span>
            <div className="flex-1 h-1.5 bg-black/50 rounded overflow-hidden">
              <div className="h-full" style={{ width: `${pct}%`, backgroundColor: d.color }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
