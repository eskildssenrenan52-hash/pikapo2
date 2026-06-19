// ============================================================================
// IndependentSkillsSystem
// Gerencia as 4 skills independentes (Melee, Distance, Magic, Defense).
// Sistema 100% aditivo: aplica bônus em runtime sem alterar baseStats.
// ============================================================================
import { INDEPENDENT_SKILLS, INDEPENDENT_SKILL_IDS, xpToNextForLevel } from '../data/independentSkills';
import { eventBus } from '../core/EventBus';

const MAX_LEVEL = 200;

// Coeficientes de XP ganho por unidade de dano. Lento de propósito.
const XP_PER_DAMAGE = {
  melee: 0.25,
  distance: 0.25,
  magic: 0.30
};
const XP_PER_DAMAGE_TAKEN = 0.5; // defense

export function ensureIndependentSkills(player) {
  if (!player.independentSkills) {
    player.independentSkills = {};
    for (const id of INDEPENDENT_SKILL_IDS) {
      player.independentSkills[id] = {
        level: 1, xp: 0, xpToNext: xpToNextForLevel(1)
      };
    }
  }
  // Garante todos os IDs caso save antigo tenha sido carregado parcialmente
  for (const id of INDEPENDENT_SKILL_IDS) {
    if (!player.independentSkills[id]) {
      player.independentSkills[id] = { level: 1, xp: 0, xpToNext: xpToNextForLevel(1) };
    }
  }
  if (!player.independentCooldowns) player.independentCooldowns = {};
  if (!player.activeIndependentBuffs) player.activeIndependentBuffs = [];
  if (typeof player.damageReduction !== 'number') player.damageReduction = 0;
  if (typeof player.reflectDamage !== 'number') player.reflectDamage = 0;
  if (typeof player.invulnerable !== 'number') player.invulnerable = 0;
  if (typeof player.blockNextAttack !== 'boolean') player.blockNextAttack = false;
}

export function gainSkillXp(player, skillId, amount) {
  ensureIndependentSkills(player);
  const s = player.independentSkills[skillId];
  if (!s || s.level >= MAX_LEVEL || amount <= 0) return;
  s.xp += Math.floor(amount);
  while (s.xp >= s.xpToNext && s.level < MAX_LEVEL) {
    s.xp -= s.xpToNext;
    s.level++;
    s.xpToNext = xpToNextForLevel(s.level);
    const def = INDEPENDENT_SKILLS[skillId];
    eventBus.emit('notification', {
      text: `${def.icon} ${def.short} subiu para nível ${s.level}!`,
      type: 'level'
    });
    eventBus.emit('independentSkillLevelUp', { skillId, level: s.level });
  }
}

// ---- XP hooks chamados pelo CombatSystem ----
export function rewardCombatXp(player, style, damageDealt) {
  if (damageDealt <= 0) return;
  if (style === 'melee') gainSkillXp(player, 'melee', damageDealt * XP_PER_DAMAGE.melee);
  else if (style === 'ranged') gainSkillXp(player, 'distance', damageDealt * XP_PER_DAMAGE.distance);
  else if (style === 'magic') gainSkillXp(player, 'magic', damageDealt * XP_PER_DAMAGE.magic);
}

export function rewardDefenseXp(player, damageTaken) {
  if (damageTaken <= 0) return;
  gainSkillXp(player, 'defense', damageTaken * XP_PER_DAMAGE_TAKEN);
}

// ---- Bônus aplicados em runtime ----
// Retorna multiplicadores que CombatSystem pode aplicar.
export function getAttackMultiplier(player, style) {
  ensureIndependentSkills(player);
  const lvl = player.independentSkills[style === 'ranged' ? 'distance' : style]?.level || 1;
  return 1 + (lvl - 1) * 0.01; // +1% por nível
}

export function getCritBonus(player, style) {
  ensureIndependentSkills(player);
  if (style !== 'ranged') return 0;
  return (player.independentSkills.distance.level - 1) * 0.3;
}

export function getMaxHpBonus(player) {
  ensureIndependentSkills(player);
  const melee = (player.independentSkills.melee.level - 1) * 1;
  const def = (player.independentSkills.defense.level - 1) * 2;
  return melee + def;
}

export function getMpRegenBonus(player) {
  ensureIndependentSkills(player);
  return (player.independentSkills.magic.level - 1) * 0.005; // *base
}

export function getEvasionBonus(player) {
  ensureIndependentSkills(player);
  return (player.independentSkills.defense.level - 1) * 0.2;
}

// Mecânica passiva da Defense — redução percentual de dano (até 50%).
export function getDamageReductionPct(player) {
  ensureIndependentSkills(player);
  const lvl = player.independentSkills.defense.level;
  return Math.min(0.5, (lvl - 1) * 0.005);
}

// ---- Buffs / cooldowns / timers ----
export function updateIndependentSkills(player, dt) {
  ensureIndependentSkills(player);
  // Cooldowns
  for (const id in player.independentCooldowns) {
    player.independentCooldowns[id] -= dt;
    if (player.independentCooldowns[id] <= 0) delete player.independentCooldowns[id];
  }
  // Buffs
  player.activeIndependentBuffs = player.activeIndependentBuffs.filter(b => {
    b.remaining -= dt;
    return b.remaining > 0;
  });
  if (player.invulnerable > 0) player.invulnerable -= dt;
}

export function hasBuff(player, buffId) {
  ensureIndependentSkills(player);
  return player.activeIndependentBuffs.some(b => b.id === buffId);
}

export function getBuff(player, buffId) {
  ensureIndependentSkills(player);
  return player.activeIndependentBuffs.find(b => b.id === buffId);
}

export function addBuff(player, buff) {
  ensureIndependentSkills(player);
  // Remove existing of same id
  player.activeIndependentBuffs = player.activeIndependentBuffs.filter(b => b.id !== buff.id);
  player.activeIndependentBuffs.push(buff);
}
