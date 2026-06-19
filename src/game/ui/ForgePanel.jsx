import React, { useState, useEffect } from 'react';
import { ORES, ORE_RARITIES, FORGE_RECIPES } from '../data/ores';

const CATEGORY_LABELS = { weapon: 'Armas', armor: 'Armaduras', jewelry: 'Joias', special: 'Especial' };
const RARITY_ORDER = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic'];

// Renders a beautiful ore crystal/gem visual on a canvas
function OreVisual({ ore, size = 48 }) {
  const canvasRef = React.useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !ore) return;
    const ctx = canvas.getContext('2d');
    const s = size;
    ctx.clearRect(0, 0, s, s);

    const cx = s / 2, cy = s / 2;
    const r = s * 0.38;

    // Glow background
    if (ORE_RARITIES[ore.rarity]?.glow) {
      const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, r * 1.6);
      grd.addColorStop(0, ORE_RARITIES[ore.rarity].glow);
      grd.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Crystal/gem shape based on rarity
    const col = ore.color;
    const vein = ore.veinColor;
    const spark = ore.sparkColor;

    if (ore.gem) {
      // Gem: octagon
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 - Math.PI / 8;
        const ri = i % 2 === 0 ? r : r * 0.65;
        if (i === 0) ctx.moveTo(cx + Math.cos(a) * ri, cy + Math.sin(a) * ri);
        else ctx.lineTo(cx + Math.cos(a) * ri, cy + Math.sin(a) * ri);
      }
      ctx.closePath();
      const gemGrd = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
      gemGrd.addColorStop(0, spark || '#fff');
      gemGrd.addColorStop(0.4, col);
      gemGrd.addColorStop(1, vein);
      ctx.fillStyle = gemGrd;
      ctx.fill();
      // Facet lines
      ctx.strokeStyle = `rgba(255,255,255,0.3)`;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(cx, cy - r * 0.7);
      ctx.lineTo(cx - r * 0.5, cy + r * 0.4);
      ctx.moveTo(cx, cy - r * 0.7);
      ctx.lineTo(cx + r * 0.5, cy + r * 0.4);
      ctx.moveTo(cx - r * 0.5, cy + r * 0.4);
      ctx.lineTo(cx + r * 0.5, cy + r * 0.4);
      ctx.stroke();
    } else if (ore.rarity === 'mythic' || ore.rarity === 'legendary') {
      // Starburst shape
      ctx.beginPath();
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const ri = i % 2 === 0 ? r : r * 0.5;
        if (i === 0) ctx.moveTo(cx + Math.cos(a) * ri, cy + Math.sin(a) * ri);
        else ctx.lineTo(cx + Math.cos(a) * ri, cy + Math.sin(a) * ri);
      }
      ctx.closePath();
      const stGrd = ctx.createRadialGradient(cx - r * 0.2, cy - r * 0.2, 0, cx, cy, r);
      stGrd.addColorStop(0, spark || '#fff');
      stGrd.addColorStop(0.5, col);
      stGrd.addColorStop(1, vein);
      ctx.fillStyle = stGrd;
      ctx.fill();
    } else {
      // Rock/chunk shape
      ctx.beginPath();
      const pts = 7;
      for (let i = 0; i < pts; i++) {
        const a = (i / pts) * Math.PI * 2;
        const jitter = 0.7 + ((i * 37 + 13) % 10) / 30;
        const ri = r * jitter;
        if (i === 0) ctx.moveTo(cx + Math.cos(a) * ri, cy + Math.sin(a) * ri);
        else ctx.lineTo(cx + Math.cos(a) * ri, cy + Math.sin(a) * ri);
      }
      ctx.closePath();
      const rGrd = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
      rGrd.addColorStop(0, spark || '#ddd');
      rGrd.addColorStop(0.45, col);
      rGrd.addColorStop(1, vein);
      ctx.fillStyle = rGrd;
      ctx.fill();
      // Vein lines
      ctx.strokeStyle = vein;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.3, cy - r * 0.1);
      ctx.lineTo(cx + r * 0.2, cy + r * 0.3);
      ctx.moveTo(cx + r * 0.1, cy - r * 0.4);
      ctx.lineTo(cx - r * 0.2, cy + r * 0.1);
      ctx.stroke();
    }

    // Sparkle on top
    ctx.fillStyle = spark || '#ffffff';
    ctx.beginPath();
    ctx.arc(cx - r * 0.25, cy - r * 0.3, r * 0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 0.6;
    ctx.beginPath();
    ctx.arc(cx + r * 0.1, cy - r * 0.45, r * 0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }, [ore, size]);

  return <canvas ref={canvasRef} width={size} height={size} style={{ imageRendering: 'crisp-edges' }} />;
}

function countMaterial(player, oreId) {
  if (!player?.inventory) return 0;
  return player.inventory
    .filter(i => i.oreId === oreId || i.templateId === oreId)
    .reduce((s, i) => s + (i.quantity || 1), 0);
}

function OreCard({ ore, count, onClick, selected }) {
  const rar = ORE_RARITIES[ore.rarity];
  return (
    <div
      onClick={onClick}
      className={`relative rounded-xl p-2 cursor-pointer border transition-all duration-200 ${
        selected ? 'border-yellow-400 bg-yellow-900/20 scale-105' : 'border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/25'
      }`}
    >
      {/* Glow overlay for rare+ */}
      {rar.glow && (
        <div className="absolute inset-0 rounded-xl opacity-20 pointer-events-none"
          style={{ background: `radial-gradient(circle, ${rar.glow} 0%, transparent 70%)` }} />
      )}
      <div className="flex flex-col items-center gap-1">
        <OreVisual ore={ore} size={52} />
        <div className="text-center">
          <div className="text-[10px] font-bold leading-tight" style={{ color: rar.color }}>{ore.name}</div>
          <div className="text-white/40 text-[9px]">{rar.label}</div>
          {count > 0 && (
            <div className="text-yellow-300 text-[10px] font-bold">x{count}</div>
          )}
        </div>
      </div>
    </div>
  );
}

function ForgeJobRow({ job }) {
  const [now, setNow] = useState(Date.now() / 1000);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now() / 1000), 200);
    return () => clearInterval(timer);
  }, []);
  const elapsed = now - job.startTime;
  const pct = Math.min(1, elapsed / job.duration);
  const remaining = Math.max(0, job.duration - elapsed);
  return (
    <div className="flex items-center gap-3 bg-white/5 rounded-lg px-3 py-2">
      <div className="text-2xl">⚒️</div>
      <div className="flex-1">
        <div className="text-white text-sm font-bold">{job.name}</div>
        <div className="h-2 bg-white/10 rounded-full mt-1 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-orange-500 to-yellow-400 rounded-full transition-all duration-200"
            style={{ width: `${pct * 100}%` }} />
        </div>
      </div>
      <div className="text-white/50 text-xs">{remaining.toFixed(0)}s</div>
    </div>
  );
}

export default function ForgePanel({ player, engine }) {
  const [tab, setTab] = useState('ores');
  const [selectedOre, setSelectedOre] = useState(null);
  const [forgeCategory, setForgeCategory] = useState('weapon');
  const [forgeStatus, setForgeStatus] = useState(null);
  const [, forceUpdate] = useState(0);

  const mining = engine?.miningSystem;
  if (!mining) return <div className="text-white/50 p-4">Sistema de mineração não disponível.</div>;

  const queue = mining.forgeQueue;
  const completed = mining.completedItems;

  const miningLevel = player?.professions?.mining?.level || 1;
  const smithingLevel = player?.professions?.smithing?.level || 1;

  const oreList = Object.values(ORES).sort(
    (a, b) => RARITY_ORDER.indexOf(a.rarity) - RARITY_ORDER.indexOf(b.rarity) || a.level - b.level
  );

  const recipesForCategory = FORGE_RECIPES.filter(r => r.category === forgeCategory);

  const handleForge = (recipeId) => {
    const result = mining.startForge(recipeId, player);
    if (result.ok) {
      setForgeStatus({ ok: true, text: 'Forjando...' });
    } else {
      setForgeStatus({ ok: false, text: result.reason });
    }
    setTimeout(() => setForgeStatus(null), 2500);
    forceUpdate(n => n + 1);
  };

  const handleCollect = () => {
    mining.collectCompleted(player);
    forceUpdate(n => n + 1);
  };

  return (
    <div className="flex flex-col gap-3 p-1">
      {/* Top skill info */}
      <div className="grid grid-cols-2 gap-2">
        <div className="bg-orange-950/40 border border-orange-800/40 rounded-xl px-3 py-2">
          <div className="text-orange-300 text-xs font-bold">⛏️ Mineração</div>
          <div className="text-white font-bold text-lg">Nível {miningLevel}</div>
          <div className="h-1.5 bg-white/10 rounded-full mt-1">
            <div className="h-full bg-orange-400 rounded-full"
              style={{ width: `${((player?.professions?.mining?.exp || 0) / (miningLevel * 100)) * 100}%` }} />
          </div>
          <div className="text-white/40 text-[10px] mt-0.5">
            {player?.professions?.mining?.exp || 0} / {miningLevel * 100} XP
          </div>
        </div>
        <div className="bg-gray-900/40 border border-gray-700/40 rounded-xl px-3 py-2">
          <div className="text-gray-300 text-xs font-bold">🔨 Ferraria</div>
          <div className="text-white font-bold text-lg">Nível {smithingLevel}</div>
          <div className="h-1.5 bg-white/10 rounded-full mt-1">
            <div className="h-full bg-gray-400 rounded-full"
              style={{ width: `${((player?.professions?.smithing?.exp || 0) / (smithingLevel * 120)) * 100}%` }} />
          </div>
          <div className="text-white/40 text-[10px] mt-0.5">
            {player?.professions?.smithing?.exp || 0} / {smithingLevel * 120} XP
          </div>
        </div>
      </div>

      {/* Tab switcher */}
      <div className="flex gap-1">
        {[['ores', '⛏️ Minérios'], ['forge', '🔨 Forja'], ['queue', `⚒️ Fila (${queue.length})`]].map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)}
            className={`flex-1 text-xs py-1.5 rounded-lg font-bold transition-colors ${
              tab === key ? 'bg-yellow-600/80 text-white' : 'bg-white/5 text-white/50 hover:bg-white/10'
            }`}>
            {label}
          </button>
        ))}
      </div>

      {/* ── ORES TAB ──────────────────────────────────────────────── */}
      {tab === 'ores' && (
        <div className="flex gap-3">
          {/* Grid */}
          <div className="flex-1 grid grid-cols-4 gap-1.5 max-h-80 overflow-y-auto pr-1">
            {oreList.map(ore => (
              <OreCard
                key={ore.id}
                ore={ore}
                count={countMaterial(player, ore.id)}
                selected={selectedOre?.id === ore.id}
                onClick={() => setSelectedOre(ore)}
              />
            ))}
          </div>

          {/* Detail */}
          <div className="w-44 shrink-0">
            {selectedOre ? (
              <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                <div className="flex justify-center mb-2">
                  <OreVisual ore={selectedOre} size={72} />
                </div>
                <div className="font-bold text-sm" style={{ color: ORE_RARITIES[selectedOre.rarity].color }}>
                  {selectedOre.name}
                </div>
                <div className="text-white/40 text-[10px]">{ORE_RARITIES[selectedOre.rarity].label}</div>
                <div className="text-white/60 text-[11px] mt-1">{selectedOre.description}</div>
                <div className="mt-2 space-y-0.5 text-[10px]">
                  <div className="flex justify-between">
                    <span className="text-white/40">Nível min.</span>
                    <span className="text-white">{selectedOre.level}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">XP miner.</span>
                    <span className="text-orange-300">{selectedOre.miningXp}</span>
                  </div>
                  {!selectedOre.noSmelt && (
                    <div className="flex justify-between">
                      <span className="text-white/40">Tempo forja</span>
                      <span className="text-yellow-300">{selectedOre.smeltingTime}s</span>
                    </div>
                  )}
                  {(selectedOre.magical) && (
                    <div className="text-purple-300">✨ Mágico</div>
                  )}
                  {(selectedOre.gem) && (
                    <div className="text-cyan-300">💎 Gema</div>
                  )}
                </div>
                <div className="mt-2 text-[9px] text-white/30">Biomas:</div>
                <div className="text-[9px] text-white/50 leading-tight">{selectedOre.biomes.join(', ')}</div>
                <div className="mt-2 font-bold text-yellow-300 text-sm">
                  Você possui: {countMaterial(player, selectedOre.id)}
                </div>
              </div>
            ) : (
              <div className="bg-white/5 rounded-xl p-3 border border-white/10 text-white/30 text-xs text-center">
                Selecione um minério para ver detalhes
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── FORGE TAB ─────────────────────────────────────────────── */}
      {tab === 'forge' && (
        <div className="space-y-2">
          {/* Category pills */}
          <div className="flex gap-1 flex-wrap">
            {Object.entries(CATEGORY_LABELS).map(([k, label]) => (
              <button key={k} onClick={() => setForgeCategory(k)}
                className={`text-xs px-3 py-1 rounded-full font-bold transition-colors ${
                  forgeCategory === k ? 'bg-orange-600 text-white' : 'bg-white/10 text-white/50 hover:bg-white/20'
                }`}>
                {label}
              </button>
            ))}
          </div>

          {forgeStatus && (
            <div className={`text-xs px-3 py-2 rounded-lg font-bold text-center ${
              forgeStatus.ok ? 'bg-green-900/50 text-green-300' : 'bg-red-900/50 text-red-300'
            }`}>
              {forgeStatus.text}
            </div>
          )}

          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {recipesForCategory.map(recipe => {
              const canSmith = smithingLevel >= recipe.level;
              const missing = recipe.ingredients.filter(ing => countMaterial(player, ing.id) < ing.qty);
              const hasAll = missing.length === 0;
              const busy = queue.length >= 3;

              return (
                <div key={recipe.id}
                  className={`rounded-xl p-3 border ${canSmith ? 'border-white/15 bg-white/5' : 'border-white/5 bg-white/3 opacity-60'}`}>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <div className="font-bold text-sm text-white">{recipe.name}</div>
                      <div className="text-white/40 text-[10px]">Ferraria nível {recipe.level} · {recipe.time}s</div>
                      {/* Result preview */}
                      <div className="text-white/60 text-[10px] mt-0.5">
                        → {recipe.result.name}
                        {recipe.result.baseAtk ? ` ⚔️+${recipe.result.baseAtk}` : ''}
                        {recipe.result.baseDef ? ` 🛡️+${recipe.result.baseDef}` : ''}
                        {recipe.result.baseMAtk ? ` ✨+${recipe.result.baseMAtk}` : ''}
                      </div>
                      {/* Ingredients */}
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {recipe.ingredients.map(ing => {
                          const ore = ORES[ing.id];
                          const have = countMaterial(player, ing.id);
                          const ok = have >= ing.qty;
                          return (
                            <div key={ing.id}
                              className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] ${
                                ok ? 'bg-green-900/30 text-green-300' : 'bg-red-900/30 text-red-300'
                              }`}>
                              <OreVisual ore={ore} size={16} />
                              <span>{ore?.name}</span>
                              <span>{have}/{ing.qty}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    <button
                      onClick={() => handleForge(recipe.id)}
                      disabled={!canSmith || !hasAll || busy}
                      className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                        canSmith && hasAll && !busy
                          ? 'bg-orange-600 hover:bg-orange-500 text-white'
                          : 'bg-white/10 text-white/30 cursor-not-allowed'
                      }`}>
                      {!canSmith ? `Nív.${recipe.level}` : !hasAll ? 'Falta' : busy ? 'Cheio' : 'Forjar'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── QUEUE TAB ─────────────────────────────────────────────── */}
      {tab === 'queue' && (
        <div className="space-y-2">
          {queue.length === 0 && completed.length === 0 ? (
            <div className="text-white/30 text-sm text-center py-8">Fila de forja vazia</div>
          ) : (
            <>
              {completed.length > 0 && (
                <div className="bg-green-900/20 border border-green-700/40 rounded-xl p-3">
                  <div className="text-green-300 font-bold text-sm mb-2">✅ Prontos para coletar ({completed.length})</div>
                  {completed.map((item, i) => (
                    <div key={i} className="text-white/70 text-xs">{item.name}</div>
                  ))}
                  <button onClick={handleCollect}
                    className="mt-2 w-full bg-green-700 hover:bg-green-600 text-white text-xs font-bold py-1.5 rounded-lg">
                    Coletar Tudo
                  </button>
                </div>
              )}
              {queue.map((job, i) => <ForgeJobRow key={i} job={job} />)}
            </>
          )}
        </div>
      )}
    </div>
  );
}
