// Game Constants
export const TILE_SIZE = 32;
export const CHUNK_SIZE = 16;
export const RENDER_DISTANCE = 3;
export const WORLD_WIDTH = 1000; // 4x larger (was 500)
export const WORLD_HEIGHT = 1000; // 4x larger (was 500)

export const PLAYER_SPEED = 120;
export const PLAYER_SPRINT_SPEED = 180;
export const PLAYER_SPEED_PER_LEVEL = 6; // Speed bonus per level (doubled for faster scaling)

export const DAY_LENGTH = 600;
export const SAVE_INTERVAL = 30000;

export const RARITIES = {
  common: { name: 'Comum', color: '#9ca3af', multiplier: 1.0 },
  uncommon: { name: 'Incomum', color: '#22c55e', multiplier: 1.3 },
  rare: { name: 'Raro', color: '#3b82f6', multiplier: 1.6 },
  epic: { name: 'Epico', color: '#a855f7', multiplier: 2.0 },
  legendary: { name: 'Lendario', color: '#f59e0b', multiplier: 2.5 },
  mythic: { name: 'Mitico', color: '#ef4444', multiplier: 3.2 }
};

export const RARITY_ORDER = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic'];

export const EQUIPMENT_SLOTS = [
  'helmet', 'armor', 'pants', 'boots', 'gloves',
  'ring1', 'ring2', 'necklace', 'weapon', 'offhand'
];

export const SLOT_NAMES = {
  helmet: 'Capacete',
  armor: 'Armadura',
  pants: 'Calcas',
  boots: 'Botas',
  gloves: 'Luvas',
  ring1: 'Anel 1',
  ring2: 'Anel 2',
  necklace: 'Colar',
  weapon: 'Arma',
  offhand: 'Escudo/Off-hand'
};

export const COMBAT_STYLES = {
  melee:        { name: 'Corpo a Corpo',   icon: '⚔️' },
  ranged:       { name: 'Longo Alcance',   icon: '🏹' },
  magic:        { name: 'Magia',           icon: '✨' },
  necromancer:  { name: 'Necromante',      icon: '💀' },
};

// 48 biomes total (original + 20 new epic biomes)
export const BIOMES = {
  // === STARTER BIOMES (0-30) ===
  town: {
    name: 'Cidade Inicial',
    spawnMonsters: false,
    minDist: 0,
    maxDist: 10,
    color: '#d4a574',
    hasDungeon: false,
    description: 'Uma cidade tranquila onde sua aventura comeca.',
    atmosphere: 'paz',
    ambientColor: '#f5deb3'
  },
  plains: {
    name: 'Planicies Douradas',
    spawnMonsters: true,
    minDist: 10,
    maxDist: 35,
    color: '#7ec850',
    hasDungeon: false,
    description: 'Campos dourados que se estendem ate o horizonte.',
    atmosphere: 'sereno',
    ambientColor: '#fff8dc',
    grassDensity: 0.8
  },
  forest: {
    name: 'Floresta Antiga',
    spawnMonsters: true,
    minDist: 20,
    maxDist: 50,
    color: '#2d7a1e',
    hasDungeon: true,
    dungeonFloors: 3,
    description: 'Arvores centenarias escondem segredos antigos.',
    atmosphere: 'misterioso',
    ambientColor: '#228b22',
    treeDensity: 0.9
  },
  hills: {
    name: 'Colinas Verdes',
    spawnMonsters: true,
    minDist: 30,
    maxDist: 60,
    color: '#8a9a5b',
    hasDungeon: false,
    description: 'Ondulacoes suaves cobertas de gramas.',
    atmosphere: 'calmo',
    ambientColor: '#9acd32'
  },

  // === INTERMEDIATE BIOMES (30-70) ===
  swamp: {
    name: 'Pantano Nevoento',
    spawnMonsters: true,
    minDist: 45,
    maxDist: 75,
    color: '#4a6e3a',
    hasDungeon: true,
    dungeonFloors: 4,
    description: 'Nevoa perpeteria cobre aguas negras.',
    atmosphere: 'sinistro',
    ambientColor: '#556b2f',
    fogDensity: 0.7
  },
  desert: {
    name: 'Deserto Escaldante',
    spawnMonsters: true,
    minDist: 55,
    maxDist: 85,
    color: '#e8d078',
    hasDungeon: true,
    dungeonFloors: 5,
    description: 'Areias infinitas sob um sol impiedoso.',
    atmosphere: 'arderite',
    ambientColor: '#f4a460',
    sandstormChance: 0.3
  },
  mountains: {
    name: 'Montanhas Nevadas',
    spawnMonsters: true,
    minDist: 65,
    maxDist: 100,
    color: '#7a8a8a',
    hasDungeon: true,
    dungeonFloors: 5,
    description: 'Picos gelados tocam as nuvens.',
    atmosphere: 'gelado',
    ambientColor: '#b0c4de',
    snowDensity: 0.8
  },
  darklands: {
    name: 'Terras Sombrias',
    spawnMonsters: true,
    minDist: 90,
    maxDist: 130,
    color: '#3a1040',
    hasDungeon: true,
    dungeonFloors: 6,
    description: 'Escuridao eterna reina nestas terras.',
    atmosphere: 'ominoso',
    ambientColor: '#1a0a2a'
  },
  taiga: {
    name: 'Taiga Congelada',
    spawnMonsters: true,
    minDist: 25,
    maxDist: 55,
    color: '#5a7a6a',
    hasDungeon: true,
    dungeonFloors: 3,
    description: 'Coniferas sobraneve criam um silencio magico.',
    atmosphere: 'frio',
    ambientColor: '#e0ffff'
  },
  savanna: {
    name: 'Savana Dourada',
    spawnMonsters: true,
    minDist: 40,
    maxDist: 70,
    color: '#c4a050',
    hasDungeon: true,
    dungeonFloors: 3,
    description: 'Gramas altas e acacias se estendem ao longe.',
    atmosphere: 'quente',
    ambientColor: '#ffa500'
  },
  jungle: {
    name: 'Selva Densa',
    spawnMonsters: true,
    minDist: 50,
    maxDist: 85,
    color: '#1a5a2a',
    hasDungeon: true,
    dungeonFloors: 4,
    description: 'Vegetacao densa esconde Civilizacoes perdidas.',
    atmosphere: 'umido',
    ambientColor: '#006400',
    rainfallRate: 0.5
  },
  volcanic: {
    name: 'Terras Vulcanicas',
    spawnMonsters: true,
    minDist: 75,
    maxDist: 110,
    color: '#8a3a1a',
    hasDungeon: true,
    dungeonFloors: 5,
    description: 'Lava escorre por crateras ativas.',
    atmosphere: 'incandescente',
    ambientColor: '#ff4500',
    lavaRivers: true
  },
  tundra: {
    name: 'Tundra Artica',
    spawnMonsters: true,
    minDist: 60,
    maxDist: 95,
    color: '#c8d8e8',
    hasDungeon: true,
    dungeonFloors: 4,
    description: 'Gelo perpeto cobre tudo em branco silencio.',
    atmosphere: 'polar',
    ambientColor: '#f0f8ff',
    blizzardChance: 0.4
  },
  canyon: {
    name: 'Canyon Vermelho',
    spawnMonsters: true,
    minDist: 70,
    maxDist: 105,
    color: '#b8784a',
    hasDungeon: true,
    dungeonFloors: 4,
    description: 'Paredes de arenito milenar se erguem.',
    atmosphere: 'eroso',
    ambientColor: '#cd5c5c'
  },
  enchanted: {
    name: 'Floresta Encantada',
    spawnMonsters: true,
    minDist: 80,
    maxDist: 120,
    color: '#6a4aaa',
    hasDungeon: true,
    dungeonFloors: 5,
    description: 'Magia flutua entre arvores luminosas.',
    atmosphere: 'magico',
    ambientColor: '#9370db',
  magicalParticles: true
  },
  wasteland: {
    name: 'Ermo Devastado',
    spawnMonsters: true,
    minDist: 85,
    maxDist: 125,
    color: '#5a5040',
    hasDungeon: true,
    dungeonFloors: 4,
    description: 'Restos de uma guerra antiga.',
    atmosphere: 'desolado',
    ambientColor: '#696969'
  },
  crystal: {
    name: 'Campos de Cristal',
    spawnMonsters: true,
    minDist: 95,
    maxDist: 135,
    color: '#4ac8d8',
    hasDungeon: true,
    dungeonFloors: 5,
    description: 'Cristais gigantes refletem luz arco-iris.',
    atmosphere: 'prismatico',
    ambientColor: '#00ced1',
    crystalPillars: true
  },
  underworld: {
    name: 'Submundo Profundo',
    spawnMonsters: true,
    minDist: 110,
    maxDist: 150,
    color: '#8a1a1a',
    hasDungeon: true,
    dungeonFloors: 6,
    description: 'Camadas de rocha escondem horrores.',
    atmosphere: 'infernal',
    ambientColor: '#8b0000'
  },

  // === 20 NEW EPIC BIOMES ===

  // 1. Arquipelago Tropical
  tropical_archipelago: {
    name: 'Arquipelago Tropical',
    spawnMonsters: true,
    minDist: 115,
    maxDist: 155,
    color: '#00b4d8',
    hasDungeon: true,
    dungeonFloors: 5,
    levelRange: [45, 65],
    description: 'Ilhas paradisiacas cercadas por aguas turquesa.',
    atmosphere: 'tropical',
    ambientColor: '#40e0d0',
    waterColor: '#00ced1',
    islandDensity: 0.6,
    palmTrees: true,
    coralReefs: true,
    shipwrecks: true
  },

  // 2. Pantano Corrompido
  corrupted_swamp: {
    name: 'Pantano Corrompido',
    spawnMonsters: true,
    minDist: 105,
    maxDist: 145,
    color: '#2d5a3d',
    hasDungeon: true,
    dungeonFloors: 6,
    levelRange: [40, 60],
    description: 'Uma corrupcao se espalha pela agua e ar.',
    atmosphere: 'toxico',
    ambientColor: '#006400',
    poisonFog: true,
    mutatedPlants: true,
    toxicPools: 0.4
  },

  // 3. Floresta Cristalina
  crystal_forest: {
    name: 'Floresta Cristalina',
    spawnMonsters: true,
    minDist: 130,
    maxDist: 170,
    color: '#a8dadc',
    hasDungeon: true,
    dungeonFloors: 6,
    levelRange: [55, 75],
    description: 'Arvores de cristal cantam com o vento.',
    atmosphere: 'harmonico',
    ambientColor: '#e0ffff',
    crystalTrees: true,
    lightBeams: true,
    resonanceZones: 0.3
  },

  // 4. Reino Vulcanico
  volcanic_kingdom: {
    name: 'Reino Vulcanico',
    spawnMonsters: true,
    minDist: 140,
    maxDist: 180,
    color: '#6b2d0b',
    hasDungeon: true,
    dungeonFloors: 7,
    levelRange: [60, 80],
    description: 'Fortalezas de obsidiana erguidas em vulcoes.',
    atmosphere: 'infernal',
    ambientColor: '#ff4500',
    lavaLakes: true,
    ashStorms: 0.5,
    fireGeysers: true
  },

  // 5. Planicies Congeladas
  frozen_plains: {
    name: 'Planicies Congeladas',
    spawnMonsters: true,
    minDist: 120,
    maxDist: 165,
    color: '#e0f7fa',
    hasDungeon: true,
    dungeonFloors: 5,
    levelRange: [50, 70],
    description: 'Gelo eterno cobre planicies ancestrais.',
    atmosphere: 'glacial',
    ambientColor: '#f0f8ff',
    iceFormations: true,
    blizzardZones: 0.6,
    frozenRivers: true
  },

  // 6. Selva Ancestral
  ancestral_jungle: {
    name: 'Selva Ancestral',
    spawnMonsters: true,
    minDist: 135,
    maxDist: 175,
    color: '#1a4a2d',
    hasDungeon: true,
    dungeonFloors: 6,
    levelRange: [58, 78],
    description: 'Ruinas de uma Civilizacao perdida na selva.',
    atmosphere: ' ancestral',
    ambientColor: '#006400',
    templeRuins: true,
    giantTrees: true,
    ancientStatues: 0.4
  },

  // 7. Deserto de Obsidiana
  obsidian_desert: {
    name: 'Deserto de Obsidiana',
    spawnMonsters: true,
    minDist: 150,
    maxDist: 190,
    color: '#1a1a2e',
    hasDungeon: true,
    dungeonFloors: 7,
    levelRange: [65, 85],
    description: 'Areia negra de vulcoes extintos milenares.',
    atmosphere: 'noturno',
    ambientColor: '#191970',
    obsidianFormations: true,
    sandstorms: 0.7,
    crystalCaves: 0.3
  },

  // 8. Vale dos Dragoes
  dragon_valley: {
    name: 'Vale dos Dragoes',
    spawnMonsters: true,
    minDist: 160,
    maxDist: 200,
    color: '#4a1a6b',
    hasDungeon: true,
    dungeonFloors: 8,
    levelRange: [70, 90],
    description: 'Onde dragoes fazem seus ninhos ancestrais.',
    atmosphere: 'draconico',
    ambientColor: '#800080',
    dragonNests: true,
    flameVents: true,
    ancientBones: 0.5
  },

  // 9. Reino Celestial
  celestial_kingdom: {
    name: 'Reino Celestial',
    spawnMonsters: true,
    minDist: 180,
    maxDist: 220,
    color: '#e8d5b7',
    hasDungeon: true,
    dungeonFloors: 8,
    levelRange: [80, 100],
    description: 'Ilhas flutuantes nas nuvens celestes.',
    atmosphere: 'divino',
    ambientColor: '#fff8dc',
    floatingIslands: true,
    cloudWalkways: true,
    angelicRuins: 0.4
  },

  // 10. Abismo Sombrio
  shadow_abyss: {
    name: 'Abismo Sombrio',
    spawnMonsters: true,
    minDist: 200,
    maxDist: 250,
    color: '#0a0a1a',
    hasDungeon: true,
    dungeonFloors: 10,
    levelRange: [90, 120],
    description: 'O vazio entre mundos, onde a luz nao alcanca.',
    atmosphere: 'nulo',
    ambientColor: '#000000',
    voidPockets: true,
    shadowBeings: 0.8,
    realityRifts: true
  },

  // 11. Floresta de Cogumelos
  mushroom_forest: {
    name: 'Floresta de Cogumelos',
    spawnMonsters: true,
    minDist: 95,
    maxDist: 135,
    color: '#9b59b6',
    hasDungeon: true,
    dungeonFloors: 5,
    levelRange: [42, 62],
    description: 'Cogumelos gigantes criam um mundo bio-luminescente.',
    atmosphere: 'psicodelico',
    ambientColor: '#da70d6',
    giantMushrooms: true,
    sporeClouds: 0.6,
    bioluminescence: true
  },

  // 12. Oceano de Nuvens
  cloud_ocean: {
    name: 'Oceano de Nuvens',
    spawnMonsters: true,
    minDist: 145,
    maxDist: 185,
    color: '#ffc0cb',
    hasDungeon: true,
    dungeonFloors: 6,
    levelRange: [62, 82],
    description: 'Um mar de nuvens onde naves navegam.',
    atmosphere: 'aereo',
    ambientColor: '#ffb6c1',
    cloudSeas: true,
    skyIslands: 0.5,
    windCurrents: true
  },

  // 13. Cavernas Bioluminescentes
  bioluminescent_caves: {
    name: 'Cavernas Bioluminescentes',
    spawnMonsters: true,
    minDist: 110,
    maxDist: 150,
    color: '#00ff7f',
    hasDungeon: true,
    dungeonFloors: 6,
    levelRange: [48, 68],
    description: 'Cavernas subterraneas que brilham no escuro.',
    atmosphere: 'fosforescente',
    ambientColor: '#00fa9a',
    glowingStalactites: true,
    luminescentPools: 0.7,
    crystalFormations: true
  },

  // 14. Piralidos Dourados
  golden_pyramids: {
    name: 'Piramides Douradas',
    spawnMonsters: true,
    minDist: 155,
    maxDist: 195,
    color: '#ffd700',
    hasDungeon: true,
    dungeonFloors: 7,
    levelRange: [67, 87],
    description: 'Ruinas douradas de uma Civilizacao esquecida.',
    atmosphere: 'regal',
    ambientColor: '#ffec8b',
    goldenStatues: true,
    ancientTraps: 0.6,
    hiddenTombs: true
  },

  // 15. Floresta de Araucarias
  araucaria_forest: {
    name: 'Floresta de Araucarias',
    spawnMonsters: true,
    minDist: 85,
    maxDist: 120,
    color: '#2e8b57',
    hasDungeon: true,
    dungeonFloors: 4,
    levelRange: [35, 55],
    description: 'Arvores prehistoricas cobrem montanhas.',
    atmosphere: 'antigo',
    ambientColor: '#3cb371',
    ancientPines: true,
    rockFormations: 0.5,
    mistyValleys: true
  },

  // 16. Mar de Lava
  lava_sea: {
    name: 'Mar de Lava',
    spawnMonsters: true,
    minDist: 170,
    maxDist: 210,
    color: '#ff4500',
    hasDungeon: true,
    dungeonFloors: 8,
    levelRange: [72, 92],
    description: 'Um oceano de magma e ilhas de rocha negra.',
    atmosphere: 'incandescente',
    ambientColor: '#ff6347',
    lavaWaves: true,
    fireElementals: 0.7,
    obsidianShores: true
  },

  // 17. Campos de Aurora
  aurora_fields: {
    name: 'Campos de Aurora',
    spawnMonsters: true,
    minDist: 165,
    maxDist: 205,
    color: '#00ffff',
    hasDungeon: true,
    dungeonFloors: 6,
    levelRange: [68, 88],
    description: 'Campos sob luzes de aurora eterna.',
    atmosphere: 'espectral',
    ambientColor: '#00ffff',
    auroraSky: true,
    iceFlowers: 0.5,
    spiritLights: true
  },

  // 18. Ruinas Submersas
  sunken_ruins: {
    name: 'Ruinas Submersas',
    spawnMonsters: true,
    minDist: 125,
    maxDist: 165,
    color: '#4169e1',
    hasDungeon: true,
    dungeonFloors: 6,
    levelRange: [52, 72],
    description: 'Uma cidade antiga agora sob as ondas.',
    atmosphere: 'aquatico',
    ambientColor: '#4682b4',
    underwaterTowers: true,
    coralPalaces: 0.6,
    sunkenTreasures: true
  },

  // 19. Deserto de Ossos
  bone_desert: {
    name: 'Deserto de Ossos',
    spawnMonsters: true,
    minDist: 175,
    maxDist: 215,
    color: '#f5f5dc',
    hasDungeon: true,
    dungeonFloors: 7,
    levelRange: [74, 94],
    description: 'Ossos de criaturas gigantescas formam dunas.',
    atmosphere: 'morto',
    ambientColor: '#faebd7',
    boneStructures: true,
    skeletonRuins: 0.5,
    ancientGraveyards: true
  },

  // 20. Jardins Suspensos
  hanging_gardens: {
    name: 'Jardins Suspensos',
    spawnMonsters: true,
    minDist: 185,
    maxDist: 225,
    color: '#98fb98',
    hasDungeon: true,
    dungeonFloors: 7,
    levelRange: [76, 96],
    description: 'Jardins flutuantes de uma Civilizacao perdida.',
    atmosphere: 'etereo',
    ambientColor: '#adff2f',
    floatingGardens: true,
    vineBridges: 0.7,
    waterfallsToClouds: true
  },

  // 21. Campo Magnetico
  magnetic_fields: {
    name: 'Campos Magneticos',
    spawnMonsters: true,
    minDist: 195,
    maxDist: 235,
    color: '#708090',
    hasDungeon: true,
    dungeonFloors: 7,
    levelRange: [78, 98],
    description: 'Correntes magneticas distorcem a realidade.',
    atmosphere: 'distorcido',
    ambientColor: '#778899',
    magneticAnomalies: true,
    floatingRocks: 0.8,
    lightningStorms: true
  },

  // 22. Floresta de Gelo
  ice_forest: {
    name: 'Floresta de Gelo',
    spawnMonsters: true,
    minDist: 105,
    maxDist: 145,
    color: '#b0e0e6',
    hasDungeon: true,
    dungeonFloors: 5,
    levelRange: [44, 64],
    description: 'Arvores congeladas em cristais de gelo.',
    atmosphere: 'congelado',
    ambientColor: '#add8e6',
    iceTrees: true,
    snowCrystals: 0.7,
    frozenLakes: true
  },

  // 23. Planicie Astral
  astral_plains: {
    name: 'Planicie Astral',
    spawnMonsters: true,
    minDist: 205,
    maxDist: 245,
    color: '#e6e6fa',
    hasDungeon: true,
    dungeonFloors: 9,
    levelRange: [82, 102],
    description: 'Uma dimensao entre o fisico e o espiritual.',
    atmosphere: 'transcendente',
    ambientColor: '#d8bfd8',
    starlitGround: true,
    dimensionRifts: 0.4,
    spiritRealm: true
  },

  // 24. Vulcao de Cristal
  crystal_volcano: {
    name: 'Vulcao de Cristal',
    spawnMonsters: true,
    minDist: 140,
    maxDist: 180,
    color: '#ff1493',
    hasDungeon: true,
    dungeonFloors: 6,
    levelRange: [57, 77],
    description: 'Um vulcao que erupe cristais em vez de lava.',
    atmosphere: 'prismatico',
    ambientColor: '#ff69b4',
    crystalEruptions: true,
    gemRivers: 0.6,
    prismaticCraters: true
  },

  // 25. Pantano de Sangue
  blood_swamp: {
    name: 'Pantano de Sangue',
    spawnMonsters: true,
    minDist: 150,
    maxDist: 190,
    color: '#8b0000',
    hasDungeon: true,
    dungeonFloors: 7,
    levelRange: [63, 83],
    description: 'Aguas vermelhas escondem horrores.',
    atmosphere: 'macabro',
    ambientColor: '#b22222',
    bloodPools: true,
    vampricFlora: 0.5,
    cursedTrees: true
  },

  // 26. Deserto de Sal
  salt_desert: {
    name: 'Deserto de Sal',
    spawnMonsters: true,
    minDist: 115,
    maxDist: 155,
    color: '#fffafa',
    hasDungeon: true,
    dungeonFloors: 5,
    levelRange: [46, 66],
    description: 'Planicies brancas de sal cristalizado.',
    atmosphere: 'esteril',
    ambientColor: '#f5f5f5',
    saltPillars: true,
    cristalLakes: 0.4,
    mirages: true
  },

  // 27. Floresta Fantasma
  ghost_forest: {
    name: 'Floresta Fantasma',
    spawnMonsters: true,
    minDist: 160,
    maxDist: 200,
    color: '#c0c0c0',
    hasDungeon: true,
    dungeonFloors: 7,
    levelRange: [66, 86],
    description: 'Arvores espectrais ecoam sussurros.',
    atmosphere: 'espectral',
    ambientColor: '#d3d3d3',
    ghostTrees: true,
    spiritWisps: 0.7,
    hauntedRuins: true
  },

  // 28. Jardim das Tempestades
  storm_garden: {
    name: 'Jardim das Tempestades',
    spawnMonsters: true,
    minDist: 170,
    maxDist: 210,
    color: '#4b0082',
    hasDungeon: true,
    dungeonFloors: 7,
    levelRange: [69, 89],
    description: 'Tempestades eternas nutrem plantas eletricas.',
    atmosphere: 'eletrico',
    ambientColor: '#800080',
    stormClouds: true,
    lightningFlowers: 0.6,
    thunderTrees: true
  },

  // === 15 BIOMAS FINAIS (aneis 8 e 9 — dist 1760+) ===

  // 29. Atlantida
  atlantis: {
    name: 'Atlantida',
    spawnMonsters: true,
    minDist: 220,
    maxDist: 260,
    color: '#0ea5e9',
    hasDungeon: true,
    dungeonFloors: 10,
    levelRange: [95, 120],
    description: 'A lendaria cidade perdida sob as aguas.',
    atmosphere: 'aquatico',
    ambientColor: '#0284c7'
  },

  // 30. Fortaleza dos Ceus
  sky_fortress: {
    name: 'Fortaleza dos Ceus',
    spawnMonsters: true,
    minDist: 225,
    maxDist: 265,
    color: '#c0c0c0',
    hasDungeon: true,
    dungeonFloors: 10,
    levelRange: [96, 122],
    description: 'Uma fortaleza flutuante entre as nuvens.',
    atmosphere: 'celestial',
    ambientColor: '#e5e7eb'
  },

  // 31. Prados de Aurora
  aurora_meadows: {
    name: 'Prados de Aurora',
    spawnMonsters: true,
    minDist: 215,
    maxDist: 255,
    color: '#34d399',
    hasDungeon: true,
    dungeonFloors: 9,
    levelRange: [92, 115],
    description: 'Prados cobertos por auroras eternas.',
    atmosphere: 'espectral',
    ambientColor: '#6ee7b7'
  },

  // 32. Titan de Cristal
  crystal_titan: {
    name: 'Titan de Cristal',
    spawnMonsters: true,
    minDist: 230,
    maxDist: 270,
    color: '#a78bfa',
    hasDungeon: true,
    dungeonFloors: 11,
    levelRange: [100, 130],
    description: 'Um continente formado por um cristal colossal.',
    atmosphere: 'prismatico',
    ambientColor: '#8b5cf6'
  },

  // 33. Oceano Congelado
  frozen_ocean: {
    name: 'Oceano Congelado',
    spawnMonsters: true,
    minDist: 220,
    maxDist: 260,
    color: '#bae6fd',
    hasDungeon: true,
    dungeonFloors: 9,
    levelRange: [93, 118],
    description: 'Um mar completamente congelado e sem vida.',
    atmosphere: 'polar',
    ambientColor: '#e0f2fe'
  },

  // 34. Mares de Lava
  lava_seas: {
    name: 'Mares de Lava',
    spawnMonsters: true,
    minDist: 235,
    maxDist: 275,
    color: '#dc2626',
    hasDungeon: true,
    dungeonFloors: 10,
    levelRange: [97, 125],
    description: 'Oceanos de magma incandescente.',
    atmosphere: 'infernal',
    ambientColor: '#ef4444'
  },

  // 35. Ruinas Antigas
  ancient_ruins: {
    name: 'Ruinas Antigas',
    spawnMonsters: true,
    minDist: 228,
    maxDist: 268,
    color: '#92400e',
    hasDungeon: true,
    dungeonFloors: 10,
    levelRange: [95, 120],
    description: 'Ruinas de uma civilizacao anterior a historia.',
    atmosphere: 'ancestral',
    ambientColor: '#b45309'
  },

  // 36. Pico do Dragao
  dragon_peak: {
    name: 'Pico do Dragao',
    spawnMonsters: true,
    minDist: 232,
    maxDist: 272,
    color: '#7c3aed',
    hasDungeon: true,
    dungeonFloors: 11,
    levelRange: [98, 128],
    description: 'O pico mais alto do mundo, lar dos dragoes ancioes.',
    atmosphere: 'draconico',
    ambientColor: '#6d28d9'
  },

  // 37. Mar Celestial
  celestial_sea: {
    name: 'Mar Celestial',
    spawnMonsters: true,
    minDist: 218,
    maxDist: 258,
    color: '#fde68a',
    hasDungeon: true,
    dungeonFloors: 9,
    levelRange: [90, 115],
    description: 'Um oceano que reflete as estrelas do ceu.',
    atmosphere: 'divino',
    ambientColor: '#fef3c7'
  },

  // 38. Catedral das Sombras
  shadow_cathedral: {
    name: 'Catedral das Sombras',
    spawnMonsters: true,
    minDist: 240,
    maxDist: 290,
    color: '#1e1b4b',
    hasDungeon: true,
    dungeonFloors: 12,
    levelRange: [105, 140],
    description: 'Uma catedral negra erguida por forcas das trevas.',
    atmosphere: 'nulo',
    ambientColor: '#0f0a2a'
  },

  // 39. Lagos de Espelho
  mirror_lakes: {
    name: 'Lagos de Espelho',
    spawnMonsters: true,
    minDist: 245,
    maxDist: 285,
    color: '#67e8f9',
    hasDungeon: true,
    dungeonFloors: 10,
    levelRange: [100, 130],
    description: 'Lagos que refletem outros mundos.',
    atmosphere: 'mistico',
    ambientColor: '#a5f3fc'
  },

  // 40. Planicies do Trovao
  thunder_plains: {
    name: 'Planicies do Trovao',
    spawnMonsters: true,
    minDist: 238,
    maxDist: 278,
    color: '#818cf8',
    hasDungeon: true,
    dungeonFloors: 10,
    levelRange: [98, 126],
    description: 'Planicies onde raios caem constantemente.',
    atmosphere: 'eletrico',
    ambientColor: '#6366f1'
  },

  // 41. Bosque Oco
  hollow_woods: {
    name: 'Bosque Oco',
    spawnMonsters: true,
    minDist: 235,
    maxDist: 275,
    color: '#84cc16',
    hasDungeon: true,
    dungeonFloors: 9,
    levelRange: [95, 122],
    description: 'Arvores ocas que guardam segredos milenares.',
    atmosphere: 'misterioso',
    ambientColor: '#a3e635'
  },

  // 42. Canyon de Obsidiana
  obsidian_canyon: {
    name: 'Canyon de Obsidiana',
    spawnMonsters: true,
    minDist: 242,
    maxDist: 282,
    color: '#374151',
    hasDungeon: true,
    dungeonFloors: 10,
    levelRange: [100, 130],
    description: 'Um canyon formado de obsidiana pura.',
    atmosphere: 'noturno',
    ambientColor: '#1f2937'
  },

  // 43. Imperio Dourado
  golden_empire: {
    name: 'Imperio Dourado',
    spawnMonsters: true,
    minDist: 238,
    maxDist: 280,
    color: '#fbbf24',
    hasDungeon: true,
    dungeonFloors: 11,
    levelRange: [102, 135],
    description: 'Os restos de um imperio de ouro e gloria.',
    atmosphere: 'regal',
    ambientColor: '#f59e0b'
  },

  // === BIOMAS EXTRAS (usados pelo WorldGenerator nos aneis intermediarios) ===

  corrupted_swamp: {
    name: 'Pantano Corrompido',
    spawnMonsters: true,
    minDist: 130,
    maxDist: 170,
    color: '#4a2040',
    hasDungeon: true,
    dungeonFloors: 6,
    levelRange: [55, 75],
    description: 'Um pantano tomado por energia sombria.',
    atmosphere: 'sombrio',
    ambientColor: '#3d1a35'
  },

  crystal_forest: {
    name: 'Floresta Cristalina',
    spawnMonsters: true,
    minDist: 145,
    maxDist: 185,
    color: '#88ccff',
    hasDungeon: true,
    dungeonFloors: 6,
    levelRange: [58, 78],
    description: 'Arvores feitas de cristal que refletem a luz.',
    atmosphere: 'prismatico',
    ambientColor: '#aaddff'
  },

  volcanic_kingdom: {
    name: 'Reino Vulcanico',
    spawnMonsters: true,
    minDist: 160,
    maxDist: 200,
    color: '#cc4400',
    hasDungeon: true,
    dungeonFloors: 7,
    levelRange: [65, 88],
    description: 'Um reino construido sobre vulcoes ativos.',
    atmosphere: 'infernal',
    ambientColor: '#aa3300'
  },

  frozen_plains: {
    name: 'Planicies Congeladas',
    spawnMonsters: true,
    minDist: 135,
    maxDist: 175,
    color: '#cce8ff',
    hasDungeon: true,
    dungeonFloors: 6,
    levelRange: [56, 76],
    description: 'Vastas planicies cobertas de gelo eterno.',
    atmosphere: 'polar',
    ambientColor: '#ddf0ff'
  },

  ancestral_jungle: {
    name: 'Selva Ancestral',
    spawnMonsters: true,
    minDist: 150,
    maxDist: 190,
    color: '#2d6a3f',
    hasDungeon: true,
    dungeonFloors: 7,
    levelRange: [62, 82],
    description: 'Selva habitada por criaturas ancestrais.',
    atmosphere: 'primitivo',
    ambientColor: '#1a4a2a'
  },

  obsidian_desert: {
    name: 'Deserto de Obsidiana',
    spawnMonsters: true,
    minDist: 155,
    maxDist: 195,
    color: '#1a1a2e',
    hasDungeon: true,
    dungeonFloors: 7,
    levelRange: [64, 84],
    description: 'Um deserto de areia negra e obsidiana.',
    atmosphere: 'noturno',
    ambientColor: '#0d0d1a'
  },

  dragon_valley: {
    name: 'Vale dos Dragoes',
    spawnMonsters: true,
    minDist: 180,
    maxDist: 220,
    color: '#8b0000',
    hasDungeon: true,
    dungeonFloors: 8,
    levelRange: [75, 100],
    description: 'Um vale onde dragoes habitam livremente.',
    atmosphere: 'draconico',
    ambientColor: '#6b0000'
  },

  celestial_kingdom: {
    name: 'Reino Celestial',
    spawnMonsters: true,
    minDist: 185,
    maxDist: 225,
    color: '#ffe066',
    hasDungeon: true,
    dungeonFloors: 8,
    levelRange: [78, 105],
    description: 'Um reino abencoado pelos deuses celestes.',
    atmosphere: 'divino',
    ambientColor: '#ffdd44'
  },

  shadow_abyss: {
    name: 'Abismo Sombrio',
    spawnMonsters: true,
    minDist: 190,
    maxDist: 235,
    color: '#0a0010',
    hasDungeon: true,
    dungeonFloors: 9,
    levelRange: [82, 110],
    description: 'Um abismo sem fundo de trevas absolutas.',
    atmosphere: 'nulo',
    ambientColor: '#050008'
  },

  mushroom_forest: {
    name: 'Floresta de Cogumelos',
    spawnMonsters: true,
    minDist: 120,
    maxDist: 160,
    color: '#cc44cc',
    hasDungeon: true,
    dungeonFloors: 5,
    levelRange: [48, 68],
    description: 'Uma floresta de cogumelos gigantes bioluminescentes.',
    atmosphere: 'fungico',
    ambientColor: '#aa33aa'
  },

  bioluminescent_caves: {
    name: 'Cavernas Bioluminescentes',
    spawnMonsters: true,
    minDist: 125,
    maxDist: 165,
    color: '#00ccaa',
    hasDungeon: true,
    dungeonFloors: 6,
    levelRange: [50, 70],
    description: 'Cavernas iluminadas por organismos vivos.',
    atmosphere: 'mistico',
    ambientColor: '#00aa88'
  },

  aurora_fields: {
    name: 'Campos de Aurora',
    spawnMonsters: true,
    minDist: 140,
    maxDist: 180,
    color: '#44ffaa',
    hasDungeon: false,
    dungeonFloors: 0,
    levelRange: [55, 78],
    description: 'Campos banhados por auroras coloridas.',
    atmosphere: 'espectral',
    ambientColor: '#22ee88'
  },

  astral_plains: {
    name: 'Planicies Astrais',
    spawnMonsters: true,
    minDist: 175,
    maxDist: 215,
    color: '#7744ff',
    hasDungeon: true,
    dungeonFloors: 8,
    levelRange: [73, 98],
    description: 'Planicies que existem entre dimensoes.',
    atmosphere: 'astral',
    ambientColor: '#5522dd'
  },

  araucaria_forest: {
    name: 'Floresta de Araucarias',
    spawnMonsters: true,
    minDist: 110,
    maxDist: 150,
    color: '#228822',
    hasDungeon: false,
    dungeonFloors: 0,
    levelRange: [42, 62],
    description: 'Floresta de araucarias milenares.',
    atmosphere: 'natural',
    ambientColor: '#1a6611'
  },

  salt_desert: {
    name: 'Deserto de Sal',
    spawnMonsters: true,
    minDist: 115,
    maxDist: 155,
    color: '#f0f0e0',
    hasDungeon: false,
    dungeonFloors: 0,
    levelRange: [44, 64],
    description: 'Um vasto deserto branco de sal cristalizado.',
    atmosphere: 'arido',
    ambientColor: '#e8e8d8'
  },

  hanging_gardens: {
    name: 'Jardins Suspensos',
    spawnMonsters: true,
    minDist: 200,
    maxDist: 240,
    color: '#88ff44',
    hasDungeon: false,
    dungeonFloors: 0,
    levelRange: [85, 112],
    description: 'Jardins flutuantes de uma civilizacao perdida.',
    atmosphere: 'magico',
    ambientColor: '#66ee22'
  },

  sunken_ruins: {
    name: 'Ruinas Submersas',
    spawnMonsters: true,
    minDist: 210,
    maxDist: 250,
    color: '#446688',
    hasDungeon: true,
    dungeonFloors: 9,
    levelRange: [88, 115],
    description: 'Ruinas de uma cidade submergida.',
    atmosphere: 'aquatico',
    ambientColor: '#334466'
  },

  magnetic_fields: {
    name: 'Campos Magneticos',
    spawnMonsters: true,
    minDist: 165,
    maxDist: 205,
    color: '#4488cc',
    hasDungeon: false,
    dungeonFloors: 0,
    levelRange: [68, 92],
    description: 'Campos de energia magnetica que distorcem o espaco.',
    atmosphere: 'eletrico',
    ambientColor: '#3366aa'
  },

  ghost_forest: {
    name: 'Floresta Fantasma',
    spawnMonsters: true,
    minDist: 170,
    maxDist: 210,
    color: '#aaaacc',
    hasDungeon: true,
    dungeonFloors: 7,
    levelRange: [70, 95],
    description: 'Uma floresta habitada por espiritos do passado.',
    atmosphere: 'espectral',
    ambientColor: '#888899'
  },

  // Alias com typo (WorldRenderer usa este nome)
  auracaria_forest: {
    name: 'Floresta de Araucarias',
    spawnMonsters: true,
    minDist: 110,
    maxDist: 150,
    color: '#228822',
    hasDungeon: false,
    dungeonFloors: 0,
    levelRange: [42, 62],
    description: 'Floresta de araucarias milenares.',
    atmosphere: 'natural',
    ambientColor: '#1a6611'
  },

  coral_archipelago: {
    name: 'Arquipelago de Coral',
    spawnMonsters: true,
    minDist: 145,
    maxDist: 185,
    color: '#ff8855',
    hasDungeon: false,
    dungeonFloors: 0,
    levelRange: [57, 77],
    description: 'Ilhas de recife de coral no oceano.',
    atmosphere: 'tropical',
    ambientColor: '#ff7744'
  },

  // Biomas extras referenciados em outros sistemas
  cloud_ocean: {
    name: 'Oceano de Nuvens',
    spawnMonsters: true,
    minDist: 200,
    maxDist: 245,
    color: '#e0e8ff',
    hasDungeon: false,
    dungeonFloors: 0,
    levelRange: [85, 110],
    description: 'Um oceano de nuvens acima das montanhas.',
    atmosphere: 'celestial',
    ambientColor: '#c8d8ff'
  },

  golden_pyramids: {
    name: 'Piramides Douradas',
    spawnMonsters: true,
    minDist: 205,
    maxDist: 248,
    color: '#ddaa22',
    hasDungeon: true,
    dungeonFloors: 9,
    levelRange: [87, 115],
    description: 'Piramides douradas de uma civilizacao antiga.',
    atmosphere: 'ancestral',
    ambientColor: '#cc9911'
  },

  lava_sea: {
    name: 'Mar de Lava',
    spawnMonsters: true,
    minDist: 212,
    maxDist: 255,
    color: '#ff4400',
    hasDungeon: true,
    dungeonFloors: 10,
    levelRange: [90, 118],
    description: 'Um mar de lava borbulhante.',
    atmosphere: 'infernal',
    ambientColor: '#ee3300'
  },

  bone_desert: {
    name: 'Deserto dos Ossos',
    spawnMonsters: true,
    minDist: 218,
    maxDist: 260,
    color: '#d4c5a0',
    hasDungeon: true,
    dungeonFloors: 8,
    levelRange: [88, 115],
    description: 'Um deserto coberto de ossadas de criaturas gigantes.',
    atmosphere: 'mortifero',
    ambientColor: '#c4b590'
  },

  blood_swamp: {
    name: 'Pantano de Sangue',
    spawnMonsters: true,
    minDist: 222,
    maxDist: 265,
    color: '#8b0000',
    hasDungeon: true,
    dungeonFloors: 9,
    levelRange: [92, 120],
    description: 'Um pantano cujas aguas sao vermelhas como sangue.',
    atmosphere: 'sombrio',
    ambientColor: '#6b0000'
  },

  storm_ocean: {
    name: 'Oceano das Tempestades',
    spawnMonsters: true,
    minDist: 230,
    maxDist: 275,
    color: '#224488',
    hasDungeon: false,
    dungeonFloors: 0,
    levelRange: [95, 125],
    description: 'Um oceano varrido por tempestades eternas.',
    atmosphere: 'eletrico',
    ambientColor: '#113366'
  }
};

// Dungeon biome variants
export const DUNGEON_BIOMES = {
  forest: { name: 'Catacumbas da Floresta', color: '#1a3a0a', levelBonus: 5, floors: 3 },
  swamp: { name: 'Profundezas do Pantano', color: '#2a4a1a', levelBonus: 8, floors: 4 },
  desert: { name: 'Tumbas Antigas', color: '#8a6a30', levelBonus: 10, floors: 5 },
  mountains: { name: 'Coracao da Montanha', color: '#4a4a4a', levelBonus: 12, floors: 5 },
  darklands: { name: 'Abismo Interior', color: '#1a0a2a', levelBonus: 15, floors: 6 },
  taiga: { name: 'Cavernas de Gelo', color: '#3a5a5a', levelBonus: 7, floors: 3 },
  savanna: { name: 'Tumbas da Savana', color: '#8a6a20', levelBonus: 9, floors: 3 },
  jungle: { name: 'Ruinas Perdidas', color: '#0a3a0a', levelBonus: 10, floors: 4 },
  volcanic: { name: 'Nucleo de Magma', color: '#6a1a0a', levelBonus: 14, floors: 5 },
  tundra: { name: 'Geladeira Eterna', color: '#a0c8d8', levelBonus: 12, floors: 4 },
  canyon: { name: 'Cavernas do Canyon', color: '#6a4a2a', levelBonus: 12, floors: 4 },
  enchanted: { name: 'Santuario Arcano', color: '#3a2a6a', levelBonus: 16, floors: 5 },
  wasteland: { name: 'Bunker Antigo', color: '#3a3030', levelBonus: 14, floors: 4 },
  crystal: { name: 'Geodos de Cristal', color: '#2a6a8a', levelBonus: 18, floors: 5 },
  underworld: { name: 'Inferno Profundo', color: '#6a0a0a', levelBonus: 20, floors: 6 },

  // Epic biome dungeons
  tropical_archipelago: { name: 'Cavernas de Coral', color: '#006994', levelBonus: 22, floors: 5 },
  corrupted_swamp: { name: 'Cameras da Corrupcao', color: '#1a2a1a', levelBonus: 20, floors: 6 },
  crystal_forest: { name: 'Mina de Cristal', color: '#5a8a8a', levelBonus: 25, floors: 6 },
  volcanic_kingdom: { name: 'Trono de Lava', color: '#4a1a0a', levelBonus: 28, floors: 7 },
  frozen_plains: { name: 'Cavernas de Gelo Profundo', color: '#a0c8d8', levelBonus: 24, floors: 5 },
  ancestral_jungle: { name: 'Templos Perdidos', color: '#0a2a1a', levelBonus: 26, floors: 6 },
  obsidian_desert: { name: 'Tuneis de Obsidiana', color: '#0a0a1a', levelBonus: 30, floors: 7 },
  dragon_valley: { name: 'Ninho do Dragao', color: '#2a0a4a', levelBonus: 32, floors: 8 },
  celestial_kingdom: { name: 'Torre Celestial', color: '#c8b498', levelBonus: 35, floors: 8 },
  shadow_abyss: { name: 'Vazio Final', color: '#05050a', levelBonus: 40, floors: 10 },
  mushroom_forest: { name: 'Esporos Profundos', color: '#5a2a6a', levelBonus: 22, floors: 5 },
  cloud_ocean: { name: 'Fortaleza Celeste', color: '#c89090', levelBonus: 30, floors: 6 },
  bioluminescent_caves: { name: 'Profundezas Luminosas', color: '#008040', levelBonus: 24, floors: 6 },
  golden_pyramids: { name: 'Camara do Fara', color: '#8a7a20', levelBonus: 28, floors: 7 },
  araucaria_forest: { name: 'Ruinas Prehistoricas', color: '#1a4a2a', levelBonus: 18, floors: 4 },
  lava_sea: { name: 'Fornalha Infernal', color: '#802010', levelBonus: 34, floors: 8 },
  aurora_fields: { name: 'Palacio de Luz', color: '#4080a0', levelBonus: 32, floors: 6 },
  sunken_ruins: { name: 'Atlantida Submersa', color: '#204080', levelBonus: 26, floors: 6 },
  bone_desert: { name: 'Necropole de Ossos', color: '#8a8a70', levelBonus: 30, floors: 7 },
  hanging_gardens: { name: 'Jardins Celestiais', color: '#408020', levelBonus: 32, floors: 7 },
  magnetic_fields: { name: 'Laboratorio Magnetico', color: '#505060', levelBonus: 34, floors: 7 },
  ice_forest: { name: 'Coracao Congelado', color: '#6090b0', levelBonus: 22, floors: 5 },
  astral_plains: { name: 'Portal Astral', color: '#9080a0', levelBonus: 38, floors: 9 },
  crystal_volcano: { name: 'Cratera Prismatica', color: '#803050', levelBonus: 28, floors: 6 },
  blood_swamp: { name: 'Santuario Sanguinario', color: '#401010', levelBonus: 30, floors: 7 },
  salt_desert: { name: 'Minas de Sal', color: '#909080', levelBonus: 24, floors: 5 },
  ghost_forest: { name: 'Cemiterio Espectral', color: '#707070', levelBonus: 32, floors: 7 },
  storm_garden: { name: 'Nucleo da Tempestade', color: '#302050', levelBonus: 34, floors: 7 }
};

export const BIOME_NAMES_ARRAY = Object.keys(BIOMES);

export const WEATHER_TYPES = ['clear', 'cloudy', 'rain', 'storm', 'fog', 'blizzard', 'sandstorm', 'blood_rain', 'aurora'];

export const PROFESSION_TYPES = {
  mining: { name: 'Mineracao', icon: '⛏️' },
  woodcutting: { name: 'Corte de Arvores', icon: '🪓' },
  fishing: { name: 'Pesca', icon: '🎣' },
  herbalism: { name: 'Herbalismo', icon: '🌿' },
  smithing: { name: 'Ferraria', icon: '🔨' },
  alchemy: { name: 'Alquimia', icon: '⚗️' }
};

// Biome ambient effects
export const BIOME_EFFECTS = {
  shadow_abyss: { effect: 'darkness', intensity: 0.9, damage: { type: 'void', perSecond: 2 } },
  volcanic_kingdom: { effect: 'heat', intensity: 0.7, damage: { type: 'fire', perSecond: 1 } },
  frozen_plains: { effect: 'cold', intensity: 0.8, slow: 0.3 },
  corrupted_swamp: { effect: 'poison', intensity: 0.6, damage: { type: 'poison', perSecond: 1.5 } },
  celestial_kingdom: { effect: 'holy', intensity: 0.5, heal: { perSecond: 1 } },
  blood_swamp: { effect: 'corruption', intensity: 0.7, lifesteal: 0.1 },
  aurora_fields: { effect: 'magic_boost', intensity: 0.4, magicDamage: 1.2 },
  magnetic_fields: { effect: 'disruption', intensity: 0.5, cooldownIncrease: 1.3 }
};
