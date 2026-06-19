import { randomChoice, randomInt, randomRange } from '../utils/math';

export const MONSTER_FAMILIES = {
  // Plains (level 1-8)
  slime: {
    name: 'Geleia', icon: '🟢', color: '#44cc44', biomes: ['plains'],
    minLevel: 1, maxLevel: 5, baseHp: 20, baseAtk: 3, baseDef: 1, baseExp: 10,
    speed: 30, aggroRange: 4, behavior: 'wander', size: 12
  },
  rat: {
    name: 'Rato', icon: '🐀', color: '#8b6914', biomes: ['plains'],
    minLevel: 1, maxLevel: 6, baseHp: 15, baseAtk: 4, baseDef: 0, baseExp: 8,
    speed: 50, aggroRange: 3, behavior: 'flee', size: 10
  },
  wolf: {
    name: 'Lobo', icon: '🐺', color: '#808080', biomes: ['plains', 'forest'],
    minLevel: 3, maxLevel: 10, baseHp: 35, baseAtk: 8, baseDef: 3, baseExp: 25,
    speed: 55, aggroRange: 6, behavior: 'chase', size: 14
  },
  boar: {
    name: 'Javali', icon: '🐗', color: '#8b4513', biomes: ['plains', 'forest'],
    minLevel: 4, maxLevel: 12, baseHp: 50, baseAtk: 10, baseDef: 5, baseExp: 30,
    speed: 40, aggroRange: 4, behavior: 'aggressive', size: 16
  },
  
  // Forest (level 5-18)
  spider: {
    name: 'Aranha', icon: '🕷️', color: '#1a1a1a', biomes: ['forest'],
    minLevel: 5, maxLevel: 14, baseHp: 40, baseAtk: 12, baseDef: 4, baseExp: 35,
    speed: 45, aggroRange: 5, behavior: 'ambush', size: 14
  },
  bear: {
    name: 'Urso', icon: '🐻', color: '#654321', biomes: ['forest', 'hills'],
    minLevel: 8, maxLevel: 18, baseHp: 80, baseAtk: 18, baseDef: 10, baseExp: 60,
    speed: 35, aggroRange: 5, behavior: 'aggressive', size: 20
  },
  treant: {
    name: 'Treante', icon: '🌳', color: '#2d5a1e', biomes: ['forest'],
    minLevel: 10, maxLevel: 20, baseHp: 120, baseAtk: 15, baseDef: 20, baseExp: 80,
    speed: 15, aggroRange: 4, behavior: 'guardian', size: 24
  },
  
  // Hills / Swamp (level 10-30)
  goblin: {
    name: 'Goblin', icon: '👺', color: '#3a8a3a', biomes: ['hills', 'swamp'],
    minLevel: 8, maxLevel: 20, baseHp: 45, baseAtk: 14, baseDef: 6, baseExp: 40,
    speed: 50, aggroRange: 7, behavior: 'chase', size: 12
  },
  ogre: {
    name: 'Ogro', icon: '👹', color: '#5a4a2a', biomes: ['hills', 'swamp'],
    minLevel: 15, maxLevel: 28, baseHp: 150, baseAtk: 28, baseDef: 15, baseExp: 120,
    speed: 25, aggroRange: 5, behavior: 'aggressive', size: 22
  },
  swamp_witch: {
    name: 'Bruxa do Pântano', icon: '🧙', color: '#4a6e3a', biomes: ['swamp'],
    minLevel: 12, maxLevel: 25, baseHp: 60, baseAtk: 10, baseDef: 5, baseExp: 70,
    speed: 30, aggroRange: 8, behavior: 'ranged', isMagic: true, size: 14, baseMAtk: 22
  },
  
  // Desert (level 15-35)
  scorpion: {
    name: 'Escorpião', icon: '🦂', color: '#c4a050', biomes: ['desert'],
    minLevel: 15, maxLevel: 28, baseHp: 70, baseAtk: 20, baseDef: 12, baseExp: 55,
    speed: 40, aggroRange: 4, behavior: 'ambush', size: 14
  },
  mummy: {
    name: 'Múmia', icon: '🧟', color: '#d4b892', biomes: ['desert'],
    minLevel: 18, maxLevel: 32, baseHp: 100, baseAtk: 22, baseDef: 18, baseExp: 80,
    speed: 20, aggroRange: 5, behavior: 'chase', size: 16
  },
  sand_worm: {
    name: 'Verme de Areia', icon: '🐛', color: '#e8c878', biomes: ['desert'],
    minLevel: 22, maxLevel: 35, baseHp: 200, baseAtk: 35, baseDef: 25, baseExp: 150,
    speed: 30, aggroRange: 6, behavior: 'ambush', size: 28
  },
  
  // Mountains (level 25-45)
  golem: {
    name: 'Golem', icon: '🪨', color: '#7a7a7a', biomes: ['mountains'],
    minLevel: 25, maxLevel: 40, baseHp: 250, baseAtk: 30, baseDef: 35, baseExp: 180,
    speed: 15, aggroRange: 4, behavior: 'guardian', size: 26
  },
  harpy: {
    name: 'Harpia', icon: '🦅', color: '#8a6a4a', biomes: ['mountains'],
    minLevel: 20, maxLevel: 35, baseHp: 80, baseAtk: 25, baseDef: 8, baseExp: 90,
    speed: 60, aggroRange: 8, behavior: 'chase', size: 16
  },
  wyvern: {
    name: 'Wyvern', icon: '🐲', color: '#4a8a4a', biomes: ['mountains'],
    minLevel: 30, maxLevel: 45, baseHp: 300, baseAtk: 40, baseDef: 20, baseExp: 250,
    speed: 50, aggroRange: 8, behavior: 'aggressive', size: 28
  },
  
  // Darklands (level 35-60)
  skeleton: {
    name: 'Esqueleto', icon: '💀', color: '#e0e0e0', biomes: ['darklands'],
    minLevel: 30, maxLevel: 45, baseHp: 90, baseAtk: 28, baseDef: 10, baseExp: 100,
    speed: 35, aggroRange: 6, behavior: 'chase', size: 14
  },
  demon: {
    name: 'Demônio', icon: '😈', color: '#cc2222', biomes: ['darklands'],
    minLevel: 35, maxLevel: 50, baseHp: 200, baseAtk: 45, baseDef: 25, baseExp: 220,
    speed: 45, aggroRange: 7, behavior: 'aggressive', isMagic: true, size: 20, baseMAtk: 35
  },
  lich: {
    name: 'Lich', icon: '☠️', color: '#6a1e8a', biomes: ['darklands'],
    minLevel: 40, maxLevel: 55, baseHp: 180, baseAtk: 15, baseDef: 15, baseExp: 300,
    speed: 25, aggroRange: 9, behavior: 'ranged', isMagic: true, size: 16, baseMAtk: 55
  },
  shadow_dragon: {
    name: 'Dragão das Sombras', icon: '🐉', color: '#2a0a3a', biomes: ['darklands'],
    minLevel: 50, maxLevel: 60, baseHp: 500, baseAtk: 60, baseDef: 40, baseExp: 500,
    speed: 40, aggroRange: 10, behavior: 'aggressive', isMagic: true, size: 32, baseMAtk: 50
  },

  // ============= TROPICAL ARCHIPELAGO (level 45-65) =============
  pirate: {
    name: 'Pirata', icon: '🏴‍☠️', color: '#1a3a4a', biomes: ['tropical_archipelago'],
    minLevel: 45, maxLevel: 55, baseHp: 280, baseAtk: 45, baseDef: 20, baseExp: 350,
    speed: 45, aggroRange: 8, behavior: 'chase', size: 16
  },
  sea_serpent: {
    name: 'Serpente Marinha', icon: '🐍', color: '#2a6a8a', biomes: ['tropical_archipelago'],
    minLevel: 50, maxLevel: 65, baseHp: 450, baseAtk: 55, baseDef: 35, baseExp: 480,
    speed: 55, aggroRange: 10, behavior: 'aggressive', size: 24
  },
  coral_golem: {
    name: 'Golem de Coral', icon: '🪸', color: '#ff6b6b', biomes: ['tropical_archipelago'],
    minLevel: 48, maxLevel: 62, baseHp: 400, baseAtk: 40, baseDef: 50, baseExp: 400,
    speed: 20, aggroRange: 5, behavior: 'guardian', size: 22
  },

  // ============= CORRUPTED SWAMP (level 40-60) =============
  mutant_frog: {
    name: 'Sapo Mutante', icon: '🐸', color: '#6a8a4a', biomes: ['corrupted_swamp'],
    minLevel: 40, maxLevel: 55, baseHp: 320, baseAtk: 48, baseDef: 25, baseExp: 380,
    speed: 35, aggroRange: 7, behavior: 'aggressive', size: 14
  },
  corruption_beast: {
    name: 'Besta da Corrupção', icon: '👹', color: '#4a6a3a', biomes: ['corrupted_swamp'],
    minLevel: 50, maxLevel: 60, baseHp: 480, baseAtk: 58, baseDef: 38, baseExp: 520,
    speed: 40, aggroRange: 9, behavior: 'aggressive', size: 26
  },
  toxic_mushroom: {
    name: 'Cogumelo Tóxico', icon: '🍄', color: '#8a5a2a', biomes: ['corrupted_swamp'],
    minLevel: 42, maxLevel: 58, baseHp: 280, baseAtk: 35, baseDef: 30, baseExp: 340,
    speed: 15, aggroRange: 5, behavior: 'ranged', isMagic: true, size: 18, baseMAtk: 45
  },

  // ============= CRYSTAL FOREST (level 55-75) =============
  crystal_golem: {
    name: 'Golem de Cristal', icon: '💎', color: '#a8dadc', biomes: ['crystal_forest'],
    minLevel: 55, maxLevel: 70, baseHp: 520, baseAtk: 48, baseDef: 55, baseExp: 580,
    speed: 18, aggroRange: 6, behavior: 'guardian', size: 24
  },
  prism_elemental: {
    name: 'Elemental de Prisma', icon: '🔮', color: '#e0f7fa', biomes: ['crystal_forest'],
    minLevel: 58, maxLevel: 75, baseHp: 380, baseAtk: 35, baseDef: 25, baseExp: 480,
    speed: 30, aggroRange: 8, behavior: 'ranged', isMagic: true, size: 16, baseMAtk: 65
  },
  crystal_spider: {
    name: 'Aranha de Cristal', icon: '🕷️', color: '#b2ebf2', biomes: ['crystal_forest'],
    minLevel: 52, maxLevel: 68, baseHp: 350, baseAtk: 52, baseDef: 28, baseExp: 450,
    speed: 50, aggroRange: 9, behavior: 'ambush', size: 16
  },

  // ============= VOLCANIC KINGDOM (level 60-80) =============
  magma_titan: {
    name: 'Titã de Magma', icon: '🌋', color: '#ff6f00', biomes: ['volcanic_kingdom'],
    minLevel: 65, maxLevel: 80, baseHp: 750, baseAtk: 85, baseDef: 70, baseExp: 850,
    speed: 15, aggroRange: 7, behavior: 'aggressive', size: 32
  },
  phoenix: {
    name: 'Fênix', icon: '🔥', color: '#ff8c00', biomes: ['volcanic_kingdom'],
    minLevel: 60, maxLevel: 78, baseHp: 450, baseAtk: 68, baseDef: 35, baseExp: 680,
    speed: 65, aggroRange: 10, behavior: 'aggressive', isMagic: true, size: 20, baseMAtk: 58
  },
  fire_guardian: {
    name: 'Guardião de Fogo', icon: '🛡️', color: '#d84315', biomes: ['volcanic_kingdom'],
    minLevel: 62, maxLevel: 76, baseHp: 580, baseAtk: 55, baseDef: 60, baseExp: 620,
    speed: 25, aggroRange: 6, behavior: 'guardian', size: 22
  },

  // ============= FROZEN PLAINS (level 50-70) =============
  ice_giant: {
    name: 'Gigante de Gelo', icon: '🥶', color: '#e0f7fa', biomes: ['frozen_plains'],
    minLevel: 55, maxLevel: 70, baseHp: 680, baseAtk: 62, baseDef: 65, baseExp: 720,
    speed: 12, aggroRange: 6, behavior: 'aggressive', size: 30
  },
  frost_dragon: {
    name: 'Dragão de Gelo', icon: '🐉', color: '#b3e5fc', biomes: ['frozen_plains'],
    minLevel: 60, maxLevel: 75, baseHp: 550, baseAtk: 72, baseDef: 45, baseExp: 780,
    speed: 45, aggroRange: 10, behavior: 'aggressive', isMagic: true, size: 28, baseMAtk: 65
  },
  blizzard_wraith: {
    name: 'Espectro de Nevasca', icon: '👻', color: '#e1f5fe', biomes: ['frozen_plains'],
    minLevel: 52, maxLevel: 68, baseHp: 320, baseAtk: 48, baseDef: 20, baseExp: 480,
    speed: 55, aggroRange: 9, behavior: 'ranged', isMagic: true, size: 18, baseMAtk: 58
  },

  // ============= ANCESTRAL JUNGLE (level 58-78) =============
  ancient_treant: {
    name: 'Treante Ancestral', icon: '🌳', color: '#2e7d32', biomes: ['ancestral_jungle'],
    minLevel: 62, maxLevel: 78, baseHp: 720, baseAtk: 58, baseDef: 75, baseExp: 820,
    speed: 12, aggroRange: 5, behavior: 'guardian', size: 34
  },
  jungle_spirit: {
    name: 'Espírito da Selva', icon: '👻', color: '#66bb6a', biomes: ['ancestral_jungle'],
    minLevel: 58, maxLevel: 74, baseHp: 380, baseAtk: 42, baseDef: 28, baseExp: 520,
    speed: 60, aggroRange: 10, behavior: 'ranged', isMagic: true, size: 16, baseMAtk: 68
  },
  stone_guardian: {
    name: 'Guardião de Pedra', icon: '🗿', color: '#8d6e63', biomes: ['ancestral_jungle'],
    minLevel: 60, maxLevel: 76, baseHp: 620, baseAtk: 65, baseDef: 55, baseExp: 680,
    speed: 20, aggroRange: 6, behavior: 'guardian', size: 26
  },

  // ============= OBSIDIAN DESERT (level 65-85) =============
  obsidian_golem: {
    name: 'Golem de Obsidiana', icon: '🪨', color: '#263238', biomes: ['obsidian_desert'],
    minLevel: 68, maxLevel: 85, baseHp: 850, baseAtk: 78, baseDef: 80, baseExp: 920,
    speed: 10, aggroRange: 5, behavior: 'guardian', size: 30
  },
  sand_storm_elemental: {
    name: 'Elemental de Tempestade', icon: '🌪️', color: '#424242', biomes: ['obsidian_desert'],
    minLevel: 65, maxLevel: 82, baseHp: 450, baseAtk: 55, baseDef: 30, baseExp: 620,
    speed: 70, aggroRange: 12, behavior: 'aggressive', isMagic: true, size: 22, baseMAtk: 72
  },
  shadow_worm: {
    name: 'Verme das Sombras', icon: '🐛', color: '#1a1a1a', biomes: ['obsidian_desert'],
    minLevel: 62, maxLevel: 80, baseHp: 580, baseAtk: 68, baseDef: 42, baseExp: 680,
    speed: 35, aggroRange: 8, behavior: 'ambush', size: 28
  },

  // ============= DRAGON VALLEY (level 70-90) =============
  dragon_whelp: {
    name: 'Filhote de Dragão', icon: '🐲', color: '#7b1fa2', biomes: ['dragon_valley'],
    minLevel: 70, maxLevel: 82, baseHp: 480, baseAtk: 72, baseDef: 38, baseExp: 820,
    speed: 55, aggroRange: 10, behavior: 'aggressive', isMagic: true, size: 18, baseMAtk: 65
  },
  elder_dragon: {
    name: 'Dragão Ancião', icon: '🐉', color: '#4a148c', biomes: ['dragon_valley'],
    minLevel: 80, maxLevel: 90, baseHp: 950, baseAtk: 95, baseDef: 65, baseExp: 1200,
    speed: 45, aggroRange: 12, behavior: 'aggressive', isMagic: true, size: 36, baseMAtk: 85
  },
  dragon_knight: {
    name: 'Cavaleiro Dragão', icon: '🛡️', color: '#6a1b9a', biomes: ['dragon_valley'],
    minLevel: 72, maxLevel: 88, baseHp: 680, baseAtk: 82, baseDef: 55, baseExp: 880,
    speed: 35, aggroRange: 8, behavior: 'chase', size: 20
  },

  // ============= CELESTIAL KINGDOM (level 80-100) =============
  angel_warrior: {
    name: 'Guerreiro Angelical', icon: '👼', color: '#e8d5b7', biomes: ['celestial_kingdom'],
    minLevel: 82, maxLevel: 95, baseHp: 720, baseAtk: 88, baseDef: 60, baseExp: 1050,
    speed: 50, aggroRange: 10, behavior: 'chase', isMagic: true, size: 22, baseMAtk: 75
  },
  celestial_guardian: {
    name: 'Guardião Celestial', icon: '⚔️', color: '#d4af37', biomes: ['celestial_kingdom'],
    minLevel: 85, maxLevel: 98, baseHp: 980, baseAtk: 92, baseDef: 85, baseExp: 1350,
    speed: 28, aggroRange: 7, behavior: 'guardian', size: 28
  },
  light_elemental: {
    name: 'Elemental de Luz', icon: '✨', color: '#fffde7', biomes: ['celestial_kingdom'],
    minLevel: 80, maxLevel: 94, baseHp: 520, baseAtk: 65, baseDef: 35, baseExp: 880,
    speed: 65, aggroRange: 12, behavior: 'ranged', isMagic: true, size: 16, baseMAtk: 95
  },

  // ============= SHADOW ABYSS (level 90-120) =============
  void_demon: {
    name: 'Demônio do Vazio', icon: '👿', color: '#1a0a2e', biomes: ['shadow_abyss'],
    minLevel: 95, maxLevel: 115, baseHp: 1200, baseAtk: 115, baseDef: 75, baseExp: 1850,
    speed: 42, aggroRange: 12, behavior: 'aggressive', isMagic: true, size: 32, baseMAtk: 105
  },
  abyssal_titan: {
    name: 'Titã Abissal', icon: '🗿', color: '#0d0d1a', biomes: ['shadow_abyss'],
    minLevel: 100, maxLevel: 120, baseHp: 1800, baseAtk: 135, baseDef: 125, baseExp: 2500,
    speed: 8, aggroRange: 8, behavior: 'aggressive', size: 40
  },
  shadow_lord: {
    name: 'Senhor das Sombras', icon: '🖤', color: '#000033', biomes: ['shadow_abyss'],
    minLevel: 105, maxLevel: 120, baseHp: 950, baseAtk: 145, baseDef: 55, baseExp: 2200,
    speed: 55, aggroRange: 15, behavior: 'ranged', isMagic: true, size: 24, baseMAtk: 155
  },

  // ============= TAIGA (level 8-22) =============
  frost_wolf: {
    name: 'Lobo Gélido', icon: '🐺', color: '#a8c8e8', biomes: ['taiga'],
    minLevel: 8, maxLevel: 18, baseHp: 55, baseAtk: 14, baseDef: 6, baseExp: 45,
    speed: 60, aggroRange: 7, behavior: 'chase', size: 14
  },
  ice_elemental: {
    name: 'Elemental de Gelo', icon: '❄️', color: '#88d8f8', biomes: ['taiga', 'tundra'],
    minLevel: 12, maxLevel: 22, baseHp: 90, baseAtk: 12, baseDef: 10, baseExp: 70,
    speed: 25, aggroRange: 6, behavior: 'ranged', isMagic: true, size: 16, baseMAtk: 28
  },
  snow_troll: {
    name: 'Troll das Neves', icon: '👹', color: '#c8d8e8', biomes: ['taiga'],
    minLevel: 15, maxLevel: 25, baseHp: 180, baseAtk: 25, baseDef: 14, baseExp: 110,
    speed: 28, aggroRange: 5, behavior: 'aggressive', size: 22
  },

  // ============= SAVANNA (level 12-28) =============
  lion: {
    name: 'Leão da Savana', icon: '🦁', color: '#d4a050', biomes: ['savanna'],
    minLevel: 14, maxLevel: 24, baseHp: 110, baseAtk: 24, baseDef: 10, baseExp: 90,
    speed: 65, aggroRange: 8, behavior: 'aggressive', size: 18
  },
  hyena: {
    name: 'Hiena', icon: '🐕', color: '#a08850', biomes: ['savanna'],
    minLevel: 12, maxLevel: 22, baseHp: 70, baseAtk: 16, baseDef: 6, baseExp: 55,
    speed: 70, aggroRange: 7, behavior: 'chase', size: 14
  },
  savage_orc: {
    name: 'Orc Selvagem', icon: '🟢', color: '#5a7a3a', biomes: ['savanna'],
    minLevel: 16, maxLevel: 28, baseHp: 160, baseAtk: 28, baseDef: 14, baseExp: 130,
    speed: 35, aggroRange: 6, behavior: 'aggressive', size: 18
  },

  // ============= JUNGLE (level 18-35) =============
  jungle_panther: {
    name: 'Pantera da Selva', icon: '🐆', color: '#1a1a1a', biomes: ['jungle'],
    minLevel: 18, maxLevel: 30, baseHp: 130, baseAtk: 32, baseDef: 12, baseExp: 120,
    speed: 75, aggroRange: 9, behavior: 'ambush', size: 16
  },
  poison_frog: {
    name: 'Sapo Venenoso', icon: '🐸', color: '#44ff44', biomes: ['jungle', 'swamp'],
    minLevel: 16, maxLevel: 26, baseHp: 80, baseAtk: 18, baseDef: 8, baseExp: 70,
    speed: 30, aggroRange: 5, behavior: 'ranged', isMagic: true, size: 12, baseMAtk: 24
  },
  naga: {
    name: 'Naga', icon: '🐍', color: '#3a8a5a', biomes: ['jungle'],
    minLevel: 22, maxLevel: 35, baseHp: 200, baseAtk: 30, baseDef: 18, baseExp: 180,
    speed: 40, aggroRange: 7, behavior: 'aggressive', isMagic: true, size: 20, baseMAtk: 28
  },

  // ============= VOLCANIC (level 28-45) =============
  fire_imp: {
    name: 'Diabrete de Fogo', icon: '🔥', color: '#ff6622', biomes: ['volcanic'],
    minLevel: 28, maxLevel: 38, baseHp: 110, baseAtk: 22, baseDef: 10, baseExp: 130,
    speed: 55, aggroRange: 8, behavior: 'chase', isMagic: true, size: 12, baseMAtk: 32
  },
  lava_golem: {
    name: 'Golem de Lava', icon: '🌋', color: '#cc3300', biomes: ['volcanic'],
    minLevel: 32, maxLevel: 45, baseHp: 350, baseAtk: 40, baseDef: 38, baseExp: 240,
    speed: 18, aggroRange: 5, behavior: 'guardian', size: 26
  },
  salamander_lord: {
    name: 'Senhor Salamandra', icon: '🦎', color: '#ff8844', biomes: ['volcanic'],
    minLevel: 35, maxLevel: 45, baseHp: 280, baseAtk: 45, baseDef: 22, baseExp: 280,
    speed: 45, aggroRange: 8, behavior: 'aggressive', isMagic: true, size: 22, baseMAtk: 40
  },

  // ============= TUNDRA (level 25-42) =============
  yeti: {
    name: 'Yeti', icon: '🦍', color: '#f0f8ff', biomes: ['tundra'],
    minLevel: 28, maxLevel: 40, baseHp: 320, baseAtk: 38, baseDef: 20, baseExp: 220,
    speed: 28, aggroRange: 6, behavior: 'aggressive', size: 26
  },
  ice_giant: {
    name: 'Gigante do Gelo', icon: '🧊', color: '#88c8f8', biomes: ['tundra'],
    minLevel: 32, maxLevel: 42, baseHp: 450, baseAtk: 48, baseDef: 30, baseExp: 320,
    speed: 22, aggroRange: 6, behavior: 'aggressive', size: 30
  },
  frost_lich: {
    name: 'Lich Congelado', icon: '☃️', color: '#a0e8ff', biomes: ['tundra'],
    minLevel: 35, maxLevel: 45, baseHp: 220, baseAtk: 18, baseDef: 18, baseExp: 300,
    speed: 25, aggroRange: 10, behavior: 'ranged', isMagic: true, size: 18, baseMAtk: 58
  },

  // ============= CANYON (level 25-42) =============
  rock_lizard: {
    name: 'Lagarto de Pedra', icon: '🦎', color: '#a8683a', biomes: ['canyon'],
    minLevel: 25, maxLevel: 36, baseHp: 140, baseAtk: 26, baseDef: 22, baseExp: 110,
    speed: 35, aggroRange: 6, behavior: 'ambush', size: 16
  },
  canyon_hawk: {
    name: 'Falcão do Cânion', icon: '🦅', color: '#8a5a2a', biomes: ['canyon'],
    minLevel: 26, maxLevel: 38, baseHp: 95, baseAtk: 30, baseDef: 8, baseExp: 130,
    speed: 75, aggroRange: 10, behavior: 'chase', size: 16
  },
  stone_serpent: {
    name: 'Serpente de Pedra', icon: '🐍', color: '#6a4a2a', biomes: ['canyon'],
    minLevel: 30, maxLevel: 42, baseHp: 260, baseAtk: 38, baseDef: 28, baseExp: 220,
    speed: 30, aggroRange: 6, behavior: 'aggressive', size: 22
  },

  // ============= ENCHANTED (level 30-48) =============
  fae_sprite: {
    name: 'Fada Sombria', icon: '🧚', color: '#c088ff', biomes: ['enchanted'],
    minLevel: 30, maxLevel: 40, baseHp: 100, baseAtk: 14, baseDef: 8, baseExp: 180,
    speed: 70, aggroRange: 9, behavior: 'ranged', isMagic: true, size: 12, baseMAtk: 45
  },
  unicorn_dark: {
    name: 'Unicórnio Corrompido', icon: '🦄', color: '#6a4aaa', biomes: ['enchanted'],
    minLevel: 35, maxLevel: 45, baseHp: 280, baseAtk: 42, baseDef: 22, baseExp: 280,
    speed: 65, aggroRange: 8, behavior: 'aggressive', isMagic: true, size: 22, baseMAtk: 38
  },
  dryad: {
    name: 'Dríade', icon: '🌸', color: '#8a6aea', biomes: ['enchanted'],
    minLevel: 32, maxLevel: 48, baseHp: 240, baseAtk: 28, baseDef: 24, baseExp: 260,
    speed: 25, aggroRange: 7, behavior: 'guardian', isMagic: true, size: 20, baseMAtk: 42
  },

  // ============= WASTELAND (level 32-48) =============
  ghoul: {
    name: 'Carniçal', icon: '🧟', color: '#6a6050', biomes: ['wasteland'],
    minLevel: 32, maxLevel: 42, baseHp: 180, baseAtk: 32, baseDef: 14, baseExp: 180,
    speed: 38, aggroRange: 7, behavior: 'chase', size: 16
  },
  dust_devil: {
    name: 'Diabo de Pó', icon: '🌪️', color: '#a89070', biomes: ['wasteland'],
    minLevel: 30, maxLevel: 42, baseHp: 130, baseAtk: 24, baseDef: 18, baseExp: 160,
    speed: 70, aggroRange: 8, behavior: 'chase', isMagic: true, size: 18, baseMAtk: 28
  },
  mutant_brute: {
    name: 'Bruto Mutante', icon: '👹', color: '#7a6a4a', biomes: ['wasteland'],
    minLevel: 34, maxLevel: 48, baseHp: 380, baseAtk: 48, baseDef: 26, baseExp: 320,
    speed: 28, aggroRange: 6, behavior: 'aggressive', size: 26
  },

  // ============= CRYSTAL (level 38-52) =============
  crystal_golem: {
    name: 'Golem de Cristal', icon: '💎', color: '#4ac8d8', biomes: ['crystal'],
    minLevel: 38, maxLevel: 48, baseHp: 400, baseAtk: 40, baseDef: 42, baseExp: 320,
    speed: 18, aggroRange: 5, behavior: 'guardian', size: 26
  },
  prism_wisp: {
    name: 'Fagulha de Prisma', icon: '✨', color: '#88ffff', biomes: ['crystal'],
    minLevel: 36, maxLevel: 48, baseHp: 140, baseAtk: 16, baseDef: 12, baseExp: 280,
    speed: 65, aggroRange: 10, behavior: 'ranged', isMagic: true, size: 12, baseMAtk: 52
  },
  shard_drake: {
    name: 'Dragão de Estilhaços', icon: '🐲', color: '#6ad8e8', biomes: ['crystal'],
    minLevel: 42, maxLevel: 52, baseHp: 480, baseAtk: 52, baseDef: 34, baseExp: 420,
    speed: 50, aggroRange: 9, behavior: 'aggressive', isMagic: true, size: 28, baseMAtk: 45
  },

  // ============= UNDERWORLD (level 45-65) =============
  hellhound: {
    name: 'Cão do Inferno', icon: '🐕', color: '#cc1010', biomes: ['underworld'],
    minLevel: 45, maxLevel: 55, baseHp: 280, baseAtk: 48, baseDef: 20, baseExp: 380,
    speed: 75, aggroRange: 9, behavior: 'chase', isMagic: true, size: 18, baseMAtk: 35
  },
  soul_reaper: {
    name: 'Ceifador de Almas', icon: '💀', color: '#4a0a0a', biomes: ['underworld'],
    minLevel: 50, maxLevel: 60, baseHp: 320, baseAtk: 38, baseDef: 22, baseExp: 480,
    speed: 45, aggroRange: 10, behavior: 'ranged', isMagic: true, size: 20, baseMAtk: 70
  },
  abyss_lord: {
    name: 'Senhor do Abismo', icon: '👺', color: '#8a1a1a', biomes: ['underworld'],
    minLevel: 55, maxLevel: 65, baseHp: 700, baseAtk: 75, baseDef: 45, baseExp: 720,
    speed: 40, aggroRange: 10, behavior: 'aggressive', isMagic: true, size: 32, baseMAtk: 60
  },

  // ============= NEW ENEMY TYPES =============

  // Void Phantom - Ghostly enemy that phases through walls
  void_phantom: {
    name: 'Fantasma do Vazio', icon: '👻', color: '#4a0a8a', biomes: ['shadow_abyss', 'ghost_forest', 'astral_plains'],
    minLevel: 85, maxLevel: 110, baseHp: 420, baseAtk: 95, baseDef: 15, baseExp: 1450,
    speed: 85, aggroRange: 14, behavior: 'chase', isMagic: true, size: 18, baseMAtk: 120,
    canPhase: true // Special: can move through solid objects
  },

  // Chaos Hydra - Multi-headed beast with regeneration
  chaos_hydra: {
    name: 'Hidra do Caos', icon: '🐉', color: '#8a0a4a', biomes: ['dragon_valley', 'magnetic_fields', 'storm_garden'],
    minLevel: 75, maxLevel: 95, baseHp: 1100, baseAtk: 88, baseDef: 55, baseExp: 1680,
    speed: 35, aggroRange: 11, behavior: 'aggressive', isMagic: true, size: 38, baseMAtk: 75,
    heads: 3, // Special: attacks multiply with heads
    regenRate: 5 // HP regeneration per second
  },

  // ============= NEW ENEMY TYPE 1: Plasma Wraith =============
  plasma_wraith: {
    name: 'Espectro de Plasma', icon: '🌟', color: '#ff66ff', biomes: ['astral_plains', 'celestial_kingdom', 'magnetic_fields'],
    minLevel: 70, maxLevel: 95, baseHp: 480, baseAtk: 75, baseDef: 25, baseExp: 1280,
    speed: 80, aggroRange: 14, behavior: 'chase', isMagic: true, size: 18, baseMAtk: 95,
    energyShield: true
  },

  // ============= NEW ENEMY TYPE 2: Ancient Behemoth =============
  ancient_behemoth: {
    name: 'Behemoth Ancestral', icon: '🦏', color: '#8b6c42', biomes: ['ancestral_jungle', 'magnetic_fields', 'hanging_gardens'],
    minLevel: 60, maxLevel: 85, baseHp: 1400, baseAtk: 95, baseDef: 70, baseExp: 1520,
    speed: 28, aggroRange: 9, behavior: 'aggressive', size: 34, baseMAtk: 0,
    chargeAttack: true
  }
};

export const BOSS_TEMPLATES = {
  forest_guardian: {
    name: 'Guardiao da Floresta', icon: '🌳', color: '#1a5a0a', biome: 'forest',
    level: 15, hp: 800, atk: 25, def: 20, mAtk: 15, exp: 500,
    speed: 20, size: 36, abilities: ['slam', 'root', 'summon'],
    lootBonus: 3, respawnTime: 300
  },
  desert_pharaoh: {
    name: 'Farao Amaldicoado', icon: '👑', color: '#d4a050', biome: 'desert',
    level: 30, hp: 1500, atk: 40, def: 30, mAtk: 35, exp: 1200,
    speed: 30, size: 28, abilities: ['sandstorm', 'curse', 'summon_mummies'],
    lootBonus: 4, respawnTime: 600
  },
  mountain_titan: {
    name: 'Tita da Montanha', icon: '⛰️', color: '#5a5a5a', biome: 'mountains',
    level: 42, hp: 3000, atk: 55, def: 50, mAtk: 20, exp: 2500,
    speed: 15, size: 40, abilities: ['earthquake', 'boulder', 'stomp'],
    lootBonus: 5, respawnTime: 900
  },
  shadow_lord: {
    name: 'Senhor das Sombras', icon: '👿', color: '#1a0a2a', biome: 'darklands',
    level: 55, hp: 5000, atk: 70, def: 40, mAtk: 65, exp: 5000,
    speed: 35, size: 36, abilities: ['dark_nova', 'shadow_bolt', 'drain', 'summon_demons'],
    lootBonus: 6, respawnTime: 1800
  },
  // Epic biome bosses
  dragon_king: {
    name: 'Rei Dragao', icon: '🐉', color: '#6a0a8a', biome: 'dragon_valley',
    level: 85, hp: 8000, atk: 120, def: 80, mAtk: 100, exp: 15000,
    speed: 50, size: 44, abilities: ['fire_breath', 'wing_buffet', 'tail_sweep', 'dragon_rage'],
    lootBonus: 10, respawnTime: 3600
  },
  celestial_emperor: {
    name: 'Imperador Celestial', icon: '👑', color: '#ffd700', biome: 'celestial_kingdom',
    level: 95, hp: 10000, atk: 140, def: 100, mAtk: 130, exp: 25000,
    speed: 40, size: 40, abilities: ['divine_judgment', 'holy_nova', 'light_beam', 'angel_summon'],
    lootBonus: 12, respawnTime: 5400
  },
  void_emperor: {
    name: 'Imperador do Vazio', icon: '🌌', color: '#0a0520', biome: 'shadow_abyss',
    level: 115, hp: 15000, atk: 180, def: 120, mAtk: 200, exp: 50000,
    speed: 55, size: 48, abilities: ['void_tear', 'reality_collapse', 'darkmatter', 'shadow_army'],
    lootBonus: 15, respawnTime: 7200
  },
  chaos_hydra_king: {
    name: 'Hidra do Caos Ancestral', icon: '🐲', color: '#4a0820', biome: 'hanging_gardens',
    level: 90, hp: 12000, atk: 150, def: 90, mAtk: 110, exp: 20000,
    speed: 35, size: 50, abilities: ['multi_head_attack', 'acid_breath', 'regeneration', 'poison_cloud'],
    lootBonus: 12, respawnTime: 4500
  }
};

export function createMonster(familyKey, level, x, y) {
  const family = MONSTER_FAMILIES[familyKey];
  if (!family) return null;

  const lvl = level || randomInt(family.minLevel, family.maxLevel);
  const scale = 1 + (lvl - family.minLevel) * 0.15;

  // Speed increases with level (5% per level above minimum) — scales with player level progression
  const speedBonus = 1 + (lvl - family.minLevel) * 0.05;

  return {
    id: `mob_${familyKey}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
    familyKey,
    name: `${family.name} Nv.${lvl}`,
    level: lvl,
    x, y,
    hp: Math.floor(family.baseHp * scale * 2), // 2x HP
    maxHp: Math.floor(family.baseHp * scale * 2), // 2x HP
    atk: Math.floor(family.baseAtk * scale * 2), // 2x Attack
    def: Math.floor(family.baseDef * scale),
    mAtk: Math.floor((family.baseMAtk || 0) * scale * 2), // 2x Magic Attack
    exp: Math.floor(family.baseExp * scale),
    speed: family.speed * speedBonus, // Speed scales with level
    aggroRange: family.aggroRange * 32,
    behavior: family.behavior,
    isMagic: family.isMagic || false,
    size: family.size,
    icon: family.icon,
    color: family.color,
    // AI state
    state: 'idle',
    targetX: x, targetY: y,
    homeX: x, homeY: y,
    lastAttack: 0,
    attackCooldown: 1000,
    patrolTimer: 0,
    chaseTimer: 0,
    maxChaseDistance: family.aggroRange * 32 * 3,
    direction: 'down',
    animFrame: 0,
    animTimer: 0,
    hitFlash: 0,
    deathTimer: 0,
    alive: true
  };
}

export function createBoss(bossKey, x, y) {
  const boss = BOSS_TEMPLATES[bossKey];
  if (!boss) return null;

  // Speed scales with boss level (3% per level)
  const speedBonus = 1 + boss.level * 0.03;

  return {
    id: `boss_${bossKey}_${Date.now()}`,
    familyKey: bossKey,
    name: boss.name,
    level: boss.level,
    isBoss: true,
    x, y,
    hp: boss.hp * 2, // 2x HP
    maxHp: boss.hp * 2, // 2x HP
    atk: boss.atk * 2, // 2x Attack
    def: boss.def,
    mAtk: boss.mAtk * 2, // 2x Magic Attack
    exp: boss.exp,
    speed: boss.speed * speedBonus,
    aggroRange: 10 * 32,
    behavior: 'aggressive',
    abilities: boss.abilities,
    lootBonus: boss.lootBonus,
    size: boss.size,
    icon: boss.icon,
    color: boss.color,
    state: 'idle',
    targetX: x, targetY: y,
    homeX: x, homeY: y,
    lastAttack: 0,
    attackCooldown: 1500,
    patrolTimer: 0,
    chaseTimer: 0,
    maxChaseDistance: 15 * 32,
    direction: 'down',
    animFrame: 0,
    animTimer: 0,
    hitFlash: 0,
    deathTimer: 0,
    alive: true,
    phase: 1,
    phaseThresholds: [0.7, 0.4, 0.15]
  };
}
