import { TILE_SIZE, CHUNK_SIZE, RENDER_DISTANCE } from '../constants';
import { getBiomeColor, getDungeonColor } from '../utils/colors';
import { seededRandom } from '../utils/math';

const BIOME_PALETTES_REF = {};

function getPalette(biome) {
  if (!BIOME_PALETTES_REF[biome]) {
    BIOME_PALETTES_REF[biome] = {
      ground: [getBiomeColor(biome, 'ground', 0), getBiomeColor(biome, 'ground', 1), getBiomeColor(biome, 'ground', 2)],
      solid: [getBiomeColor(biome, 'solid', 0) || '#8a8a8a', getBiomeColor(biome, 'solid', 1) || '#9a9a9a'],
      water: getBiomeColor(biome, 'water', 0) || '#4a8cc7'
    };
  }
  return BIOME_PALETTES_REF[biome];
}

export class WorldRenderer {
  constructor(world) {
    this.world = world;
    this.chunkCache = new Map();
    this.maxCacheSize = 64;
  }

  getChunkKey(cx, cy) {
    return `${cx},${cy}`;
  }

  renderChunk(cx, cy) {
    const key = this.getChunkKey(cx, cy);
    if (this.chunkCache.has(key)) return this.chunkCache.get(key);

    const canvas = document.createElement('canvas');
    canvas.width = CHUNK_SIZE * TILE_SIZE;
    canvas.height = CHUNK_SIZE * TILE_SIZE;
    const ctx = canvas.getContext('2d');

    const startX = cx * CHUNK_SIZE;
    const startY = cy * CHUNK_SIZE;

    for (let ly = 0; ly < CHUNK_SIZE; ly++) {
      for (let lx = 0; lx < CHUNK_SIZE; lx++) {
        const tx = startX + lx;
        const ty = startY + ly;
        const px = lx * TILE_SIZE;
        const py = ly * TILE_SIZE;

        if (tx < 0 || tx >= this.world.width || ty < 0 || ty >= this.world.height) {
          ctx.fillStyle = '#111';
          ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
          continue;
        }

        const tile = this.world.getTile(tx, ty);
        const biome = this.world.getBiome(tx, ty);
        const seed = tx * 73856093 + ty * 19349663;
        const rng = seededRandom(seed);
        const r1 = rng();
        const r2 = rng();
        
        const palette = getPalette(biome);

        switch (tile) {
          case 0: // ground
            ctx.fillStyle = palette.ground[Math.floor(r1 * palette.ground.length)] || '#7ec850';
            ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
            if (r2 > 0.7) {
              ctx.fillStyle = 'rgba(0,0,0,0.05)';
              ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
            }
            // Biome-specific ground overlay
            if (biome === 'tundra' || biome === 'taiga') {
              // Snow patches
              ctx.fillStyle = 'rgba(255,255,255,0.55)';
              ctx.beginPath();
              ctx.arc(px + 8 + r1 * 16, py + 8 + r2 * 16, 3 + r1 * 3, 0, Math.PI * 2);
              ctx.fill();
              if (r2 > 0.8) {
                ctx.fillStyle = 'rgba(255,255,255,0.3)';
                ctx.fillRect(px, py + TILE_SIZE - 4, TILE_SIZE, 4);
              }
            } else if (biome === 'savanna') {
              // Tall yellow grass tufts
              ctx.strokeStyle = '#d4b050';
              ctx.lineWidth = 1;
              for (let k = 0; k < 3; k++) {
                const gx = px + 6 + k * 8 + r1 * 4;
                ctx.beginPath();
                ctx.moveTo(gx, py + 26);
                ctx.lineTo(gx + 1, py + 18);
                ctx.stroke();
              }
            } else if (biome === 'jungle') {
              // Dense bright vines
              ctx.fillStyle = '#3aff5a';
              ctx.beginPath();
              ctx.arc(px + 6 + r1 * 20, py + 6 + r2 * 20, 1.5, 0, Math.PI * 2);
              ctx.arc(px + 22 - r1 * 8, py + 22 - r2 * 8, 1.2, 0, Math.PI * 2);
              ctx.fill();
            } else if (biome === 'volcanic') {
              // Cracks with red glow
              ctx.strokeStyle = `rgba(255, ${80 + r1 * 80}, 0, 0.6)`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(px + r1 * TILE_SIZE, py);
              ctx.lineTo(px + r1 * TILE_SIZE + 4, py + TILE_SIZE);
              ctx.stroke();
              if (r2 > 0.85) {
                ctx.fillStyle = '#222';
                ctx.beginPath();
                ctx.arc(px + 16, py + 16, 2, 0, Math.PI * 2);
                ctx.fill();
              }
            } else if (biome === 'canyon') {
              // Horizontal sediment lines
              ctx.fillStyle = 'rgba(80, 40, 10, 0.18)';
              ctx.fillRect(px, py + 10, TILE_SIZE, 2);
              ctx.fillRect(px, py + 22, TILE_SIZE, 2);
            } else if (biome === 'enchanted') {
              // Glow particles
              ctx.fillStyle = `rgba(200, 140, 255, ${0.4 + r1 * 0.4})`;
              ctx.beginPath();
              ctx.arc(px + 6 + r1 * 20, py + 6 + r2 * 20, 1.5 + r1 * 1.5, 0, Math.PI * 2);
              ctx.fill();
            } else if (biome === 'wasteland') {
              // Cracked dry ground
              ctx.strokeStyle = 'rgba(0,0,0,0.35)';
              ctx.lineWidth = 0.8;
              ctx.beginPath();
              ctx.moveTo(px + 4, py + 12);
              ctx.lineTo(px + 14, py + 18);
              ctx.lineTo(px + 28, py + 10);
              ctx.stroke();
            } else if (biome === 'crystal') {
              // Tiny crystal shards
              ctx.fillStyle = '#a8f8ff';
              ctx.beginPath();
              ctx.moveTo(px + 8 + r1 * 14, py + 22);
              ctx.lineTo(px + 10 + r1 * 14, py + 14);
              ctx.lineTo(px + 12 + r1 * 14, py + 22);
              ctx.closePath();
              ctx.fill();
            } else if (biome === 'underworld') {
              // Red veins
              ctx.strokeStyle = `rgba(255, 30, 30, ${0.4 + r2 * 0.3})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(px, py + r1 * TILE_SIZE);
              ctx.lineTo(px + TILE_SIZE, py + r2 * TILE_SIZE);
              ctx.stroke();
            } else if (biome === 'tropical_archipelago') {
              // Turquoise water patches
              ctx.fillStyle = `rgba(72, 202, 228, ${0.2 + r1 * 0.3})`;
              ctx.beginPath();
              ctx.arc(px + r1 * TILE_SIZE, py + r2 * TILE_SIZE, 4 + r2 * 4, 0, Math.PI * 2);
              ctx.fill();
            } else if (biome === 'corrupted_swamp') {
              // Purple-green corruption
              ctx.fillStyle = `rgba(80, 120, 60, ${0.3 + r1 * 0.4})`;
              ctx.beginPath();
              ctx.arc(px + 8 + r1 * 16, py + 8 + r2 * 16, 2 + r1 * 3, 0, Math.PI * 2);
              ctx.fill();
            } else if (biome === 'crystal_forest') {
              // Crystal sparkles
              ctx.fillStyle = `rgba(200, 255, 255, ${0.5 + r1 * 0.4})`;
              ctx.beginPath();
              ctx.moveTo(px + 8 + r1 * 14, py + 22);
              ctx.lineTo(px + 10 + r1 * 14, py + 10);
              ctx.lineTo(px + 12 + r1 * 14, py + 22);
              ctx.closePath();
              ctx.fill();
            } else if (biome === 'volcanic_kingdom') {
              // Magma cracks and ember bursts
              ctx.strokeStyle = `rgba(255, 100, 0, ${0.6 + r1 * 0.3})`;
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.moveTo(px + r1 * 20, py);
              ctx.lineTo(px + r2 * 20, py + TILE_SIZE);
              ctx.stroke();
              ctx.fillStyle = `rgba(255, 180, 40, ${0.15 + r2 * 0.25})`;
              ctx.beginPath();
              ctx.arc(px + 8 + r1 * 12, py + 8 + r2 * 12, 1.5 + r1 * 2, 0, Math.PI * 2);
              ctx.fill();
            } else if (biome === 'frozen_plains') {
              // Ice patches
              ctx.fillStyle = `rgba(200, 240, 255, ${0.3 + r1 * 0.3})`;
              ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
            } else if (biome === 'ancestral_jungle') {
              // Ancient moss
              ctx.fillStyle = `rgba(60, 120, 80, ${0.4 + r1 * 0.3})`;
              ctx.beginPath();
              ctx.arc(px + 10 + r1 * 10, py + 10 + r2 * 10, 3, 0, Math.PI * 2);
              ctx.fill();
            } else if (biome === 'obsidian_desert') {
              // Dark crystal shards
              ctx.fillStyle = `rgba(50, 40, 60, ${0.5 + r1 * 0.4})`;
              ctx.beginPath();
              ctx.moveTo(px + 5 + r1 * 20, py + 24);
              ctx.lineTo(px + 8 + r1 * 20, py + 8);
              ctx.lineTo(px + 11 + r1 * 20, py + 24);
              ctx.closePath();
              ctx.fill();
            } else if (biome === 'dragon_valley') {
              // Dragon scales
              ctx.fillStyle = `rgba(100, 40, 120, ${0.4 + r1 * 0.3})`;
              ctx.beginPath();
              ctx.arc(px + 6 + r1 * 18, py + 6 + r2 * 18, 4, 0, Math.PI * 2);
              ctx.fill();
            } else if (biome === 'celestial_kingdom') {
              // Golden glow
              ctx.fillStyle = `rgba(255, 230, 180, ${0.3 + r1 * 0.3})`;
              ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
              ctx.fillStyle = `rgba(255, 215, 0, ${0.4 + r2 * 0.3})`;
              ctx.beginPath();
              ctx.arc(px + 16, py + 16, 4 + r1 * 4, 0, Math.PI * 2);
              ctx.fill();
            } else if (biome === 'shadow_abyss') {
              // Void darkness
              ctx.fillStyle = `rgba(0, 0, 20, ${0.5 + r1 * 0.4})`;
              ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
              ctx.strokeStyle = `rgba(80, 20, 120, ${0.4 + r2 * 0.4})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.arc(px + 16, py + 16, 8 + r1 * 4, 0, Math.PI * 2);
              ctx.stroke();
            } else if (biome === 'mushroom_forest') {
              // Spore particles and glowing caps
              ctx.fillStyle = `rgba(220, 150, 220, ${0.5 + r1 * 0.4})`;
              for (let s = 0; s < 3; s++) {
                ctx.beginPath();
                ctx.arc(px + 4 + s * 10 + r1 * 6, py + 4 + r2 * 20, 1.5, 0, Math.PI * 2);
                ctx.fill();
              }
              ctx.fillStyle = `rgba(255, 120, 200, ${0.15 + r2 * 0.2})`;
              ctx.beginPath();
              ctx.ellipse(px + 16, py + 14, 8 + r1 * 4, 4 + r2 * 2, 0, 0, Math.PI * 2);
              ctx.fill();
            } else if (biome === 'cloud_ocean') {
              // Cloud wisps
              ctx.fillStyle = `rgba(255, 255, 255, ${0.3 + r1 * 0.4})`;
              ctx.beginPath();
              ctx.ellipse(px + 16, py + 16, 10 + r1 * 6, 6, 0, 0, Math.PI * 2);
              ctx.fill();
            } else if (biome === 'bioluminescent_caves') {
              // Glowing dots
              ctx.fillStyle = `rgba(0, 255, 127, ${0.6 + r1 * 0.3})`;
              ctx.beginPath();
              ctx.arc(px + 6 + r1 * 20, py + 6 + r2 * 20, 2 + r1 * 2, 0, Math.PI * 2);
              ctx.fill();
            } else if (biome === 'golden_pyramids') {
              // Golden sand
              ctx.fillStyle = `rgba(255, 215, 0, ${0.2 + r1 * 0.2})`;
              ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
            } else if (biome === 'araucaria_forest') {
              // Pine needles
              ctx.fillStyle = `rgba(46, 139, 87, ${0.5 + r1 * 0.3})`;
              ctx.beginPath();
              ctx.arc(px + 8 + r1 * 16, py + 20 + r2 * 8, 2, 0, Math.PI * 2);
              ctx.fill();
            } else if (biome === 'lava_sea') {
              // Magma bubbles
              ctx.fillStyle = `rgba(255, 200, 50, ${0.5 + r1 * 0.4})`;
              ctx.beginPath();
              ctx.arc(px + 8 + r1 * 16, py + 8 + r2 * 16, 3 + r1 * 3, 0, Math.PI * 2);
              ctx.fill();
            } else if (biome === 'aurora_fields') {
              // Aurora shimmer
              ctx.fillStyle = `rgba(127, 255, 212, ${0.3 + r1 * 0.3})`;
              ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
              ctx.fillStyle = `rgba(0, 255, 255, ${0.4 + r2 * 0.4})`;
              ctx.beginPath();
              ctx.arc(px + 16, py + 16, 5 + r1 * 5, 0, Math.PI * 2);
              ctx.fill();
            } else if (biome === 'sunken_ruins') {
              // Waterlogged
              ctx.fillStyle = `rgba(65, 105, 225, ${0.2 + r1 * 0.2})`;
              ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
            } else if (biome === 'bone_desert') {
              // Bone fragments
              ctx.fillStyle = `rgba(245, 245, 220, ${0.5 + r1 * 0.4})`;
              ctx.beginPath();
              ctx.arc(px + 6 + r1 * 20, py + 8 + r2 * 16, 2 + r1 * 2, 0, Math.PI * 2);
              ctx.fill();
            } else if (biome === 'hanging_gardens') {
              // Leaf drops
              ctx.fillStyle = `rgba(152, 251, 152, ${0.4 + r1 * 0.3})`;
              ctx.beginPath();
              ctx.ellipse(px + 10 + r1 * 12, py + 10 + r2 * 12, 4, 2, r1 * Math.PI, 0, Math.PI * 2);
              ctx.fill();
            } else if (biome === 'magnetic_fields') {
              // Magnetic lines
              ctx.strokeStyle = `rgba(112, 128, 144, ${0.4 + r1 * 0.4})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(px, py + 16);
              ctx.bezierCurveTo(px + 10, py + 8, px + 22, py + 24, px + 32, py + 16);
              ctx.stroke();
            } else if (biome === 'ice_forest') {
              // Frost
              ctx.fillStyle = `rgba(176, 224, 230, ${0.4 + r1 * 0.3})`;
              ctx.fillRect(px, py, TILE_SIZE, 3);
              ctx.fillRect(px, py, 3, TILE_SIZE);
            } else if (biome === 'astral_plains') {
              // Star dots
              ctx.fillStyle = `rgba(230, 230, 250, ${0.4 + r1 * 0.4})`;
              ctx.beginPath();
              ctx.arc(px + 6 + r1 * 18, py + 6 + r2 * 18, 1.5, 0, Math.PI * 2);
              ctx.fill();
              ctx.arc(px + 20 - r1 * 10, py + 20 - r2 * 10, 1, 0, Math.PI * 2);
              ctx.fill();
            } else if (biome === 'crystal_volcano') {
              // Pink crystals
              ctx.fillStyle = `rgba(255, 20, 147, ${0.5 + r1 * 0.3})`;
              ctx.beginPath();
              ctx.moveTo(px + 8 + r1 * 14, py + 22);
              ctx.lineTo(px + 10 + r1 * 14, py + 14);
              ctx.lineTo(px + 12 + r1 * 14, py + 22);
              ctx.closePath();
              ctx.fill();
            } else if (biome === 'blood_swamp') {
              // Blood puddles
              ctx.fillStyle = `rgba(139, 0, 0, ${0.4 + r1 * 0.3})`;
              ctx.beginPath();
              ctx.arc(px + 16, py + 16, 6 + r1 * 4, 0, Math.PI * 2);
              ctx.fill();
            } else if (biome === 'salt_desert') {
              // Salt crystals
              ctx.fillStyle = `rgba(255, 255, 255, ${0.4 + r1 * 0.4})`;
              ctx.fillRect(px + 4 + r1 * 16, py + 8 + r2 * 16, 3, 3);
            } else if (biome === 'ghost_forest') {
              // Mist
              ctx.fillStyle = `rgba(192, 192, 192, ${0.3 + r1 * 0.3})`;
              ctx.beginPath();
              ctx.arc(px + 16, py + 16, 8 + r1 * 6, 0, Math.PI * 2);
              ctx.fill();
            } else if (biome === 'storm_garden') {
              // Lightning bolts
              ctx.strokeStyle = `rgba(75, 0, 130, ${0.5 + r1 * 0.3})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(px + 8 + r1 * 16, py);
              ctx.lineTo(px + 10 + r1 * 16, py + 12);
              ctx.lineTo(px + 6 + r1 * 16, py + 16);
              ctx.lineTo(px + 12 + r1 * 16, py + 32);
              ctx.stroke();
            }
            break;
          case 2: // water
            ctx.fillStyle = palette.water || '#4a8cc7';
            ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
            ctx.fillStyle = 'rgba(255,255,255,0.1)';
            const waveOffset = Math.sin(tx * 0.5 + ty * 0.3) * 4;
            ctx.fillRect(px + waveOffset, py + 8, TILE_SIZE / 2, 2);
            break;
          case 3: // tree
            ctx.fillStyle = palette.ground[0] || '#7ec850';
            ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
            ctx.fillStyle = '#5a3a1a';
            ctx.fillRect(px + 12, py + 18, 8, 14);
            const isSnowBiome = biome === 'tundra' || biome === 'taiga' || biome === 'frozen_plains' || biome === 'ice_forest';
            const isMagicalBiome = biome === 'enchanted' || biome === 'crystal' || biome === 'crystal_forest';
            if (isSnowBiome) {
              ctx.fillStyle = '#e8f0f8';
            } else if (isMagicalBiome) {
              ctx.fillStyle = biome === 'enchanted' ? '#8a6aea' : biome === 'crystal_forest' ? '#a8dadc' : '#6ad8e8';
            } else if (biome === 'volcanic' || biome === 'underworld' || biome === 'volcanic_kingdom' || biome === 'lava_sea') {
              ctx.fillStyle = '#4a1a0a';
            } else if (biome === 'atlantis' || biome === 'sunken_ruins' || biome === 'coral_archipelago') {
              ctx.fillStyle = '#0e7490';
            } else if (biome === 'sky_fortress' || biome === 'cloud_ocean' || biome === 'celestial_sea') {
              ctx.fillStyle = '#dbeafe';
            } else if (biome === 'mushroom_forest') {
              ctx.fillStyle = '#da70d6';
            } else if (biome === 'ghost_forest') {
              ctx.fillStyle = '#c0c0c0';
            } else if (biome === 'shadow_abyss') {
              ctx.fillStyle = '#1a1a2a';
            } else if (biome === 'ancestral_jungle') {
              ctx.fillStyle = '#1a4a2d';
            } else if (biome === 'bioluminescent_caves') {
              ctx.fillStyle = '#00ff7f';
            } else if (biome === 'atlantis') {
              ctx.fillStyle = '#2dd4bf';
            } else if (biome === 'sky_fortress') {
              ctx.fillStyle = '#93c5fd';
            } else if (biome === 'mushroom_forest') {
              ctx.fillStyle = '#da70d6';
            } else if (biome === 'storm_garden') {
              ctx.fillStyle = '#9932cc';
            } else if (biome === 'blood_swamp') {
              ctx.fillStyle = '#8b0000';
            } else if (biome === 'corrupted_swamp') {
              ctx.fillStyle = '#3a5a3a';
            } else if (biome === 'hanging_gardens') {
              ctx.fillStyle = '#98fb98';
            } else if (biome === 'aurora_fields') {
              ctx.fillStyle = '#00ffff';
            } else if (biome === 'dragon_valley') {
              ctx.fillStyle = '#4a1a6b';
            } else if (biome === 'tropical_archipelago') {
              ctx.fillStyle = '#20d4a8';
            } else if (biome === 'celestial_kingdom') {
              ctx.fillStyle = '#fff8dc';
            } else if (biome === 'bone_desert') {
              ctx.fillStyle = '#faebd7';
            } else if (biome === 'salt_desert') {
              ctx.fillStyle = '#fffafa';
            } else if (biome === 'golden_pyramids') {
              ctx.fillStyle = '#ffd700';
            } else if (biome === 'auracaria_forest') {
              ctx.fillStyle = '#3cb371';
            } else if (biome === 'obsidian_desert') {
              ctx.fillStyle = '#1a1a2e';
            } else if (biome === 'sunken_ruins') {
              ctx.fillStyle = '#4169e1';
            } else if (biome === 'crystal_volcano') {
              ctx.fillStyle = '#ff69b4';
            } else if (biome === 'astral_plains') {
              ctx.fillStyle = '#e6e6fa';
            } else if (biome === 'magnetic_fields') {
              ctx.fillStyle = '#708090';
            } else if (biome === 'cloud_ocean') {
              ctx.fillStyle = '#ffb6c1';
            } else {
              ctx.fillStyle = '#2d5a1e';
            }
            ctx.beginPath();
            ctx.arc(px + 16, py + 12, 12, 0, Math.PI * 2);
            ctx.fill();
            break;
          case 4: // rock
            ctx.fillStyle = palette.ground[0] || '#7ec850';
            ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
            ctx.fillStyle = palette.solid ? palette.solid[Math.floor(r1 * palette.solid.length)] : '#8e8e8e';
            ctx.beginPath();
            ctx.moveTo(px + 4, py + 28);
            ctx.lineTo(px + 16, py + 4);
            ctx.lineTo(px + 28, py + 28);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = 'rgba(255,255,255,0.15)';
            ctx.beginPath();
            ctx.moveTo(px + 10, py + 20);
            ctx.lineTo(px + 16, py + 6);
            ctx.lineTo(px + 20, py + 20);
            ctx.closePath();
            ctx.fill();
            // Biome-specific accents on rocks
            if (biome === 'crystal') {
              ctx.fillStyle = '#88ffff';
              ctx.beginPath();
              ctx.moveTo(px + 14, py + 16);
              ctx.lineTo(px + 16, py + 2);
              ctx.lineTo(px + 18, py + 16);
              ctx.closePath();
              ctx.fill();
              ctx.fillStyle = 'rgba(255,255,255,0.6)';
              ctx.fillRect(px + 15, py + 6, 1, 8);
            } else if (biome === 'volcanic') {
              ctx.fillStyle = '#ff5500';
              ctx.beginPath();
              ctx.arc(px + 16, py + 22, 3, 0, Math.PI * 2);
              ctx.fill();
            } else if (biome === 'canyon') {
              ctx.fillStyle = 'rgba(60,30,10,0.4)';
              ctx.fillRect(px + 4, py + 16, 24, 2);
              ctx.fillRect(px + 6, py + 22, 22, 2);
            } else if (biome === 'tundra' || biome === 'taiga') {
              ctx.fillStyle = 'rgba(255,255,255,0.7)';
              ctx.beginPath();
              ctx.moveTo(px + 8, py + 22);
              ctx.lineTo(px + 16, py + 10);
              ctx.lineTo(px + 24, py + 22);
              ctx.closePath();
              ctx.fill();
            }
            break;
          case 5: // path
            ctx.fillStyle = '#b8956a';
            ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
            if (r1 > 0.6) {
              ctx.fillStyle = 'rgba(0,0,0,0.08)';
              ctx.beginPath();
              ctx.arc(px + r1 * TILE_SIZE, py + r2 * TILE_SIZE, 2 + r1 * 3, 0, Math.PI * 2);
              ctx.fill();
            }
            break;
          case 10: // town floor
            ctx.fillStyle = '#c4a882';
            ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
            ctx.strokeStyle = 'rgba(0,0,0,0.1)';
            ctx.lineWidth = 0.5;
            ctx.strokeRect(px + 1, py + 1, TILE_SIZE - 2, TILE_SIZE - 2);
            break;
          case 11: // building wall
            ctx.fillStyle = '#8b7355';
            ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
            ctx.fillStyle = '#7a6345';
            ctx.fillRect(px, py, TILE_SIZE, 4);
            if (r1 > 0.5) {
              ctx.fillStyle = '#e8d5a3';
              ctx.fillRect(px + 10, py + 10, 12, 12);
              ctx.strokeStyle = '#654321';
              ctx.lineWidth = 1;
              ctx.strokeRect(px + 10, py + 10, 12, 12);
              ctx.beginPath();
              ctx.moveTo(px + 16, py + 10);
              ctx.lineTo(px + 16, py + 22);
              ctx.stroke();
            }
            break;
          case 12: // door
            ctx.fillStyle = '#c4a882';
            ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
            ctx.fillStyle = '#654321';
            ctx.fillRect(px + 8, py + 4, 16, 28);
            ctx.fillStyle = '#e8c878';
            ctx.beginPath();
            ctx.arc(px + 20, py + 18, 2, 0, Math.PI * 2);
            ctx.fill();
            break;
          case 15: // dungeon entrance
            ctx.fillStyle = palette.ground[0] || '#555';
            ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
            // Dark portal
            const pulse = 0.4 + Math.sin(Date.now() / 1000 + tx + ty) * 0.2;
            ctx.fillStyle = `rgba(80, 20, 120, ${pulse})`;
            ctx.beginPath();
            ctx.arc(px + 16, py + 16, 12, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = 'rgba(0,0,0,0.6)';
            ctx.beginPath();
            ctx.arc(px + 16, py + 16, 8, 0, Math.PI * 2);
            ctx.fill();
            break;
          case 20: // lava
            ctx.fillStyle = '#cc3300';
            ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
            ctx.fillStyle = '#ff6600';
            const lavaOffset = Math.sin(tx + ty * 0.7) * 6;
            ctx.beginPath();
            ctx.arc(px + 16 + lavaOffset, py + 16, 8, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffaa00';
            ctx.beginPath();
            ctx.arc(px + 16 + lavaOffset, py + 16, 4, 0, Math.PI * 2);
            ctx.fill();
            break;
          default:
            ctx.fillStyle = '#333';
            ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
        }

        const dec = this.world.decorations ? this.world.decorations[ty * this.world.width + tx] : 0;
        if (dec > 0 && tile === 0) {
          ctx.globalAlpha = 0.6;
          const decColors = {
            plains: '#ffd93d', forest: '#6bcb77', desert: '#d4a050',
            taiga: '#a8c8f8', savanna: '#e8c050', jungle: '#44ff44',
            volcanic: '#ff8844', tundra: '#c8e8ff', canyon: '#d4a060',
            enchanted: '#c088ff', wasteland: '#8a7a5a', crystal: '#88ffff', underworld: '#ff4444',
            // New biomes
            tropical_archipelago: '#48cae4', corrupted_swamp: '#4d7a5d', crystal_forest: '#c8f8ff',
            volcanic_kingdom: '#ff6600', frozen_plains: '#e0f7fa', ancestral_jungle: '#3a6a4d',
            obsidian_desert: '#353545', dragon_valley: '#7a4a9b', celestial_kingdom: '#ffd700',
            shadow_abyss: '#5a1a3a', mushroom_forest: '#da70d6', cloud_ocean: '#ffb6c1',
            bioluminescent_caves: '#00ff88', golden_pyramids: '#ffec8b', araucaria_forest: '#3cb371',
            lava_sea: '#ff4500', aurora_fields: '#7fffd4', sunken_ruins: '#6495ed',
            bone_desert: '#faebd7', hanging_gardens: '#90ee90', magnetic_fields: '#778899',
            ice_forest: '#add8e6', astral_plains: '#dda0dd', crystal_volcano: '#ff69b4',
            blood_swamp: '#b22222', salt_desert: '#f5f5f5', ghost_forest: '#a9a9a9',
            storm_garden: '#9932cc'
          };
          ctx.fillStyle = decColors[biome] || '#ffd93d';
          ctx.beginPath();
          ctx.arc(px + 8 + r1 * 16, py + 8 + r2 * 16, 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }
    }

    if (this.chunkCache.size >= this.maxCacheSize) {
      const firstKey = this.chunkCache.keys().next().value;
      this.chunkCache.delete(firstKey);
    }
    this.chunkCache.set(key, canvas);
    return canvas;
  }

  render(ctx, cameraX, cameraY, canvasWidth, canvasHeight, timeOfDay) {
    const halfW = canvasWidth / 2;
    const halfH = canvasHeight / 2;
    const left = cameraX - halfW;
    const top = cameraY - halfH;
    const right = cameraX + halfW;
    const bottom = cameraY + halfH;
    const chunkPxSize = CHUNK_SIZE * TILE_SIZE;
    const startCX = Math.floor(left / chunkPxSize) - 1;
    const startCY = Math.floor(top / chunkPxSize) - 1;
    const endCX = Math.floor(right / chunkPxSize) + 1;
    const endCY = Math.floor(bottom / chunkPxSize) + 1;

    for (let cy = startCY; cy <= endCY; cy++) {
      for (let cx = startCX; cx <= endCX; cx++) {
        const chunkCanvas = this.renderChunk(cx, cy);
        const drawX = cx * chunkPxSize - left;
        const drawY = cy * chunkPxSize - top;
        ctx.drawImage(chunkCanvas, Math.floor(drawX), Math.floor(drawY));
      }
    }

    if (timeOfDay !== undefined) {
      const darkness = this.getDarkness(timeOfDay);
      if (darkness > 0) {
        ctx.fillStyle = `rgba(10, 5, 30, ${darkness * 0.7})`;
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);
      }
    }
  }

  getDarkness(timeOfDay) {
    const t = timeOfDay;
    if (t < 0.2 || t > 0.8) {
      const nightT = t < 0.2 ? 1 - t / 0.2 : (t - 0.8) / 0.2;
      return 0.3 + nightT * 0.4;
    } else if (t < 0.3) {
      return (0.3 - t) / 0.1 * 0.3;
    } else if (t > 0.7) {
      return (t - 0.7) / 0.1 * 0.3;
    }
    return 0;
  }

  renderNPCs(ctx, cameraX, cameraY, canvasWidth, canvasHeight) {
    const halfW = canvasWidth / 2;
    const halfH = canvasHeight / 2;
    for (const npc of this.world.npcs) {
      const screenX = npc.x * TILE_SIZE + TILE_SIZE / 2 - cameraX + halfW;
      const screenY = npc.y * TILE_SIZE + TILE_SIZE / 2 - cameraY + halfH;
      if (screenX < -50 || screenX > canvasWidth + 50 || screenY < -50 || screenY > canvasHeight + 50) continue;
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.beginPath();
      ctx.ellipse(screenX, screenY + 14, 10, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e8d5a3';
      ctx.beginPath();
      ctx.arc(screenX, screenY - 4, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#8b6914';
      ctx.fillRect(screenX - 8, screenY + 2, 16, 14);
      ctx.font = '16px serif';
      ctx.textAlign = 'center';
      ctx.fillText(npc.sprite, screenX, screenY + 2);
      ctx.font = 'bold 10px sans-serif';
      ctx.fillStyle = '#ffd700';
      ctx.textAlign = 'center';
      ctx.fillText(npc.name, screenX, screenY - 20);
      if (npc.type === 'quest') {
        ctx.font = 'bold 14px sans-serif';
        ctx.fillStyle = '#ffd700';
        ctx.fillText('!', screenX, screenY - 30);
      }
    }
  }

  renderDungeonEntrances(ctx, cameraX, cameraY, canvasWidth, canvasHeight) {
    const halfW = canvasWidth / 2;
    const halfH = canvasHeight / 2;
    if (!this.world.dungeonEntrances) return;
    for (const entrance of this.world.dungeonEntrances) {
      const screenX = entrance.worldX - cameraX + halfW;
      const screenY = entrance.worldY - cameraY + halfH;
      if (screenX < -50 || screenX > canvasWidth + 50 || screenY < -50 || screenY > canvasHeight + 50) continue;
      const pulse = 0.5 + Math.sin(Date.now() / 800) * 0.3;
      ctx.font = `${24 + pulse * 4}px serif`;
      ctx.textAlign = 'center';
      ctx.fillText('ðŸ•³ï¸', screenX, screenY);
      ctx.font = 'bold 8px sans-serif';
      ctx.fillStyle = `rgba(200, 150, 255, ${0.7 + pulse})`;
      ctx.fillText(entrance.name, screenX, screenY - 22);
    }
  }

  renderResources(ctx, cameraX, cameraY, canvasWidth, canvasHeight) {
    const halfW = canvasWidth / 2;
    const halfH = canvasHeight / 2;
    for (const res of this.world.resourceNodes) {
      if (res.depleted) continue;
      const screenX = res.x * TILE_SIZE + TILE_SIZE / 2 - cameraX + halfW;
      const screenY = res.y * TILE_SIZE + TILE_SIZE / 2 - cameraY + halfH;
      if (screenX < -30 || screenX > canvasWidth + 30 || screenY < -30 || screenY > canvasHeight + 30) continue;
      const icon = res.type === 'ore' ? 'â›ï¸' : res.type === 'herb' ? 'ðŸŒ¿' : 'ðŸŽ£';
      ctx.font = '18px serif';
      ctx.textAlign = 'center';
      ctx.fillText(icon, screenX, screenY + 6);
    }
  }

  clearCache() {
    this.chunkCache.clear();
  }
}


