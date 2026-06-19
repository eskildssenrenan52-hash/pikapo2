// Character Customization - 500+ organized options

const makeOptions = (count, builder) => Array.from({ length: count }, (_, i) => builder(i));

// Hair styles (50)
export const HAIR_STYLES = makeOptions(50, (i) => ({
  id: `hair_${i + 1}`,
  name: `Corte ${i + 1}`,
  icon: ['💇', '💇♂️', '💇♀️', '🧑', '👱', '👩', '🧔', '👨', '🧑🦱', '👩🦱'][i % 10],
  category: 'hair',
  cost: i < 10 ? 0 : 50,
  requirement: i < 20 ? null : { level: 5 + Math.floor(i / 10) * 5 }
}));

// Hair colors (30)
const hairColorArray = [
  '#1a1a1a', '#4a3728', '#8b6914', '#c4a050', '#d4a060', '#2a1a0a', '#6a4a2a',
  '#ff4444', '#ff6644', '#ff8844', '#44aaff', '#4488ff', '#44ff44', '#88ff44',
  '#ff44ff', '#ff44aa', '#aa44ff', '#44ffff', '#ffaa44', '#aaff44', '#ffffff',
  '#c0c0c0', '#888888', '#44ffaa', '#ff44cc', '#cc44ff', '#ff8844', '#aa8844',
  '#44aacc', '#ffcc44'
];
export const HAIR_COLORS = makeOptions(30, (i) => ({
  id: `hair_color_${i + 1}`,
  name: `Cor ${i + 1}`,
  color: hairColorArray[i],
  category: 'hair_color',
  cost: i < 8 ? 0 : 100
}));

// Skin tones (25)
const skinToneArray = [
  '#fce4d6', '#f8d4c0', '#f4c4a8', '#e8b898', '#dca888', '#d0a070',
  '#c89868', '#c08860', '#b87858', '#b07050', '#a86848', '#a06040',
  '#986038', '#905830', '#885028', '#804820', '#8b6c4e', '#a08060',
  '#6a4a3a', '#5a3a2a', '#4a2a1a', '#3a1a0a', '#f0d0b0', '#e0c0a0', '#d0b090'
];
export const SKIN_TONES = makeOptions(25, (i) => ({
  id: `skin_${i + 1}`,
  name: `Tom ${i + 1}`,
  color: skinToneArray[i],
  category: 'skin',
  cost: 0
}));

// Eye colors (25)
const eyeColorArray = [
  '#4a90d9', '#6a4a2a', '#2a8a2a', '#8a8a8a', '#1a1a1a', '#d94a2a',
  '#8a4ad9', '#d9d94a', '#4ad9d9', '#d94ad9', '#ff4400', '#00ff44',
  '#4400ff', '#ffaa00', '#00aaff', '#ff00aa', '#aa00ff', '#00ffaa',
  '#ff8888', '#88ff88', '#8888ff', '#ffff88', '#88ffff', '#ff88ff', '#aaaaff'
];
export const EYE_COLORS = makeOptions(25, (i) => ({
  id: `eyes_${i + 1}`,
  name: `Olhos ${i + 1}`,
  color: eyeColorArray[i],
  category: 'eyes',
  cost: i < 8 ? 0 : 80
}));

// Face types (20)
const faceIcons = ['😊', '😎', '🤠', '😇', '😈', '🤓', '😤', '🤔', '😏', '🫡'];
export const FACE_TYPES = makeOptions(20, (i) => ({
  id: `face_${i + 1}`,
  name: `Rosto ${i + 1}`,
  icon: faceIcons[i % 10],
  category: 'face',
  cost: i < 5 ? 0 : 200,
  requirement: i < 10 ? null : { level: 10 }
}));

// Body types (10)
const bodyNames = ['Atlético', 'Robusto', 'Esbelto', 'Musculoso', 'Largo', 'Compacto', 'Ágil', 'Imponente', 'Resistente', 'Equilibrado'];
export const BODY_TYPES = makeOptions(10, (i) => ({
  id: `body_${i + 1}`,
  name: bodyNames[i],
  icon: '🧍',
  category: 'body',
  cost: i < 3 ? 0 : 500,
  requirement: i < 5 ? null : { level: 15 }
}));

// Outfits (40)
const outfitNames = [
  'Aventureiro', 'Manto do Andarilho', 'Túnica Arcana', 'Armadura do Guarda',
  'Traje do Caçador', 'Vestes do Sábio', 'Colete de Couro', 'Manto das Sombras',
  'Uniforme Real', 'Traje do Nômade', 'Armadura Celestial', 'Veste Elemental',
  'Capa do Errante', 'Vestes do Mestre', 'Armadura do Cruzado', 'Manto do Dragão',
  'Traje do Assassino', 'Túnica Sagrada', 'Armadura Demoníaca', 'Veste da Natureza',
  'Capa do Mago', 'Armadura de Batalha', 'Manto da Fênix', 'Veste do Trovão',
  'Traje do Berserker', 'Armadura Esquelética', 'Manto Angelical', 'Veste do Vazio',
  'Capa das Estrelas', 'Armadura Titânica', 'Traje do Gladiador', 'Veste Etérea',
  'Manto do Caos', 'Armadura Rúnica', 'Capa do Vigilante', 'Veste Ancestral',
  'Traje do Paladino', 'Manto da Meia-Noite', 'Armadura Forjada', 'Veste Lendária'
];
const outfitIcons = ['🧥', '🦺', '👕', '🥋', '🦸', '🧙', '🥷', '🦹'];
export const OUTFITS = makeOptions(40, (i) => ({
  id: `outfit_${i + 1}`,
  name: outfitNames[i],
  icon: outfitIcons[i % 8],
  category: 'outfit',
  cost: i < 5 ? 0 : (i < 15 ? 200 : i < 30 ? 1000 : 5000),
  requirement: i < 10 ? null : i < 25 ? { level: 10 } : { level: 25 }
}));

// Accessories (40)
const accNames = [
  'Sem Acessório', 'Chapéu de Aventureiro', 'Óculos Redondos', 'Máscara de Ladrão',
  'Tiara de Flores', 'Capuz Simples', 'Óculos Escuros', 'Bandana Vermelha',
  'Coroa de Espinhos', 'Véu Místico', 'Chapéu de Bruxo', 'Monóculo Dourado',
  'Elmo de Cavaleiro', 'Máscara Oni', 'Grinalda de Louros', 'Capuz de Assassino',
  'Chapéu de Pirata', 'Óculos de Proteção', 'Diadema Real', 'Máscara Demoníaca',
  'Gorro de Inverno', 'Viseira Tecnológica', 'Coroa de Ossos', 'Capuz Sombrio',
  'Chapéu de Caçador', 'Lentes Arcanas', 'Máscara de Festival', 'Elmo Draconiano',
  'Chapéu de Cogumelo', 'Óculos Estelares', 'Faixa do Guerreiro', 'Máscara Fantasmal',
  'Coroa Angelical', 'Capuz do Vazio', 'Chapéu do Viajante', 'Lentes do Vidente',
  'Elmo de Batalha', 'Máscara do Caos', 'Tiara Celestial', 'Capuz da Morte'
];
const accIcons = ['🎩', '👒', '🧢', '⛑️', '👑', '🕶️', '🥽', '😷'];
export const ACCESSORIES = makeOptions(40, (i) => ({
  id: `acc_${i + 1}`,
  name: accNames[i],
  icon: accIcons[i % 8],
  category: 'accessory',
  cost: i < 8 ? 0 : (i < 20 ? 150 : 800),
  requirement: i < 15 ? null : { level: 15 }
}));

// Back items (30)
const backNames = [
  'Sem Capa', 'Capa do Viajante', 'Manto Leve', 'Capa de Batalha',
  'Asas de Fada', 'Manto Arcano', 'Capa das Sombras', 'Asas Demoníacas',
  'Manto Real', 'Capa de Fogo', 'Asas Angelicais', 'Manto do Sábio',
  'Capa do Caçador', 'Asas de Dragão', 'Manto Estelar', 'Capa do Berserker',
  'Asas Mecânicas', 'Manto do Vazio', 'Capa da Fênix', 'Asas Etéreas',
  'Manto Glacial', 'Capa do Cruzado', 'Asas de Morcego', 'Manto da Tempestade',
  'Capa Rúnica', 'Asas de Cristal', 'Manto do Caos', 'Capa Lendária',
  'Asas Celestiais', 'Manto Supremo'
];
const backIcons = ['🧣', '🦋', '🦅', '🦇', '🪽', '🔥', '❄️', '⚡'];
export const BACK_ITEMS = makeOptions(30, (i) => ({
  id: `back_${i + 1}`,
  name: backNames[i],
  icon: backIcons[i % 8],
  category: 'back',
  cost: i < 5 ? 0 : (i < 15 ? 300 : i < 25 ? 2000 : 8000),
  requirement: i < 10 ? null : i < 20 ? { level: 12 } : { level: 30 }
}));

// Auras (25)
const auraNames = [
  'Sem Aura', 'Brilho Suave', 'Chamas Leves', 'Aura Sombria',
  'Luz Sagrada', 'Faíscas Elétricas', 'Névoa Gélida', 'Brilho Estelar',
  'Aura do Dragão', 'Chamas do Fênix', 'Luz Arcana', 'Névoa Venenosa',
  'Aura da Tempestade', 'Brilho Lunar', 'Chamas Infernais', 'Luz Celestial',
  'Aura do Caos', 'Névoa Espectral', 'Brilho de Cristal', 'Chamas Azuis',
  'Aura do Vazio', 'Luz Radiante', 'Névoa do Trovão', 'Brilho Ancestral', 'Aura Divina'
];
const auraIcons = ['✨', '🔥', '💜', '❄️', '⚡', '🌟', '💀', '🌀'];
export const AURAS = makeOptions(25, (i) => ({
  id: `aura_${i + 1}`,
  name: auraNames[i],
  icon: auraIcons[i % 8],
  category: 'aura',
  cost: i < 3 ? 0 : (i < 10 ? 500 : i < 20 ? 3000 : 10000),
  requirement: i < 8 ? null : i < 18 ? { level: 20 } : { level: 35 }
}));

// Weapon skins (50)
const wskinNames = [
  'Padrão', 'Gume Flamejante', 'Lâmina Gélida', 'Fio Sombrio',
  'Lâmina Radiante', 'Gume do Trovão', 'Fio Venenoso', 'Lâmina Arcana',
  'Gume Sangrento', 'Fio Fantasmal', 'Lâmina de Cristal', 'Gume Demoníaco',
  'Fio Celestial', 'Lâmina do Caos', 'Gume do Vazio', 'Fio Dracônico',
  'Lâmina Etérea', 'Gume Cósmico', 'Fio Infernal', 'Lâmina Ancestral',
  'Gume da Tempestade', 'Fio Lunar', 'Lâmina Solar', 'Gume do Abismo',
  'Fio Rúnico', 'Lâmina Espectral', 'Gume de Jade', 'Fio de Ônix',
  'Lâmina de Rubi', 'Gume de Safira', 'Fio de Esmeralda', 'Lâmina de Diamante',
  'Gume de Obsidiana', 'Fio de Ametista', 'Lâmina de Topázio', 'Gume de Quartzo',
  'Fio de Coral', 'Lâmina de Âmbar', 'Gume de Pérola', 'Fio de Marfim',
  'Lâmina Carmesim', 'Gume Azulado', 'Fio Esmeralda', 'Lâmina Dourada',
  'Gume Prateado', 'Fio Bronze', 'Lâmina de Aço', 'Gume de Ferro',
  'Fio Enferrujado', 'Lâmina Lendária'
];
const wskinIcons = ['⚔️', '🗡️', '🔪', '🪓', '🔨', '🏹', '🪄', '🔮'];
export const WEAPON_SKINS = makeOptions(50, (i) => ({
  id: `wskin_${i + 1}`,
  name: wskinNames[i],
  icon: wskinIcons[i % 8],
  category: 'weapon_skin',
  cost: i < 3 ? 0 : (i < 20 ? 300 : i < 40 ? 2000 : 8000),
  requirement: i < 10 ? null : i < 30 ? { level: 15 } : { level: 30 }
}));

// Mounts (20)
const mountNames = [
  'Sem Montaria', 'Cavalo Marrom', 'Cavalo Branco', 'Cavalo Negro',
  'Lobo Cinzento', 'Tigre Dentes-de-Sabre', 'Grifo Jovem', 'Dragão Menor',
  'Cavalo de Batalha', 'Pantera Negra', 'Urso de Montaria', 'Raptor',
  'Wyvern Jovem', 'Cavalo Espectral', 'Lobo Infernal', 'Fênix Jovem',
  'Unicórnio', 'Pégaso', 'Dragão de Gelo', 'Cavalo Alado'
];
const mountIcons = ['🐴', '🐺', '🐅', '🐉', '🦅', '🐻', '🦖', '🦄'];
export const MOUNTS = makeOptions(20, (i) => ({
  id: `mount_${i + 1}`,
  name: mountNames[i],
  icon: mountIcons[i % 8],
  category: 'mount',
  cost: i < 2 ? 0 : (i < 8 ? 1000 : i < 15 ? 5000 : 15000),
  requirement: i < 3 ? null : i < 8 ? { level: 10 } : i < 15 ? { level: 25 } : { level: 40 }
}));

// Emotes (35)
const emoteNames = [
  'Aceno', 'Dança', 'Rir', 'Chorar', 'Aplaudir', 'Apontar', 'Sentar', 'Dormir',
  'Raiva', 'Medo', 'Celebrar', 'Pensar', 'Surpreso', 'Cantar', 'Orar',
  'Saudação', 'Flexionar', 'Desafio', 'Meditar', 'Vibrar', 'Provocar', 'Curvar',
  'Acenar Não', 'Cansado', 'Confuso', 'Corajoso', 'Determinado', 'Facepalm',
  'Joia', 'Vitória', 'Coração', 'Beijo', 'Tchau', 'Fúria', 'Duvidoso'
];
const emoteIcons = ['👋', '💃', '😂', '😢', '👏', '👉', '🧘', '😴'];
export const EMOTES = makeOptions(35, (i) => ({
  id: `emote_${i + 1}`,
  name: emoteNames[i],
  icon: emoteIcons[i % 8],
  category: 'emote',
  cost: 0
}));

// Pets (25)
const petNames = [
  'Sem Pet', 'Cão Filhote', 'Gato Preto', 'Coruja', 'Raposa',
  'Dragão Bebê', 'Fênix Filhote', 'Coelho', 'Lobinho', 'Morcego',
  'Slime Azul', 'Fada', 'Esquilo', 'Tartaruga', 'Panda Bebê',
  'Unicórnio Bebê', 'Serpente', 'Falcão', 'Pantera Filhote', 'Golem Pequeno',
  'Fantasma', 'Ouriço', 'Grifo Filhote', 'Wyrm Bebê', 'Anjo Guardião'
];
const petIcons = ['🐕', '🐈', '🦉', '🦊', '🐉', '🐇', '🐺', '🦇'];
export const PETS = makeOptions(25, (i) => ({
  id: `pet_${i + 1}`,
  name: petNames[i],
  icon: petIcons[i % 8],
  category: 'pet',
  cost: i < 2 ? 0 : (i < 10 ? 500 : i < 20 ? 3000 : 10000),
  requirement: i < 5 ? null : i < 15 ? { level: 15 } : { level: 35 }
}));

// All customization options combined
export const ALL_CUSTOMIZATION = [
  ...HAIR_STYLES.map(c => ({ ...c, subcategory: 'Cabelo' })),
  ...HAIR_COLORS.map(c => ({ ...c, subcategory: 'Cor do Cabelo' })),
  ...SKIN_TONES.map(c => ({ ...c, subcategory: 'Tom de Pele' })),
  ...EYE_COLORS.map(c => ({ ...c, subcategory: 'Olhos' })),
  ...FACE_TYPES.map(c => ({ ...c, subcategory: 'Rosto' })),
  ...BODY_TYPES.map(c => ({ ...c, subcategory: 'Corpo' })),
  ...OUTFITS.map(c => ({ ...c, subcategory: 'Traje' })),
  ...ACCESSORIES.map(c => ({ ...c, subcategory: 'Acessórios' })),
  ...BACK_ITEMS.map(c => ({ ...c, subcategory: 'Costas' })),
  ...AURAS.map(c => ({ ...c, subcategory: 'Aura' })),
  ...WEAPON_SKINS.map(c => ({ ...c, subcategory: 'Skin da Arma' })),
  ...MOUNTS.map(c => ({ ...c, subcategory: 'Montaria' })),
  ...EMOTES.map(c => ({ ...c, subcategory: 'Emotes' })),
  ...PETS.map(c => ({ ...c, subcategory: 'Pet' }))
];

export const CUSTOMIZATION_CATEGORIES = [
  'hair', 'hair_color', 'skin', 'eyes', 'face', 'body',
  'outfit', 'accessory', 'back', 'aura', 'weapon_skin',
  'mount', 'emote', 'pet'
];

export const CUSTOMIZATION_CATEGORY_NAMES = {
  hair: '💇 Cabelo',
  hair_color: '🎨 Cor do Cabelo',
  skin: '🧑 Tom de Pele',
  eyes: '👁️ Olhos',
  face: '😊 Rosto',
  body: '🧍 Corpo',
  outfit: '👘 Trajes',
  accessory: '👑 Acessórios',
  back: '🦋 Costas',
  aura: '✨ Auras',
  weapon_skin: '⚔️ Skins de Arma',
  mount: '🐴 Montarias',
  emote: '💬 Emotes',
  pet: '🐾 Pets'
};

export function getDefaultCustomization() {
  return {
    hair: 'hair_1',
    hair_color: 'hair_color_1',
    skin: 'skin_1',
    eyes: 'eyes_1',
    face: 'face_1',
    body: 'body_1',
    outfit: 'outfit_1',
    accessory: 'acc_1',
    back: 'back_1',
    aura: 'aura_1',
    weapon_skin: 'wskin_1',
    mount: 'mount_1',
    emote: 'emote_1',
    pet: 'pet_1'
  };
}

export function getCustomizationCount() {
  return ALL_CUSTOMIZATION.length;
}