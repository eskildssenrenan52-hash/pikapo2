import { TILE_SIZE, DUNGEON_BIOMES } from '../constants';
import { seededRandom, distance } from '../utils/math';

// Tile type constants
// 0 = wall, 1 = floor, 2 = pillar, 3 = tree/stalagmite,
// 10 = water, 20 = lava, 21 = ice, 22 = acid, 23 = void, 24 = blood, 25 = poison, 26 = deep water, 27 = crystal pool
// 30 = altar, 31 = rune circle, 32 = throne, 33 = chest pedestal, 34 = torch, 35 = brazier, 36 = bones
// 40 = arch/door, 41 = collapsed wall debris, 42 = statue

function dnoise(x, y, seed) {
  const rng = seededRandom(Math.floor(x * 73857 + y * 19349 + seed));
  return rng();
}

function fbm(x, y, seed, octaves = 4, scale = 32) {
  let v = 0, amp = 1, maxAmp = 0;
  for (let i = 0; i < octaves; i++) {
    const sx = x * (1 + i * 0.5), sy = y * (1 + i * 0.5);
    v += dnoise(Math.floor(sx / scale), Math.floor(sy / scale), seed + i * 1000) * amp;
    maxAmp += amp; amp *= 0.5;
  }
  return v / maxAmp;
}

// Per-biome theme config
const BIOME_THEMES = {
  forest:              { liquid: 10,  wallDecor: [36, 3],  floorDecor: [34],    roomDecor: [30],  special: [42]       },
  swamp:               { liquid: 25,  wallDecor: [36],     floorDecor: [36],    roomDecor: [31],  special: [30]       },
  desert:              { liquid: 10,  wallDecor: [42, 41], floorDecor: [36],    roomDecor: [30],  special: [32]       },
  mountains:           { liquid: 10,  wallDecor: [2, 41],  floorDecor: [34],    roomDecor: [33],  special: [42]       },
  darklands:           { liquid: 23,  wallDecor: [36, 42], floorDecor: [31],    roomDecor: [30],  special: [32]       },
  taiga:               { liquid: 21,  wallDecor: [3],      floorDecor: [34],    roomDecor: [33],  special: [42]       },
  savanna:             { liquid: 10,  wallDecor: [41],     floorDecor: [36],    roomDecor: [30],  special: [42]       },
  jungle:              { liquid: 10,  wallDecor: [3],      floorDecor: [36],    roomDecor: [31],  special: [42]       },
  volcanic:            { liquid: 20,  wallDecor: [35, 2],  floorDecor: [35],    roomDecor: [30],  special: [32]       },
  tundra:              { liquid: 21,  wallDecor: [3, 2],   floorDecor: [36],    roomDecor: [33],  special: [42]       },
  canyon:              { liquid: 10,  wallDecor: [41, 2],  floorDecor: [36],    roomDecor: [30],  special: [42]       },
  enchanted:           { liquid: 27,  wallDecor: [42, 34], floorDecor: [31],    roomDecor: [30],  special: [32]       },
  wasteland:           { liquid: 22,  wallDecor: [41],     floorDecor: [36],    roomDecor: [33],  special: [42]       },
  crystal:             { liquid: 27,  wallDecor: [3],      floorDecor: [31],    roomDecor: [30],  special: [32]       },
  underworld:          { liquid: 20,  wallDecor: [35, 36], floorDecor: [31],    roomDecor: [30],  special: [32]       },
  tropical_archipelago:{ liquid: 26,  wallDecor: [3],      floorDecor: [36],    roomDecor: [33],  special: [42]       },
  corrupted_swamp:     { liquid: 25,  wallDecor: [36, 3],  floorDecor: [31],    roomDecor: [30],  special: [32]       },
  crystal_forest:      { liquid: 27,  wallDecor: [3, 2],   floorDecor: [31],    roomDecor: [30],  special: [42]       },
  volcanic_kingdom:    { liquid: 20,  wallDecor: [35, 42], floorDecor: [35],    roomDecor: [32],  special: [30]       },
  frozen_plains:       { liquid: 21,  wallDecor: [3, 2],   floorDecor: [36],    roomDecor: [33],  special: [42]       },
  ancestral_jungle:    { liquid: 26,  wallDecor: [3, 42],  floorDecor: [31],    roomDecor: [30],  special: [32]       },
  obsidian_desert:     { liquid: 23,  wallDecor: [2, 41],  floorDecor: [36],    roomDecor: [31],  special: [32]       },
  dragon_valley:       { liquid: 20,  wallDecor: [42, 35], floorDecor: [31],    roomDecor: [32],  special: [30]       },
  celestial_kingdom:   { liquid: 27,  wallDecor: [42, 34], floorDecor: [31],    roomDecor: [32],  special: [30]       },
  shadow_abyss:        { liquid: 23,  wallDecor: [36, 42], floorDecor: [31],    roomDecor: [30],  special: [32]       },
  mushroom_forest:     { liquid: 25,  wallDecor: [3],      floorDecor: [36],    roomDecor: [31],  special: [42]       },
  cloud_ocean:         { liquid: 27,  wallDecor: [42],     floorDecor: [31],    roomDecor: [33],  special: [30]       },
  bioluminescent_caves:{ liquid: 27,  wallDecor: [3],      floorDecor: [31],    roomDecor: [30],  special: [42]       },
  golden_pyramids:     { liquid: 10,  wallDecor: [42, 41], floorDecor: [36],    roomDecor: [32],  special: [30]       },
  araucaria_forest:    { liquid: 10,  wallDecor: [3, 42],  floorDecor: [36],    roomDecor: [30],  special: [42]       },
  lava_sea:            { liquid: 20,  wallDecor: [35, 2],  floorDecor: [35],    roomDecor: [32],  special: [30]       },
  aurora_fields:       { liquid: 27,  wallDecor: [42, 3],  floorDecor: [31],    roomDecor: [30],  special: [32]       },
  sunken_ruins:        { liquid: 26,  wallDecor: [41, 42], floorDecor: [36],    roomDecor: [30],  special: [42]       },
  bone_desert:         { liquid: 10,  wallDecor: [36, 41], floorDecor: [36],    roomDecor: [30],  special: [32]       },
  hanging_gardens:     { liquid: 26,  wallDecor: [3, 42],  floorDecor: [31],    roomDecor: [30],  special: [33]       },
  magnetic_fields:     { liquid: 22,  wallDecor: [2, 41],  floorDecor: [31],    roomDecor: [33],  special: [42]       },
  ice_forest:          { liquid: 21,  wallDecor: [3, 2],   floorDecor: [36],    roomDecor: [33],  special: [42]       },
  astral_plains:       { liquid: 27,  wallDecor: [42, 34], floorDecor: [31],    roomDecor: [32],  special: [30]       },
  crystal_volcano:     { liquid: 20,  wallDecor: [3, 35],  floorDecor: [31],    roomDecor: [30],  special: [32]       },
  blood_swamp:         { liquid: 24,  wallDecor: [36, 42], floorDecor: [31],    roomDecor: [30],  special: [32]       },
  salt_desert:         { liquid: 10,  wallDecor: [41, 2],  floorDecor: [36],    roomDecor: [33],  special: [42]       },
  ghost_forest:        { liquid: 23,  wallDecor: [42, 36], floorDecor: [31],    roomDecor: [30],  special: [32]       },
  storm_garden:        { liquid: 22,  wallDecor: [2, 42],  floorDecor: [31],    roomDecor: [32],  special: [30]       },
};

export class DungeonGenerator {
  constructor(biomeName, floor = 1, seed = 42) {
    this.biomeName = biomeName;
    this.floor = floor;
    this.seed = seed + floor * 1000;
    this.width  = 400 + floor * 60;
    this.height = 400 + floor * 60;
    this.tiles = null;
    this.collisionMap = null;
    this.biomeMap = null;
    this.spawnPoint = null;
    this.exitPoint = null;
    this.monsters = [];
    this.resourceNodes = [];
    this.rooms = [];
    this.theme = BIOME_THEMES[biomeName] || BIOME_THEMES.forest;
    this.dungeonConfig = DUNGEON_BIOMES[biomeName] || DUNGEON_BIOMES.forest;
  }

  generate() {
    const w = this.width, h = this.height;
    this.tiles = new Uint8Array(w * h);
    this.collisionMap = new Uint8Array(w * h);
    this.biomeMap = new Uint8Array(w * h);

    const heightMap = new Float32Array(w * h);
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++)
        heightMap[y * w + x] = fbm(x, y, this.seed, 5, 24);

    // Many more rooms: scales with floor
    const roomCount = 10 + this.floor * 3;
    const rooms = [];
    const rng = seededRandom(this.seed + 500);

    // Try to place rooms without overlap
    for (let i = 0; i < roomCount * 5 && rooms.length < roomCount; i++) {
      // Larger rooms: 8-22 wide, 8-18 tall
      const rw = 8  + Math.floor(rng() * 15);
      const rh = 8  + Math.floor(rng() * 11);
      const rx = 6  + Math.floor(rng() * (w - rw - 12));
      const ry = 6  + Math.floor(rng() * (h - rh - 12));
      let ok = true;
      for (const r of rooms) {
        if (rx < r.x + r.w + 4 && rx + rw + 4 > r.x &&
            ry < r.y + r.h + 4 && ry + rh + 4 > r.y) { ok = false; break; }
      }
      if (ok) rooms.push({ x: rx, y: ry, w: rw, h: rh, cx: Math.floor(rx + rw / 2), cy: Math.floor(ry + rh / 2) });
    }

    // 1–2 large boss/special rooms
    if (rooms.length > 2) {
      const br = rooms[rooms.length - 1];
      const expandW = 6, expandH = 5;
      const bx = Math.max(2, br.x - expandW);
      const by = Math.max(2, br.y - expandH);
      rooms[rooms.length - 1] = {
        x: bx, y: by,
        w: br.w + expandW * 2, h: br.h + expandH * 2,
        cx: Math.floor(bx + (br.w + expandW * 2) / 2),
        cy: Math.floor(by + (br.h + expandH * 2) / 2),
        isBossRoom: true
      };
    }

    this.rooms = rooms;

    // Carve rooms
    for (const room of rooms) {
      for (let y = room.y; y < room.y + room.h; y++)
        for (let x = room.x; x < room.x + room.w; x++)
          if (x >= 0 && x < w && y >= 0 && y < h) {
            this.tiles[y * w + x] = 1;
            this.collisionMap[y * w + x] = 0;
          }
    }

    // Corridors connecting all rooms in a chain
    for (let i = 1; i < rooms.length; i++)
      this.carveCorridor(rooms[i - 1].cx, rooms[i - 1].cy, rooms[i].cx, rooms[i].cy);

    // Extra shortcuts (connect non-adjacent rooms)
    for (let i = 0; i < Math.floor(rooms.length / 3); i++) {
      const ai = Math.floor(rng() * rooms.length);
      const bi = Math.floor(rng() * rooms.length);
      if (ai !== bi) this.carveCorridor(rooms[ai].cx, rooms[ai].cy, rooms[bi].cx, rooms[bi].cy);
    }

    // Natural cave areas using heightmap
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = y * w + x;
        if (this.tiles[idx] !== 0) continue;
        const hv = heightMap[idx];
        const nearRoom = rooms.some(r =>
          x >= r.x - 4 && x < r.x + r.w + 4 && y >= r.y - 4 && y < r.y + r.h + 4);
        if (nearRoom && hv > 0.40) { this.tiles[idx] = 1; this.collisionMap[idx] = 0; }
        else if (nearRoom && hv > 0.30) { this.tiles[idx] = 1; this.collisionMap[idx] = 0; }
      }
    }

    // Add decorative tiles INSIDE rooms
    for (const room of rooms) {
      const roomRng = seededRandom(this.seed + room.cx * 100 + room.cy);
      const area = room.w * room.h;
      const theme = this.theme;

      // Place liquid pools (not near edges)
      const liquidCount = room.isBossRoom ? 6 : Math.floor(area / 60);
      for (let n = 0; n < liquidCount; n++) {
        const lx = room.x + 2 + Math.floor(roomRng() * (room.w - 4));
        const ly = room.y + 2 + Math.floor(roomRng() * (room.h - 4));
        const radius = 1 + Math.floor(roomRng() * (room.isBossRoom ? 4 : 2));
        for (let dy = -radius; dy <= radius; dy++) {
          for (let dx = -radius; dx <= radius; dx++) {
            if (dx * dx + dy * dy <= radius * radius) {
              const tx = lx + dx, ty2 = ly + dy;
              if (tx > room.x + 1 && tx < room.x + room.w - 2 && ty2 > room.y + 1 && ty2 < room.y + room.h - 2) {
                this.tiles[ty2 * w + tx] = theme.liquid;
                this.collisionMap[ty2 * w + tx] = 1;
              }
            }
          }
        }
      }

      // Wall decorations (pillars, stalactites along room borders)
      const pillarCount = room.isBossRoom ? 12 : Math.floor((room.w + room.h) / 4);
      for (let n = 0; n < pillarCount; n++) {
        const px2 = room.x + 1 + Math.floor(roomRng() * (room.w - 2));
        const py2 = room.y + 1 + Math.floor(roomRng() * (room.h - 2));
        const tn = theme.wallDecor[Math.floor(roomRng() * theme.wallDecor.length)];
        if (this.tiles[py2 * w + px2] === 1) {
          this.tiles[py2 * w + px2] = tn;
          if (tn !== 34 && tn !== 35) this.collisionMap[py2 * w + px2] = 1;
        }
      }

      // Floor decorations (scattered)
      const floorDecorCount = Math.floor(area / 20);
      for (let n = 0; n < floorDecorCount; n++) {
        const fx = room.x + 1 + Math.floor(roomRng() * (room.w - 2));
        const fy = room.y + 1 + Math.floor(roomRng() * (room.h - 2));
        const fidx = fy * w + fx;
        if (this.tiles[fidx] === 1) {
          const tn = theme.floorDecor[Math.floor(roomRng() * theme.floorDecor.length)];
          this.tiles[fidx] = tn;
          // Floor decor like runes/torches: walkable
        }
      }

      // Special centrepiece in boss room
      if (room.isBossRoom) {
        const cx2 = room.cx, cy2 = room.cy;
        // Large rune circle at boss room centre
        const specTile = theme.roomDecor[0];
        this.tiles[cy2 * w + cx2] = specTile;
        // Ring of altars
        for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 4) {
          const bx2 = Math.round(cx2 + Math.cos(angle) * 4);
          const by2 = Math.round(cy2 + Math.sin(angle) * 4);
          if (bx2 > 0 && bx2 < w && by2 > 0 && by2 < h && this.tiles[by2 * w + bx2] === 1) {
            this.tiles[by2 * w + bx2] = theme.special[0];
          }
        }
        // Braziers at corners
        for (const [ox, oy] of [[2,2],[-2,2],[2,-2],[-2,-2]]) {
          const bx3 = cx2 + ox, by3 = cy2 + oy;
          if (bx3 > 0 && bx3 < w && by3 > 0 && by3 < h) {
            this.tiles[by3 * w + bx3] = 35;
          }
        }
        // Throne at far end
        const thx = room.x + Math.floor(room.w / 2), thy = room.y + 1;
        if (thy > 0 && thy < h && this.tiles[thy * w + thx] === 1) {
          this.tiles[thy * w + thx] = 32;
          this.collisionMap[thy * w + thx] = 1;
        }
      } else {
        // Regular room centrepiece
        if (roomRng() > 0.4) {
          const tn = theme.roomDecor[Math.floor(roomRng() * theme.roomDecor.length)];
          this.tiles[room.cy * w + room.cx] = tn;
        }
        // Corridor arches at room edges
        for (let ex = room.x; ex < room.x + room.w; ex++) {
          if (ex % 6 === 0) {
            const archTop = room.y;
            if (archTop > 0 && this.tiles[archTop * w + ex] === 0) {
              // arch already wall, leave
            } else if (this.tiles[archTop * w + ex] === 1 && this.tiles[(archTop - 1) * w + ex] === 0) {
              this.tiles[archTop * w + ex] = 40;
            }
          }
        }
      }
    }

    // Scattered rubble/bones along corridors
    for (let y = 3; y < h - 3; y++) {
      for (let x = 3; x < w - 3; x++) {
        const idx = y * w + x;
        if (this.tiles[idx] !== 1) continue;
        const n = dnoise(x, y, this.seed + 77777);
        if (n > 0.92) { this.tiles[idx] = 41; } // rubble
        else if (n > 0.88 && n < 0.90) { this.tiles[idx] = 36; } // bones
      }
    }

    // Spawn and exit
    if (rooms.length > 0) {
      this.spawnPoint = { x: rooms[0].cx * TILE_SIZE + TILE_SIZE / 2, y: rooms[0].cy * TILE_SIZE + TILE_SIZE / 2 };
    }
    if (rooms.length > 1) {
      const lastRoom = rooms[rooms.length - 1];
      this.exitPoint = { x: lastRoom.cx, y: lastRoom.cy, desc: this.floor < 10 ? 'Descer mais um andar' : 'Retornar à superfície' };
    }

    for (let i = 0; i < w * h; i++) this.biomeMap[i] = 0;
    return this;
  }

  carveCorridor(x1, y1, x2, y2) {
    const w = this.width, h = this.height;
    let x = x1, y = y1;
    const horizFirst = Math.random() > 0.5;
    const carve = (tx, ty, widen = 2) => {
      for (let dy = -widen; dy <= widen; dy++) {
        for (let dx = -widen; dx <= widen; dx++) {
          const nx = tx + dx, ny = ty + dy;
          if (nx < 1 || nx >= w - 1 || ny < 1 || ny >= h - 1) continue;
          const d2 = dx * dx + dy * dy;
          if (d2 <= widen * widen) {
            const ni = ny * w + nx;
            if (this.tiles[ni] === 0) { this.tiles[ni] = 1; this.collisionMap[ni] = 0; }
          }
        }
      }
    };
    if (horizFirst) {
      while (x !== x2) { carve(x, y); x += x < x2 ? 1 : -1; }
      while (y !== y2) { carve(x, y); y += y < y2 ? 1 : -1; }
    } else {
      while (y !== y2) { carve(x, y); y += y < y2 ? 1 : -1; }
      while (x !== x2) { carve(x, y); x += x < x2 ? 1 : -1; }
    }
  }

  isSolid(tileX, tileY) {
    if (tileX < 0 || tileX >= this.width || tileY < 0 || tileY >= this.height) return true;
    return this.collisionMap[tileY * this.width + tileX] === 1;
  }

  isWalkable(worldX, worldY) {
    return !this.isSolid(Math.floor(worldX / TILE_SIZE), Math.floor(worldY / TILE_SIZE));
  }

  getBiome() { return this.biomeName + '_dungeon'; }
}
