import { TILE_SIZE, WORLD_WIDTH, WORLD_HEIGHT, CHUNK_SIZE, BIOMES, BIOME_NAMES_ARRAY, DUNGEON_BIOMES } from '../constants';
import { seededRandom, distance } from '../utils/math';
import { getBiomeColor } from '../utils/colors';

function noise2D(x, y, seed) {
  const rng = seededRandom(Math.floor(x * 73856093 + y * 19349663 + seed));
  return rng();
}

function smoothNoise(x, y, seed, scale) {
  const sx = x / scale;
  const sy = y / scale;
  const ix = Math.floor(sx);
  const iy = Math.floor(sy);
  const fx = sx - ix;
  const fy = sy - iy;

  const a = noise2D(ix, iy, seed);
  const b = noise2D(ix + 1, iy, seed);
  const c = noise2D(ix, iy + 1, seed);
  const d = noise2D(ix + 1, iy + 1, seed);

  const u = fx * fx * (3 - 2 * fx);
  const v = fy * fy * (3 - 2 * fy);

  return a * (1 - u) * (1 - v) + b * u * (1 - v) + c * (1 - u) * v + d * u * v;
}

function fbm(x, y, seed, octaves = 4, scale = 64) {
  let value = 0;
  let amplitude = 1;
  let frequency = 1;
  let maxAmp = 0;
  for (let i = 0; i < octaves; i++) {
    value += smoothNoise(x * frequency, y * frequency, seed + i * 1000, scale) * amplitude;
    maxAmp += amplitude;
    amplitude *= 0.5;
    frequency *= 2;
  }
  return value / maxAmp;
}

const BIOME_INDEX = Object.fromEntries(BIOME_NAMES_ARRAY.map((name, i) => [name, i]));
const BIOME_NAMES = BIOME_NAMES_ARRAY;

export class WorldGenerator {
  constructor(seed = 42) {
    this.seed = seed;
    this.width = WORLD_WIDTH;
    this.height = WORLD_HEIGHT;
    this.tiles = null;
    this.collisionMap = null;
    this.biomeMap = null;
    this.townCenter = { x: Math.floor(WORLD_WIDTH / 2), y: Math.floor(WORLD_HEIGHT / 2) };
    this.spawnPoint = {
      x: this.townCenter.x * TILE_SIZE + TILE_SIZE / 2,
      y: this.townCenter.y * TILE_SIZE + TILE_SIZE / 2
    };
    this.npcs = [];
    this.resourceNodes = [];
    this.dungeonEntrances = [];
    this.biomeWeather = {};
    this.activeMutations = new Map();
    this.BIOME_INDEX = BIOME_INDEX;
    this.BIOME_NAMES = BIOME_NAMES;
  }

  generate() {
    console.log('Generating massive world with 48 biomes...');
    const w = this.width;
    const h = this.height;

    this.tiles = new Uint8Array(w * h);
    this.collisionMap = new Uint8Array(w * h);
    this.biomeMap = new Uint8Array(w * h);
    this.heightMap = new Float32Array(w * h);
    this.moistureMap = new Float32Array(w * h);
    this.decorations = new Uint8Array(w * h);

    // Generate multiple noise layers
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = y * w + x;
        this.heightMap[idx] = fbm(x, y, this.seed, 6, 48);
        this.moistureMap[idx] = fbm(x, y, this.seed + 5000, 5, 40);
      }
    }

    const tempMap = new Float32Array(w * h);
    const magicMap = new Float32Array(w * h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = y * w + x;
        tempMap[idx] = fbm(x, y, this.seed + 10000, 4, 60);
        magicMap[idx] = fbm(x, y, this.seed + 20000, 3, 80);
      }
    }

    // Assign biomes
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = y * w + x;
        const dist = distance(x, y, this.townCenter.x, this.townCenter.y);
        const height = this.heightMap[idx];
        const moisture = this.moistureMap[idx];
        const temp = tempMap[idx];
        const magic = magicMap[idx];

        let biome = this.selectBiome(dist, height, moisture, temp, magic);
        this.biomeMap[idx] = biome;
      }
    }

    // Generate tiles
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = y * w + x;
        const biome = BIOME_NAMES[this.biomeMap[idx]];
        const height = this.heightMap[idx];
        const detail = noise2D(x, y, this.seed + 9999);

        const { tile, solid } = this.generateTile(biome, height, detail, x, y);
        this.tiles[idx] = tile;
        this.collisionMap[idx] = solid;

        if (!solid && detail > 0.8 && tile === 0) {
          this.decorations[idx] = Math.floor(detail * 5) + 1;
        }
      }
    }

    this.generatePaths();
    this.placeNPCs();
    this.placeResourceNodes();
    this.placeDungeonEntrances();
    this.initBiomeWeather();

    console.log('World generated with 48 biomes and 48 dungeon types!');
    return this;
  }

  initBiomeWeather() {
    const biomeKeys = Object.keys(BIOMES);
    for (const key of biomeKeys) {
      const biome = BIOMES[key];
      this.biomeWeather[key] = {
        wind: biome.atmosphere === 'tempestuoso' ? 1 : biome.atmosphere === 'abrasador' ? 0.5 : 0.15,
        glow: biome.atmosphere === 'divino' || biome.atmosphere === 'radiante' ? 1 : 0.2,
        particles: biome.atmosphere === 'bioluminescente' ? 'spores' : biome.atmosphere === 'glacial' ? 'snow' : biome.atmosphere === 'cataclismo' ? 'embers' : 'dust',
      };
    }
  }

  mutateBiomeArea(centerX, centerY, radius, targetBiome) {
    if (!targetBiome || !this.BIOME_INDEX.hasOwnProperty(targetBiome)) return 0;
    let changed = 0;
    const targetIndex = this.BIOME_INDEX[targetBiome];
    for (let y = Math.max(0, centerY - radius); y <= Math.min(this.height - 1, centerY + radius); y++) {
      for (let x = Math.max(0, centerX - radius); x <= Math.min(this.width - 1, centerX + radius); x++) {
        const dist = distance(x, y, centerX, centerY);
        if (dist > radius) continue;
        const idx = y * this.width + x;
        this.biomeMap[idx] = targetIndex;
        this.decorations[idx] = dist < radius * 0.55 ? 3 : 1;
        changed++;
      }
    }
    this.activeMutations.set(`${centerX},${centerY}`, { targetBiome, radius, changed, timer: 600 });
    return changed;
  }

  updateMutations(dt) {
    for (const [key, mutation] of this.activeMutations.entries()) {
      mutation.timer -= dt;
      if (mutation.timer <= 0) this.activeMutations.delete(key);
    }
  }

  selectBiome(dist, height, moisture, temp, magic) {
    // Biomes are now 4x larger (2x radius = 4x area)
    // Town center
    if (dist < 20) return BIOME_INDEX.town;

    // Ring 1 (20-320): Starter biomes - 4x size
    if (dist < 320) {
      if (moisture > 0.6 && temp < 0.4) return BIOME_INDEX.taiga;
      if (temp > 0.55 && moisture < 0.35) return BIOME_INDEX.savanna;
      if (height > 0.5) return BIOME_INDEX.hills;
      return BIOME_INDEX.plains;
    }

    // Ring 2 (320-560): Forest biomes - 4x size
    if (dist < 560) {
      if (moisture > 0.55 && temp > 0.5) return BIOME_INDEX.forest;
      if (temp > 0.6 && moisture < 0.3) return BIOME_INDEX.savanna;
      if (height > 0.55) return BIOME_INDEX.hills;
      if (moisture > 0.5 && temp < 0.35) return BIOME_INDEX.swamp;
      if (magic > 0.6) return BIOME_INDEX.araucaria_forest;
      return BIOME_INDEX.forest;
    }

    // Ring 3 (560-800): Tropical/Jungle biomes - 4x size
    if (dist < 800) {
      if (moisture > 0.55 && temp > 0.5) return BIOME_INDEX.jungle;
      if (height > 0.6) return BIOME_INDEX.mountains;
      if (temp < 0.25) return BIOME_INDEX.tundra;
      if (moisture > 0.5 && temp < 0.35) return BIOME_INDEX.swamp;
      if (magic > 0.65 && moisture > 0.4) return BIOME_INDEX.mushroom_forest;
      if (temp > 0.6 && moisture < 0.35) return BIOME_INDEX.desert;
      return BIOME_INDEX.jungle;
    }

    // Ring 4 (800-1040): Desert/Harsh biomes - 4x size
    if (dist < 1040) {
      if (moisture < 0.25 && temp > 0.65) return BIOME_INDEX.desert;
      if (height > 0.65 && temp > 0.5) return BIOME_INDEX.volcanic;
      if (height > 0.55) return BIOME_INDEX.mountains;
      if (temp < 0.2) return BIOME_INDEX.tundra;
      if (temp > 0.55 && moisture < 0.35) return BIOME_INDEX.canyon;
      if (magic > 0.55 && moisture < 0.3) return BIOME_INDEX.salt_desert;
      if (moisture > 0.5 && temp > 0.45) return BIOME_INDEX.enchanted;
      return BIOME_INDEX.wasteland;
    }

    // Ring 5 (1040-1280): Epic biomes appear - 4x size
    if (dist < 1280) {
      if (height > 0.6 && temp > 0.5 && magic > 0.5) return BIOME_INDEX.volcanic_kingdom;
      if (temp < 0.15 && moisture > 0.3) return BIOME_INDEX.frozen_plains;
      if (magic > 0.65) return BIOME_INDEX.crystal_forest;
      if (moisture > 0.5 && temp > 0.4) return BIOME_INDEX.ancestral_jungle;
      if (moisture > 0.6 && temp < 0.35) return BIOME_INDEX.corrupted_swamp;
      if (temp > 0.7 && moisture > 0.45) return BIOME_INDEX.tropical_archipelago;
      if (temp > 0.65 && moisture < 0.2) return BIOME_INDEX.obsidian_desert;
      if (moisture > 0.4 && temp > 0.35) return BIOME_INDEX.enchanted;
      if (height > 0.55) return BIOME_INDEX.darklands;
      return BIOME_INDEX.crystal;
    }

    // Ring 6 (1280-1520): More epic biomes - 4x size
    if (dist < 1520) {
      if (height > 0.65 && magic > 0.6) return BIOME_INDEX.dragon_valley;
      if (temp > 0.65) return BIOME_INDEX.underworld;
      if (moisture > 0.4 && temp > 0.45) return BIOME_INDEX.celestial_kingdom;
      if (magic > 0.7 && moisture > 0.3) return BIOME_INDEX.bioluminescent_caves;
      if (temp < 0.1) return BIOME_INDEX.shadow_abyss;
      if (moisture > 0.5) return BIOME_INDEX.sunken_ruins;
      if (magic > 0.6) return BIOME_INDEX.ghost_forest;
      return BIOME_INDEX.darklands;
    }

    // Ring 7 (1520-1760): Legendary biomes - 4x size
    if (dist < 1760) {
      if (height > 0.75 && magic > 0.7) return BIOME_INDEX.celestial_kingdom;
      if (temp < 0.08) return BIOME_INDEX.shadow_abyss;
      if (height > 0.6 && magic > 0.65) return BIOME_INDEX.dragon_valley;
      if (magic > 0.7 && temp > 0.5) return BIOME_INDEX.astral_plains;
      if (moisture > 0.55 && temp > 0.45) return BIOME_INDEX.hanging_gardens;
      if (height > 0.55) return BIOME_INDEX.magnetic_fields;
      return BIOME_INDEX.underworld;
    }

    // Final rings (1760+): Ultimate + new distant biomes
    if (dist < 2040) {
      if (temp > 0.7 && height > 0.55) return BIOME_INDEX.atlantis;
      if (height > 0.8 && temp > 0.45) return BIOME_INDEX.sky_fortress;
      if (moisture > 0.65 && magic > 0.6) return BIOME_INDEX.aurora_meadows;
      if (magic > 0.8) return BIOME_INDEX.crystal_titan;
      if (temp < 0.12) return BIOME_INDEX.frozen_ocean;
      if (temp > 0.8 && moisture < 0.25) return BIOME_INDEX.lava_seas;
      if (height > 0.75) return BIOME_INDEX.ancient_ruins;
      if (magic > 0.72 && temp > 0.6) return BIOME_INDEX.dragon_peak;
      if (moisture > 0.5 && temp > 0.55) return BIOME_INDEX.celestial_sea;
      return BIOME_INDEX.shadow_cathedral;
    }

    if (dist < 2320) {
      if (magic > 0.75 && moisture > 0.45) return BIOME_INDEX.mirror_lakes;
      if (temp > 0.55 && height > 0.6) return BIOME_INDEX.thunder_plains;
      if (magic > 0.68 && moisture < 0.35) return BIOME_INDEX.hollow_woods;
      if (height > 0.7 && temp < 0.35) return BIOME_INDEX.obsidian_canyon;
      if (moisture > 0.55 && temp > 0.45) return BIOME_INDEX.golden_empire;
      if (magic > 0.6) return BIOME_INDEX.shadow_abyss;
      return BIOME_INDEX.celestial_kingdom;
    }

    if (temp < 0.1 || magic > 0.85) return BIOME_INDEX.shadow_abyss;
    if (height > 0.8 && magic > 0.75) return BIOME_INDEX.celestial_kingdom;
    if (height > 0.7 && moisture < 0.2) return BIOME_INDEX.aurora_fields;
    if (magic > 0.7) return BIOME_INDEX.astral_plains;
    return BIOME_INDEX.shadow_abyss;
  }

  generateTile(biome, height, detail, x, y) {
    let tile = 0;
    let solid = 0;

    // Town special handling
    if (biome === 'town') {
      const dist = distance(x, y, this.townCenter.x, this.townCenter.y);
      if (dist < 3) {
        tile = 10;
      } else if (dist < 8) {
        const lx = (x - this.townCenter.x + 10) % 5;
        const ly = (y - this.townCenter.y + 10) % 5;
        if (lx >= 1 && lx <= 3 && ly >= 1 && ly <= 3 && dist > 4) {
          if (lx === 2 && ly === 3) { tile = 12; }
          else { tile = 11; solid = 1; }
        } else { tile = 10; }
      } else { tile = 10; }
      return { tile, solid };
    }

    // Water basins
    if (height < 0.15) {
      tile = 2; solid = 1;
      return { tile, solid };
    }

    // Lava (for volcanic biomes)
    if ((biome === 'volcanic' || biome === 'volcanic_kingdom' || biome === 'lava_sea') && height < 0.25) {
      tile = 20; solid = 1;
      return { tile, solid };
    }

    // Vegetation/solid patterns by biome type
    const vegetationChance = this.getVegetationChance(biome, height, detail);
    const rockChance = this.getRockChance(biome, height, detail);

    if (detail > vegetationChance) {
      tile = 3; solid = 1;
    } else if (detail > rockChance) {
      tile = 4; solid = 1;
    }

    return { tile, solid };
  }

  getVegetationChance(biome, height, detail) {
    const chances = {
      forest: 0.85, taiga: 0.88, jungle: 0.82, enchanted: 0.9,
      ancestral_jungle: 0.85, crystal_forest: 0.9, mushroom_forest: 0.85,
      ghost_forest: 0.9, auracaria_forest: 0.88, ice_forest: 0.9,
      swamp: 0.92, corrupted_swamp: 0.93, blood_swamp: 0.92,
      tropical_archipelago: 0.95,
      hanging_gardens: 0.9, storm_garden: 0.88
    };
    return chances[biome] || 0.95;
  }

  getRockChance(biome, height, detail) {
    const chances = {
      mountains: 0.92, canyon: 0.95, obsidian_desert: 0.97,
      crystal: 0.93, crystal_forest: 0.95, crystal_volcano: 0.94,
      dragons_valley: 0.96, celestial_kingdom: 0.92,
      magnetic_fields: 0.94, bone_desert: 0.93,
      golden_pyramids: 0.95
    };
    return chances[biome] || 0.98;
  }

  generatePaths() {
    const cx = this.townCenter.x;
    const cy = this.townCenter.y;
    const directions = [
      { dx: 1, dy: 0 }, { dx: -1, dy: 0 },
      { dx: 0, dy: 1 }, { dx: 0, dy: -1 },
      { dx: 1, dy: 1 }, { dx: -1, dy: -1 },
      { dx: 1, dy: -1 }, { dx: -1, dy: 1 }
    ];

    for (const dir of directions) {
      let x = cx, y = cy;
      for (let i = 0; i < 120; i++) {
        x += dir.dx; y += dir.dy;
        if (Math.random() > 0.65) x += Math.random() > 0.5 ? 1 : -1;
        if (Math.random() > 0.65) y += Math.random() > 0.5 ? 1 : -1;
        x = Math.max(1, Math.min(this.width - 2, Math.round(x)));
        y = Math.max(1, Math.min(this.height - 2, Math.round(y)));
        const idx = y * this.width + x;
        this.tiles[idx] = 5;
        this.collisionMap[idx] = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const nx = x + dx, ny = y + dy;
            if (nx >= 0 && nx < this.width && ny >= 0 && ny < this.height) {
              const nidx = ny * this.width + nx;
              if (this.collisionMap[nidx] && this.tiles[nidx] !== 20) {
                if (Math.random() > 0.5) { this.tiles[nidx] = 5; this.collisionMap[nidx] = 0; }
              }
            }
          }
        }
      }
    }
  }

  placeNPCs() {
    const cx = this.townCenter.x, cy = this.townCenter.y;
    this.npcs = [
      { id: 'elder', name: 'Anciao Aldric', x: cx, y: cy - 2, type: 'quest', sprite: '👴',
        dialog: 'Bem-vindo, aventureiro! Nossa vila precisa de herois corajosos.' },
      { id: 'smith', name: 'Ferreiro Garen', x: cx + 3, y: cy, type: 'smith', sprite: '🔨',
        dialog: 'Posso forjar equipamentos poderosos. Traga-me materiais!' },
      { id: 'merchant', name: 'Mercadora Luna', x: cx - 3, y: cy, type: 'merchant', sprite: '🏪',
        dialog: 'Tenho os melhores itens da regiao! Quer dar uma olhada?' },
      { id: 'alchemist', name: 'Alquimista Mora', x: cx, y: cy + 3, type: 'alchemist', sprite: '⚗️',
        dialog: 'Pocoes, elixires, venenos... Eu faco de tudo!' },
      { id: 'trainer', name: 'Mestre Kael', x: cx + 4, y: cy - 3, type: 'trainer', sprite: '⚔️',
        dialog: 'Quer ficar mais forte? Posso treinar suas habilidades.' },
      { id: 'storage', name: 'Guardiao do Armazem', x: cx - 4, y: cy - 3, type: 'storage', sprite: '📦',
        dialog: 'Guardo seus itens em seguranca. Quantos quiser!' },
      { id: 'tavern', name: 'Taverneiro Bruno', x: cx + 2, y: cy + 3, type: 'tavern', sprite: '🍺',
        dialog: 'Bem-vindo a taverna! Descanse e recupere suas forcas.' },
      { id: 'stables', name: 'Estalajadeiro', x: cx - 2, y: cy - 4, type: 'stables', sprite: '🐴',
        dialog: 'Cuido dos animais! Quer ver nossas montarias?' },
    ];
    for (const npc of this.npcs) {
      const idx = npc.y * this.width + npc.x;
      this.tiles[idx] = 10;
      this.collisionMap[idx] = 0;
    }
  }

  placeResourceNodes() {
    this.resourceNodes = [];
    const rng = seededRandom(this.seed + 3000);
    for (let y = 0; y < this.height; y += 3) {
      for (let x = 0; x < this.width; x += 3) {
        const idx = y * this.width + x;
        if (this.collisionMap[idx]) continue;
        const dist = distance(x, y, this.townCenter.x, this.townCenter.y);
        if (dist < 12) continue;
        const r = rng();
        if (r < 0.04) {
          const biome = this.biomeMap[idx];
          const biomeName = BIOME_NAMES[biome];
          const type = this.getResourceType(biomeName);
          this.resourceNodes.push({
            id: `res_${x}_${y}`, x, y, type,
            level: Math.floor(dist / 12) + 1,
            respawnTime: 60, depleted: false
          });
        }
      }
    }
  }

  getResourceType(biome) {
    const types = {
      forest: 'herb', taiga: 'herb', jungle: 'herb', enchanted: 'herb',
      ancestral_jungle: 'rare_herb', mushroom_forest: 'mushroom',
      mountains: 'ore', volcanic: 'ore', volcanic_kingdom: 'rare_ore',
      crystal: 'crystal', crystal_forest: 'rare_crystal',
      desert: 'ore', obsidian_desert: 'obsidian',
      swamp: 'herb', corrupted_swamp: 'toxic_herb',
      tundra: 'herb', frozen_plains: 'ice_crystal',
      celestial_kingdom: 'celestial_ore', shadow_abyss: 'void_crystal',
      atlantis: 'coral', sky_fortress: 'sky_ore', aurora_meadows: 'aurora_herb',
      crystal_titan: 'titan_crystal', frozen_ocean: 'deep_ice', lava_seas: 'magma_core',
      ancient_ruins: 'relic_shard', dragon_peak: 'dragon_scale', celestial_sea: 'celestial_water',
      shadow_cathedral: 'dark_relic', mirror_lakes: 'mirror_shard', thunder_plains: 'storm_core',
      hollow_woods: 'hollow_bark', obsidian_canyon: 'obsidian', golden_empire: 'gold_ingot'
    };
    return types[biome] || 'ore';
  }

  placeDungeonEntrances() {
    this.dungeonEntrances = [];
    const dungeonBiomes = Object.keys(DUNGEON_BIOMES);
    const rng = seededRandom(this.seed + 7777);

    for (const biomeName of dungeonBiomes) {
      const biomeIdx = BIOME_INDEX[biomeName];
      if (biomeIdx === undefined) continue;

      const biomeData = BIOMES[biomeName];
      if (!biomeData || !biomeData.hasDungeon) continue;

      const minDist = biomeData.minDist;
      const maxDist = Math.min(biomeData.maxDist, 250);

      for (let attempts = 0; attempts < 200; attempts++) {
        const angle = rng() * Math.PI * 2;
        const d = minDist + rng() * (maxDist - minDist);
        const tx = Math.floor(this.townCenter.x + Math.cos(angle) * d);
        const ty = Math.floor(this.townCenter.y + Math.sin(angle) * d);

        if (tx < 3 || tx >= this.width - 3 || ty < 3 || ty >= this.height - 3) continue;
        if (this.collisionMap[ty * this.width + tx]) continue;
        if (this.biomeMap[ty * this.width + tx] !== biomeIdx) continue;

        let tooClose = false;
        for (const entrance of this.dungeonEntrances) {
          if (distance(tx, ty, entrance.tileX, entrance.tileY) < 12) { tooClose = true; break; }
        }
        if (tooClose) continue;

        const dungeonData = DUNGEON_BIOMES[biomeName];
        const floors = dungeonData?.floors || 2;

        this.dungeonEntrances.push({
          id: `dungeon_${biomeName}`,
          biome: biomeName,
          tileX: tx, tileY: ty,
          worldX: tx * TILE_SIZE + TILE_SIZE / 2,
          worldY: ty * TILE_SIZE + TILE_SIZE / 2,
          sprite: '🕳️',
          name: `${BIOMES[biomeName].name} - ${dungeonData?.name || 'Masmorra'}`,
          floors,
          levelBonus: dungeonData?.levelBonus || 5
        });

        const idx = ty * this.width + tx;
        this.tiles[idx] = 15;
        this.collisionMap[idx] = 0;
        break;
      }
    }

    console.log(`Placed ${this.dungeonEntrances.length} dungeon entrances`);
  }

  isSolid(tileX, tileY) {
    if (tileX < 0 || tileX >= this.width || tileY < 0 || tileY >= this.height) return true;
    return this.collisionMap[tileY * this.width + tileX] === 1;
  }

  getTile(tileX, tileY) {
    if (tileX < 0 || tileX >= this.width || tileY < 0 || tileY >= this.height) return -1;
    return this.tiles[tileY * this.width + tileX];
  }

  getBiome(tileX, tileY) {
    if (tileX < 0 || tileX >= this.width || tileY < 0 || tileY >= this.height) return 'plains';
    const idx = this.biomeMap[tileY * this.width + tileX];
    return BIOME_NAMES[idx] || 'plains';
  }

  getBiomeIndex(tileX, tileY) {
    if (tileX < 0 || tileX >= this.width || tileY < 0 || tileY >= this.height) return 1;
    return this.biomeMap[tileY * this.width + tileX];
  }

  getDistanceFromTown(worldX, worldY) {
    const tileX = Math.floor(worldX / TILE_SIZE);
    const tileY = Math.floor(worldY / TILE_SIZE);
    return distance(tileX, tileY, this.townCenter.x, this.townCenter.y);
  }

  isWalkable(worldX, worldY) {
    const tileX = Math.floor(worldX / TILE_SIZE);
    const tileY = Math.floor(worldY / TILE_SIZE);
    return !this.isSolid(tileX, tileY);
  }
}
