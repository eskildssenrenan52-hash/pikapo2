// ============================================================================
// BestiarySystem — registra todas as criaturas que o jogador derrotou ou viu.
// Persiste em player.bestiary (lazy init). Aditivo, não substitui nada.
// ============================================================================
import { MONSTER_FAMILIES } from '../data/monsters';

export function ensureBestiary(player) {
  if (!player.bestiary) player.bestiary = {};
  if (!player.collections) {
    player.collections = {
      monsters: {}, bosses: {}, equipment: {}, regions: {}
    };
  }
}

export function recordMonsterKill(player, monster) {
  ensureBestiary(player);
  const key = monster.familyKey || monster.name;
  if (!player.bestiary[key]) {
    player.bestiary[key] = {
      seen: 0, killed: 0, firstKill: Date.now(),
      family: monster.familyKey, name: monster.name, level: monster.level,
      isBoss: !!monster.isBoss
    };
  }
  const entry = player.bestiary[key];
  entry.killed++;
  entry.seen++;
  entry.lastKill = Date.now();
  entry.level = Math.max(entry.level || 0, monster.level || 0);

  // Coleções
  if (monster.isBoss) {
    player.collections.bosses[key] = (player.collections.bosses[key] || 0) + 1;
  } else {
    player.collections.monsters[key] = (player.collections.monsters[key] || 0) + 1;
  }
}

export function recordEquipmentFound(player, item) {
  ensureBestiary(player);
  if (!item || item.type !== 'equipment') return;
  const key = item.key || item.name;
  if (!player.collections.equipment[key]) {
    player.collections.equipment[key] = {
      name: item.name, icon: item.icon, rarity: item.rarity, count: 0
    };
  }
  player.collections.equipment[key].count++;
}

export function recordRegionDiscovered(player, regionKey, name) {
  ensureBestiary(player);
  if (!player.collections.regions[regionKey]) {
    player.collections.regions[regionKey] = { name, discoveredAt: Date.now() };
  }
}

export function getBestiaryEntry(player, familyKey) {
  ensureBestiary(player);
  return player.bestiary[familyKey];
}

export function getBestiaryProgress(player) {
  ensureBestiary(player);
  const total = Object.keys(MONSTER_FAMILIES).length;
  const discovered = Object.keys(player.bestiary).length;
  return { discovered, total, pct: total ? Math.floor((discovered / total) * 100) : 0 };
}
