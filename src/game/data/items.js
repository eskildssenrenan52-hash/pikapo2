import { RARITIES, RARITY_ORDER } from '../constants';
import { randomInt, randomChoice, weightedRandom } from '../utils/math';

export const ITEM_TEMPLATES = {
  // Weapons - Melee
  wooden_sword: { name: 'Espada de Madeira', slot: 'weapon', type: 'melee', baseAtk: 5, icon: '🗡️', level: 1 },
  iron_sword: { name: 'Espada de Ferro', slot: 'weapon', type: 'melee', baseAtk: 12, icon: '⚔️', level: 5 },
  steel_sword: { name: 'Espada de Aço', slot: 'weapon', type: 'melee', baseAtk: 22, icon: '⚔️', level: 10 },
  battle_axe: { name: 'Machado de Batalha', slot: 'weapon', type: 'melee', baseAtk: 28, icon: '🪓', level: 15 },
  war_hammer: { name: 'Martelo de Guerra', slot: 'weapon', type: 'melee', baseAtk: 35, icon: '🔨', level: 20 },
  crystal_blade: { name: 'Lâmina de Cristal', slot: 'weapon', type: 'melee', baseAtk: 45, icon: '🔮', level: 30 },
  shadow_dagger: { name: 'Adaga das Sombras', slot: 'weapon', type: 'melee', baseAtk: 55, icon: '🗡️', level: 40 },
  dragon_slayer: { name: 'Matadora de Dragões', slot: 'weapon', type: 'melee', baseAtk: 70, icon: '⚔️', level: 50 },
  
  // Weapons - Ranged
  short_bow: { name: 'Arco Curto', slot: 'weapon', type: 'ranged', baseAtk: 4, icon: '🏹', level: 1 },
  long_bow: { name: 'Arco Longo', slot: 'weapon', type: 'ranged', baseAtk: 10, icon: '🏹', level: 5 },
  crossbow: { name: 'Besta', slot: 'weapon', type: 'ranged', baseAtk: 18, icon: '🏹', level: 12 },
  composite_bow: { name: 'Arco Composto', slot: 'weapon', type: 'ranged', baseAtk: 30, icon: '🏹', level: 20 },
  elven_bow: { name: 'Arco Élfico', slot: 'weapon', type: 'ranged', baseAtk: 45, icon: '🏹', level: 35 },
  
  // Weapons - Magic
  wooden_staff: { name: 'Cajado de Madeira', slot: 'weapon', type: 'magic', baseMAtk: 6, icon: '🪄', level: 1 },
  apprentice_staff: { name: 'Cajado de Aprendiz', slot: 'weapon', type: 'magic', baseMAtk: 14, icon: '🪄', level: 5 },
  crystal_staff: { name: 'Cajado de Cristal', slot: 'weapon', type: 'magic', baseMAtk: 25, icon: '🔮', level: 12 },
  arcane_staff: { name: 'Cajado Arcano', slot: 'weapon', type: 'magic', baseMAtk: 40, icon: '✨', level: 25 },
  void_staff: { name: 'Cajado do Vazio', slot: 'weapon', type: 'magic', baseMAtk: 60, icon: '🌀', level: 40 },

  // Shields
  wooden_shield: { name: 'Escudo de Madeira', slot: 'offhand', baseDef: 4, icon: '🛡️', level: 1 },
  iron_shield: { name: 'Escudo de Ferro', slot: 'offhand', baseDef: 10, icon: '🛡️', level: 8 },
  tower_shield: { name: 'Escudo Torre', slot: 'offhand', baseDef: 20, icon: '🛡️', level: 18 },
  crystal_shield: { name: 'Escudo de Cristal', slot: 'offhand', baseDef: 30, baseMDef: 15, icon: '🛡️', level: 30 },
  
  // Armor
  cloth_armor: { name: 'Armadura de Pano', slot: 'armor', baseDef: 3, icon: '👕', level: 1 },
  leather_armor: { name: 'Armadura de Couro', slot: 'armor', baseDef: 8, icon: '🦺', level: 5 },
  chain_armor: { name: 'Cota de Malha', slot: 'armor', baseDef: 15, icon: '🦺', level: 12 },
  plate_armor: { name: 'Armadura de Placas', slot: 'armor', baseDef: 25, icon: '🦺', level: 20 },
  dragon_armor: { name: 'Armadura de Dragão', slot: 'armor', baseDef: 40, icon: '🦺', level: 35 },
  
  // Helmets
  leather_cap: { name: 'Capuz de Couro', slot: 'helmet', baseDef: 2, icon: '🪖', level: 1 },
  iron_helm: { name: 'Elmo de Ferro', slot: 'helmet', baseDef: 6, icon: '🪖', level: 8 },
  steel_helm: { name: 'Elmo de Aço', slot: 'helmet', baseDef: 12, icon: '⛑️', level: 18 },
  crown_helm: { name: 'Elmo Coroa', slot: 'helmet', baseDef: 20, icon: '👑', level: 30 },
  
  // Pants
  cloth_pants: { name: 'Calças de Pano', slot: 'pants', baseDef: 2, icon: '👖', level: 1 },
  leather_pants: { name: 'Calças de Couro', slot: 'pants', baseDef: 5, icon: '👖', level: 5 },
  chain_pants: { name: 'Calças de Malha', slot: 'pants', baseDef: 10, icon: '👖', level: 12 },
  plate_pants: { name: 'Calças de Placas', slot: 'pants', baseDef: 18, icon: '👖', level: 22 },
  
  // Boots
  leather_boots: { name: 'Botas de Couro', slot: 'boots', baseDef: 1, baseSpd: 2, icon: '👢', level: 1 },
  iron_boots: { name: 'Botas de Ferro', slot: 'boots', baseDef: 4, baseSpd: 0, icon: '👢', level: 8 },
  swift_boots: { name: 'Botas Velozes', slot: 'boots', baseDef: 3, baseSpd: 8, icon: '👢', level: 15 },
  dragon_boots: { name: 'Botas de Dragão', slot: 'boots', baseDef: 10, baseSpd: 5, icon: '👢', level: 30 },
  
  // Gloves
  cloth_gloves: { name: 'Luvas de Pano', slot: 'gloves', baseDef: 1, icon: '🧤', level: 1 },
  leather_gloves: { name: 'Luvas de Couro', slot: 'gloves', baseDef: 3, baseAtk: 1, icon: '🧤', level: 5 },
  gauntlets: { name: 'Manoplas de Ferro', slot: 'gloves', baseDef: 6, baseAtk: 3, icon: '🧤', level: 15 },
  
  // Rings
  copper_ring: { name: 'Anel de Cobre', slot: 'ring1', icon: '💍', level: 1 },
  silver_ring: { name: 'Anel de Prata', slot: 'ring1', icon: '💍', level: 10 },
  gold_ring: { name: 'Anel de Ouro', slot: 'ring1', icon: '💍', level: 20 },
  diamond_ring: { name: 'Anel de Diamante', slot: 'ring1', icon: '💍', level: 35 },
  
  // Necklaces
  bone_necklace: { name: 'Colar de Osso', slot: 'necklace', icon: '📿', level: 1 },
  silver_pendant: { name: 'Pingente de Prata', slot: 'necklace', icon: '📿', level: 10 },
  crystal_amulet: { name: 'Amuleto de Cristal', slot: 'necklace', icon: '📿', level: 25 },
  
  // Consumables
  health_potion_s: { name: 'Poção de Vida (P)', type: 'consumable', subtype: 'heal', value: 50, icon: '🧪', level: 1, stackable: true },
  health_potion_m: { name: 'Poção de Vida (M)', type: 'consumable', subtype: 'heal', value: 150, icon: '🧪', level: 10, stackable: true },
  health_potion_l: { name: 'Poção de Vida (G)', type: 'consumable', subtype: 'heal', value: 400, icon: '🧪', level: 25, stackable: true },
  mana_potion_s: { name: 'Poção de Mana (P)', type: 'consumable', subtype: 'mana', value: 30, icon: '💧', level: 1, stackable: true },
  mana_potion_m: { name: 'Poção de Mana (M)', type: 'consumable', subtype: 'mana', value: 80, icon: '💧', level: 10, stackable: true },
  
  // Materials
  iron_ore: { name: 'Minério de Ferro', type: 'material', icon: '🪨', level: 1, stackable: true },
  copper_ore: { name: 'Minério de Cobre', type: 'material', icon: '🪨', level: 1, stackable: true },
  gold_ore: { name: 'Minério de Ouro', type: 'material', icon: '🪨', level: 15, stackable: true },
  herb_basic: { name: 'Erva Básica', type: 'material', icon: '🌿', level: 1, stackable: true },
  herb_rare: { name: 'Erva Rara', type: 'material', icon: '🌿', level: 15, stackable: true },
  wood: { name: 'Madeira', type: 'material', icon: '🪵', level: 1, stackable: true },
  leather: { name: 'Couro', type: 'material', icon: '🟫', level: 1, stackable: true },
  crystal: { name: 'Cristal', type: 'material', icon: '💎', level: 20, stackable: true },
  dragon_scale: { name: 'Escama de Dragão', type: 'material', icon: '🐉', level: 40, stackable: true },

  // ====== Biome-specific weapons & armor (one per new biome family) ======
  // TAIGA
  frost_blade:     { name: 'Lâmina Gélida',      slot: 'weapon', type: 'melee', baseAtk: 30, icon: '🗡️', level: 14, biome: 'taiga' },
  taiga_pelt:      { name: 'Manto de Lobo Gélido', slot: 'armor', baseDef: 22, icon: '🧥', level: 14, biome: 'taiga' },
  // SAVANNA
  acacia_bow:      { name: 'Arco de Acácia',     slot: 'weapon', type: 'ranged', baseAtk: 26, icon: '🏹', level: 16, biome: 'savanna' },
  lion_fang:       { name: 'Presa de Leão',      slot: 'necklace', icon: '🦷', level: 18, biome: 'savanna' },
  // JUNGLE
  venom_dagger:    { name: 'Adaga de Veneno',    slot: 'weapon', type: 'melee', baseAtk: 38, icon: '🗡️', level: 22, biome: 'jungle' },
  naga_scale_armor:{ name: 'Couraça de Naga',    slot: 'armor', baseDef: 32, baseMDef: 8, icon: '🦺', level: 24, biome: 'jungle' },
  // VOLCANIC
  lava_axe:        { name: 'Machado de Lava',    slot: 'weapon', type: 'melee', baseAtk: 52, icon: '🪓', level: 32, biome: 'volcanic' },
  magma_shield:    { name: 'Escudo de Magma',    slot: 'offhand', baseDef: 35, icon: '🛡️', level: 32, biome: 'volcanic' },
  // TUNDRA
  yeti_gauntlets:  { name: 'Manoplas de Yeti',   slot: 'gloves', baseDef: 14, baseAtk: 8, icon: '🧤', level: 30, biome: 'tundra' },
  glacier_helm:    { name: 'Elmo Glacial',       slot: 'helmet', baseDef: 24, baseMDef: 10, icon: '⛑️', level: 32, biome: 'tundra' },
  // CANYON
  canyon_spear:    { name: 'Lança do Cânion',    slot: 'weapon', type: 'melee', baseAtk: 44, icon: '🔱', level: 28, biome: 'canyon' },
  stone_boots:     { name: 'Botas de Pedra',     slot: 'boots', baseDef: 14, icon: '👢', level: 28, biome: 'canyon' },
  // ENCHANTED
  arcane_orb:      { name: 'Orbe Arcano',        slot: 'weapon', type: 'magic', baseMAtk: 55, icon: '🔮', level: 34, biome: 'enchanted' },
  fae_ring:        { name: 'Anel da Fada',       slot: 'ring1', icon: '💍', level: 34, biome: 'enchanted' },
  // WASTELAND
  rusted_cleaver:  { name: 'Cutelo Enferrujado', slot: 'weapon', type: 'melee', baseAtk: 48, icon: '🔪', level: 34, biome: 'wasteland' },
  scrap_armor:     { name: 'Armadura de Sucata', slot: 'armor', baseDef: 36, icon: '🦺', level: 34, biome: 'wasteland' },
  // CRYSTAL
  prism_staff:     { name: 'Cajado de Prisma',   slot: 'weapon', type: 'magic', baseMAtk: 65, icon: '✨', level: 40, biome: 'crystal' },
  crystal_amulet_b:{ name: 'Amuleto Cristalino', slot: 'necklace', icon: '📿', level: 40, biome: 'crystal' },
  // UNDERWORLD
  abyss_blade:     { name: 'Lâmina do Abismo',   slot: 'weapon', type: 'melee', baseAtk: 80, icon: '⚔️', level: 50, biome: 'underworld' },
  soul_armor:      { name: 'Armadura de Almas',  slot: 'armor', baseDef: 50, baseMDef: 25, icon: '🦺', level: 50, biome: 'underworld' },

  // Biome materials (drop more often, lower rarity)
  frost_shard:     { name: 'Estilhaço Gélido',   type: 'material', icon: '❄️', level: 10, stackable: true, biome: 'taiga' },
  savanna_hide:    { name: 'Couro da Savana',    type: 'material', icon: '🟫', level: 14, stackable: true, biome: 'savanna' },
  jungle_vine:     { name: 'Cipó da Selva',      type: 'material', icon: '🌿', level: 20, stackable: true, biome: 'jungle' },
  obsidian:        { name: 'Obsidiana',          type: 'material', icon: '🪨', level: 30, stackable: true, biome: 'volcanic' },
  ice_crystal:     { name: 'Cristal de Gelo',    type: 'material', icon: '🧊', level: 28, stackable: true, biome: 'tundra' },
  canyon_clay:     { name: 'Argila de Cânion',   type: 'material', icon: '🪨', level: 25, stackable: true, biome: 'canyon' },
  enchanted_dust:  { name: 'Poeira Encantada',   type: 'material', icon: '✨', level: 32, stackable: true, biome: 'enchanted' },
  wasteland_scrap: { name: 'Sucata',              type: 'material', icon: '🔩', level: 32, stackable: true, biome: 'wasteland' },
  pure_crystal:    { name: 'Cristal Puro',       type: 'material', icon: '💎', level: 38, stackable: true, biome: 'crystal' },
  hellstone:       { name: 'Pedra Infernal',     type: 'material', icon: '🔥', level: 48, stackable: true, biome: 'underworld' }
};

const BONUS_STATS = ['atk', 'mAtk', 'def', 'mDef', 'hp', 'mp', 'spd', 'accuracy', 'evasion', 'critChance', 'critDamage'];
const BONUS_NAMES = {
  atk: 'Ataque', mAtk: 'Ataque Mágico', def: 'Defesa', mDef: 'Defesa Mágica',
  hp: 'Vida', mp: 'Mana', spd: 'Velocidade', accuracy: 'Precisão',
  evasion: 'Esquiva', critChance: 'Chance Crítica', critDamage: 'Dano Crítico'
};

let nextItemId = 1;

export function generateItem(templateKey, forcedRarity) {
  const template = ITEM_TEMPLATES[templateKey];
  if (!template) return null;

  const rarity = forcedRarity || rollRarity();
  const rarityData = RARITIES[rarity];
  const mult = rarityData.multiplier;

  const item = {
    id: `item_${nextItemId++}_${Date.now()}`,
    templateKey,
    name: template.name,
    slot: template.slot,
    type: template.type || 'equipment',
    subtype: template.subtype,
    rarity,
    icon: template.icon,
    level: template.level || 1,
    stackable: template.stackable || false,
    quantity: 1,
    stats: {},
    value: template.value || 0,
    sellPrice: Math.floor((template.level || 1) * 5 * mult)
  };

  // Apply base stats with rarity multiplier
  if (template.baseAtk) item.stats.atk = Math.floor(template.baseAtk * mult);
  if (template.baseMAtk) item.stats.mAtk = Math.floor(template.baseMAtk * mult);
  if (template.baseDef) item.stats.def = Math.floor(template.baseDef * mult);
  if (template.baseMDef) item.stats.mDef = Math.floor(template.baseMDef * mult);
  if (template.baseSpd) item.stats.spd = Math.floor(template.baseSpd * mult);

  // Random bonus stats based on rarity
  const bonusCount = RARITY_ORDER.indexOf(rarity);
  for (let i = 0; i < bonusCount; i++) {
    const stat = randomChoice(BONUS_STATS);
    const value = Math.floor(randomInt(1, 5 + (template.level || 1) / 2) * mult);
    item.stats[stat] = (item.stats[stat] || 0) + value;
  }

  return item;
}

function rollRarity() {
  return weightedRandom([
    { value: 'common', weight: 50 },
    { value: 'uncommon', weight: 25 },
    { value: 'rare', weight: 15 },
    { value: 'epic', weight: 7 },
    { value: 'legendary', weight: 2.5 },
    { value: 'mythic', weight: 0.5 }
  ]).value;
}

export function generateLoot(level, count = 1) {
  const loot = [];
  const available = Object.entries(ITEM_TEMPLATES).filter(([, t]) => (t.level || 1) <= level + 5);
  
  for (let i = 0; i < count; i++) {
    const [key] = randomChoice(available);
    loot.push(generateItem(key));
  }
  return loot;
}

export function getStatName(stat) {
  return BONUS_NAMES[stat] || stat;
}

// Returns a biome-specific item drop with rarity weighted by monster level.
// Higher monster level => higher rarity weight, but base chance of a biome
// drop happening at all decreases with item rarity tier (capped).
export function generateBiomeLoot(biome, monsterLevel) {
  if (!biome) return null;
  const candidates = Object.entries(ITEM_TEMPLATES).filter(
    ([, t]) => t.biome === biome && (t.level || 1) <= monsterLevel + 6
  );
  if (candidates.length === 0) return null;

  const [key, tpl] = randomChoice(candidates);
  const isMaterial = tpl.type === 'material';

  // Rarity weights tilt to higher tiers based on level.
  const lvl = monsterLevel;
  const weights = isMaterial ? [
    { value: 'common',    weight: Math.max(10, 60 - lvl * 0.4) },
    { value: 'uncommon',  weight: 25 + lvl * 0.2 },
    { value: 'rare',      weight: 10 + lvl * 0.1 },
    { value: 'epic',      weight: 3  + lvl * 0.05 },
    { value: 'legendary', weight: 1  + lvl * 0.03 },
    { value: 'mythic',    weight: 0.2+ lvl * 0.01 }
  ] : [
    { value: 'common',    weight: Math.max(8, 45 - lvl * 0.5) },
    { value: 'uncommon',  weight: 25 + lvl * 0.2 },
    { value: 'rare',      weight: 14 + lvl * 0.15 },
    { value: 'epic',      weight: 6  + lvl * 0.12 },
    { value: 'legendary', weight: 2  + lvl * 0.08 },
    { value: 'mythic',    weight: 0.5+ lvl * 0.04 }
  ];
  const rarity = weightedRandom(weights).value;
  return generateItem(key, rarity);
}

// Probability that ANY biome drop happens. Higher level monster = better chance.
// Higher tier items drop less often (handled by rarity weighting above).
export function biomeDropChance(monsterLevel, isBoss) {
  if (isBoss) return 0.85;
  return Math.min(0.6, 0.12 + monsterLevel * 0.008);
}
