import { ORES, ORE_NAMES_BY_BIOME, FORGE_RECIPES } from '../data/ores';
import { TILE_SIZE } from '../constants';
import { eventBus } from '../core/EventBus';
import { seededRandom } from '../utils/math';

const MINING_RANGE = TILE_SIZE * 2.5; // px
const ORE_NODE_RESPAWN = 90; // seconds

export class MiningSystem {
  constructor() {
    this.oreNodes = [];   // { id, x, y, oreId, hp, maxHp, depleted, respawnTimer }
    this.forgeQueue = []; // { recipeId, startTime, duration }
    this.completedItems = []; // finished forge items
  }

  // Called by WorldGenerator after world is built to scatter ore nodes
  generateOreNodes(world, seed) {
    this.oreNodes = [];
    const rng = seededRandom(seed + 99999);
    const w = world.width, h = world.height;

    // One node per ~400 walkable tiles, approx
    const totalNodes = Math.floor(w * h / 400);

    for (let i = 0; i < totalNodes; i++) {
      const tx = Math.floor(rng() * w);
      const ty = Math.floor(rng() * h);
      if (world.isSolid(tx, ty)) continue;

      const biome = world.getBiome(tx, ty);
      const oreList = ORE_NAMES_BY_BIOME[biome];
      if (!oreList || oreList.length === 0) continue;

      // Weighted by rarity: common 60%, uncommon 25%, rare 10%, epic 3.5%, legendary 1.3%, mythic 0.2%
      const rarityWeights = { common: 60, uncommon: 25, rare: 10, epic: 3.5, legendary: 1.3, mythic: 0.2 };
      const roll = rng() * 100;
      let cumulative = 0;
      let targetRarity = 'common';
      for (const [r, w2] of Object.entries(rarityWeights)) {
        cumulative += w2;
        if (roll < cumulative) { targetRarity = r; break; }
      }

      // Filter ores by rarity + level availability
      const candidates = oreList.filter(id => ORES[id]?.rarity === targetRarity);
      if (candidates.length === 0) {
        // Fall back to any ore in the biome
        const fallback = oreList[Math.floor(rng() * oreList.length)];
        if (!fallback) continue;
        this._pushNode(tx, ty, fallback, rng);
      } else {
        const oreId = candidates[Math.floor(rng() * candidates.length)];
        this._pushNode(tx, ty, oreId, rng);
      }
    }
  }

  _pushNode(tx, ty, oreId, rng) {
    const ore = ORES[oreId];
    if (!ore) return;
    const hp = 3 + Math.floor(rng() * 5);
    this.oreNodes.push({
      id: `ore_${tx}_${ty}`,
      x: tx * TILE_SIZE + TILE_SIZE / 2,
      y: ty * TILE_SIZE + TILE_SIZE / 2,
      tileX: tx,
      tileY: ty,
      oreId,
      name: ore.name,
      hp,
      maxHp: hp,
      depleted: false,
      respawnTimer: 0,
    });
  }

  update(dt) {
    for (const node of this.oreNodes) {
      if (node.depleted) {
        node.respawnTimer -= dt;
        if (node.respawnTimer <= 0) {
          node.depleted = false;
          node.hp = node.maxHp;
        }
      }
    }

    // Forge queue
    const now = Date.now() / 1000;
    for (let i = this.forgeQueue.length - 1; i >= 0; i--) {
      const job = this.forgeQueue[i];
      if (now >= job.startTime + job.duration) {
        const recipe = FORGE_RECIPES.find(r => r.id === job.recipeId);
        if (recipe) {
          this.completedItems.push({ ...recipe.result, id: recipe.id + '_' + Date.now(), rarity: 'uncommon', level: recipe.level });
          eventBus.emit('forgeComplete', { name: recipe.name });
        }
        this.forgeQueue.splice(i, 1);
      }
    }
  }

  // Returns the nearest mineable node within range, or null
  getNearbyNode(worldX, worldY) {
    let best = null, bestDist = MINING_RANGE;
    for (const node of this.oreNodes) {
      if (node.depleted) continue;
      const dx = node.x - worldX, dy = node.y - worldY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < bestDist) { bestDist = dist; best = node; }
    }
    return best;
  }

  // Player mines a node. Returns dropped items (array) or null.
  mineNode(node, player) {
    if (!node || node.depleted) return null;
    const ore = ORES[node.oreId];
    if (!ore) return null;

    // Skill check: player.professions.mining.level vs ore.level
    const miningLevel = player.professions?.mining?.level || 1;
    if (miningLevel < ore.level) {
      eventBus.emit('notification', { type: 'warning', text: `Mineração nível ${ore.level} necessária!` });
      return null;
    }

    node.hp--;
    eventBus.emit('mineHit', { node, ore });

    if (node.hp <= 0) {
      node.depleted = true;
      node.respawnTimer = ORE_NODE_RESPAWN;

      // Drop 1-3 units
      const qty = 1 + Math.floor(Math.random() * 3);
      const drops = [];
      for (let i = 0; i < qty; i++) {
        drops.push({
          id: ore.id + '_item_' + Date.now() + i,
          templateId: ore.id,
          name: ore.name,
          type: 'material',
          subtype: 'ore',
          oreId: ore.id,
          icon: this._getOreIcon(ore),
          rarity: ore.rarity,
          level: ore.level,
          stackable: true,
          quantity: 1,
          description: ore.description,
        });
      }

      // Mining XP
      if (player.professions?.mining) {
        player.professions.mining.exp += ore.miningXp * qty;
        this._checkMiningLevelUp(player);
      }

      return drops;
    }
    return [];
  }

  _checkMiningLevelUp(player) {
    const prof = player.professions.mining;
    const needed = prof.level * 100;
    if (prof.exp >= needed) {
      prof.exp -= needed;
      prof.level++;
      eventBus.emit('notification', { type: 'achievement', text: `Mineração subiu para nível ${prof.level}!` });
    }
  }

  // Start forging a recipe
  startForge(recipeId, player) {
    const recipe = FORGE_RECIPES.find(r => r.id === recipeId);
    if (!recipe) return { ok: false, reason: 'Receita não encontrada' };

    const smithingLevel = player.professions?.smithing?.level || 1;
    if (smithingLevel < recipe.level) return { ok: false, reason: `Ferraria nível ${recipe.level} necessária` };

    // Check ingredients in inventory
    for (const ing of recipe.ingredients) {
      const count = this._countMaterial(player, ing.id);
      if (count < ing.qty) {
        const ore = ORES[ing.id];
        return { ok: false, reason: `Faltam ${ing.qty - count}x ${ore?.name || ing.id}` };
      }
    }

    // Consume ingredients
    for (const ing of recipe.ingredients) {
      this._consumeMaterial(player, ing.id, ing.qty);
    }

    this.forgeQueue.push({
      recipeId,
      name: recipe.name,
      startTime: Date.now() / 1000,
      duration: recipe.time,
    });

    return { ok: true };
  }

  collectCompleted(player) {
    const items = [...this.completedItems];
    this.completedItems = [];
    for (const item of items) {
      if (player.inventory.length < player.inventorySize) {
        player.inventory.push(item);
        // Smithing XP
        const recipe = FORGE_RECIPES.find(r => r.id === item.id?.split('_').slice(0, -1).join('_'));
        if (recipe && player.professions?.smithing) {
          const smeltOre = recipe.ingredients[0] ? ORES[recipe.ingredients[0].id] : null;
          const xp = smeltOre ? smeltOre.smeltingXp * recipe.ingredients[0].qty : 30;
          player.professions.smithing.exp += xp;
          this._checkSmithingLevelUp(player);
        }
      }
    }
    return items;
  }

  _checkSmithingLevelUp(player) {
    const prof = player.professions.smithing;
    const needed = prof.level * 120;
    if (prof.exp >= needed) {
      prof.exp -= needed;
      prof.level++;
      eventBus.emit('notification', { type: 'achievement', text: `Ferraria subiu para nível ${prof.level}!` });
    }
  }

  _countMaterial(player, oreId) {
    return player.inventory
      .filter(i => i.oreId === oreId || i.templateId === oreId)
      .reduce((s, i) => s + (i.quantity || 1), 0);
  }

  _consumeMaterial(player, oreId, qty) {
    let remaining = qty;
    for (let i = player.inventory.length - 1; i >= 0 && remaining > 0; i--) {
      const item = player.inventory[i];
      if (item.oreId !== oreId && item.templateId !== oreId) continue;
      const take = Math.min(item.quantity || 1, remaining);
      item.quantity = (item.quantity || 1) - take;
      remaining -= take;
      if (item.quantity <= 0) player.inventory.splice(i, 1);
    }
  }

  _getOreIcon(ore) {
    if (ore.rarity === 'mythic')    return '🔱';
    if (ore.rarity === 'legendary') return '⭐';
    if (ore.rarity === 'epic')      return '💎';
    if (ore.rarity === 'rare')      return '🔵';
    if (ore.rarity === 'uncommon')  return '🟢';
    return '🪨';
  }

  getVisibleNodes(cameraX, cameraY, viewW, viewH) {
    const margin = TILE_SIZE * 2;
    return this.oreNodes.filter(n =>
      !n.depleted &&
      n.x >= cameraX - viewW / 2 - margin &&
      n.x <= cameraX + viewW / 2 + margin &&
      n.y >= cameraY - viewH / 2 - margin &&
      n.y <= cameraY + viewH / 2 + margin
    );
  }
}
