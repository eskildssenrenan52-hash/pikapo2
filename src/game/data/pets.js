// Pet System - 100+ Collectible Pets with levels and evolution
export const PET_CATEGORIES = {
  combat: { name: 'Combate', icon: '⚔️', description: 'Mascotes que aumentam dano e combate' },
  utility: { name: 'Utilidade', icon: '🛠️', description: 'Mascotes com funções práticas' },
  support: { name: 'Suporte', icon: '💚', description: 'Mascotes que curam e protegem' },
  rare: { name: 'Raros', icon: '⭐', description: 'Mascotes raros com habilidades especiais' },
  legendary: { name: 'Lendários', icon: '🌟', description: 'Mascotes lendários extremamente poderosos' }
};

export const PETS = {
  // ============= COMBAT PETS (25) =============
  wolf_pup: {
    name: 'Filhote de Lobo',
    icon: '🐺',
    category: 'combat',
    rarity: 'common',
    level: 1,
    maxLevel: 20,
    passiveAbility: 'damage_boost_5',
    evolution: 'wolf',
    description: 'Um filhote leal que aumenta seu dano'
  },
  battle_cat: {
    name: 'Gato de Batalha',
    icon: '🐱',
    category: 'combat',
    rarity: 'common',
    level: 1,
    maxLevel: 20,
    passiveAbility: 'crit_chance_3',
    evolution: 'panther',
    description: 'Ágil e preciso, aumenta chance de crítico'
  },
  fire_spark: {
    name: 'Faísca de Fogo',
    icon: '🔥',
    category: 'combat',
    rarity: 'uncommon',
    level: 5,
    maxLevel: 25,
    passiveAbility: 'fire_damage_10',
    evolution: 'fire_elemental',
    description: 'Adiciona dano de fogo aos ataques'
  },
  ice_crystal: {
    name: 'Cristal de Gelo',
    icon: '❄️',
    category: 'combat',
    rarity: 'uncommon',
    level: 5,
    maxLevel: 25,
    passiveAbility: 'ice_damage_10',
    evolution: 'ice_elemental',
    description: 'Adiciona dano de gelo aos ataques'
  },
  lightning_bolt: {
    name: 'Raio',
    icon: '⚡',
    category: 'combat',
    rarity: 'uncommon',
    level: 8,
    maxLevel: 30,
    passiveAbility: 'lightning_damage_10',
    evolution: 'thunder_elemental',
    description: 'Adiciona dano de raio aos ataques'
  },
  poison_frog: {
    name: 'Sapo Venenoso',
    icon: '🐸',
    category: 'combat',
    rarity: 'common',
    level: 3,
    maxLevel: 20,
    passiveAbility: 'poison_damage_5',
    evolution: 'toad_king',
    description: 'Envenena inimigos ao atacar'
  },
  shadow_imp: {
    name: 'Diabrete das Sombras',
    icon: '👿',
    category: 'combat',
    rarity: 'rare',
    level: 15,
    maxLevel: 35,
    passiveAbility: 'shadow_damage_15',
    evolution: 'shadow_demon',
    description: 'Concede dano sombrio poderoso'
  },
  holy_spirit: {
    name: 'Espírito Sagrado',
    icon: '👼',
    category: 'combat',
    rarity: 'rare',
    level: 15,
    maxLevel: 35,
    passiveAbility: 'holy_damage_15',
    evolution: 'angel',
    description: 'Concede dano sagrado contra mortos-vivos'
  },
  dragon_whelp: {
    name: 'Filhote de Dragão',
    icon: '🐲',
    category: 'combat',
    rarity: 'epic',
    level: 25,
    maxLevel: 50,
    passiveAbility: 'dragon_power_20',
    evolution: 'dragon',
    description: 'Um pequeno dragão com grande poder'
  },
  phoenix_chick: {
    name: 'Filhote de Fênix',
    icon: '🔥',
    category: 'combat',
    rarity: 'epic',
    level: 30,
    maxLevel: 50,
    passiveAbility: 'rebirth_chance',
    evolution: 'phoenix',
    description: 'Pode ressuscitar uma vez por dia'
  },
  mini_golem: {
    name: 'Mini Golem',
    icon: '🗿',
    category: 'combat',
    rarity: 'uncommon',
    level: 10,
    maxLevel: 30,
    passiveAbility: 'defense_boost_10',
    evolution: 'stone_guardian',
    description: 'Aumenta defesa do dono'
  },
  battle_spider: {
    name: 'Aranha de Batalha',
    icon: '🕷️',
    category: 'combat',
    rarity: 'common',
    level: 5,
    maxLevel: 20,
    passiveAbility: 'web_slow',
    evolution: 'giant_spider',
    description: 'Desacelera inimigos com teias'
  },
  vampire_bat: {
    name: 'Morcego Vampiro',
    icon: '🦇',
    category: 'combat',
    rarity: 'uncommon',
    level: 12,
    maxLevel: 30,
    passiveAbility: 'life_steal_5',
    evolution: 'vampire_lord',
    description: 'Rouba vida dos inimigos'
  },
  skeleton_warrior: {
    name: 'Guerreiro Esqueleto',
    icon: '💀',
    category: 'combat',
    rarity: 'common',
    level: 8,
    maxLevel: 25,
    passiveAbility: 'bone_armor',
    evolution: 'lich',
    description: 'Concede proteção extra'
  },
  zombie_minion: {
    name: 'Zumbi Minion',
    icon: '🧟',
    category: 'combat',
    rarity: 'common',
    level: 5,
    maxLevel: 20,
    passiveAbility: 'infect_bite',
    evolution: 'zombie_lord',
    description: 'Infecta inimigos com mordida'
  },
  ghost_spirit: {
    name: 'Espírito Fantasma',
    icon: '👻',
    category: 'combat',
    rarity: 'uncommon',
    level: 10,
    maxLevel: 30,
    passiveAbility: 'phase_shift',
    evolution: 'spectre',
    description: 'Permite atravessar inimigos'
  },
  demon_spawn: {
    name: 'Servo Demônio',
    icon: '😈',
    category: 'combat',
    rarity: 'rare',
    level: 20,
    maxLevel: 40,
    passiveAbility: 'hell_fire',
    evolution: 'demon_lord',
    description: 'Concede poder de fogo infernal'
  },
  elemental_sprite: {
    name: 'Espírito Elemental',
    icon: '💨',
    category: 'combat',
    rarity: 'rare',
    level: 18,
    maxLevel: 38,
    passiveAbility: 'elemental_shift',
    evolution: 'elemental_lord',
    description: 'Adapta-se ao clima ambiente'
  },
  hydra_head: {
    name: 'Cabeça de Hidra',
    icon: '🐍',
    category: 'combat',
    rarity: 'epic',
    level: 35,
    maxLevel: 55,
    passiveAbility: 'multi_attack',
    evolution: 'hydra',
    description: 'Ataque múltiplo crescente'
  },
  kraken_tentacle: {
    name: 'Tentáculo de Kraken',
    icon: '🦑',
    category: 'combat',
    rarity: 'epic',
    level: 40,
    maxLevel: 60,
    passiveAbility: 'grappling_hook',
    evolution: 'kraken',
    description: 'Agarra inimigos à distância'
  },
  titan_spirit: {
    name: 'Espírito Titã',
    icon: '⚡',
    category: 'combat',
    rarity: 'legendary',
    level: 50,
    maxLevel: 80,
    passiveAbility: 'titan_strength',
    evolution: null,
    description: 'Força titânica ancestral'
  },
  chaos_orb: {
    name: 'Orbe do Caos',
    icon: '🔮',
    category: 'combat',
    rarity: 'legendary',
    level: 55,
    maxLevel: 85,
    passiveAbility: 'chaos_magic',
    evolution: null,
    description: 'Magia caótica imprevisível'
  },
  void_walker: {
    name: 'Caminhante do Vazio',
    icon: '🌑',
    category: 'combat',
    rarity: 'mythic',
    level: 70,
    maxLevel: 100,
    passiveAbility: 'void_power',
    evolution: null,
    description: 'Poder do vazio absoluto'
  },
  world_core: {
    name: 'Núcleo Mundial',
    icon: '🌍',
    category: 'combat',
    rarity: 'mythic',
    level: 80,
    maxLevel: 120,
    passiveAbility: 'world_energy',
    evolution: null,
    description: 'Energia do próprio mundo'
  },
  time_fragment: {
    name: 'Fragmento do Tempo',
    icon: '⏰',
    category: 'combat',
    rarity: 'mythic',
    level: 90,
    maxLevel: 150,
    passiveAbility: 'time_control',
    evolution: null,
    description: 'Controle sobre o tempo'
  },
  universe_egg: {
    name: 'Ovo do Universo',
    icon: '🌌',
    category: 'combat',
    rarity: 'mythic',
    level: 100,
    maxLevel: 200,
    passiveAbility: 'cosmic_power',
    evolution: null,
    description: 'Poder cósmico infinito'
  },

  // ============= UTILITY PETS (25) =============
  treasure_goblin: {
    name: 'Goblin do Tesouro',
    icon: '👺',
    category: 'utility',
    rarity: 'uncommon',
    level: 5,
    maxLevel: 25,
    passiveAbility: 'gold_boost_15',
    evolution: 'goblin_king',
    description: 'Aumenta gold ganho em 15%'
  },
  loot_fairy: {
    name: 'Fada do Loot',
    icon: '🧚',
    category: 'utility',
    rarity: 'rare',
    level: 15,
    maxLevel: 35,
    passiveAbility: 'loot_quality_20',
    evolution: 'queen_fairy',
    description: 'Melhora qualidade dos drops'
  },
  experience_spirit: {
    name: 'Espírito de Experiência',
    icon: '✨',
    category: 'utility',
    rarity: 'rare',
    level: 12,
    maxLevel: 32,
    passiveAbility: 'exp_boost_20',
    evolution: 'wisdom_spirit',
    description: 'Aumenta experiência ganha em 20%'
  },
  speed_demon: {
    name: 'Demônio da Velocidade',
    icon: '💨',
    category: 'utility',
    rarity: 'uncommon',
    level: 8,
    maxLevel: 28,
    passiveAbility: 'speed_boost_10',
    evolution: 'wind_runner',
    description: 'Aumenta velocidade de movimento'
  },
  crafting_gnome: {
    name: 'Gnomo Artesão',
    icon: '🧙',
    category: 'utility',
    rarity: 'uncommon',
    level: 10,
    maxLevel: 30,
    passiveAbility: 'crafting_speed_15',
    evolution: 'master_crafter',
    description: 'Aumenta velocidade de crafting'
  },
  mining_mole: {
    name: 'Toupeira Mineira',
    icon: '🐹',
    category: 'utility',
    rarity: 'common',
    level: 3,
    maxLevel: 20,
    passiveAbility: 'mining_speed_10',
    evolution: ' excavation_king',
    description: 'Aumenta velocidade de mineração'
  },
  fishing_octopus: {
    name: 'Polvo Pescador',
    icon: '🐙',
    category: 'utility',
    rarity: 'common',
    level: 4,
    maxLevel: 20,
    passiveAbility: 'fishing_speed_10',
    evolution: 'sea_king',
    description: 'Aumenta velocidade de pesca'
  },
  herbalism_bee: {
    name: 'Abelha Herbalista',
    icon: '🐝',
    category: 'utility',
    rarity: 'common',
    level: 3,
    maxLevel: 20,
    passiveAbility: 'herbalism_speed_10',
    evolution: 'queen_bee',
    description: 'Aumenta velocidade de herbalismo'
  },
  merchant_parrot: {
    name: 'Papagaio Mercante',
    icon: '🦜',
    category: 'utility',
    rarity: 'uncommon',
    level: 12,
    maxLevel: 30,
    passiveAbility: 'prices_discount_10',
    evolution: 'trade_lord',
    description: 'Desconto de 10% em compras'
  },
  scout_eagle: {
    name: 'Águia Escoteira',
    icon: '🦅',
    category: 'utility',
    rarity: 'rare',
    level: 18,
    maxLevel: 38,
    passiveAbility: 'map_reveal',
    evolution: 'divine_eagle',
    description: 'Revela áreas do mapa'
  },
  portal_mouse: {
    name: 'Rato do Portal',
    icon: '🐁',
    category: 'utility',
    rarity: 'uncommon',
    level: 8,
    maxLevel: 28,
    passiveAbility: 'portal_cd_reduce',
    evolution: 'teleport_master',
    description: 'Reduz cooldown de teleporte'
  },
  compass_spirit: {
    name: 'Espírito Bússola',
    icon: '🧭',
    category: 'utility',
    rarity: 'common',
    level: 5,
    maxLevel: 20,
    passiveAbility: 'navigation_boost',
    evolution: 'pathfinder',
    description: 'Melhora navegação pelo mundo'
  },
  lantern_wisp: {
    name: 'Brilho de Lanterna',
    icon: '🔦',
    category: 'utility',
    rarity: 'common',
    level: 2,
    maxLevel: 18,
    passiveAbility: 'night_vision',
    evolution: 'light_guardian',
    description: 'Visão noturna melhorada'
  },
  storage_slime: {
    name: 'Slime de Armazenamento',
    icon: '💧',
    category: 'utility',
    rarity: 'uncommon',
    level: 10,
    maxLevel: 30,
    passiveAbility: 'inventory_space_10',
    evolution: 'storage_king',
    description: 'Aumenta tamanho do inventário'
  },
  repair_dwarf: {
    name: 'Anão Reparador',
    icon: '🧔',
    category: 'utility',
    rarity: 'rare',
    level: 20,
    maxLevel: 40,
    passiveAbility: 'auto_repair',
    evolution: 'master_engineer',
    description: 'Repara equipamentos automaticamente'
  },
  banker_imp: {
    name: 'Diabrete Banqueiro',
    icon: '👺',
    category: 'utility',
    rarity: 'rare',
    level: 22,
    maxLevel: 42,
    passiveAbility: 'bank_interest',
    evolution: 'wealth_lord',
    description: 'Gera juros sobre gold'
  },
  courier_bird: {
    name: 'Pássaro Mensageiro',
    icon: '🐦',
    category: 'utility',
    rarity: 'common',
    level: 6,
    maxLevel: 22,
    passiveAbility: 'mail_speed',
    evolution: 'express_eagle',
    description: 'Aumenta velocidade de entrega'
  },
  furnace_spirit: {
    name: 'Espírito de Fornalha',
    icon: '🔥',
    category: 'utility',
    rarity: 'uncommon',
    level: 14,
    maxLevel: 32,
    passiveAbility: 'smelting_speed',
    evolution: 'forge_lord',
    description: 'Aumenta velocidade de fundição'
  },
  alchemy_lab: {
    name: 'Laboratório Alquímico',
    icon: '⚗️',
    category: 'utility',
    rarity: 'rare',
    level: 25,
    maxLevel: 45,
    passiveAbility: 'potion_power',
    evolution: 'grand_alchemist',
    description: 'Aumenta poder de poções'
  },
  enchanting_sprite: {
    name: 'Espírito Encantador',
    icon: '✨',
    category: 'utility',
    rarity: 'epic',
    level: 30,
    maxLevel: 50,
    passiveAbility: 'enchant_boost',
    evolution: 'arcane_master',
    description: 'Melhora encantamentos'
  },
  gem_fairy: {
    name: 'Fada das Gemas',
    icon: '💎',
    category: 'utility',
    rarity: 'epic',
    level: 35,
    maxLevel: 55,
    passiveAbility: 'gem_find',
    evolution: 'gem_queen',
    description: 'Encontra gemas automaticamente'
  },
  scroll_keeper: {
    name: 'Guardião de Pergaminhos',
    icon: '📜',
    category: 'utility',
    rarity: 'rare',
    level: 20,
    maxLevel: 40,
    passiveAbility: 'scroll_power',
    evolution: 'archive_master',
    description: 'Potencia pergaminhos mágicos'
  },
  rune_stone: {
    name: 'Pedra Rúnica',
    icon: '🪨',
    category: 'utility',
    rarity: 'epic',
    level: 40,
    maxLevel: 60,
    passiveAbility: 'rune_mastery',
    evolution: 'rune_lord',
    description: 'Domínio total de runas'
  },
  essence_collector: {
    name: 'Coletor de Essência',
    icon: '💫',
    category: 'utility',
    rarity: 'legendary',
    level: 50,
    maxLevel: 80,
    passiveAbility: 'essence_double',
    evolution: null,
    description: 'Dobra essência coletada'
  },

  // ============= SUPPORT PETS (25) =============
  healing_fairy: {
    name: 'Fada Curandeira',
    icon: '🧚',
    category: 'support',
    rarity: 'common',
    level: 1,
    maxLevel: 20,
    passiveAbility: 'heal_5',
    evolution: 'healing_angel',
    description: 'Cura 5 HP por segundo'
  },
  mana_spirit: {
    name: 'Espírito de Mana',
    icon: '💧',
    category: 'support',
    rarity: 'common',
    level: 3,
    maxLevel: 20,
    passiveAbility: 'mana_regen_5',
    evolution: 'mana_elemental',
    description: 'Regenera 5 MP por segundo'
  },
  shield_guardian: {
    name: 'Guardião de Escudo',
    icon: '🛡️',
    category: 'support',
    rarity: 'uncommon',
    level: 8,
    maxLevel: 28,
    passiveAbility: 'shield_10',
    evolution: 'fortress_guard',
    description: 'Cria escudo de 10 pontos'
  },
  aura_fox: {
    name: 'Raposa de Aura',
    icon: '🦊',
    category: 'support',
    rarity: 'uncommon',
    level: 10,
    maxLevel: 30,
    passiveAbility: 'aura_boost',
    evolution: 'nine_tailed_fox',
    description: 'Aumenta atributos de aliados'
  },
  rescue_dog: {
    name: 'Cão de Resgate',
    icon: '🐕',
    category: 'support',
    rarity: 'common',
    level: 5,
    maxLevel: 22,
    passiveAbility: 'revive_chance',
    evolution: 'holy_hound',
    description: 'Pequena chance de reviver'
  },
  protection_spirit: {
    name: 'Espírito Protetor',
    icon: '👼',
    category: 'support',
    rarity: 'rare',
    level: 18,
    maxLevel: 38,
    passiveAbility: 'protection_aura',
    evolution: 'divine_guardian',
    description: 'Aura de proteção para aliados'
  },
  cheer_leader: {
    name: 'Líder de Torcida',
    icon: '📣',
    category: 'support',
    rarity: 'common',
    level: 6,
    maxLevel: 24,
    passiveAbility: 'morale_boost',
    evolution: 'war_commander',
    description: 'Aumenta moral e experiência'
  },
  medic_cat: {
    name: 'Gato Médico',
    icon: '🐱',
    category: 'support',
    rarity: 'uncommon',
    level: 12,
    maxLevel: 32,
    passiveAbility: 'heal_boost',
    evolution: 'medical_master',
    description: 'Potencia cura recebida'
  },
  turtle_shell: {
    name: 'Casco de Tartaruga',
    icon: '🐢',
    category: 'support',
    rarity: 'common',
    level: 4,
    maxLevel: 20,
    passiveAbility: 'defense_aura',
    evolution: 'tank_master',
    description: 'Aura de defesa'
  },
  light_spirit: {
    name: 'Espírito de Luz',
    icon: '💡',
    category: 'support',
    rarity: 'uncommon',
    level: 14,
    maxLevel: 34,
    passiveAbility: 'illumination',
    evolution: 'sun_guardian',
    description: 'Ilumina área escura'
  },
  peace_dove: {
    name: 'Pomba da Paz',
    icon: '🕊️',
    category: 'support',
    rarity: 'rare',
    level: 20,
    maxLevel: 40,
    passiveAbility: 'peace_aura',
    evolution: 'harmony_spirit',
    description: 'Reduz agressão de monstros'
  },
  forest_spirit: {
    name: 'Espírito Florestal',
    icon: '🌳',
    category: 'support',
    rarity: 'uncommon',
    level: 16,
    maxLevel: 36,
    passiveAbility: 'nature_heal',
    evolution: 'forest_guardian',
    description: 'Cura em ambientes naturais'
  },
  water_spirit: {
    name: 'Espírito da Água',
    icon: '🌊',
    category: 'support',
    rarity: 'uncommon',
    level: 16,
    maxLevel: 36,
    passiveAbility: 'water_purify',
    evolution: 'ocean_guardian',
    description: 'Purifica água e cura'
  },
  fire_spirit: {
    name: 'Espírito do Fogo',
    icon: '🔥',
    category: 'support',
    rarity: 'rare',
    level: 22,
    maxLevel: 42,
    passiveAbility: 'warmth_aura',
    evolution: 'flame_guardian',
    description: 'Protege contra frio'
  },
  earth_spirit: {
    name: 'Espírito da Terra',
    icon: '🌍',
    category: 'support',
    rarity: 'rare',
    level: 24,
    maxLevel: 44,
    passiveAbility: 'ground_stability',
    evolution: 'mountain_guardian',
    description: 'Estabilidade e defesa'
  },
  air_spirit: {
    name: 'Espírito do Ar',
    icon: '💨',
    category: 'support',
    rarity: 'uncommon',
    level: 18,
    maxLevel: 38,
    passiveAbility: 'wind_protection',
    evolution: 'storm_guardian',
    description: 'Protege contra vento'
  },
  star_spirit: {
    name: 'Espírito Estelar',
    icon: '⭐',
    category: 'support',
    rarity: 'epic',
    level: 30,
    maxLevel: 50,
    passiveAbility: 'star_power',
    evolution: 'cosmic_guardian',
    description: 'Poder estelar ancestral'
  },
  moon_spirit: {
    name: 'Espírito Lunar',
    icon: '🌙',
    category: 'support',
    rarity: 'epic',
    level: 32,
    maxLevel: 52,
    passiveAbility: 'lunar_blessing',
    evolution: 'lunar_guardian',
    description: 'Bênção lunar noturna'
  },
  sun_spirit: {
    name: 'Espírito Solar',
    icon: '☀️',
    category: 'support',
    rarity: 'epic',
    level: 34,
    maxLevel: 54,
    passiveAbility: 'solar_flare',
    evolution: 'solar_guardian',
    description: 'Poder solar diurno'
  },
  chaos_healer: {
    name: 'Curador Caótico',
    icon: '🌀',
    category: 'support',
    rarity: 'legendary',
    level: 45,
    maxLevel: 75,
    passiveAbility: 'chaos_heal',
    evolution: null,
    description: 'Cura imprevisível mas poderosa'
  },
  life_tree: {
    name: 'Árvore da Vida',
    icon: '🌳',
    category: 'support',
    rarity: 'legendary',
    level: 50,
    maxLevel: 80,
    passiveAbility: 'life_aura',
    evolution: null,
    description: 'Aura de vida massiva'
  },
  death_angel: {
    name: 'Anjo da Morte',
    icon: '💀',
    category: 'support',
    rarity: 'legendary',
    level: 55,
    maxLevel: 85,
    passiveAbility: 'death_protection',
    evolution: null,
    description: 'Protege contra morte instantânea'
  },
  rebirth_phenix: {
    name: 'Fênix Renascida',
    icon: '🔥',
    category: 'support',
    rarity: 'mythic',
    level: 70,
    maxLevel: 100,
    passiveAbility: 'auto_rebirth',
    evolution: null,
    description: 'Ressurreição automática'
  },

  // ============= RARE PETS (15) =============
  golden_snitch: {
    name: 'Pega Dourado',
    icon: '🪙',
    category: 'rare',
    rarity: 'legendary',
    level: 40,
    maxLevel: 70,
    passiveAbility: 'gold_magnet',
    evolution: null,
    description: 'Atrai gold automaticamente'
  },
  rainbow_dragon: {
    name: 'Dragão Arco-Íris',
    icon: '🌈',
    category: 'rare',
    rarity: 'legendary',
    level: 45,
    maxLevel: 75,
    passiveAbility: 'elemental_mastery',
    evolution: null,
    description: 'Domina todos os elementos'
  },
  crystal_diamond: {
    name: 'Cristal Diamante',
    icon: '💎',
    category: 'rare',
    rarity: 'legendary',
    level: 50,
    maxLevel: 80,
    passiveAbility: 'diamond_skin',
    evolution: null,
    description: 'Pele impenetrável'
  },
  shadow_king: {
    name: 'Rei das Sombras',
    icon: '👑',
    category: 'rare',
    rarity: 'legendary',
    level: 55,
    maxLevel: 85,
    passiveAbility: 'shadow_domination',
    evolution: null,
    description: 'Domínio sobre as sombras'
  },
  light_queen: {
    name: 'Rainha da Luz',
    icon: '👸',
    category: 'rare',
    rarity: 'legendary',
    level: 55,
    maxLevel: 85,
    passiveAbility: 'light_divinity',
    evolution: null,
    description: 'Divindade da luz'
  },
  time_keeper: {
    name: 'Guardião do Tempo',
    icon: '⏳',
    category: 'rare',
    rarity: 'mythic',
    level: 60,
    maxLevel: 90,
    passiveAbility: 'time_stop',
    evolution: null,
    description: 'Pode parar o tempo brevemente'
  },
  space_whale: {
    name: 'Baleia Espacial',
    icon: '🐋',
    category: 'rare',
    rarity: 'mythic',
    level: 65,
    maxLevel: 95,
    passiveAbility: 'cosmic_travel',
    evolution: null,
    description: 'Viaja pelo cosmos'
  },
  quantum_cat: {
    name: 'Gato Quântico',
    icon: '🐱',
    category: 'rare',
    rarity: 'mythic',
    level: 70,
    maxLevel: 100,
    passiveAbility: 'quantum_superposition',
    evolution: null,
    description: 'Existe em múltiplos estados'
  },
  void_puppy: {
    name: 'Cachorro do Vazio',
    icon: '🐕',
    category: 'rare',
    rarity: 'mythic',
    level: 75,
    maxLevel: 110,
    passiveAbility: 'void_cuteness',
    evolution: null,
    description: 'Fofo mas destrutivo'
  },
  cosmic_egg: {
    name: 'Ovo Cósmico',
    icon: '🥚',
    category: 'rare',
    rarity: 'mythic',
    level: 80,
    maxLevel: 120,
    passiveAbility: 'universe_birth',
    evolution: null,
    description: 'Contém um universo'
  },
  dream_spirit: {
    name: 'Espírito dos Sonhos',
    icon: '💭',
    category: 'rare',
    rarity: 'legendary',
    level: 48,
    maxLevel: 78,
    passiveAbility: 'dream_reality',
    evolution: null,
    description: 'Manipula sonhos e realidade'
  },
  nightmare_beast: {
    name: 'Besta dos Pesadelos',
    icon: '😱',
    category: 'rare',
    rarity: 'legendary',
    level: 52,
    maxLevel: 82,
    passiveAbility: 'nightmare_power',
    evolution: null,
    description: 'Poder dos pesadelos'
  },
  fate_weaver: {
    name: 'Tecedor do Destino',
    icon: '🧵',
    category: 'rare',
    rarity: 'mythic',
    level: 85,
    maxLevel: 130,
    passiveAbility: 'fate_control',
    evolution: null,
    description: 'Controla o destino'
  },
  soul_reaper: {
    name: 'Ceifador de Almas',
    icon: '💀',
    category: 'rare',
    rarity: 'mythic',
    level: 90,
    maxLevel: 140,
    passiveAbility: 'soul_harvest',
    evolution: null,
    description: 'Colhe almas poderosas'
  },
  genesis_seed: {
    name: 'Semente Gênese',
    icon: '🌱',
    category: 'rare',
    rarity: 'mythic',
    level: 95,
    maxLevel: 150,
    passiveAbility: 'world_creation',
    evolution: null,
    description: 'Pode criar mundos'
  },
  omni_potent: {
    name: 'Onipotente',
    icon: '👁️',
    category: 'rare',
    rarity: 'mythic',
    level: 100,
    maxLevel: 200,
    passiveAbility: 'omnipotence',
    evolution: null,
    description: 'Poder ilimitado'
  },

  // ============= LEGENDARY PETS (10) =============
  ancient_one: {
    name: 'O Ancião',
    icon: '👴',
    category: 'legendary',
    rarity: 'mythic',
    level: 110,
    maxLevel: 250,
    passiveAbility: 'ancient_wisdom',
    evolution: null,
    description: 'Sabedoria ancestral infinita'
  },
  world_tree_sapling: {
    name: 'Muda da Árvore Mundial',
    icon: '🌳',
    category: 'legendary',
    rarity: 'mythic',
    level: 120,
    maxLevel: 300,
    passiveAbility: 'world_growth',
    evolution: null,
    description: 'Cresce com o mundo'
  },
  dragon_emperror: {
    name: 'Imperador Dragão',
    icon: '🐲',
    category: 'legendary',
    rarity: 'mythic',
    level: 130,
    maxLevel: 350,
    passiveAbility: 'dragon_empire',
    evolution: null,
    description: 'Comanda todos os dragões'
  },
  celestial_phoenix: {
    name: 'Fênix Celestial',
    icon: '🔥',
    category: 'legendary',
    rarity: 'mythic',
    level: 140,
    maxLevel: 400,
    passiveAbility: 'celestial_fire',
    evolution: null,
    description: 'Fogo celestial eterno'
  },
  abyssal_kraken: {
    name: 'Kraken Abissal',
    icon: '🦑',
    category: 'legendary',
    rarity: 'mythic',
    level: 150,
    maxLevel: 450,
    passiveAbility: 'abyssal_depths',
    evolution: null,
    description: 'Domina as profundezas'
  },
  cosmic_dragon: {
    name: 'Dragão Cósmico',
    icon: '🌌',
    category: 'legendary',
    rarity: 'mythic',
    level: 160,
    maxLevel: 500,
    passiveAbility: 'cosmic_dominance',
    evolution: null,
    description: 'Domina o cosmos'
  },
  time_lord: {
    name: 'Senhor do Tempo',
    icon: '⏰',
    category: 'legendary',
    rarity: 'mythic',
    level: 170,
    maxLevel: 550,
    passiveAbility: 'time_lordship',
    evolution: null,
    description: 'Senhor absoluto do tempo'
  },
  void_emperor: {
    name: 'Imperador do Vazio',
    icon: '🌑',
    category: 'legendary',
    rarity: 'mythic',
    level: 180,
    maxLevel: 600,
    passiveAbility: 'void_empire',
    evolution: null,
    description: 'Imperador do vazio absoluto'
  },
  creator_entity: {
    name: 'Entidade Criadora',
    icon: '✨',
    category: 'legendary',
    rarity: 'mythic',
    level: 190,
    maxLevel: 700,
    passiveAbility: 'creation_power',
    evolution: null,
    description: 'Poder de criação'
  },
  supreme_being: {
    name: 'Ser Supremo',
    icon: '👑',
    category: 'legendary',
    rarity: 'mythic',
    level: 200,
    maxLevel: 1000,
    passiveAbility: 'supremacy',
    evolution: null,
    description: 'Ser supremo absoluto'
  }
};

export const PET_PASSIVE_ABILITIES = {
  // Combat abilities
  damage_boost_5: { name: 'Impulso de Dano +5%', description: 'Aumenta dano em 5%', effect: { damage: 1.05 } },
  crit_chance_3: { name: 'Chance Crítica +3%', description: 'Aumenta chance de crítico em 3%', effect: { critChance: 3 } },
  fire_damage_10: { name: 'Dano de Fogo +10%', description: 'Adiciona 10% dano de fogo', effect: { fireDamage: 1.1 } },
  ice_damage_10: { name: 'Dano de Gelo +10%', description: 'Adiciona 10% dano de gelo', effect: { iceDamage: 1.1 } },
  lightning_damage_10: { name: 'Dano de Raio +10%', description: 'Adiciona 10% dano de raio', effect: { lightningDamage: 1.1 } },
  poison_damage_5: { name: 'Dano de Veneno +5', description: 'Adiciona 5 dano de veneno', effect: { poisonDamage: 5 } },
  shadow_damage_15: { name: 'Dano Sombrio +15%', description: 'Adiciona 15% dano sombrio', effect: { shadowDamage: 1.15 } },
  holy_damage_15: { name: 'Dano Sagrado +15%', description: 'Adiciona 15% dano sagrado', effect: { holyDamage: 1.15 } },
  dragon_power_20: { name: 'Poder de Dragão +20%', description: 'Aumenta todos os atributos em 20%', effect: { allStats: 1.2 } },
  rebirth_chance: { name: 'Chance de Renascer', description: '5% chance de reviver', effect: { rebirthChance: 0.05 } },
  defense_boost_10: { name: 'Defesa +10%', description: 'Aumenta defesa em 10%', effect: { defense: 1.1 } },
  web_slow: { name: 'Teia Desaceleradora', description: 'Desacelera inimigos', effect: { slow: 0.8 } },
  life_steal_5: { name: 'Roubo de Vida 5%', description: 'Rouba 5% da vida como dano', effect: { lifeSteal: 0.05 } },
  bone_armor: { name: 'Armadura de Osso', description: 'Armadura extra +15', effect: { armor: 15 } },
  infect_bite: { name: 'Mordida Infecciosa', description: 'Infecta inimigos', effect: { infection: true } },
  phase_shift: { name: 'Mudança de Fase', description: 'Atravessar inimigos', effect: { phaseShift: true } },
  hell_fire: { name: 'Fogo Infernal', description: 'Dano de fogo +25%', effect: { fireDamage: 1.25 } },
  elemental_shift: { name: 'Mudança Elemental', description: 'Adapta ao clima', effect: { elementalAdapt: true } },
  multi_attack: { name: 'Ataque Múltiplo', description: 'Ataca múltiplas vezes', effect: { multiAttack: 3 } },
  grappling_hook: { name: 'Gancho de Agarrar', description: 'Agarra inimigos distantes', effect: { grapple: true } },
  titan_strength: { name: 'Força Titânica', description: 'Força +50%', effect: { strength: 1.5 } },
  chaos_magic: { name: 'Magia Caótica', description: 'Dano variável 50-200%', effect: { chaosDamage: true } },
  void_power: { name: 'Poder do Vazio', description: 'Dano do vazio +100%', effect: { voidDamage: 2.0 } },
  world_energy: { name: 'Energia Mundial', description: 'Todos os atributos +30%', effect: { allStats: 1.3 } },
  time_control: { name: 'Controle do Tempo', description: 'Desacelera inimigos', effect: { timeSlow: 0.5 } },
  cosmic_power: { name: 'Poder Cósmico', description: 'Todos os atributos +50%', effect: { allStats: 1.5 } },

  // Utility abilities
  gold_boost_15: { name: 'Gold +15%', description: 'Aumenta gold ganho em 15%', effect: { goldBoost: 1.15 } },
  loot_quality_20: { name: 'Qualidade do Loot +20%', description: 'Melhora qualidade dos drops', effect: { lootQuality: 1.2 } },
  exp_boost_20: { name: 'Experiência +20%', description: 'Aumenta experiência em 20%', effect: { expBoost: 1.2 } },
  speed_boost_10: { name: 'Velocidade +10%', description: 'Aumenta velocidade em 10%', effect: { speed: 1.1 } },
  crafting_speed_15: { name: 'Velocidade de Crafting +15%', description: 'Aumenta velocidade de crafting', effect: { craftingSpeed: 1.15 } },
  mining_speed_10: { name: 'Velocidade de Mineração +10%', description: 'Aumenta velocidade de mineração', effect: { miningSpeed: 1.1 } },
  fishing_speed_10: { name: 'Velocidade de Pesca +10%', description: 'Aumenta velocidade de pesca', effect: { fishingSpeed: 1.1 } },
  herbalism_speed_10: { name: 'Velocidade de Herbalismo +10%', description: 'Aumenta velocidade de herbalismo', effect: { herbalismSpeed: 1.1 } },
  prices_discount_10: { name: 'Desconto 10%', description: '10% desconto em compras', effect: { discount: 0.9 } },
  map_reveal: { name: 'Revelação de Mapa', description: 'Revela áreas do mapa', effect: { mapReveal: true } },
  portal_cd_reduce: { name: 'Reduz CD Portal', description: 'Reduz cooldown de teleporte', effect: { portalCD: 0.8 } },
  navigation_boost: { name: 'Navegação +15%', description: 'Melhora navegação', effect: { navigation: 1.15 } },
  night_vision: { name: 'Visão Noturna', description: 'Visão perfeita na escuridão', effect: { nightVision: true } },
  inventory_space_10: { name: 'Espaço +10', description: 'Aumenta inventário em 10 slots', effect: { inventorySpace: 10 } },
  auto_repair: { name: 'Reparo Automático', description: 'Repara equipamentos', effect: { autoRepair: true } },
  bank_interest: { name: 'Juros Bancários', description: 'Gera 5% juros por dia', effect: { interest: 0.05 } },
  mail_speed: { name: 'Velocidade de Correio', description: 'Entrega instantânea', effect: { instantMail: true } },
  smelting_speed: { name: 'Velocidade de Fundição', description: 'Fundição +20%', effect: { smeltingSpeed: 1.2 } },
  potion_power: { name: 'Poder de Poção', description: 'Poções +25% eficazes', effect: { potionPower: 1.25 } },
  enchant_boost: { name: 'Potência de Encantamento', description: 'Encantamentos +30%', effect: { enchantPower: 1.3 } },
  gem_find: { name: 'Encontra Gemas', description: 'Encontra gemas automaticamente', effect: { gemFind: true } },
  scroll_power: { name: 'Poder de Pergaminho', description: 'Pergaminhos +20%', effect: { scrollPower: 1.2 } },
  rune_mastery: { name: 'Domínio de Runas', description: 'Runas +40% poderosas', effect: { runePower: 1.4 } },
  essence_double: { name: 'Essência Duplicada', description: 'Dobra essência coletada', effect: { essenceDouble: true } },

  // Support abilities
  heal_5: { name: 'Cura 5 HP/s', description: 'Cura 5 HP por segundo', effect: { healPerSecond: 5 } },
  mana_regen_5: { name: 'Mana 5 MP/s', description: 'Regenera 5 MP por segundo', effect: { manaPerSecond: 5 } },
  shield_10: { name: 'Escudo 10', description: 'Cria escudo de 10 pontos', effect: { shield: 10 } },
  aura_boost: { name: 'Aura de Boost', description: 'Aumenta atributos de aliados', effect: { allyBoost: 1.1 } },
  revive_chance: { name: 'Chance de Reviver', description: '3% chance de reviver', effect: { reviveChance: 0.03 } },
  protection_aura: { name: 'Aura de Proteção', description: 'Reduz dano recebido em 15%', effect: { damageReduction: 0.15 } },
  morale_boost: { name: 'Boost de Moral', description: 'Experiência +10%', effect: { expBoost: 1.1 } },
  heal_boost: { name: 'Boost de Cura', description: 'Cura recebida +20%', effect: { healReceived: 1.2 } },
  defense_aura: { name: 'Aura de Defesa', description: 'Defesa +15%', effect: { defense: 1.15 } },
  illumination: { name: 'Iluminação', description: 'Ilumina área escura', effect: { illumination: true } },
  peace_aura: { name: 'Aura de Paz', description: 'Reduz agressão', effect: { aggroReduction: 0.7 } },
  nature_heal: { name: 'Cura Natural', description: 'Cura +50% em natureza', effect: { natureHeal: 1.5 } },
  water_purify: { name: 'Purificação', description: 'Purifica água e cura', effect: { purification: true } },
  warmth_aura: { name: 'Aura de Calor', description: 'Protege contra frio', effect: { coldImmunity: true } },
  ground_stability: { name: 'Estabilidade', description: 'Defesa +25%', effect: { defense: 1.25 } },
  wind_protection: { name: 'Proteção ao Vento', description: 'Imune a vento', effect: { windImmunity: true } },
  star_power: { name: 'Poder Estelar', description: 'Atributos +20% à noite', effect: { nightStats: 1.2 } },
  lunar_blessing: { name: 'Bênção Lunar', description: 'Buffs durante lua cheia', effect: { lunarBuffs: true } },
  solar_flare: { name: 'Flare Solar', description: 'Dano solar +30% dia', effect: { solarDamage: 1.3 } },
  chaos_heal: { name: 'Cura Caótica', description: 'Cura 10-100 aleatória', effect: { chaosHeal: true } },
  life_aura: { name: 'Aura de Vida', description: 'Regeneração massiva', effect: { massiveRegen: 50 } },
  death_protection: { name: 'Proteção da Morte', description: 'Imune a morte instantânea', effect: { deathImmunity: true } },
  auto_rebirth: { name: 'Ressurreição Auto', description: 'Ressurreição automática', effect: { autoRebirth: true } },

  // Rare/Legendary abilities
  gold_magnet: { name: 'Imã de Gold', description: 'Atrai gold automaticamente', effect: { goldMagnet: true } },
  elemental_mastery: { name: 'Domínio Elemental', description: 'Todos os elementos +20%', effect: { allElements: 1.2 } },
  diamond_skin: { name: 'Pele de Diamante', description: 'Armadura +100%', effect: { armor: 2.0 } },
  shadow_domination: { name: 'Domínio Sombrio', description: 'Controle sombras', effect: { shadowControl: true } },
  light_divinity: { name: 'Divindade da Luz', description: 'Luz sagrada +50%', effect: { holyPower: 1.5 } },
  time_stop: { name: 'Parada do Tempo', description: 'Pode parar o tempo', effect: { timeStop: true } },
  cosmic_travel: { name: 'Viaje Cósmico', description: 'Viaja entre mundos', effect: { worldTravel: true } },
  quantum_superposition: { name: 'Superposição Quântica', description: 'Existe em 3 lugares', effect: { quantumExist: true } },
  void_cuteness: { name: 'Fofo do Vazio', description: 'Inimigos hesitam atacar', effect: { hesitation: 0.5 } },
  universe_birth: { name: 'Nascimento Universal', description: 'Pode criar universos', effect: { universeCreate: true } },
  dream_reality: { name: 'Realidade dos Sonhos', description: 'Manipula realidade', effect: { realityControl: true } },
  nightmare_power: { name: 'Poder dos Pesadelos', description: 'Dano de pesadelo +100%', effect: { nightmareDamage: 2.0 } },
  fate_control: { name: 'Controle do Destino', description: 'Controla fate', effect: { fateControl: true } },
  soul_harvest: { name: 'Colheita de Almas', description: 'Coleta almas poderosas', effect: { soulHarvest: true } },
  world_creation: { name: 'Criação Mundial', description: 'Pode criar mundos', effect: { worldCreate: true } },
  omnipotence: { name: 'Onipotência', description: 'Poder ilimitado', effect: { unlimitedPower: true } },

  // Supreme abilities
  ancient_wisdom: { name: 'Sabedoria Ancião', description: 'XP +100%, Gold +100%', effect: { allBoosts: 2.0 } },
  world_growth: { name: 'Crescimento Mundial', description: 'Cresce com o mundo', effect: { worldScale: true } },
  dragon_empire: { name: 'Império Dragão', description: 'Comanda dragões', effect: { dragonCommand: true } },
  celestial_fire: { name: 'Fogo Celestial', description: 'Fogo imortal +200%', effect: { immortalFire: 3.0 } },
  abyssal_depths: { name: 'Profundezas Abissais', description: 'Domina profundezas', effect: { depthControl: true } },
  cosmic_dominance: { name: 'Domínio Cósmico', description: 'Domina o cosmos', effect: { cosmicDomination: true } },
  time_lordship: { name: 'Senhorio do Tempo', description: 'Controla tempo totalmente', effect: { totalTimeControl: true } },
  void_empire: { name: 'Império do Vazio', description: 'Império do vazio', effect: { voidEmpire: true } },
  creation_power: { name: 'Poder de Criação', description: 'Cria qualquer coisa', effect: { creation: true } },
  supremacy: { name: 'Supremacia', description: 'Ser supremo absoluto', effect: { absolutePower: true } }
};

export function getPetById(id) {
  return PETS[id] || null;
}

export function getPetStats(pet) {
  if (!pet) return null;
  return {
    level: pet.level || 1,
    maxLevel: pet.maxLevel || 10,
    rarity: pet.rarity || 'common',
    passiveAbility: pet.passiveAbility || null,
  };
}

export function getPetsByCategory(category) {
  return Object.values(PETS).filter(p => p.category === category);
}

export function getPetsByRarity(rarity) {
  return Object.values(PETS).filter(p => p.rarity === rarity);
}

export function getPetEvolution(petId) {
  const pet = PETS[petId];
  if (!pet || !pet.evolution) return null;
  return PETS[pet.evolution] || null;
}

export function canEvolvePet(pet, currentLevel) {
  const evolution = getPetEvolution(pet.name);
  if (!evolution) return false;
  return currentLevel >= pet.maxLevel;
}

export function evolvePet(petId) {
  const evolution = getPetEvolution(petId);
  if (!evolution) return null;
  
  // Return the evolved pet
  return {
    ...evolution,
    level: 1, // Reset level for new form
    experience: 0
  };
}