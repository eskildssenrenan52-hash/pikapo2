import React, { useState, useEffect } from 'react';
import { RARITIES, EQUIPMENT_SLOTS, SLOT_NAMES } from '../constants';
import { SKILL_TREES, getSkillsForStyle, ALL_COMBAT_STYLES, COMBAT_STYLE_NAMES } from '../data/skills';
import { ACHIEVEMENTS } from '../data/achievements';
import { getStatName } from '../data/items';
import ForgePanel from './ForgePanel';
import { CUSTOMIZATION_CATEGORIES, CUSTOMIZATION_CATEGORY_NAMES, ALL_CUSTOMIZATION, getDefaultCustomization } from '../data/customization';
import { eventBus } from '../core/EventBus';
import IndependentSkillsPanel from './IndependentSkillsPanel';
import BestiaryPanel from './BestiaryPanel';
import MountsPanel from './MountsPanel';
import { TITLE_CATEGORIES, TITLES, getTitleBonus } from '../data/titles';
import { FACTIONS, getReputationLevel, REPUTATION_LEVELS, FACTION_REWARDS, FACTION_QUESTS } from '../data/factions';
import { RELICS, RELIC_SETS, ARTIFACTS, calculateSetBonus, getRelicEffect } from '../data/relics';
import { WORLD_EVENTS } from '../data/worldEvents';
import { WEEKLY_CHALLENGES, calculateChallengeProgress, calculateTierReward } from '../data/weeklyChallenges';
import { ARENA_MODES, ARENA_MILESTONES, ARENA_BOSSES } from '../data/arena';

const TABS = [
  { key: 'forge',     label: 'Forja',      subtitle: 'Mineração e Forja' },
  { key: 'stats', label: 'Stats', subtitle: 'Estatisticas' },
  { key: 'inventory', label: 'Inventory', subtitle: 'Inventario' },
  { key: 'indepskills', label: 'Skills', subtitle: 'Skills Independentes [N]' },
  { key: 'skills', label: 'Talentos', subtitle: 'Arvore de Talentos' },
  { key: 'mounts', label: 'Montarias', subtitle: 'Montarias [H]' },
  { key: 'titles', label: 'Titulos', subtitle: 'Titulos [Y]' },
  { key: 'factions', label: 'Facoes', subtitle: 'Facoes [U]' },
  { key: 'relics', label: 'Reliquias', subtitle: 'Reliquias [O]' },
  { key: 'events', label: 'Eventos', subtitle: 'Eventos Mundiais [P]' },
  { key: 'arena', label: 'Arena', subtitle: 'Arena Infinita [L]' },
  { key: 'bestiary', label: 'Bestiario', subtitle: 'Bestiario' },
  { key: 'quests', label: 'Missoes', subtitle: 'Missoes' },
  { key: 'achievements', label: 'Conquistas', subtitle: 'Conquistas' },
  { key: 'customize', label: 'Customize', subtitle: 'Personalizacao' }
];

export default function GamePanels({ engine }) {
  const [activePanel, setActivePanel] = useState(null);

  useEffect(() => {
    const handler = (panel) => {
      if (panel === null) { setActivePanel(null); return; }
      setActivePanel(prev => prev === panel ? null : panel);
    };
    eventBus.on('togglePanel', handler);
    return () => eventBus.off?.('togglePanel', handler);
  }, []);

  if (!engine) return null;
  const player = engine.getPlayer();
  if (!player) return null;

  return (
    <>
      {/* Small left-side launcher */}
      <div className="absolute left-3 top-1/2 -translate-y-1/2 flex flex-col gap-1 pointer-events-auto" style={{ zIndex: 15 }}>
        {TABS.map(t => (
          <button
            key={t.key}
            onClick={() => setActivePanel(activePanel === t.key ? null : t.key)}
            className={`pixel-btn-sm ${activePanel === t.key ? 'border-yellow-400 text-yellow-300' : ''}`}
            style={{ minWidth: 80 }}
          >
            {t.label}
          </button>
        ))}
        <button onClick={() => engine.forceSave()} className="pixel-btn-sm">Salvar</button>
      </div>

      {activePanel && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ zIndex: 30 }}>
          <div className="pixel-window pointer-events-auto" style={{ width: 'min(720px, 92vw)', maxHeight: '85vh' }}>
            {/* Tab row like the screenshot */}
            <div className="pixel-window-header flex-col items-stretch gap-2">
              <div className="flex gap-2 flex-wrap justify-center">
                {TABS.map(t => (
                  <button
                    key={t.key}
                    onClick={() => setActivePanel(t.key)}
                    className={`pixel-tab ${activePanel === t.key ? 'active' : ''}`}
                  >
                    {t.label}
                  </button>
                ))}
                <button onClick={() => setActivePanel(null)} className="pixel-btn-x ml-2">X</button>
              </div>
            </div>
            <div className="pixel-window-body overflow-y-auto scrollbar-thin" style={{ maxHeight: 'calc(85vh - 160px)' }}>
              {activePanel === 'forge'     && <ForgePanel player={player} engine={engine} />}
              {activePanel === 'stats' && <StatsPanel player={player} engine={engine} />}
              {activePanel === 'inventory' && <InventoryPanel player={player} engine={engine} />}
              {activePanel === 'indepskills' && <IndependentSkillsPanel player={player} engine={engine} />}
              {activePanel === 'skills' && <SkillsPanel player={player} engine={engine} />}
              {activePanel === 'mounts' && <MountsPanel player={player} engine={engine} />}
              {activePanel === 'titles' && <TitlesPanel player={player} engine={engine} />}
              {activePanel === 'factions' && <FactionsPanel player={player} engine={engine} />}
              {activePanel === 'relics' && <RelicsPanel player={player} engine={engine} />}
              {activePanel === 'events' && <EventsPanel player={player} engine={engine} />}
              {activePanel === 'arena' && <ArenaPanel player={player} engine={engine} />}
              {activePanel === 'bestiary' && <BestiaryPanel player={player} />}
              {activePanel === 'quests' && <QuestsPanel player={player} />}
              {activePanel === 'achievements' && <AchievementsPanel player={player} />}
              {activePanel === 'customize' && <CustomizationPanel player={player} engine={engine} />}
            </div>
            <div className="pixel-window-footer">
              <div className="pixel-banner">
                {TABS.find(t => t.key === activePanel)?.subtitle || ''}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function StatsPanel({ player, engine }) {
  const stats = [
    { name: 'Ataque Físico', value: player.atk, key: 'atk' },
    { name: 'Ataque Mágico', value: player.mAtk, key: 'mAtk' },
    { name: 'Defesa Física', value: player.def, key: 'def' },
    { name: 'Defesa Mágica', value: player.mDef, key: 'mDef' },
    { name: 'Vida Máxima', value: player.maxHp, key: 'hp' },
    { name: 'Mana Máxima', value: player.maxMp, key: 'mp' },
    { name: 'Velocidade', value: player.speed, key: 'spd' },
    { name: 'Chance Crítica', value: `${player.critChance}%`, key: 'crit' },
    { name: 'Dano Crítico', value: `${player.critDamage}%` },
    { name: 'Precisão', value: `${player.accuracy}` },
    { name: 'Esquiva', value: `${player.evasion}%` }
  ];
  return (
    <div className="text-white text-xs space-y-3" style={{ fontFamily: 'monospace' }}>
      {player.statPoints > 0 && (
        <div className="pixel-slot p-2">
          <div className="font-bold text-yellow-300 mb-1">🌟 {player.statPoints} pontos disponíveis</div>
          <div className="grid grid-cols-2 gap-1">
            {stats.filter(s => s.key).map(s => (
              <button key={s.key} onClick={() => engine.allocateStat(s.key)} className="pixel-btn-sm text-left">+ {s.name}</button>
            ))}
          </div>
        </div>
      )}
      <div className="grid grid-cols-2 gap-x-4 gap-y-1">
        {stats.map((s, i) => (
          <div key={i} className="flex justify-between border-b border-white/10 pb-0.5">
            <span className="text-white/60">{s.name}</span>
            <span className="font-bold">{s.value}</span>
          </div>
        ))}
      </div>
      <div>
        <div className="text-yellow-300 font-bold mb-1">Equipamento</div>
        {EQUIPMENT_SLOTS.map(slot => {
          const item = player.equipment[slot];
          return (
            <div key={slot} className="flex justify-between items-center border-b border-white/10 py-0.5">
              <span className="text-white/50">{SLOT_NAMES[slot]}</span>
              {item ? (
                <button onClick={() => engine.unequipItem(slot)} style={{ color: RARITIES[item.rarity]?.color }} className="hover:underline">
                  {item.icon} {item.name}
                </button>
              ) : <span className="text-white/30">— vazio —</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function InventoryPanel({ player, engine }) {
  const [selected, setSelected] = useState(null);
  const items = player.inventory;
  const totalSlots = Math.max(36, Math.ceil(items.length / 12) * 12);

  return (
    <div className="text-white text-xs space-y-3" style={{ fontFamily: 'monospace' }}>
      <div className="flex justify-between items-center">
        <span className="text-white/70">{items.length} / {player.inventorySize} slots</span>
        <span className="text-yellow-300">💰 {player.gold.toLocaleString()}</span>
      </div>
      <div className="grid grid-cols-12 gap-1">
        {Array.from({ length: totalSlots }).map((_, i) => {
          const item = items[i];
          const isSelected = item && selected?.id === item.id;
          return (
            <div
              key={i}
              onClick={() => item && setSelected(isSelected ? null : item)}
              className={`pixel-slot aspect-square flex items-center justify-center text-lg relative cursor-pointer ${isSelected ? 'selected' : ''}`}
              style={{
                borderColor: item ? (isSelected ? '#ffe000' : (RARITIES[item.rarity]?.color || 'rgba(255,255,255,0.35)')) : undefined
              }}
            >
              {item?.icon}
              {item?.stackable && item.quantity > 1 && (
                <span className="absolute bottom-0 right-0.5 text-[10px] font-bold bg-black/70 px-0.5">{item.quantity}</span>
              )}
            </div>
          );
        })}
      </div>

      {selected && (
        <div className="pixel-slot p-2 space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{selected.icon}</span>
            <div>
              <div className="font-bold" style={{ color: RARITIES[selected.rarity]?.color }}>{selected.name}</div>
              <div className="text-white/40 text-[10px]">{RARITIES[selected.rarity]?.name} · Nv. {selected.level}{selected.slot ? ` · ${SLOT_NAMES[selected.slot]}` : ''}</div>
            </div>
          </div>
          {selected.stats && Object.entries(selected.stats).map(([k, v]) => (
            <div key={k} className="text-green-400 text-[11px]">+{v} {getStatName(k)}</div>
          ))}
          {selected.type === 'consumable' && (
            <div className="text-blue-300 text-[11px]">{selected.subtype === 'heal' ? `❤️ +${selected.value} HP` : `💧 +${selected.value} MP`}</div>
          )}
          <div className="flex gap-1 mt-2 flex-wrap">
            {(selected.slot && selected.type !== 'consumable' && selected.type !== 'material') && (
              <button className="pixel-btn-sm" onClick={() => { engine.equipItem(selected); setSelected(null); }}>⚔️ Equipar</button>
            )}
            {selected.type === 'consumable' && (
              <button className="pixel-btn-sm" onClick={() => { engine.useItem(selected); setSelected(null); }}>🧪 Usar</button>
            )}
            <button className="pixel-btn-sm" onClick={() => { engine.sellItem(selected); setSelected(null); }}>
              💰 Vender ({(selected.sellPrice || 1) * (selected.quantity || 1)}g)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function SkillsPanel({ player, engine }) {
  const [selectedStyle, setSelectedStyle] = React.useState(player.combatStyle || 'melee');
  const [selectedTier, setSelectedTier] = React.useState(0);

  const treeData = SKILL_TREES[selectedStyle];
  if (!treeData) return null;

  const isCurrentStyle = selectedStyle === player.combatStyle;

  const styleColors = {
    melee: '#ef4444',
    ranged: '#22c55e',
    magic: '#3b82f6',
    necromancer: '#a855f7',
  };

  const tier = treeData.tiers[selectedTier];

  return (
    <div className="text-white text-xs space-y-3" style={{ fontFamily: 'monospace' }}>
      {/* Style selector */}
      <div className="grid grid-cols-4 gap-1">
        {ALL_COMBAT_STYLES.map(style => {
          const t = SKILL_TREES[style];
          const isCurrent = style === player.combatStyle;
          const isSelected = style === selectedStyle;
          return (
            <button
              key={style}
              onClick={() => { setSelectedStyle(style); setSelectedTier(0); }}
              className="p-1.5 rounded text-center transition-all"
              style={{
                background: isSelected ? `${styleColors[style]}30` : 'rgba(255,255,255,0.05)',
                border: isSelected ? `1px solid ${styleColors[style]}` : '1px solid rgba(255,255,255,0.15)',
              }}
            >
              <div className="text-base">{t.icon}</div>
              <div className="text-[9px] text-white/70 truncate">{t.name}</div>
              {isCurrent && <div className="text-[8px]" style={{ color: styleColors[style] }}>● ativo</div>}
            </button>
          );
        })}
      </div>

      {/* Tree header */}
      <div className="rounded p-2" style={{ background: `${styleColors[selectedStyle]}15`, border: `1px solid ${styleColors[selectedStyle]}40` }}>
        <div className="flex justify-between items-center">
          <div className="font-bold" style={{ color: styleColors[selectedStyle] }}>{treeData.icon} {treeData.name}</div>
          <div className="text-yellow-300">⭐ {player.skillPoints} pts</div>
        </div>
        <div className="text-white/50 text-[10px] mt-0.5">{treeData.description}</div>
        {!isCurrentStyle && (
          <button
            onClick={() => {
              player.combatStyle = selectedStyle;
              engine.updateUI();
            }}
            className="mt-1 text-[10px] px-2 py-0.5 rounded"
            style={{ background: `${styleColors[selectedStyle]}40`, border: `1px solid ${styleColors[selectedStyle]}` }}
          >
            Trocar para {treeData.name}
          </button>
        )}
      </div>

      {/* Tier tabs */}
      <div className="flex gap-1 overflow-x-auto pb-1">
        {treeData.tiers.map((t, i) => {
          const unlocked = player.level >= t.level;
          return (
            <button
              key={i}
              onClick={() => setSelectedTier(i)}
              className="flex-shrink-0 px-2 py-1 rounded text-[9px] font-bold transition-all"
              style={{
                background: selectedTier === i ? `${styleColors[selectedStyle]}50` : unlocked ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.03)',
                border: selectedTier === i ? `1px solid ${styleColors[selectedStyle]}` : '1px solid rgba(255,255,255,0.1)',
                color: unlocked ? (selectedTier === i ? '#fff' : '#aaa') : '#555',
              }}
            >
              {t.name}
              <span className="ml-1 text-[8px] text-white/40">Nv.{t.level}</span>
            </button>
          );
        })}
      </div>

      {/* Skills in this tier */}
      <div className="space-y-2">
        <div className="text-[10px] font-bold text-white/70 uppercase tracking-wide">{tier.name} — Nível mínimo {tier.level}</div>
        {tier.skills.map(skill => {
          const learned = !!player.skillLevels?.[skill.id];
          const canLearn = !learned && isCurrentStyle && player.skillPoints > 0 && player.level >= skill.level;
          const locked = player.level < skill.level;
          return (
            <div
              key={skill.id}
              className="rounded p-2 transition-all"
              style={{
                background: learned ? `${styleColors[selectedStyle]}20` : locked ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.05)',
                border: learned ? `1px solid ${styleColors[selectedStyle]}60` : `1px solid rgba(255,255,255,0.1)`,
                opacity: locked ? 0.5 : 1,
              }}
            >
              <div className="flex justify-between items-start">
                <div className="font-bold flex items-center gap-1">
                  <span>{skill.icon}</span>
                  <span>{skill.name}</span>
                  {learned && <span style={{ color: styleColors[selectedStyle] }}>✓</span>}
                </div>
                <div className="text-[9px] text-white/40">Nv.{skill.level}</div>
              </div>
              <div className="text-white/60 text-[10px] mt-0.5">{skill.desc}</div>
              <div className="flex flex-wrap gap-2 mt-1">
                {skill.manaCost && <span className="text-blue-300 text-[9px]">💧{skill.manaCost}mp</span>}
                {skill.cooldown && <span className="text-yellow-300 text-[9px]">⏱{skill.cooldown}s</span>}
                {skill.damage && <span className="text-orange-300 text-[9px]">⚔️{Math.round(skill.damage * 100)}%</span>}
                {skill.hits > 1 && <span className="text-pink-300 text-[9px]">x{skill.hits}</span>}
                {skill.aoe && <span className="text-purple-300 text-[9px]">◉AOE</span>}
                {skill.element && <span className="text-cyan-300 text-[9px]">{skill.element}</span>}
                {skill.lifesteal > 0 && <span className="text-red-300 text-[9px]">🩸{Math.round(skill.lifesteal * 100)}%</span>}
              </div>
              {skill.tags && (
                <div className="flex flex-wrap gap-1 mt-1">
                  {skill.tags.slice(0, 4).map(tag => (
                    <span key={tag} className="text-[8px] px-1 rounded" style={{ background: 'rgba(255,255,255,0.08)', color: '#888' }}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              {canLearn && (
                <button
                  onClick={() => engine.learnSkill(skill.id)}
                  className="mt-1.5 text-[10px] px-2 py-0.5 rounded w-full font-bold transition-all hover:brightness-110"
                  style={{ background: `${styleColors[selectedStyle]}50`, border: `1px solid ${styleColors[selectedStyle]}` }}
                >
                  Aprender (1 ponto)
                </button>
              )}
              {!isCurrentStyle && !locked && !learned && (
                <div className="mt-1 text-[9px] text-white/30 italic">Troque para {treeData.name} para aprender</div>
              )}
              {locked && (
                <div className="mt-1 text-[9px] text-white/30">🔒 Requer nível {skill.level}</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Passives section */}
      <div className="space-y-2 pt-2 border-t border-white/10">
        <div className="text-[10px] font-bold text-white/70 uppercase tracking-wide">Habilidades Passivas</div>
        <div className="grid grid-cols-2 gap-2">
          {treeData.passives.map(p => {
            const lvl = player.passiveLevels?.[p.id] || 0;
            const canUp = isCurrentStyle && lvl < p.maxLevel && player.skillPoints > 0;
            const pct = Math.round((lvl / p.maxLevel) * 100);
            return (
              <div
                key={p.id}
                className="rounded p-2"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[10px]">{p.icon} {p.name}</span>
                  <span className="text-white/40 text-[9px]">{lvl}/{p.maxLevel}</span>
                </div>
                <div className="text-white/50 text-[9px] mt-0.5">{p.desc}</div>
                {/* Progress bar */}
                <div className="mt-1 h-1 rounded overflow-hidden bg-white/10">
                  <div className="h-full rounded" style={{ width: `${pct}%`, background: styleColors[selectedStyle] }} />
                </div>
                {canUp && (
                  <button
                    onClick={() => engine.upgradePassive(p.id)}
                    className="mt-1 text-[9px] px-2 py-0.5 rounded w-full"
                    style={{ background: `${styleColors[selectedStyle]}30`, border: `1px solid ${styleColors[selectedStyle]}60` }}
                  >
                    Evoluir
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Skill summary */}
      <div className="rounded p-2 text-[9px] text-white/40" style={{ background: 'rgba(255,255,255,0.03)' }}>
        <div className="font-bold text-white/60 mb-1">Skills aprendidas</div>
        <div className="flex flex-wrap gap-1">
          {treeData.tiers.flatMap(t => t.skills).filter(s => player.skillLevels?.[s.id]).map(s => (
            <span key={s.id} className="px-1 rounded" style={{ background: `${styleColors[selectedStyle]}20`, color: styleColors[selectedStyle] }}>
              {s.icon} {s.name}
            </span>
          ))}
          {!treeData.tiers.flatMap(t => t.skills).some(s => player.skillLevels?.[s.id]) && (
            <span className="text-white/20 italic">Nenhuma aprendida ainda</span>
          )}
        </div>
      </div>
    </div>
  );
}

function QuestsPanel({ player }) {
  return (
    <div className="text-white text-xs space-y-2" style={{ fontFamily: 'monospace' }}>
      <div className="font-bold text-yellow-300">Ativas ({player.activeQuests.length})</div>
      {player.activeQuests.length === 0 && <div className="text-white/40 text-center py-2">Nenhuma missão ativa</div>}
      {player.activeQuests.map(q => {
        const progress = player.questProgress[q.id] || {};
        return (
          <div key={q.id} className="pixel-slot p-2">
            <div className="font-bold">{q.name}</div>
            <div className="text-white/60">{q.description}</div>
            {q.targets?.map((t, i) => {
              const key = t.family || t.boss || t.item;
              const cur = progress[key] || 0;
              const done = cur >= t.count;
              return <div key={i} className={done ? 'text-green-400' : 'text-white/60'}>{done ? '✅' : '⬜'} {key}: {cur}/{t.count}</div>;
            })}
          </div>
        );
      })}
      <div className="font-bold text-yellow-300 mt-2">Completadas ({player.completedQuests.length})</div>
      {player.completedQuests.map(id => <div key={id} className="text-white/30">✅ {id}</div>)}
    </div>
  );
}

function AchievementsPanel({ player }) {
  const cats = { combat: 'Combate', exploration: 'Exploração', progression: 'Progressão', quests: 'Missões' };
  return (
    <div className="text-white text-xs space-y-2" style={{ fontFamily: 'monospace' }}>
      <div className="text-center text-yellow-300 font-bold">{player.unlockedAchievements.length} / {ACHIEVEMENTS.length}</div>
      {Object.entries(cats).map(([k, name]) => (
        <div key={k}>
          <div className="font-bold mb-1">{name}</div>
          {ACHIEVEMENTS.filter(a => a.category === k).map(a => {
            const got = player.unlockedAchievements.includes(a.id);
            return (
              <div key={a.id} className={`pixel-slot p-1 mb-1 ${got ? '' : 'opacity-50'}`}>
                <div className={got ? 'text-yellow-300' : 'text-white/60'}>{got ? '🏆' : '🔒'} {a.name}</div>
                <div className="text-white/40 text-[10px]">{a.desc}</div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function CustomizationPanel({ player, engine }) {
  const [cat, setCat] = useState('hair');
  const [previewCache, setPreviewCache] = useState(null);
  const cust = player.customization || getDefaultCustomization();
  const options = ALL_CUSTOMIZATION.filter(o => o.category === cat);
  const canvasRef = React.useRef(null);

  // Character preview rendering
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 200, 280);

    const customization = cust || getDefaultCustomization();

    // Get equipped option data for rendering
    const getOptionData = (category) => {
      const id = customization[category];
      const found = ALL_CUSTOMIZATION.find(o => o.id === id);
      return found;
    };

    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, 280);
    gradient.addColorStop(0, '#1a1a2e');
    gradient.addColorStop(1, '#0a0a1a');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 200, 280);

    // Aura effect (behind character)
    const auraData = getOptionData('aura');
    if (auraData && auraData.id !== 'aura_1') {
      const auraColors = {
        'aura_2': '#ffffff', 'aura_3': '#ff4400', 'aura_4': '#8800ff',
        'aura_5': '#ffdd00', 'aura_6': '#00ddff', 'aura_7': '#00ffdd',
        'aura_8': '#ffffff', 'aura_9': '#ff4400', 'aura_10': '#ffdd00'
      };
      const auraColor = auraColors[auraData.id] || '#ffffff';
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.arc(100, 140, 50 + i * 15, 0, Math.PI * 2);
        ctx.fillStyle = `${auraColor}${Math.floor(15 - i * 4).toString(16).padStart(2, '0')}`;
        ctx.fill();
      }
    }

    // Body shadow
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.ellipse(100, 255, 40, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    // Body
    const bodyData = getOptionData('body');
    const outfitData = getOptionData('outfit');

    // Torso
    const skinData = getOptionData('skin');
    const skinColor = skinData?.color || '#dca888';
    const outfitColor = outfitData?.id ? {
      'outfit_1': '#8b6914', 'outfit_2': '#2d5016', 'outfit_3': '#4a3a7a',
      'outfit_4': '#5a5a5a', 'outfit_5': '#3a2a1a', 'outfit_6': '#4a4a2a',
      'outfit_7': '#6a3a1a', 'outfix_8': '#2a1a3a', 'outfit_9': '#ffd700',
      'outfit_10': '#a0522d', 'outfit_11': '#e8d5b7', 'outfit_12': '#2a8a5a',
      'outfit_13': '#4a4a4a', 'outfit_14': '#1a1a1a', 'outfit_15': '#ff4444'
    }[outfitData.id] : '#8b6914';

    // Draw legs
    ctx.fillStyle = skinColor;
    ctx.fillRect(80, 180, 16, 60);
    ctx.fillRect(104, 180, 16, 60);

    // Draw torso with outfit
    ctx.fillStyle = outfitColor || '#8b6914';
    ctx.fillRect(70, 100, 60, 85);

    // Arms
    ctx.fillStyle = skinColor;
    ctx.fillRect(55, 105, 18, 55);
    ctx.fillRect(127, 105, 18, 55);

    // Hands
    ctx.beginPath();
    ctx.arc(64, 165, 8, 0, Math.PI * 2);
    ctx.arc(136, 165, 8, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(100, 68, 38, 0, Math.PI * 2);
    ctx.fill();

    // Face
    const faceData = getOptionData('face');
    ctx.fillStyle = '#ffffff';
    ctx.font = '28px serif';
    ctx.textAlign = 'center';
    const faceEmojis = {
      'face_1': '😊', 'face_2': '😎', 'face_3': '🤠', 'face_4': '😇',
      'face_5': '😈', 'face_6': '🤓', 'face_7': '😤', 'face_8': '🤔',
      'face_9': '😏', 'face_10': '🫡'
    };
    const faceEmoji = faceEmojis[faceData?.id] || '😊';
    ctx.fillText(faceEmoji, 100, 85);

    // Eyes
    const eyeData = getOptionData('eyes');
    const eyeColor = eyeData?.color || '#4a90d9';
    ctx.fillStyle = eyeColor;
    ctx.beginPath();
    ctx.arc(85, 62, 5, 0, Math.PI * 2);
    ctx.arc(115, 62, 5, 0, Math.PI * 2);
    ctx.fill();

    // Hair
    const hairData = getOptionData('hair');
    const hairColorData = getOptionData('hair_color');
    const hairColor = hairColorData?.color || '#4a3728';
    ctx.fillStyle = hairColor;

    // Different hair styles based on selection
    const hairStyle = hairData?.id ? parseInt(hairData.id.split('_')[1] || '1') : 1;
    if (hairStyle <= 15) {
      // Short hair
      ctx.beginPath();
      ctx.arc(100, 42, 32, Math.PI, 2 * Math.PI);
      ctx.fill();
      ctx.fillRect(68, 30, 64, 15);
    } else if (hairStyle <= 30) {
      // Medium hair
      ctx.beginPath();
      ctx.arc(100, 45, 35, Math.PI, 2 * Math.PI);
      ctx.fill();
      ctx.fillRect(65, 25, 70, 25);
      ctx.fillRect(60, 35, 15, 40);
      ctx.fillRect(125, 35, 15, 40);
    } else {
      // Long hair
      ctx.beginPath();
      ctx.arc(100, 45, 38, Math.PI, 2 * Math.PI);
      ctx.fill();
      ctx.fillRect(62, 22, 76, 30);
      ctx.fillRect(55, 35, 20, 80);
      ctx.fillRect(125, 35, 20, 80);
    }

    // Accessory (hat, glasses, etc)
    const accData = getOptionData('accessory');
    if (accData && accData.id !== 'acc_1') {
      ctx.font = '24px serif';
      const accEmojis = {
        'acc_2': '🎩', 'acc_3': '?', 'acc_4': '🎭', 'acc_5': '👑',
        'acc_6': '🧢', 'acc_7': '🕶️', 'acc_8': '🧣', 'acc_9': '👑'
      };
      const accEmoji = accEmojis[accData.id] || accData.icon;
      ctx.fillText(accEmoji, 100, 35);
    }

    // Back item (wings, cape, etc)
    const backData = getOptionData('back');
    if (backData && backData.id !== 'back_1') {
      ctx.font = '30px serif';
      const backEmojis = {
        'back_2': '🧣', 'back_3': '🧣', 'back_5': '🦋', 'back_7': '🦇',
        'back_8': '😈', 'back_11': '👼', 'back_14': '🐉'
      };
      if (backData.id.includes('wing') || backData.id.includes('asas')) {
        // Draw wings
        ctx.fillStyle = backData.id.includes('angel') ? '#ffffff' : backData.id.includes('demon') ? '#880000' : '#ffdd00';
        ctx.beginPath();
        ctx.moveTo(70, 100);
        ctx.lineTo(30, 90);
        ctx.lineTo(35, 140);
        ctx.lineTo(70, 180);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(130, 100);
        ctx.lineTo(170, 90);
        ctx.lineTo(165, 140);
        ctx.lineTo(130, 180);
        ctx.closePath();
        ctx.fill();
      } else {
        // Cape
        ctx.fillStyle = backData.id.includes('fire') ? '#ff4400' : backData.id.includes('shadow') ? '#222222' : '#4a2a6a';
        ctx.beginPath();
        ctx.moveTo(70, 100);
        ctx.lineTo(60, 240);
        ctx.lineTo(140, 240);
        ctx.lineTo(130, 100);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Pet
    const petData = getOptionData('pet');
    if (petData && petData.id !== 'pet_1') {
      ctx.font = '24px serif';
      const petEmojis = {
        'pet_2': '🐕', 'pet_3': '🐈', 'pet_4': '🦉', 'pet_5': '🦊',
        'pet_6': '🐲', 'pet_7': '🔥', 'pet_8': '🐰', 'pet_9': '🐺',
        'pet_10': '🦇', 'pet_11': '💧', 'pet_12': '🧚', 'pet_13': '🐿️',
        'pet_14': '🐢', 'pet_15': '🐼', 'pet_16': '🦄', 'pet_17': '🐍'
      };
      const petEmoji = petEmojis[petData.id] || '🐾';
      ctx.fillText(petEmoji, 30, 250);
    }

    // Mount preview (if equipped)
    const mountData = getOptionData('mount');
    if (mountData && mountData.id !== 'mount_1') {
      ctx.font = '32px serif';
      const mountEmojis = {
        'mount_2': '🐴', 'mount_3': '🐴', 'mount_4': '🐴', 'mount_5': '🐺',
        'mount_6': '🐅', 'mount_7': '🦁', 'mount_8': '🐲', 'mount_9': '🐎',
        'mount_10': '🐆', 'mount_11': '🐻', 'mount_12': '🦖', 'mount_13': '🦅',
        'mount_14': '👻', 'mount_15': '🔥', 'mount_16': '🔥', 'mount_17': '🦄',
        'mount_18': '🦄', 'mount_19': '🐉', 'mount_20': '🦄'
      };
      ctx.fillText(mountEmojis[mountData.id] || '🐴', 160, 255);
    }

    // Weapon skin preview
    const wskinData = getOptionData('weapon_skin');
    if (wskinData && wskinData.id !== 'wskin_1') {
      const weaponColors = {
        'wskin_2': '#ff4400', 'wskin_3': '#00ddff', 'wskin_4': '#8800ff',
        'wskin_5': '#ffdd00', 'wskin_6': '#00ddff', 'wskin_7': '#00ff00',
        'wskin_8': '#ff88ff', 'wskin_9': '#ff0000', 'wskin_10': '#ffffff'
      };
      ctx.strokeStyle = weaponColors[wskinData.id] || '#888';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(45, 165);
      ctx.lineTo(48, 120);
      ctx.lineTo(55, 125);
      ctx.stroke();
    }

  }, [cust, cat]);

  // Category groups for better organization
  const categoryGroups = {
    'Aparencia': ['hair', 'hair_color', 'skin', 'eyes', 'face', 'body'],
    'Equipamento': ['outfit', 'accessory', 'back', 'weapon_skin'],
    'Efeitos': ['aura'],
    'Companheiros': ['mount', 'pet', 'emote']
  };

  return (
    <div className="text-white text-xs space-y-2" style={{ fontFamily: 'monospace' }}>
      <div className="flex justify-between items-center">
        <span className="text-yellow-300 font-bold">Personalizacao</span>
        <span className="text-yellow-300">💰 {player.gold.toLocaleString()}g</span>
      </div>

      <div className="flex gap-2">
        {/* Character Preview */}
        <div className="flex-shrink-0">
          <canvas
            ref={canvasRef}
            width={200}
            height={280}
            className="rounded-lg border border-white/20"
            style={{ background: 'linear-gradient(to bottom, #1a1a2e, #0a0a1a)' }}
          />
          <div className="text-center text-white/50 text-[10px] mt-1">Pre-visualizacao</div>
        </div>

        {/* Options */}
        <div className="flex-1 space-y-2">
          {/* Category Group Tabs */}
          <div className="flex flex-wrap gap-1">
            {Object.keys(categoryGroups).map(group => (
              <button
                key={group}
                onClick={() => setCat(categoryGroups[group][0])}
                className={`pixel-btn-sm text-[10px] ${categoryGroups[group].includes(cat) ? 'border-yellow-400 text-yellow-300' : ''}`}
              >
                {group}
              </button>
            ))}
          </div>

          {/* Sub-categories */}
          <div className="flex flex-wrap gap-1">
            {CUSTOMIZATION_CATEGORIES.filter(c => Object.values(categoryGroups).flat().includes(c)).map(c => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`text-[10px] px-2 py-1 rounded ${cat === c ? 'bg-yellow-500/30 border border-yellow-400' : 'bg-white/10'}`}
              >
                {CUSTOMIZATION_CATEGORY_NAMES[c]?.split(' ')[1] || c}
              </button>
            ))}
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-3 gap-1 max-h-48 overflow-y-auto scrollbar-thin">
            {options.map(o => {
              const owned = cust[cat] === o.id;
              const canAfford = player.gold >= o.cost;
              const locked = o.requirement && player.level < o.requirement.level;

              return (
                <div
                  key={o.id}
                  className={`pixel-slot p-1 text-center ${owned ? 'border-yellow-400 bg-yellow-400/10' : ''} ${locked ? 'opacity-40' : ''} ${!canAfford && !owned ? 'opacity-60' : ''}`}
                >
                  {o.color ? (
                    <div className="w-6 h-6 mx-auto rounded" style={{ backgroundColor: o.color, border: '1px solid rgba(255,255,255,0.3)' }} />
                  ) : (
                    <div className="text-lg">{o.icon || '?'}</div>
                  )}
                  <div className="truncate text-[10px]">{o.name}</div>
                  {o.cost > 0 && !owned && (
                    <div className={`text-[9px] ${canAfford ? 'text-yellow-300' : 'text-red-400'}`}>{o.cost}g</div>
                  )}
                  {locked && (
                    <div className="text-[9px] text-red-400">Nv. {o.requirement.level}</div>
                  )}
                  <button
                    onClick={() => !locked && engine.customizeCharacter(cat, o.id, o.cost || 0)}
                    className={`text-[9px] w-full mt-1 py-0.5 rounded ${owned ? 'bg-green-600/50' : canAfford && !locked ? 'bg-blue-600/50 hover:bg-blue-500/50' : 'bg-white/10'}`}
                    disabled={locked || (!canAfford && !owned)}
                  >
                    {owned ? '✓' : locked ? '🔒' : 'Usar'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick presets */}
      <div className="pixel-slot p-2 space-y-1">
        <div className="text-yellow-300 text-[10px]">Presets Rapidos</div>
        <div className="flex gap-1">
          {['Guerreiro', 'Mago', 'Arqueiro', 'Assassino'].map((preset, i) => (
            <button
              key={preset}
              onClick={() => {
                const presets = {
                  Guerreiro: { hair: 'hair_5', outfit: 'outfit_4', accessory: 'acc_13', aura: 'aura_3' },
                  Mago: { hair: 'hair_20', outfit: 'outfit_3', accessory: 'acc_11', aura: 'aura_8' },
                  Arqueiro: { hair: 'hair_12', outfit: 'outfit_5', accessory: 'acc_6', aura: 'aura_6' },
                  Assassino: { hair: 'hair_30', outfit: 'outfit_7', accessory: 'acc_8', aura: 'aura_4' }
                };
                const p = presets[preset];
                engine.customizeCharacter('hair', p.hair, 0);
                engine.customizeCharacter('outfit', p.outfit, 0);
                engine.customizeCharacter('accessory', p.accessory, 0);
                engine.customizeCharacter('aura', p.aura, 0);
              }}
              className="text-[10px] px-2 py-1 bg-white/10 rounded hover:bg-white/20"
            >
              {preset}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}


function TitlesPanel({ player, engine }) {
  const allTitles = Object.values(TITLES);
  const unlocked = player.unlockedTitles || [];
  const equipped = player.equippedTitle;
  const categories = Object.values(TITLE_CATEGORIES);
  const [searchFilter, setSearchFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const filtered = allTitles.filter(t => {
    if (searchFilter && !t.name.toLowerCase().includes(searchFilter.toLowerCase())) return false;
    if (categoryFilter !== "all" && t.category !== categoryFilter) return false;
    return true;
  });

  return (
    <div className="text-white text-xs space-y-2" style={{ fontFamily: "monospace" }}>
      <div className="text-center text-yellow-300 font-bold">Titulos ({unlocked.length}/{allTitles.length})</div>

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Buscar..."
          value={searchFilter}
          onChange={e => setSearchFilter(e.target.value)}
          className="flex-1 bg-white/10 border border-white/20 rounded px-2 py-1 text-xs"
        />
        <select
          value={categoryFilter}
          onChange={e => setCategoryFilter(e.target.value)}
          className="bg-white/10 border border-white/20 rounded px-2 py-1 text-xs"
        >
          <option value="all">Todas</option>
          {Object.entries(TITLE_CATEGORIES).map(([k, v]) => (
            <option key={k} value={k}>{v.icon} {v.name}</option>
          ))}
        </select>
      </div>

      {equipped && (
        <div className="pixel-slot p-2 border-yellow-400">
          <div className="text-yellow-300">Equipado: {TITLES[equipped]?.name || equipped}</div>
          {TITLES[equipped]?.bonus && (
            <div className="text-green-400 text-[10px]">
              Bonus: +{TITLES[equipped].bonus.value} {TITLES[equipped].bonus.type}
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-2 gap-1 max-h-64 overflow-y-auto">
        {filtered.slice(0, 50).map(t => {
          const isUnlocked = unlocked.includes(t.id);
          const isEquipped = equipped === t.id;
          const rarityColors = {
            common: "text-gray-300",
            uncommon: "text-green-400",
            rare: "text-blue-400",
            epic: "text-purple-400",
            legendary: "text-yellow-400",
            mythic: "text-red-400"
          };
          return (
            <div key={t.id} className={`pixel-slot p-2 ${isUnlocked ? "" : "opacity-50"}`}>
              <div className={`font-bold ${rarityColors[t.rarity] || "text-white"}`}>
                {t.name}
              </div>
              <div className="text-white/50 text-[10px]">{t.description}</div>
              {t.bonus && (
                <div className="text-green-400 text-[10px]">+{t.bonus.value} {t.bonus.type}</div>
              )}
              {isUnlocked && !isEquipped && (
                <button
                  onClick={() => engine.equipTitle(t.id)}
                  className="pixel-btn-sm w-full mt-1"
                >
                  Equipar
                </button>
              )}
              {isEquipped && <div className="text-yellow-300 text-[10px]">Equipado</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function FactionsPanel({ player, engine }) {
  const reputations = player.factionReputations || {};
  const factionList = Object.values(FACTIONS);

  return (
    <div className="text-white text-xs space-y-2" style={{ fontFamily: "monospace" }}>
      <div className="text-center text-yellow-300 font-bold">Facoes</div>

      <div className="grid grid-cols-1 gap-2">
        {factionList.map(f => {
          const rep = reputations[f.id] || 0;
          const level = getReputationLevel(rep);
          const progress = rep >= 0 ? ((rep - level.minRep) / (level.maxRep - level.minRep)) * 100 : 0;

          return (
            <div key={f.id} className="pixel-slot p-2">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-lg mr-2">{f.icon}</span>
                  <span className="font-bold">{f.name}</span>
                </div>
                <span style={{ color: level.color }}>{level.name}</span>
              </div>
              <div className="text-white/50 text-[10px] mt-1">{f.description}</div>

              {rep >= 0 && (
                <div className="mt-2">
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full transition-all"
                      style={{ width: `${progress}%`, backgroundColor: level.color }}
                    />
                  </div>
                  <div className="text-white/40 text-[10px] mt-1">
                    {rep.toLocaleString()} / {level.maxRep.toLocaleString()}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function RelicsPanel({ player, engine }) {
  const collected = player.collectedRelics || [];
  const equipped = player.equippedRelics || [];

  return (
    <div className="text-white text-xs space-y-2" style={{ fontFamily: "monospace" }}>
      <div className="text-center text-yellow-300 font-bold">Reliquias e Artefatos</div>

      <div className="text-center">
        <span className="text-white/60">Equipados:</span>
        <span className="text-green-400 ml-2">{equipped.length}/5</span>
      </div>

      {equipped.length > 0 && (
        <div className="pixel-slot p-2 border-yellow-400">
          <div className="text-yellow-300 mb-2">Reliquias Equipadas</div>
          <div className="flex flex-wrap gap-1">
            {equipped.map(rId => {
              const relic = RELICS.find(r => r.id === rId);
              return (
                <div key={rId} className="bg-white/10 rounded px-2 py-1">
                  {relic?.icon} {relic?.name}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-1 max-h-64 overflow-y-auto">
        {RELICS.slice(0, 30).map(r => {
          const isCollected = collected.includes(r.id);
          const isEquipped = equipped.includes(r.id);
          const rarityColors = {
            uncommon: "border-green-400",
            rare: "border-blue-400",
            epic: "border-purple-400",
            legendary: "border-yellow-400",
          };
          return (
            <div key={r.id} className={`pixel-slot p-2 ${isCollected ? rarityColors[r.rarity] : "opacity-50"}`}>
              <div className="flex items-center gap-2">
                <span className="text-xl">{r.icon}</span>
                <div>
                  <div className="font-bold">{r.name}</div>
                  <div className="text-white/50 text-[10px]">{r.category}</div>
                </div>
              </div>
              <div className="text-white/60 text-[10px] mt-1">{r.description}</div>
              {r.effect && (
                <div className="text-green-400 text-[10px]">{r.effect.description}</div>
              )}
              {isCollected && !isEquipped && equipped.length < 5 && (
                <button onClick={() => engine.equipRelic(r.id)} className="pixel-btn-sm w-full mt-1">
                  Equipar
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function EventsPanel({ player, engine }) {
  const activeEvents = engine.activeWorldEvents || [];
  const eventTypes = Object.values(WORLD_EVENTS).slice(0, 10);

  return (
    <div className="text-white text-xs space-y-2" style={{ fontFamily: "monospace" }}>
      <div className="text-center text-yellow-300 font-bold">Eventos Mundiais</div>

      {activeEvents.length > 0 && (
        <div className="space-y-2">
          <div className="text-green-400">Eventos Ativos</div>
          {activeEvents.map((e, i) => (
            <div key={i} className="pixel-slot p-2 border-yellow-400">
              <div className="font-bold">{e.icon} {e.name}</div>
              <div className="text-white/50 text-[10px]">{e.description}</div>
              <div className="text-yellow-300 text-[10px]">Tempo: {Math.floor(e.remainingTime)}s</div>
            </div>
          ))}
        </div>
      )}

      <div className="text-white/60">Tipos de Eventos</div>
      <div className="grid grid-cols-2 gap-1 max-h-48 overflow-y-auto">
        {eventTypes.map(e => (
          <div key={e.id} className="pixel-slot p-2">
            <div className="font-bold">{e.icon} {e.name}</div>
            <div className="text-white/50 text-[10px]">{e.description}</div>
            <div className="text-purple-400 text-[10px]">{e.type}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ArenaPanel({ player, engine }) {
  const arenaStats = player.arenaStats || {};
  const modes = Object.values(ARENA_MODES);
  const milestones = ARENA_MILESTONES.slice(0, 6);

  return (
    <div className="text-white text-xs space-y-2" style={{ fontFamily: "monospace" }}>
      <div className="text-center text-yellow-300 font-bold">Arena Infinita</div>

      <div className="grid grid-cols-2 gap-2">
        <div className="pixel-slot p-2 text-center">
          <div className="text-2xl">{arenaStats.highestWave || 0}</div>
          <div className="text-white/50 text-[10px]">Wave Recorde</div>
        </div>
        <div className="pixel-slot p-2 text-center">
          <div className="text-2xl">{arenaStats.totalKills?.toLocaleString() || 0}</div>
          <div className="text-white/50 text-[10px]">Kills Total</div>
        </div>
      </div>

      {engine.inArena ? (
        <div className="pixel-slot p-2 border-green-400">
          <div className="text-green-300 font-bold">Arena Ativa</div>
          <div className="text-white/60">Wave: {engine.arenaWave}</div>
          <button onClick={() => engine.endArena()} className="pixel-btn-sm w-full mt-2">
            Encerrar
          </button>
        </div>
      ) : (
        <div className="space-y-1">
          <div className="text-white/60">Modos de Jogo</div>
          {modes.map(m => (
            <button
              key={m.id}
              onClick={() => engine.startArena(m.id)}
              className="pixel-btn-sm w-full text-left"
            >
              {m.name} ({m.rewards.multiplier}x)
            </button>
          ))}
        </div>
      )}

      <div className="text-white/60">Marcos</div>
      <div className="space-y-1">
        {milestones.map(m => (
          <div key={m.wave} className={`pixel-slot p-1 ${arenaStats.highestWave >= m.wave ? "border-yellow-400" : "opacity-50"}`}>
            <div className="font-bold">Wave {m.wave}: {m.name}</div>
            <div className="text-yellow-300 text-[10px]">{m.rewards.gold}g, {m.rewards.xp}xp</div>
          </div>
        ))}
      </div>
    </div>
  );
}

