// Mount System - 50+ Mounts across 4 categories
export const MOUNT_CATEGORIES = {
  terrestrial: { name: 'Terrestres', icon: '🐴', description: 'Montarias de terra para viagens rápidas' },
  aquatic: { name: 'Aquáticas', icon: '🐟', description: 'Criaturas aquáticas para navegação' },
  flying: { name: 'Voadoras', icon: '🦅', description: 'Montarias voadoras para superar obstáculos' },
  legendary: { name: 'Lendárias', icon: '⭐', description: 'Montarias lendárias com poderes únicos' }
};

export const MOUNTS = {
  // ============= TERRESTRIAN MOUNTS (15) =============
  brown_horse: {
    name: 'Cavalo Marrom',
    icon: '🐴',
    category: 'terrestrial',
    rarity: 'common',
    level: 5,
    speed: 1.5,
    acceleration: 1.2,
    passiveAbility: 'speed_boost_5',
    skins: ['brown', 'black', 'white'],
    obtainMethod: 'vendor',
    price: 500
  },
  war_horse: {
    name: 'Cavalo de Guerra',
    icon: '🐎',
    category: 'terrestrial',
    rarity: 'uncommon',
    level: 15,
    speed: 1.7,
    acceleration: 1.4,
    passiveAbility: 'speed_boost_10',
    skins: ['brown_armor', 'black_armor', 'white_armor'],
    obtainMethod: 'vendor',
    price: 2000
  },
  swift_steed: {
    name: 'Corcel Veloz',
    icon: '🦄',
    category: 'terrestrial',
    rarity: 'rare',
    level: 30,
    speed: 2.0,
    acceleration: 1.6,
    passiveAbility: 'speed_boost_15',
    skins: ['golden', 'silver', 'bronze'],
    obtainMethod: 'quest',
    questId: 'speed_demon'
  },
  forest_stag: {
    name: 'Cervo da Floresta',
    icon: '🦌',
    category: 'terrestrial',
    rarity: 'uncommon',
    level: 20,
    speed: 1.8,
    acceleration: 1.5,
    passiveAbility: 'forest_navigation',
    skins: ['brown', 'white'],
    obtainMethod: 'exploration',
    location: 'forest'
  },
  mountain_goat: {
    name: 'Cabra da Montanha',
    icon: '🐐',
    category: 'terrestrial',
    rarity: 'common',
    level: 10,
    speed: 1.6,
    acceleration: 1.8,
    passiveAbility: 'climbing',
    skins: ['brown', 'gray', 'white'],
    obtainMethod: 'exploration',
    location: 'mountains'
  },
  desert_camel: {
    name: 'Camelo do Deserto',
    icon: '🐪',
    category: 'terrestrial',
    rarity: 'uncommon',
    level: 25,
    speed: 1.4,
    acceleration: 1.2,
    passiveAbility: 'desert_survival',
    skins: ['brown', 'tan'],
    obtainMethod: 'vendor',
    price: 1500,
    location: 'desert'
  },
  battle_boar: {
    name: 'Javali de Batalha',
    icon: '🐗',
    category: 'terrestrial',
    rarity: 'rare',
    level: 35,
    speed: 1.9,
    acceleration: 1.7,
    passiveAbility: 'charge_attack',
    skins: ['brown', 'black', 'red'],
    obtainMethod: 'boss_drop',
    bossId: 'boar_king'
  },
  armored_bear: {
    name: 'Urso Blindado',
    icon: '🐻',
    category: 'terrestrial',
    rarity: 'epic',
    level: 50,
    speed: 1.6,
    acceleration: 1.3,
    passiveAbility: 'tank_boost',
    skins: ['brown', 'polar'],
    obtainMethod: 'boss_drop',
    bossId: 'bear_queen'
  },
  wolf_mount: {
    name: 'Lobo Montaria',
    icon: '🐺',
    category: 'terrestrial',
    rarity: 'uncommon',
    level: 18,
    speed: 2.2,
    acceleration: 2.0,
    passiveAbility: 'pack_hunting',
    skins: ['gray', 'black', 'white'],
    obtainMethod: 'achievement',
    achievementId: 'wolf_slayer'
  },
  elephant: {
    name: 'Elefante de Guerra',
    icon: '🐘',
    category: 'terrestrial',
    rarity: 'rare',
    level: 40,
    speed: 1.3,
    acceleration: 1.0,
    passiveAbility: 'stomp',
    skins: ['gray', 'brown'],
    obtainMethod: 'exploration',
    location: 'savanna'
  },
  rhino: {
    name: 'Rinoceronte Blindado',
    icon: '🦏',
    category: 'terrestrial',
    rarity: 'epic',
    level: 55,
    speed: 1.8,
    acceleration: 1.5,
    passiveAbility: 'horn_charge',
    skins: ['gray', 'black'],
    obtainMethod: 'boss_drop',
    bossId: 'rhino_lord'
  },
  skeletal_horse: {
    name: 'Cavalo Esqueleto',
    icon: '💀',
    category: 'terrestrial',
    rarity: 'rare',
    level: 45,
    speed: 2.0,
    acceleration: 1.6,
    passiveAbility: 'fear_aura',
    skins: ['skeletal'],
    obtainMethod: 'exploration',
    location: 'darklands'
  },
  nightmare: {
    name: 'Pesadelo',
    icon: '🔥',
    category: 'terrestrial',
    rarity: 'epic',
    level: 60,
    speed: 2.3,
    acceleration: 1.8,
    passiveAbility: 'fire_trail',
    skins: ['fire', 'shadow'],
    obtainMethod: 'boss_drop',
    bossId: 'demon_lord'
  },
  spider_mount: {
    name: 'Aranha Gigante',
    icon: '🕷️',
    category: 'terrestrial',
    rarity: 'rare',
    level: 38,
    speed: 2.1,
    acceleration: 1.9,
    passiveAbility: 'web_shot',
    skins: ['brown', 'black', 'purple'],
    obtainMethod: 'exploration',
    location: 'swamp'
  },
  centaur: {
    name: 'Centauro',
    icon: '🏹',
    category: 'terrestrial',
    rarity: 'legendary',
    level: 70,
    speed: 2.5,
    acceleration: 2.0,
    passiveAbility: 'archery_bonus',
    skins: ['brown', 'white', 'black'],
    obtainMethod: 'quest',
    questId: 'centaur_alliance'
  },

  // ============= AQUATIC MOUNTS (12) =============
  sea_horse: {
    name: 'Cavalo Marinho',
    icon: '🐴',
    category: 'aquatic',
    rarity: 'common',
    level: 10,
    speed: 1.8,
    acceleration: 1.5,
    passiveAbility: 'water_breathing',
    skins: ['blue', 'green', 'purple'],
    obtainMethod: 'vendor',
    price: 800
  },
  dolphin: {
    name: 'Golfinho',
    icon: '🐬',
    category: 'aquatic',
    rarity: 'uncommon',
    level: 20,
    speed: 2.2,
    acceleration: 1.8,
    passiveAbility: 'echolocation',
    skins: ['gray', 'pink'],
    obtainMethod: 'exploration',
    location: 'tropical_archipelago'
  },
  turtle: {
    name: 'Tartaruga Marinha',
    icon: '🐢',
    category: 'aquatic',
    rarity: 'common',
    level: 8,
    speed: 1.2,
    acceleration: 1.0,
    passiveAbility: 'shell_defense',
    skins: ['green', 'brown'],
    obtainMethod: 'vendor',
    price: 600
  },
  orca: {
    name: 'Orca',
    icon: '🐋',
    category: 'aquatic',
    rarity: 'rare',
    level: 35,
    speed: 2.5,
    acceleration: 2.0,
    passiveAbility: 'leap_attack',
    skins: ['black_white'],
    obtainMethod: 'boss_drop',
    bossId: 'sea_king'
  },
  kraken: {
    name: 'Kraken',
    icon: '🦑',
    category: 'aquatic',
    rarity: 'epic',
    level: 55,
    speed: 2.0,
    acceleration: 1.5,
    passiveAbility: 'tentacle_grab',
    skins: ['red', 'purple'],
    obtainMethod: 'boss_drop',
    bossId: 'kraken_queen'
  },
  hippocampus: {
    name: 'Hipocampo',
    icon: '🐴',
    category: 'aquatic',
    rarity: 'rare',
    level: 40,
    speed: 2.3,
    acceleration: 1.7,
    passiveAbility: 'current_speed',
    skins: ['golden', 'silver'],
    obtainMethod: 'achievement',
    achievementId: 'deep_diver'
  },
  manta_ray: {
    name: 'Raja Manta',
    icon: '🐋',
    category: 'aquatic',
    rarity: 'uncommon',
    level: 28,
    speed: 2.0,
    acceleration: 1.6,
    passiveAbility: 'glide',
    skins: ['blue', 'black'],
    obtainMethod: 'exploration',
    location: 'coral_reef'
  },
  leviathan: {
    name: 'Leviatã',
    icon: '🐉',
    category: 'aquatic',
    rarity: 'legendary',
    level: 80,
    speed: 2.8,
    acceleration: 2.2,
    passiveAbility: 'tsunami',
    skins: ['ancient'],
    obtainMethod: 'boss_drop',
    bossId: 'leviathan_lord'
  },
  sea_dragon: {
    name: 'Dragão Marinho',
    icon: '🐲',
    category: 'aquatic',
    rarity: 'epic',
    level: 65,
    speed: 2.4,
    acceleration: 1.9,
    passiveAbility: 'water_magic',
    skins: ['blue', 'green'],
    obtainMethod: 'quest',
    questId: 'sea_explorer'
  },
  crab: {
    name: 'Caranguejo Gigante',
    icon: '🦀',
    category: 'aquatic',
    rarity: 'common',
    level: 12,
    speed: 1.4,
    acceleration: 1.2,
    passiveAbility: 'armor_boost',
    skins: ['red', 'blue'],
    obtainMethod: 'vendor',
    price: 700
  },
  jellyfish: {
    name: 'Alforreca',
    icon: '🪼',
    category: 'aquatic',
    rarity: 'uncommon',
    level: 22,
    speed: 1.6,
    acceleration: 1.3,
    passiveAbility: 'sting',
    skins: ['pink', 'blue', 'purple'],
    obtainMethod: 'exploration',
    location: 'deep_sea'
  },
  narwhal: {
    name: 'Narval',
    icon: '🐋',
    category: 'aquatic',
    rarity: 'rare',
    level: 42,
    speed: 2.1,
    acceleration: 1.7,
    passiveAbility: 'spear_attack',
    skins: ['white', 'gray'],
    obtainMethod: 'achievement',
    achievementId: 'arctic_explorer'
  },

  // ============= FLYING MOUNTS (15) =============
  griffin: {
    name: 'Grifo',
    icon: '🦅',
    category: 'flying',
    rarity: 'rare',
    level: 35,
    speed: 2.8,
    acceleration: 2.0,
    passiveAbility: 'dive_attack',
    skins: ['brown', 'white', 'golden'],
    obtainMethod: 'quest',
    questId: 'griffin_tamer'
  },
  pegasus: {
    name: 'Pégaso',
    icon: '🦄',
    category: 'flying',
    rarity: 'epic',
    level: 50,
    speed: 3.0,
    acceleration: 2.2,
    passiveAbility: 'divine_protection',
    skins: ['white', 'black', 'golden'],
    obtainMethod: 'achievement',
    achievementId: 'hero_of_light'
  },
  hippogryph: {
    name: 'Hipogrifo',
    icon: '🦅',
    category: 'flying',
    rarity: 'rare',
    level: 40,
    speed: 2.6,
    acceleration: 1.9,
    passiveAbility: 'mountain_flight',
    skins: ['brown', 'gray'],
    obtainMethod: 'exploration',
    location: 'mountains'
  },
  phoenix: {
    name: 'Fênix',
    icon: '🔥',
    category: 'flying',
    rarity: 'legendary',
    level: 75,
    speed: 3.2,
    acceleration: 2.4,
    passiveAbility: 'rebirth',
    skins: ['fire', 'ice', 'shadow'],
    obtainMethod: 'boss_drop',
    bossId: 'phoenix_lord'
  },
  dragon: {
    name: 'Dragão',
    icon: '🐉',
    category: 'flying',
    rarity: 'legendary',
    level: 90,
    speed: 3.5,
    acceleration: 2.6,
    passiveAbility: 'dragon_breath',
    skins: ['red', 'blue', 'green', 'black', 'gold'],
    obtainMethod: 'quest',
    questId: 'dragon_master'
  },
  wyvern: {
    name: 'Wyvern',
    icon: '🐲',
    category: 'flying',
    rarity: 'epic',
    level: 60,
    speed: 2.9,
    acceleration: 2.1,
    passiveAbility: 'poison_sting',
    skins: ['green', 'brown', 'red'],
    obtainMethod: 'boss_drop',
    bossId: 'wyvern_queen'
  },
  roc: {
    name: 'Roc',
    icon: '🦅',
    category: 'flying',
    rarity: 'epic',
    level: 65,
    speed: 3.1,
    acceleration: 2.3,
    passiveAbility: 'wind_control',
    skins: ['brown', 'white'],
    obtainMethod: 'exploration',
    location: 'desert'
  },
  bat: {
    name: 'Morcego Gigante',
    icon: '🦇',
    category: 'flying',
    rarity: 'uncommon',
    level: 25,
    speed: 2.3,
    acceleration: 1.8,
    passiveAbility: 'echolocation',
    skins: ['black', 'brown'],
    obtainMethod: 'exploration',
    location: 'caves'
  },
  fairy: {
    name: 'Fada',
    icon: '🧚',
    category: 'flying',
    rarity: 'rare',
    level: 45,
    speed: 2.7,
    acceleration: 2.0,
    passiveAbility: 'magic_dust',
    skins: ['pink', 'blue', 'green'],
    obtainMethod: 'quest',
    questId: 'fairy_friend'
  },
  cloud: {
    name: 'Nuvem',
    icon: '☁️',
    category: 'flying',
    rarity: 'epic',
    level: 55,
    speed: 2.5,
    acceleration: 1.8,
    passiveAbility: 'weather_control',
    skins: ['white', 'storm'],
    obtainMethod: 'achievement',
    achievementId: 'sky_master'
  },
  eagle: {
    name: 'Águia Gigante',
    icon: '🦅',
    category: 'flying',
    rarity: 'uncommon',
    level: 20,
    speed: 2.4,
    acceleration: 1.9,
    passiveAbility: 'keen_sight',
    skins: ['brown', 'golden'],
    obtainMethod: 'exploration',
    location: 'mountains'
  },
  owl: {
    name: 'Coruja Gigante',
    icon: '🦉',
    category: 'flying',
    rarity: 'rare',
    level: 38,
    speed: 2.2,
    acceleration: 1.7,
    passiveAbility: 'night_vision',
    skins: ['brown', 'gray', 'white'],
    obtainMethod: 'exploration',
    location: 'enchanted_forest'
  },
  raven: {
    name: 'Corvo',
    icon: '🐦‍⬛',
    category: 'flying',
    rarity: 'uncommon',
    level: 30,
    speed: 2.5,
    acceleration: 2.0,
    passiveAbility: 'dark_magic',
    skins: ['black'],
    obtainMethod: 'exploration',
    location: 'darklands'
  },
  butterfly: {
    name: 'Borboleta Gigante',
    icon: '🦋',
    category: 'flying',
    rarity: 'rare',
    level: 42,
    speed: 2.6,
    acceleration: 2.1,
    passiveAbility: 'pollen_spread',
    skins: ['blue', 'pink', 'yellow'],
    obtainMethod: 'achievement',
    achievementId: 'nature_lover'
  },
  elemental: {
    name: 'Elemental Voador',
    icon: '💨',
    category: 'flying',
    rarity: 'epic',
    level: 70,
    speed: 3.0,
    acceleration: 2.3,
    passiveAbility: 'elemental_shift',
    skins: ['fire', 'water', 'earth', 'air'],
    obtainMethod: 'boss_drop',
    bossId: 'elemental_lord'
  },

  // ============= LEGENDARY MOUNTS (10) =============
  celestial_steed: {
    name: 'Corcel Celestial',
    icon: '⭐',
    category: 'legendary',
    rarity: 'legendary',
    level: 85,
    speed: 3.8,
    acceleration: 2.8,
    passiveAbility: 'divine_speed',
    skins: ['golden', 'silver', 'rainbow'],
    obtainMethod: 'quest',
    questId: 'celestial_champion'
  },
  shadow_pegasus: {
    name: 'Pégaso das Sombras',
    icon: '🌙',
    category: 'legendary',
    rarity: 'legendary',
    level: 95,
    speed: 4.0,
    acceleration: 3.0,
    passiveAbility: 'shadow_step',
    skins: ['shadow', 'void'],
    obtainMethod: 'boss_drop',
    bossId: 'shadow_lord'
  },
  time_steeds: {
    name: 'Corcel do Tempo',
    icon: '⏰',
    category: 'legendary',
    rarity: 'mythic',
    level: 100,
    speed: 5.0,
    acceleration: 4.0,
    passiveAbility: 'time_warp',
    skins: ['past', 'present', 'future'],
    obtainMethod: 'secret',
    secretId: 'time_temple'
  },
  universe_walker: {
    name: 'Caminhante do Universo',
    icon: '🌌',
    category: 'legendary',
    rarity: 'mythic',
    level: 110,
    speed: 6.0,
    acceleration: 5.0,
    passiveAbility: 'dimension_shift',
    skins: ['galaxy', 'nebula', 'black_hole'],
    obtainMethod: 'achievement',
    achievementId: 'universe_master'
  },
  ancient_protector: {
    name: 'Protetor Ancestral',
    icon: '🗿',
    category: 'legendary',
    rarity: 'legendary',
    level: 80,
    speed: 2.2,
    acceleration: 1.5,
    passiveAbility: 'ultimate_defense',
    skins: ['stone', 'crystal', 'ancient'],
    obtainMethod: 'quest',
    questId: 'guardian_of_old'
  },
  beast_king: {
    name: 'Rei das Feras',
    icon: '👑',
    category: 'legendary',
    rarity: 'legendary',
    level: 90,
    speed: 3.5,
    acceleration: 2.5,
    passiveAbility: 'beast_master',
    skins: ['lion', 'tiger', 'wolf'],
    obtainMethod: 'achievement',
    achievementId: 'beast_tamer'
  },
  dragon_god: {
    name: 'Deus Dragão',
    icon: '🐲',
    category: 'legendary',
    rarity: 'mythic',
    level: 120,
    speed: 7.0,
    acceleration: 6.0,
    passiveAbility: 'dragon_god_power',
    skins: ['infernal', 'celestial', 'abyssal'],
    obtainMethod: 'boss_drop',
    bossId: 'dragon_god'
  },
  phoenix_queen: {
    name: 'Rainha Fênix',
    icon: '🔥',
    category: 'legendary',
    rarity: 'mythic',
    level: 115,
    speed: 6.5,
    acceleration: 5.5,
    passiveAbility: 'eternal_flame',
    skins: ['fire', 'ice', 'lightning'],
    obtainMethod: 'boss_drop',
    bossId: 'phoenix_queen'
  },
  void_walker: {
    name: 'Caminhante do Vazio',
    icon: '🌑',
    category: 'legendary',
    rarity: 'mythic',
    level: 125,
    speed: 8.0,
    acceleration: 7.0,
    passiveAbility: 'void_mastery',
    skins: ['void', 'abyss', 'nothingness'],
    obtainMethod: 'secret',
    secretId: 'void_temple'
  },
  world_serpent: {
    name: 'Serpente Mundial',
    icon: '🐍',
    category: 'legendary',
    rarity: 'mythic',
    level: 130,
    speed: 10.0,
    acceleration: 9.0,
    passiveAbility: 'world_coil',
    skins: ['midgard', 'jormungandr'],
    obtainMethod: 'boss_drop',
    bossId: 'world_serpent'
  }
};

export const MOUNT_PASSIVE_ABILITIES = {
  speed_boost_5: { name: 'Impulso de Velocidade +5%', description: 'Aumenta velocidade em 5%', effect: { speed: 1.05 } },
  speed_boost_10: { name: 'Impulso de Velocidade +10%', description: 'Aumenta velocidade em 10%', effect: { speed: 1.1 } },
  speed_boost_15: { name: 'Impulso de Velocidade +15%', description: 'Aumenta velocidade em 15%', effect: { speed: 1.15 } },
  forest_navigation: { name: 'Navegação Florestal', description: 'Velocidade +20% em florestas', effect: { forestSpeed: 1.2 } },
  climbing: { name: 'Escalada', description: 'Pode escalar montanhas', effect: { climbing: true } },
  desert_survival: { name: 'Sobrevivência no Deserto', description: 'Sem dano de clima em desertos', effect: { desertImmune: true } },
  charge_attack: { name: 'Investida', description: 'Dano +25% ao atacar em movimento', effect: { chargeDamage: 1.25 } },
  tank_boost: { name: 'Tanque Boost', description: 'Defesa +30%, Vida +20%', effect: { defense: 1.3, health: 1.2 } },
  pack_hunting: { name: 'Caça em Matilha', description: 'Dano +15% perto de aliados', effect: { allyDamage: 1.15 } },
  stomp: { name: 'Pisotada', description: 'Ataque de área ao desmontar', effect: { stompDamage: 50 } },
  horn_charge: { name: 'Investida de Chifre', description: 'Dano +40% ao investir', effect: { hornDamage: 1.4 } },
  fear_aura: { name: 'Aura de Medo', description: 'Inimigos fogam ao chegar', effect: { fearAura: true } },
  fire_trail: { name: 'Trilha de Fogo', description: 'Deixa fogo ao passar', effect: { fireTrail: true } },
  web_shot: { name: 'Disparo de Teia', description: 'Pode prender inimigos', effect: { webShot: true } },
  archery_bonus: { name: 'Bônus de Arco', description: 'Precisão +25% montado', effect: { archeryAccuracy: 1.25 } },
  water_breathing: { name: 'Respiração Aquática', description: 'Pode respirar embaixo d\'água', effect: { waterBreathing: true } },
  echolocation: { name: 'Ecolocalização', description: 'Revela inimigos próximos', effect: { echolocation: true } },
  shell_defense: { name: 'Defesa de Carapaça', description: 'Defesa +50% se parado', effect: { shellDefense: true } },
  leap_attack: { name: 'Ataque de Salto', description: 'Pode saltar e atacar', effect: { leapAttack: true } },
  tentacle_grab: { name: 'Agarrar de Tentáculo', description: 'Pode agarrar inimigos', effect: { tentacleGrab: true } },
  current_speed: { name: 'Velocidade da Corrente', description: '+50% velocidade em correntes', effect: { currentSpeed: 1.5 } },
  glide: { name: 'Planeio', description: 'Pode planejar fora d\'água', effect: { glide: true } },
  tsunami: { name: 'Tsunami', description: 'Cria onda ao desmontar', effect: { tsunamiDamage: 100 } },
  water_magic: { name: 'Magia Aquática', description: 'Dano mágico +30% na água', effect: { waterMagic: 1.3 } },
  armor_boost: { name: 'Blindagem', description: 'Defesa +25%', effect: { defense: 1.25 } },
  sting: { name: 'Ferrão', description: 'Dano de veneno ao atacar', effect: { poisonDamage: 20 } },
  spear_attack: { name: 'Ataque de Lança', description: 'Dano perfurante +40%', effect: { pierceDamage: 1.4 } },
  dive_attack: { name: 'Ataque de Mergulho', description: 'Dano +60% ao mergulhar', effect: { diveDamage: 1.6 } },
  divine_protection: { name: 'Proteção Divina', description: '10% chance de bloquear fatal', effect: { divineBlock: true } },
  mountain_flight: { name: 'Voo Montanhês', description: 'Voo estável em montanhas', effect: { mountainFlight: true } },
  rebirth: { name: 'Ressurreição', description: 'Renasce 1x por dia', effect: { rebirth: true } },
  dragon_breath: { name: 'Sopro de Dragão', description: 'Ataque de fogo em cone', effect: { dragonBreath: 150 } },
  poison_sting: { name: 'Ferrão Venenoso', description: 'Veneno mortífero', effect: { poisonDamage: 50 } },
  wind_control: { name: 'Controle de Vento', description: 'Velocidade +40% contra vento', effect: { windControl: 1.4 } },
  magic_dust: { name: 'Poeira Mágica', description: 'Cura aliados próximos', effect: { healAllies: 30 } },
  weather_control: { name: 'Controle Climático', description: 'Pode mudar clima', effect: { weatherControl: true } },
  keen_sight: { name: 'Visão Aguçada', description: 'Visão +50% de distância', effect: { visionRange: 1.5 } },
  night_vision: { name: 'Visão Noturna', description: 'Visão perfeita na escuridão', effect: { nightVision: true } },
  dark_magic: { name: 'Magia Sombria', description: 'Dano sombrio +35%', effect: { darkMagic: 1.35 } },
  pollen_spread: { name: 'Espalhar Pólen', description: 'Cura plantas e aliados', effect: { healNature: 50 } },
  elemental_shift: { name: 'Mudança Elemental', description: 'Adapta ao clima', effect: { elementalAdapt: true } },
  divine_speed: { name: 'Velocidade Divina', description: 'Velocidade +100%', effect: { speed: 2.0 } },
  shadow_step: { name: 'Passo das Sombras', description: 'Teleporte entre sombras', effect: { shadowTeleport: true } },
  time_warp: { name: 'Dobra do Tempo', description: 'Velocidade do tempo +50%', effect: { timeSpeed: 1.5 } },
  dimension_shift: { name: 'Mudança de Dimensão', description: 'Pode viajar entre dimensões', effect: { dimensionTravel: true } },
  ultimate_defense: { name: 'Defesa Suprema', description: 'Defesa +100%, Vida +50%', effect: { defense: 2.0, health: 1.5 } },
  beast_master: { name: 'Mestre das Feras', description: 'Domina bestias selvagens', effect: { beastControl: true } },
  dragon_god_power: { name: 'Poder de Deus Dragão', description: 'Todos os atributos +50%', effect: { allStats: 1.5 } },
  eternal_flame: { name: 'Chama Eterna', description: 'Imune a fogo, dano em fogo +100%', effect: { fireImmune: true, fireDamage: 2.0 } },
  void_mastery: { name: 'Domínio do Vazio', description: 'Imune a escuridão, dano em vazio +150%', effect: { voidImmune: true, voidDamage: 2.5 } },
  world_coil: { name: 'Espiral Mundial', description: 'Enrola o mundo, velocidade infinita', effect: { infiniteSpeed: true } }
};

export function getMountById(id) {
  return MOUNTS[id] || null;
}

export function getMountSpeed(mount) {
  if (!mount) return 1.0;
  return mount.speed || 1.0;
}

export function getMountsByCategory(category) {
  return Object.values(MOUNTS).filter(m => m.category === category);
}

export function getMountsByRarity(rarity) {
  return Object.values(MOUNTS).filter(m => m.rarity === rarity);
}

export function getMountAffinityLevel(mountId, currentLevel) {
  // Mounts gain affinity levels as the player uses them
  // Each level unlocks new skins and slight stat boosts
  const mount = MOUNTS[mountId];
  if (!mount) return 0;
  
  const baseAffinity = Math.floor(currentLevel / 10);
  return Math.min(baseAffinity, 10); // Max affinity level 10
}

export function getMountSkins(mountId, affinityLevel) {
  const mount = MOUNTS[mountId];
  if (!mount) return [];
  
  const baseSkins = mount.skins || [];
  const unlockedSkins = baseSkins.slice(0, Math.min(affinityLevel + 1, baseSkins.length));
  return unlockedSkins;
}