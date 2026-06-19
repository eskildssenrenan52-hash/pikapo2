const BIOME_PALETTES = {
  // === STARTER BIOMES ===
  town: {
    ground: ['#c8a882', '#d4b896', '#bf9e78'],
    flora: ['#6aaa3a', '#5a9a2a'],
    solid: ['#8a7a6a', '#9a8a7a'],
    water: '#4a8ad4'
  },
  plains: {
    ground: ['#7ec850', '#8dd860', '#6eb840'],
    flora: ['#5aaa30', '#4a9a20'],
    solid: ['#6a6a4a', '#7a7a5a'],
    water: '#3a7ac4'
  },
  forest: {
    ground: ['#3a6a2a', '#2d5a1e', '#4a7a3a'],
    flora: ['#1a5a0a', '#2a6a1a'],
    solid: ['#4a3a2a', '#5a4a3a'],
    water: '#2a5a9a'
  },
  hills: {
    ground: ['#8a9a5b', '#9aaa6b', '#7a8a4b'],
    flora: ['#6a8a3a', '#5a7a2a'],
    solid: ['#7a7a6a', '#8a8a7a'],
    water: '#4a7ab4'
  },
  swamp: {
    ground: ['#4a6e3a', '#3a5e2a', '#5a7e4a'],
    flora: ['#3a4a2a', '#2a3a1a'],
    solid: ['#3a3a2a', '#4a4a3a'],
    water: '#3a5a3a'
  },
  desert: {
    ground: ['#e8d078', '#f0e088', '#dcc868'],
    flora: ['#8a7a3a', '#7a6a2a'],
    solid: ['#b89868', '#c8a878'],
    water: '#4a8ac4'
  },
  mountains: {
    ground: ['#7a7a7a', '#8a8a8a', '#6a6a6a'],
    flora: ['#5a5a4a', '#4a4a3a'],
    solid: ['#9a9a9a', '#aaaaaa'],
    water: '#3a6aaa'
  },
  darklands: {
    ground: ['#3a1040', '#2a0a30', '#4a2050'],
    flora: ['#2a0a2a', '#1a001a'],
    solid: ['#4a1a4a', '#5a2a5a'],
    water: '#6a1a3a'
  },
  taiga: {
    ground: ['#5a7a5a', '#6a8a6a', '#4a6a4a'],
    flora: ['#3a5a3a', '#2a4a2a'],
    solid: ['#5a5a5a', '#6a6a6a'],
    water: '#3a6a9a'
  },
  savanna: {
    ground: ['#c4a050', '#d4b060', '#b49040'],
    flora: ['#8a7a2a', '#7a6a1a'],
    solid: ['#a08040', '#b09050'],
    water: '#4a8ac4'
  },
  jungle: {
    ground: ['#1a5a1a', '#2a6a2a', '#0a4a0a'],
    flora: ['#0a4a0a', '#1a5a0a'],
    solid: ['#3a3a1a', '#4a4a2a'],
    water: '#2a6a8a'
  },
  volcanic: {
    ground: ['#5a2a1a', '#6a3a2a', '#4a1a0a'],
    flora: ['#3a1a0a', '#2a0a00'],
    solid: ['#7a3a1a', '#8a4a2a'],
    water: '#8a3a1a'
  },
  tundra: {
    ground: ['#c8d8e8', '#d8e8f8', '#b8c8d8'],
    flora: ['#a8b8c8', '#98a8b8'],
    solid: ['#b0c0d0', '#c0d0e0'],
    water: '#6a8ab8'
  },
  canyon: {
    ground: ['#b8784a', '#c8885a', '#a8683a'],
    flora: ['#8a5a2a', '#7a4a1a'],
    solid: ['#c8986a', '#d8a87a'],
    water: '#4a7aaa'
  },
  enchanted: {
    ground: ['#4a3a7a', '#5a4a8a', '#3a2a6a'],
    flora: ['#6a4aaa', '#7a5aba'],
    solid: ['#5a3a8a', '#6a4a9a'],
    water: '#8a6aea'
  },
  wasteland: {
    ground: ['#5a5040', '#6a6050', '#4a4030'],
    flora: ['#4a3a2a', '#3a2a1a'],
    solid: ['#6a5a4a', '#7a6a5a'],
    water: '#3a4a4a'
  },
  crystal: {
    ground: ['#3a7a8a', '#4a8a9a', '#2a6a7a'],
    flora: ['#5aaaba', '#6abaca'],
    solid: ['#4ac8d8', '#5ad8e8'],
    water: '#8ae8f8'
  },
  underworld: {
    ground: ['#3a1010', '#4a2020', '#2a0000'],
    flora: ['#2a0a0a', '#1a0000'],
    solid: ['#5a1a1a', '#6a2a2a'],
    water: '#8a1a1a'
  },

  // === 20+ NEW EPIC BIOMES ===
  tropical_archipelago: {
    ground: ['#00b4d8', '#00c4e8', '#00a4c8'],
    flora: ['#20d4a8', '#30e4b8'],
    solid: ['#90e0ef', '#a0f0ff'],
    water: '#48cae4'
  },
  corrupted_swamp: {
    ground: ['#2d5a3d', '#1d4a2d', '#3d6a4d'],
    flora: ['#4d7a5d', '#5d8a6d'],
    solid: ['#3a5a3a', '#4a6a4a'],
    water: '#1a3a2a'
  },
  crystal_forest: {
    ground: ['#a8dadc', '#b8eaec', '#98cac8'],
    flora: ['#c8f8ff', '#d8ffff'],
    solid: ['#8ac8ca', '#9ad8da'],
    water: '#48d8ea'
  },
  volcanic_kingdom: {
    ground: ['#6b2d0b', '#7b3d1b', '#5b1a00'],
    flora: ['#8b4d2b', '#9b5d3b'],
    solid: ['#4a1a0a', '#5a2a1a'],
    water: '#cc4400'
  },
  frozen_plains: {
    ground: ['#e0f7fa', '#f0ffff', '#d0e8eb'],
    flora: ['#b8e8f0', '#c8f8ff'],
    solid: ['#d0e8f0', '#e0f8ff'],
    water: '#a8d8e8'
  },
  ancestral_jungle: {
    ground: ['#1a4a2d', '#0a3a1d', '#2a5a3d'],
    flora: ['#3a6a4d', '#4a7a5d'],
    solid: ['#2a3a1a', '#3a4a2a'],
    water: '#1a5a4a'
  },
  obsidian_desert: {
    ground: ['#1a1a2e', '#0a0a1e', '#2a2a3e'],
    flora: ['#3a3a4e', '#4a4a5e'],
    solid: ['#252535', '#353545'],
    water: '#1a0a2a'
  },
  dragon_valley: {
    ground: ['#4a1a6b', '#3a0a5b', '#5a2a7b'],
    flora: ['#6a3a8b', '#7a4a9b'],
    solid: ['#5a2a6b', '#6a3a7b'],
    water: '#8a4a9a'
  },
  celestial_kingdom: {
    ground: ['#e8d5b7', '#f8e5c7', '#d8c5a7'],
    flora: ['#fff8dc', '#ffffec'],
    solid: ['#c8b5a0', '#d8c5b0'],
    water: '#ffe4b5'
  },
  shadow_abyss: {
    ground: ['#0a0a1a', '#000010', '#1a1a2a'],
    flora: ['#1a1a2a', '#2a2a3a'],
    solid: ['#151525', '#252535'],
    water: '#050510'
  },
  mushroom_forest: {
    ground: ['#9b59b6', '#8b49a6', '#ab69c6'],
    flora: ['#da70d6', '#ea80e6'],
    solid: ['#7a4a90', '#8a5aa0'],
    water: '#ba68c8'
  },
  cloud_ocean: {
    ground: ['#ffc0cb', '#ffd0db', '#efb0bb'],
    flora: ['#ffb6c1', '#ffc6d1'],
    solid: ['#e8a0b0', '#f8b0c0'],
    water: '#ffb0c5'
  },
  bioluminescent_caves: {
    ground: ['#00ff7f', '#00e070', '#10ff8f'],
    flora: ['#00fa9a', '#10ffaa'],
    solid: ['#20c080', '#30d090'],
    water: '#00ff88'
  },
  golden_pyramids: {
    ground: ['#ffd700', '#ffe010', '#efc000'],
    flora: ['#ffec8b', '#fffc9b'],
    solid: ['#daa520', '#eab530'],
    water: '#f0c060'
  },
  araucaria_forest: {
    ground: ['#2e8b57', '#1e7b47', '#3e9b67'],
    flora: ['#3cb371', '#4cc381'],
    solid: ['#228b22', '#328b32'],
    water: '#2a9a5a'
  },
  lava_sea: {
    ground: ['#ff4500', '#ff5510', '#ef3500'],
    flora: ['#ff6347', '#ff7357'],
    solid: ['#cc3300', '#dc4300'],
    water: '#ff6600'
  },
  aurora_fields: {
    ground: ['#00ffff', '#10ffff', '#00e8e8'],
    flora: ['#7fffd4', '#8fffE4'],
    solid: ['#40e0d0', '#50f0e0'],
    water: '#48d1cc'
  },
  sunken_ruins: {
    ground: ['#4169e1', '#5179f1', '#3159d1'],
    flora: ['#6495ed', '#74a5fd'],
    solid: ['#4876ff', '#5886ff'],
    water: '#1e90ff'
  },
  bone_desert: {
    ground: ['#f5f5dc', '#ffffec', '#e5e5cc'],
    flora: ['#faebd7', '#fffbe7'],
    solid: ['#e0d8c8', '#f0e8d8'],
    water: '#d4c4a4'
  },
  hanging_gardens: {
    ground: ['#98fb98', '#a8fca8', '#88eb88'],
    flora: ['#90ee90', '#a0fea0'],
    solid: ['#7ccd7c', '#8cdd8c'],
    water: '#7cfc00'
  },
  magnetic_fields: {
    ground: ['#708090', '#607080', '#8090a0'],
    flora: ['#778899', '#8790a9'],
    solid: ['#5a6a7a', '#6a7a8a'],
    water: '#4a5a6a'
  },
  ice_forest: {
    ground: ['#b0e0e6', '#a0d0d6', '#c0f0f6'],
    flora: ['#add8e6', '#9dc8d6'],
    solid: ['#87ceeb', '#97defb'],
    water: '#87ceeb'
  },
  astral_plains: {
    ground: ['#e6e6fa', '#f6f6ff', '#d6d6ea'],
    flora: ['#d8bfd8', '#e8cfe8'],
    solid: ['#dda0dd', '#cdb0dd'],
    water: '#c8a8c8'
  },
  crystal_volcano: {
    ground: ['#ff1493', '#ff24a3', '#ef0483'],
    flora: ['#ff69b4', '#ff79c4'],
    solid: ['#db7093', '#eb80a3'],
    water: '#ff80bf'
  },
  blood_swamp: {
    ground: ['#8b0000', '#7a0000', '#9b1010'],
    flora: ['#b22222', '#c23232'],
    solid: ['#800000', '#901010'],
    water: '#a00000'
  },
  salt_desert: {
    ground: ['#fffafa', '#f0f0fa', '#ffffff'],
    flora: ['#f5f5f5', '#e8e8f0'],
    solid: ['#e0e0e8', '#f0f0f8'],
    water: '#d4d4dc'
  },
  ghost_forest: {
    ground: ['#c0c0c0', '#d0d0d0', '#b0b0b0'],
    flora: ['#a9a9a9', '#b9b9b9'],
    solid: ['#808080', '#909090'],
    water: '#a8a8b8'
  },
  storm_garden: {
    ground: ['#4b0082', '#3b0072', '#5b0192'],
    flora: ['#800080', '#901090'],
    solid: ['#6a0a6a', '#7a1a7a'],
    water: '#9932cc'
  }
};

// Dungeon color palettes - extended for all biomes
const DUNGEON_PALETTES = {
  forest: { ground: ['#1a3a0a', '#0a2a00', '#2a4a1a'], solid: ['#3a2a1a', '#2a1a0a'], water: '#1a2a0a' },
  swamp: { ground: ['#2a4a1a', '#1a3a0a', '#3a5a2a'], solid: ['#2a3a1a', '#1a2a0a'], water: '#2a4a1a' },
  desert: { ground: ['#8a6a30', '#7a5a20', '#9a7a40'], solid: ['#6a4a20', '#5a3a10'], water: '#4a6a30' },
  mountains: { ground: ['#4a4a4a', '#3a3a3a', '#5a5a5a'], solid: ['#6a6a6a', '#7a7a7a'], water: '#2a3a5a' },
  darklands: { ground: ['#1a0a2a', '#0a001a', '#2a1a3a'], solid: ['#3a1a3a', '#4a2a4a'], water: '#5a0a2a' },
  jungle: { ground: ['#0a3a0a', '#002a00', '#1a4a1a'], solid: ['#2a3a0a', '#1a2a00'], water: '#1a3a2a' },
  volcanic: { ground: ['#4a1a0a', '#3a0a00', '#5a2a1a'], solid: ['#6a2a1a', '#7a3a2a'], water: '#8a2a0a' },
  canyon: { ground: ['#6a4a2a', '#5a3a1a', '#7a5a3a'], solid: ['#8a6a4a', '#9a7a5a'], water: '#3a5a6a' },
  enchanted: { ground: ['#2a1a5a', '#1a0a4a', '#3a2a6a'], solid: ['#4a3a7a', '#5a4a8a'], water: '#6a4aaa' },
  crystal: { ground: ['#1a4a6a', '#0a3a5a', '#2a5a7a'], solid: ['#3a7a9a', '#4a8aaa'], water: '#6abaea' },
  underworld: { ground: ['#4a0a0a', '#3a0000', '#5a1a1a'], solid: ['#6a1a1a', '#7a2a2a'], water: '#8a2a0a' },
  taiga: { ground: ['#3a5a5a', '#2a4a4a', '#4a6a6a'], solid: ['#5a7a7a', '#6a8a8a'], water: '#3a6a8a' },
  savanna: { ground: ['#6a5a20', '#5a4a10', '#7a6a30'], solid: ['#8a7a40', '#9a8a50'], water: '#4a6a4a' },
  tundra: { ground: ['#8aa8c8', '#7a98b8', '#9ab8d8'], solid: ['#a0c0e0', '#b0d0f0'], water: '#6a8ab8' },
  wasteland: { ground: ['#3a302a', '#2a201a', '#4a403a'], solid: ['#5a4a3a', '#6a5a4a'], water: '#4a4a4a' },

  // Epic biome dungeons
  tropical_archipelago: { ground: ['#005580', '#004570', '#006590'], solid: ['#0080a0', '#0090b0'], water: '#20c8e8' },
  corrupted_swamp: { ground: ['#1a2a1a', '#0a1a0a', '#2a3a2a'], solid: ['#3a4a3a', '#4a5a4a'], water: '#1a3a2a' },
  crystal_forest: { ground: ['#5a8a8a', '#4a7a7a', '#6a9a9a'], solid: ['#7ab0b0', '#8ac0c0'], water: '#48d8ea' },
  volcanic_kingdom: { ground: ['#4a1a0a', '#3a0a00', '#5a2a1a'], solid: ['#6a2a1a', '#7a3a2a'], water: '#cc4400' },
  frozen_plains: { ground: ['#8ac0d0', '#7ab0c0', '#9ad0e0'], solid: ['#a0d0e0', '#b0e0f0'], water: '#6aa0c0' },
  ancestral_jungle: { ground: ['#0a2a1a', '#001a0a', '#1a3a2a'], solid: ['#2a4a3a', '#3a5a4a'], water: '#1a4a3a' },
  obsidian_desert: { ground: ['#0a0a1a', '#000010', '#1a1a2a'], solid: ['#252535', '#353545'], water: '#1a0a2a' },
  dragon_valley: { ground: ['#2a0a4a', '#1a003a', '#3a1a5a'], solid: ['#4a2a6a', '#5a3a7a'], water: '#6a3a8a' },
  celestial_kingdom: { ground: ['#c8b8a0', '#b8a890', '#d8c8b0'], solid: ['#e8d8c0', '#f8e8d0'], water: '#ffd090' },
  shadow_abyss: { ground: ['#05050a', '#000005', '#0a0a10'], solid: ['#101020', '#202030'], water: '#030308' },
  mushroom_forest: { ground: ['#5a2a6a', '#4a1a5a', '#6a3a7a'], solid: ['#7a4a8a', '#8a5a9a'], water: '#9a5aaa' },
  cloud_ocean: { ground: ['#c890a0', '#b88090', '#d8a0b0'], solid: ['#e8b0c0', '#f8c0d0'], water: '#ffa0b0' },
  bioluminescent_caves: { ground: ['#008040', '#007030', '#109050'], solid: ['#20a060', '#30b070'], water: '#00ff88' },
  golden_pyramids: { ground: ['#8a7a20', '#7a6a10', '#9a8a30'], solid: ['#aa9a40', '#baaa50'], water: '#d0a020' },
  araucaria_forest: { ground: ['#1a4a2a', '#0a3a1a', '#2a5a3a'], solid: ['#3a6a4a', '#4a7a5a'], water: '#2a8a5a' },
  lava_sea: { ground: ['#802010', '#701000', '#903020'], solid: ['#a04030', '#b05040'], water: '#ff5500' },
  aurora_fields: { ground: ['#4080a0', '#307090', '#5090b0'], solid: ['#60a0c0', '#70b0d0'], water: '#40d0e0' },
  sunken_ruins: { ground: ['#204080', '#103070', '#305090'], solid: ['#4060a0', '#5070b0'], water: '#2080d0' },
  bone_desert: { ground: ['#8a8a70', '#7a7a60', '#9a9a80'], solid: ['#aaa0a0', '#baa0a0'], water: '#c0b090' },
  hanging_gardens: { ground: ['#408020', '#307010', '#509030'], solid: ['#60a040', '#70b050'], water: '#60d040' },
  magnetic_fields: { ground: ['#505060', '#404050', '#606070'], solid: ['#707080', '#808090'], water: '#4a5a6a' },
  ice_forest: { ground: ['#6090b0', '#5080a0', '#70a0c0'], solid: ['#80b0d0', '#90c0e0'], water: '#70a0d0' },
  astral_plains: { ground: ['#9080a0', '#807090', '#a090b0'], solid: ['#b0a0c0', '#c0b0d0'], water: '#a090b0' },
  crystal_volcano: { ground: ['#803050', '#702040', '#904060'], solid: ['#a05070', '#b06080'], water: '#ff6090' },
  blood_swamp: { ground: ['#401010', '#300008', '#501820'], solid: ['#602020', '#703030'], water: '#802020' },
  salt_desert: { ground: ['#909080', '#808070', '#a0a090'], solid: ['#b0b0a0', '#c0c0b0'], water: '#a0a0b0' },
  ghost_forest: { ground: ['#707070', '#606060', '#808080'], solid: ['#909090', '#a0a0a0'], water: '#8888a0' },
  storm_garden: { ground: ['#302050', '#201040', '#403060'], solid: ['#504070', '#605080'], water: '#7048a0' }
};

export function getBiomeColor(biomeName, type = 'ground', seed = 0) {
  const palette = BIOME_PALETTES[biomeName] || BIOME_PALETTES.plains;
  const colors = palette[type];
  if (!colors) return '#888';
  if (Array.isArray(colors)) {
    return colors[seed % colors.length];
  }
  return colors;
}

export function getDungeonColor(biomeName, type = 'ground', seed = 0) {
  const palette = DUNGEON_PALETTES[biomeName] || DUNGEON_PALETTES.forest;
  const colors = palette[type];
  if (!colors) return '#333';
  if (Array.isArray(colors)) {
    return colors[seed % colors.length];
  }
  return colors;
}

export function getAllBiomeColors() {
  return Object.fromEntries(
    Object.keys(BIOME_PALETTES).map(key => [key, BIOME_PALETTES[key].ground[0]])
  );
}
