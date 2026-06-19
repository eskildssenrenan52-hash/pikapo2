import React, { useRef, useEffect } from 'react';
import { TILE_SIZE, BIOME_NAMES_ARRAY } from '../constants';

// Colors keyed by biome name — must cover every entry in BIOMES
const BIOME_COLOR_MAP = {
  town:                 '#d4a574',
  plains:               '#7ec850',
  forest:               '#2d7a1e',
  hills:                '#8a9a5b',
  swamp:                '#4a6e3a',
  desert:               '#e8d078',
  mountains:            '#7a8a8a',
  darklands:            '#3a1040',
  taiga:                '#5a7a6a',
  savanna:              '#c4a050',
  jungle:               '#1a5a2a',
  volcanic:             '#8a3a1a',
  tundra:               '#c8d8e8',
  canyon:               '#b8784a',
  enchanted:            '#6a4aaa',
  wasteland:            '#5a5040',
  crystal:              '#4ac8d8',
  underworld:           '#8a1a1a',
  tropical_archipelago: '#00b4d8',
  corrupted_swamp:      '#2d5a3d',
  crystal_forest:       '#a8dadc',
  volcanic_kingdom:     '#6b2d0b',
  atlantis:             '#2dd4bf',
  sky_fortress:         '#93c5fd',
  aurora_meadows:       '#a7f3d0',
  crystal_titan:        '#c4b5fd',
  frozen_ocean:         '#bae6fd',
  lava_seas:            '#fb7185',
  ancient_ruins:        '#d6d3d1',
  dragon_peak:          '#f59e0b',
  celestial_sea:        '#f0abfc',
  shadow_cathedral:     '#4c1d95',
  frozen_plains:        '#e0f7fa',
  ancestral_jungle:     '#1a4a2d',
  obsidian_desert:      '#1a1a3e',
  dragon_valley:        '#4a1a6b',
  celestial_kingdom:    '#e8d5b7',
  shadow_abyss:         '#0a0a1a',
  mushroom_forest:      '#9b59b6',
  cloud_ocean:          '#b3d4f7',
  bioluminescent_caves: '#00c85a',
  golden_pyramids:      '#ffd700',
  araucaria_forest:     '#2e8b57',
  lava_sea:             '#ff4500',
  aurora_fields:        '#00ddcc',
  sunken_ruins:         '#4169e1',
  mirror_lakes:         '#bfdbfe',
  thunder_plains:       '#818cf8',
  bone_desert:          '#dcd8bc',
  hanging_gardens:      '#98fb98',
  magnetic_fields:      '#708090',
  ice_forest:           '#b0e0e6',
  astral_plains:        '#9b8fe0',
  crystal_volcano:      '#ff1493',
  blood_swamp:          '#8b0000',
  salt_desert:          '#ece8d8',
  ghost_forest:         '#c0c0c0',
  storm_garden:         '#4b0082',
};

// Build index array from BIOME_NAMES_ARRAY (the same Object.keys(BIOMES) order used by WorldGenerator)
// biomeMap stores numeric indices: 0 = first key, 1 = second key, ...
const BIOME_COLOR_INDEX = BIOME_NAMES_ARRAY.map(
  name => BIOME_COLOR_MAP[name] || '#3a5a2a'
);

// Dungeon tile colors
const DUNGEON_COLORS = {
  wall:  '#141428',
  floor: '#2a2a4e',
  room:  '#3a3a60',
  lava:  '#cc3300',
  water: '#1a3a5a',
};

function darken(hex, amount) {
  const c = hex.replace('#', '');
  const full = c.length === 3 ? c.split('').map(x => x + x).join('') : c;
  const n = parseInt(full, 16);
  const r = Math.max(0, Math.floor((n >> 16) * (1 - amount)));
  const g = Math.max(0, Math.floor(((n >> 8) & 0xff) * (1 - amount)));
  const b = Math.max(0, Math.floor((n & 0xff) * (1 - amount)));
  return `rgb(${r},${g},${b})`;
}

export default function Minimap({ world, playerX, playerY, monsters, isDungeon, worldEvents }) {
  const canvasRef = useRef(null);
  const mapSize = 190;
  const viewRadius = isDungeon ? 45 : 150;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !world) return;
    const ctx = canvas.getContext('2d');

    const ptx = Math.floor(playerX / TILE_SIZE);
    const pty = Math.floor(playerY / TILE_SIZE);
    const scale = mapSize / (viewRadius * 2);
    const step = isDungeon ? 1 : 2;

    // Background
    ctx.fillStyle = isDungeon ? '#08080f' : '#1a1a2e';
    ctx.fillRect(0, 0, mapSize, mapSize);

    for (let dy = -viewRadius; dy < viewRadius; dy += step) {
      for (let dx = -viewRadius; dx < viewRadius; dx += step) {
        const tx = ptx + dx;
        const ty = pty + dy;
        if (tx < 0 || tx >= world.width || ty < 0 || ty >= world.height) continue;

        const idx = ty * world.width + tx;
        const solid = world.collisionMap ? world.collisionMap[idx] : 0;
        const tile  = world.tiles       ? world.tiles[idx]       : 0;

        let color;
        if (isDungeon) {
          if (solid)       color = DUNGEON_COLORS.wall;
          else if (tile === 20) color = DUNGEON_COLORS.lava;
          else if (tile === 10) color = DUNGEON_COLORS.water;
          else if (tile === 2)  color = DUNGEON_COLORS.room;
          else                  color = DUNGEON_COLORS.floor;
        } else {
          const biome = world.biomeMap ? world.biomeMap[idx] : 0;
          const base  = BIOME_COLOR_INDEX[biome] || '#3a5a2a';
          color = solid ? darken(base, 0.45) : base;
        }

        const px = (dx + viewRadius) * scale;
        const py = (dy + viewRadius) * scale;
        ctx.fillStyle = color;
        ctx.fillRect(px, py, scale * step + 0.5, scale * step + 0.5);
      }
    }

    // Dungeon exit
    if (isDungeon && world.exitPoint) {
      const ex = world.exitPoint.x - ptx;
      const ey = world.exitPoint.y - pty;
      if (Math.abs(ex) <= viewRadius && Math.abs(ey) <= viewRadius) {
        ctx.globalAlpha = 0.7 + Math.sin(Date.now() / 500) * 0.3;
        ctx.fillStyle = '#4fc3f7';
        ctx.beginPath();
        ctx.arc((ex + viewRadius) * scale, (ey + viewRadius) * scale, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    // Dungeon spawn
    if (isDungeon && world.spawnPoint) {
      const sx = Math.floor(world.spawnPoint.x / TILE_SIZE) - ptx;
      const sy = Math.floor(world.spawnPoint.y / TILE_SIZE) - pty;
      if (Math.abs(sx) <= viewRadius && Math.abs(sy) <= viewRadius) {
        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.arc((sx + viewRadius) * scale, (sy + viewRadius) * scale, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Dungeon entrances (overworld)
    if (!isDungeon && world.dungeonEntrances) {
      for (const e of world.dungeonEntrances) {
        const dx2 = Math.floor(e.worldX / TILE_SIZE) - ptx;
        const dy2 = Math.floor(e.worldY / TILE_SIZE) - pty;
        if (Math.abs(dx2) > viewRadius || Math.abs(dy2) > viewRadius) continue;
        ctx.fillStyle = '#a855f7';
        ctx.beginPath();
        ctx.arc((dx2 + viewRadius) * scale, (dy2 + viewRadius) * scale, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // World events (overworld)
    if (!isDungeon && worldEvents) {
      for (const ev of worldEvents) {
        const ex2 = Math.floor(ev.x / TILE_SIZE) - ptx;
        const ey2 = Math.floor(ev.y / TILE_SIZE) - pty;
        if (Math.abs(ex2) > viewRadius || Math.abs(ey2) > viewRadius) continue;
        ctx.fillStyle = '#eab308';
        ctx.beginPath();
        ctx.arc((ex2 + viewRadius) * scale, (ey2 + viewRadius) * scale, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Monsters
    if (monsters) {
      for (const m of monsters) {
        if (!m.alive) continue;
        const mx = Math.floor(m.x / TILE_SIZE) - ptx;
        const my = Math.floor(m.y / TILE_SIZE) - pty;
        if (Math.abs(mx) > viewRadius || Math.abs(my) > viewRadius) continue;
        ctx.fillStyle = m.isBoss ? '#ef4444' : '#ff7733';
        const s = m.isBoss ? 4 : 2;
        ctx.fillRect((mx + viewRadius) * scale - 1, (my + viewRadius) * scale - 1, s, s);
      }
    }

    // NPCs (overworld)
    if (!isDungeon && world.npcs) {
      for (const npc of world.npcs) {
        const nx = npc.x - ptx;
        const ny = npc.y - pty;
        if (Math.abs(nx) > viewRadius || Math.abs(ny) > viewRadius) continue;
        ctx.fillStyle = '#ffd700';
        ctx.fillRect((nx + viewRadius) * scale - 2, (ny + viewRadius) * scale - 2, 4, 4);
      }
    }

    // Player dot (center, pulsing)
    ctx.shadowColor = '#fff';
    ctx.shadowBlur = 6;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(mapSize / 2, mapSize / 2, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = '#ffcc44';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Border
    ctx.strokeStyle = isDungeon ? 'rgba(80,80,200,0.6)' : 'rgba(255,255,255,0.25)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(0, 0, mapSize, mapSize);

  }, [world, playerX, playerY, monsters, worldEvents, isDungeon]);

  return (
    <div className="absolute bottom-3 right-3" style={{ zIndex: 10 }}>
      {isDungeon && (
        <div className="text-center text-[10px] mb-1 font-mono font-bold tracking-widest"
          style={{ color: '#4fc3f7', textShadow: '0 0 6px #4fc3f7' }}>
          ◈ MASMORRA ◈
        </div>
      )}
      <canvas
        ref={canvasRef}
        width={mapSize}
        height={mapSize}
        className="block rounded"
        style={{
          imageRendering: 'pixelated',
          border: isDungeon ? '1px solid rgba(80,80,200,0.5)' : '1px solid rgba(255,255,255,0.2)',
          boxShadow: isDungeon ? '0 0 14px rgba(80,80,200,0.4)' : '0 4px 14px rgba(0,0,0,0.5)',
        }}
      />
      <div className="flex justify-center gap-3 mt-1 text-[9px] text-white/50 font-mono">
        {!isDungeon && (
          <>
            <span><span className="inline-block w-1.5 h-1.5 rounded-full bg-yellow-400 mr-0.5" />Evento</span>
            <span><span className="inline-block w-1.5 h-1.5 rounded-full bg-purple-500 mr-0.5" />Masm.</span>
          </>
        )}
        {isDungeon && (
          <>
            <span><span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400 mr-0.5" />Saída</span>
            <span><span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500 mr-0.5" />Chefe</span>
          </>
        )}
        <span><span className="inline-block w-1.5 h-1.5 rounded-full bg-orange-400 mr-0.5" />Inimigo</span>
      </div>
    </div>
  );
}
