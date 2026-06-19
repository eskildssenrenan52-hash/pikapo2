import React, { useRef, useEffect, useState, useCallback, useMemo } from 'react';
import { X, ZoomIn, ZoomOut, Map as MapIcon, Crosshair } from 'lucide-react';
import { TILE_SIZE, BIOMES, BIOME_NAMES_ARRAY } from '../constants';

// Build a lookup table: biome index → [r, g, b]
const BIOME_RGB = (() => {
  const table = new Array(BIOME_NAMES_ARRAY.length);
  BIOME_NAMES_ARRAY.forEach((name, i) => {
    const hex = (BIOMES[name]?.color || '#667766').replace('#', '');
    table[i] = [
      parseInt(hex.slice(0, 2), 16),
      parseInt(hex.slice(2, 4), 16),
      parseInt(hex.slice(4, 6), 16),
    ];
  });
  return table;
})();

// Legend items: sample every biome for the legend
const LEGEND_BIOMES = [
  { key: 'town',        label: 'Cidade'      },
  { key: 'plains',      label: 'Planícies'   },
  { key: 'forest',      label: 'Floresta'    },
  { key: 'hills',       label: 'Colinas'     },
  { key: 'swamp',       label: 'Pântano'     },
  { key: 'desert',      label: 'Deserto'     },
  { key: 'mountains',   label: 'Montanhas'   },
  { key: 'darklands',   label: 'Sombrias'    },
  { key: 'taiga',       label: 'Taiga'       },
  { key: 'savanna',     label: 'Savana'      },
  { key: 'jungle',      label: 'Selva'       },
  { key: 'volcanic',    label: 'Vulcânica'   },
  { key: 'tundra',      label: 'Tundra'      },
  { key: 'canyon',      label: 'Canyon'      },
  { key: 'enchanted',   label: 'Encantada'   },
  { key: 'wasteland',   label: 'Wasteland'   },
  { key: 'crystal',     label: 'Cristal'     },
  { key: 'underworld',  label: 'Submundo'    },
  { key: 'tropical_archipelago', label: 'Arquipélago' },
  { key: 'atlantis',             label: 'Atlântida'   },
  { key: 'sky_fortress',         label: 'Ceus'        },
  { key: 'aurora_meadows',       label: 'Aurora'      },
  { key: 'crystal_titan',        label: 'Titã'        },
  { key: 'frozen_ocean',         label: 'Oceano Gelo' },
  { key: 'lava_seas',            label: 'Mares Lava'  },
  { key: 'ancient_ruins',        label: 'Ruínas'      },
  { key: 'dragon_peak',          label: 'Pico Dragão' },
  { key: 'celestial_sea',        label: 'Mar Cel.'    },
  { key: 'shadow_cathedral',     label: 'Catedral'    },
  { key: 'crystal_forest',       label: 'Fl. Cristal' },
  { key: 'volcanic_kingdom',     label: 'Reino Vulc.' },
  { key: 'dragon_valley',        label: 'Vale Dragão' },
  { key: 'celestial_kingdom',    label: 'Celestial'   },
  { key: 'shadow_abyss',         label: 'Abismo'      },
  { key: 'mushroom_forest',      label: 'Cogumelos'   },
  { key: 'bioluminescent_caves', label: 'Bioluminesc.' },
  { key: 'mirror_lakes',         label: 'Espelho'     },
  { key: 'thunder_plains',       label: 'Trovoão'     },
  { key: 'golden_pyramids',      label: 'Pirâmides'   },
  { key: 'hollow_woods',         label: 'Bosque Oco'  },
  { key: 'obsidian_canyon',      label: 'Obsidiana'   },
  { key: 'golden_empire',        label: 'Império'     },
  { key: 'lava_sea',             label: 'Mar de Lava'  },
  { key: 'blood_swamp',          label: 'Pântano Sangue' },
  { key: 'ghost_forest',         label: 'Fl. Fantasma' },
];

const VIEW_W = 720;
const VIEW_H = 500;

export default function WorldMap({ world, playerX, playerY, dungeonEntrances, onClose, isDungeon }) {
  const canvasRef = useRef(null);
  const overlayRef = useRef(null);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const dragging = useRef(false);
  const dragLast = useRef({ x: 0, y: 0 });
  const rendered = useRef(false);
  const rareBiomeMarkers = useMemo(() => new Set([
    'atlantis', 'sky_fortress', 'aurora_meadows', 'crystal_titan', 'frozen_ocean',
    'lava_seas', 'ancient_ruins', 'dragon_peak', 'celestial_sea', 'shadow_cathedral',
    'mirror_lakes', 'thunder_plains', 'hollow_woods', 'obsidian_canyon', 'golden_empire'
  ]), []);

  // Canvas is 1 px per tile (world 1000×1000)
  const MAP_PX = 1;
  const canvasW = world ? world.width * MAP_PX : 1000;
  const canvasH = world ? world.height * MAP_PX : 1000;

  // Render world to canvas using ImageData (fast bulk pixel fill)
  useEffect(() => {
    if (!world || rendered.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = canvasW;
    canvas.height = canvasH;
    const ctx = canvas.getContext('2d');
    const data = ctx.createImageData(canvasW, canvasH);
    const buf = data.data;
    const w = world.width;
    const h = world.height;
    const biomeMap = world.biomeMap;
    const tiles = world.tiles;

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = y * w + x;
        const tile = tiles[idx];
        const bi = biomeMap[idx];
        const rgb = BIOME_RGB[bi] || [80, 80, 80];
        const p4 = idx * 4;

        // Path tiles: sandy tan
        if (tile === 5) {
          buf[p4]   = 184;
          buf[p4+1] = 148;
          buf[p4+2] = 100;
        } else {
          buf[p4]   = rgb[0];
          buf[p4+1] = rgb[1];
          buf[p4+2] = rgb[2];
        }
        buf[p4+3] = 255;
      }
    }
    ctx.putImageData(data, 0, 0);

    // Town marker
    if (world.townCenter) {
      const { x: cx, y: cy } = world.townCenter;
      ctx.fillStyle = '#ffd700';
      ctx.fillRect(cx - 3, cy - 3, 7, 7);
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1;
      ctx.strokeRect(cx - 3, cy - 3, 7, 7);
    }

    // Dungeon entrances
    if (world.dungeonEntrances) {
      for (const e of world.dungeonEntrances) {
        const ex = e.tileX ?? Math.floor(e.worldX / TILE_SIZE);
        const ey = e.tileY ?? Math.floor(e.worldY / TILE_SIZE);
        ctx.fillStyle = '#ee22ff';
        ctx.fillRect(ex - 2, ey - 2, 5, 5);
      }
    }

    // Rare biome highlights
    if (world.biomeMap) {
      const w2 = world.width;
      const h2 = world.height;
      const seen = new Set();
      for (let y = 0; y < h2; y += 8) {
        for (let x = 0; x < w2; x += 8) {
          const bi = world.biomeMap[y * w2 + x];
          const biomeName = BIOME_NAMES_ARRAY[bi];
          if (!rareBiomeMarkers.has(biomeName) || seen.has(biomeName)) continue;
          seen.add(biomeName);
          const markerX = Math.max(0, Math.min(canvasW - 1, x));
          const markerY = Math.max(0, Math.min(canvasH - 1, y));
          ctx.fillStyle = 'rgba(255,255,255,0.9)';
          ctx.beginPath();
          ctx.arc(markerX, markerY, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = BIOMES[biomeName]?.color || '#fff';
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.fillStyle = 'rgba(255,255,255,0.9)';
          ctx.font = '10px sans-serif';
          ctx.fillText(BIOMES[biomeName]?.name || biomeName, markerX + 6, markerY - 4);
        }
      }
    }

    // NPC dots
    for (const npc of (world.npcs || [])) {
      ctx.fillStyle = '#ffd700';
      ctx.fillRect(npc.x - 1, npc.y - 1, 3, 3);
    }

    rendered.current = true;
  }, [world, dungeonEntrances]);

  // Center on player when map opens
  useEffect(() => {
    if (!world || playerX === undefined) return;
    const ptX = playerX / TILE_SIZE;
    const ptY = playerY / TILE_SIZE;
    setPan(clampPan({ x: ptX - VIEW_W / (2 * zoom), y: ptY - VIEW_H / (2 * zoom) }, zoom));
  }, [world]);  // eslint-disable-line

  const clampPan = useCallback((p, z) => {
    const maxX = Math.max(0, canvasW - VIEW_W / z);
    const maxY = Math.max(0, canvasH - VIEW_H / z);
    return {
      x: Math.min(maxX, Math.max(0, p.x)),
      y: Math.min(maxY, Math.max(0, p.y)),
    };
  }, [canvasW, canvasH]);

  const applyZoom = (newZ) => {
    newZ = Math.min(8, Math.max(0.5, newZ));
    setPan(p => clampPan(p, newZ));
    setZoom(newZ);
  };

  const centerOnPlayer = () => {
    if (playerX === undefined) return;
    const ptX = playerX / TILE_SIZE;
    const ptY = playerY / TILE_SIZE;
    setPan(clampPan({ x: ptX - VIEW_W / (2 * zoom), y: ptY - VIEW_H / (2 * zoom) }, zoom));
  };

  const onWheel = (e) => {
    e.preventDefault();
    applyZoom(zoom + (e.deltaY < 0 ? 0.3 : -0.3));
  };
  const onMouseDown = (e) => { dragging.current = true; dragLast.current = { x: e.clientX, y: e.clientY }; };
  const onMouseMove = (e) => {
    if (!dragging.current) return;
    const dx = (dragLast.current.x - e.clientX) / zoom;
    const dy = (dragLast.current.y - e.clientY) / zoom;
    dragLast.current = { x: e.clientX, y: e.clientY };
    setPan(p => clampPan({ x: p.x + dx, y: p.y + dy }, zoom));
  };
  const onMouseUp = () => { dragging.current = false; };

  if (isDungeon) return null;

  // Player position in viewport space
  const ptX = playerX !== undefined ? playerX / TILE_SIZE : null;
  const ptY = playerY !== undefined ? playerY / TILE_SIZE : null;
  const playerViewX = ptX !== null ? (ptX - pan.x) * zoom : null;
  const playerViewY = ptY !== null ? (ptY - pan.y) * zoom : null;

  return (
    <div className="absolute inset-0 flex items-center justify-center z-40 pointer-events-auto">
      <div className="absolute inset-0 bg-black/80" onClick={onClose} />
      <div
        className="relative bg-gray-950 rounded-2xl border border-white/20 flex flex-col select-none overflow-hidden"
        style={{ width: VIEW_W + 2, maxWidth: '98vw', maxHeight: '95vh' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-black/70 shrink-0">
          <div className="flex items-center gap-2">
            <MapIcon size={14} className="text-yellow-400" />
            <span className="text-white font-bold text-sm">Mapa Mundi</span>
            {ptX !== null && (
              <span className="text-white/40 text-xs font-mono ml-2">
                [{Math.floor(ptX)}, {Math.floor(ptY)}]
              </span>
            )}
          </div>
          <div className="flex items-center gap-1">
            <button onClick={centerOnPlayer} title="Centralizar" className="text-white/50 hover:text-yellow-400 p-1 transition-colors">
              <Crosshair size={14} />
            </button>
            <button onClick={() => applyZoom(zoom - 0.5)} className="text-white/50 hover:text-white p-1 transition-colors">
              <ZoomOut size={14} />
            </button>
            <span className="text-white/40 text-xs w-10 text-center">{Math.round(zoom * 100)}%</span>
            <button onClick={() => applyZoom(zoom + 0.5)} className="text-white/50 hover:text-white p-1 transition-colors">
              <ZoomIn size={14} />
            </button>
            <button onClick={onClose} className="text-white/50 hover:text-white p-1 ml-2 transition-colors">
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Map viewport */}
        <div
          className="relative bg-black overflow-hidden shrink-0"
          style={{ width: VIEW_W, height: VIEW_H, cursor: dragging.current ? 'grabbing' : 'grab' }}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
          onWheel={onWheel}
        >
          {/* World canvas positioned via pan+zoom */}
          <canvas
            ref={canvasRef}
            style={{
              position: 'absolute',
              left: Math.round(-pan.x * zoom),
              top: Math.round(-pan.y * zoom),
              width: canvasW * zoom,
              height: canvasH * zoom,
              imageRendering: zoom >= 2 ? 'pixelated' : 'auto',
              display: 'block',
            }}
          />

          {/* Player dot overlay */}
          {playerViewX !== null && playerViewX >= -8 && playerViewX <= VIEW_W + 8 &&
           playerViewY >= -8 && playerViewY <= VIEW_H + 8 && (
            <div
              style={{
                position: 'absolute',
                left: playerViewX - 5,
                top: playerViewY - 5,
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: '#ffffff',
                border: '2px solid #000',
                boxShadow: '0 0 8px 3px rgba(255,255,80,0.9)',
                pointerEvents: 'none',
                zIndex: 10,
              }}
            />
          )}

          {/* Mini compass */}
          <div className="absolute top-2 right-2 bg-black/60 rounded-full w-8 h-8 flex items-center justify-center pointer-events-none">
            <span className="text-white/60 text-xs font-bold">N</span>
          </div>

          {/* Zoom hint */}
          <div className="absolute bottom-2 left-2 text-white/30 text-[10px] pointer-events-none">
            Scroll: zoom · Arrastar: mover
          </div>
        </div>

        {/* Legend — scrollable two-line grid */}
        <div className="px-3 py-2 border-t border-white/10 bg-black/70 shrink-0">
          <div className="flex flex-wrap gap-x-3 gap-y-1">
            {LEGEND_BIOMES.map(({ key, label }) => {
              const hex = BIOMES[key]?.color || '#667766';
              return (
                <div key={key} className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded-sm shrink-0 border border-white/10" style={{ backgroundColor: hex }} />
                  <span className="text-white/50 text-[10px] whitespace-nowrap">{label}</span>
                </div>
              );
            })}
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-sm shrink-0 bg-yellow-400" />
              <span className="text-white/50 text-[10px]">Cidade</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-sm shrink-0" style={{ backgroundColor: '#ee22ff' }} />
              <span className="text-white/50 text-[10px]">Masmorra</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
