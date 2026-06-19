export const QUEST_DATABASE = [
  {
    id: 'tutorial_1',
    name: 'Primeiros Passos',
    description: 'O Ancião Aldric precisa de sua ajuda. Derrote 5 Geleias nas planícies próximas.',
    npcId: 'elder',
    type: 'kill',
    targets: [{ family: 'slime', count: 5 }],
    levelReq: 1,
    rewards: { exp: 100, gold: 50, items: ['wooden_sword'] },
    next: 'tutorial_2'
  },
  {
    id: 'tutorial_2',
    name: 'Equipamento Básico',
    description: 'Fale com o Ferreiro Garen e obtenha seu primeiro equipamento.',
    npcId: 'smith',
    type: 'talk',
    talkTo: 'smith',
    levelReq: 2,
    rewards: { exp: 80, gold: 30, items: ['leather_armor', 'leather_cap'] },
    next: 'hunt_wolves'
  },
  {
    id: 'hunt_wolves',
    name: 'Ameaça Lupina',
    description: 'Lobos estão atacando os viajantes. Elimine 10 Lobos.',
    npcId: 'elder',
    type: 'kill',
    targets: [{ family: 'wolf', count: 10 }],
    levelReq: 3,
    rewards: { exp: 300, gold: 120, items: ['iron_sword'] },
    next: 'explore_forest'
  },
  {
    id: 'explore_forest',
    name: 'Explorar a Floresta',
    description: 'Aventure-se na floresta e derrote 8 Aranhas e 5 Javalis.',
    npcId: 'elder',
    type: 'kill',
    targets: [{ family: 'spider', count: 8 }, { family: 'boar', count: 5 }],
    levelReq: 5,
    rewards: { exp: 500, gold: 200, items: ['leather_armor'] }
  },
  {
    id: 'potion_gathering',
    name: 'Ingredientes da Alquimista',
    description: 'Colete 5 Ervas Básicas para a Alquimista Mora.',
    npcId: 'alchemist',
    type: 'collect',
    targets: [{ item: 'herb_basic', count: 5 }],
    levelReq: 3,
    rewards: { exp: 150, gold: 80, items: ['health_potion_s', 'health_potion_s', 'mana_potion_s'] }
  },
  {
    id: 'goblin_menace',
    name: 'Ameaça Goblin',
    description: 'Goblins invadiram as colinas. Derrote 15 Goblins.',
    npcId: 'elder',
    type: 'kill',
    targets: [{ family: 'goblin', count: 15 }],
    levelReq: 8,
    rewards: { exp: 800, gold: 350 }
  },
  {
    id: 'forest_boss',
    name: 'O Guardião Antigo',
    description: 'Um ser ancestral protege o coração da floresta. Derrote-o.',
    npcId: 'trainer',
    type: 'kill_boss',
    targets: [{ boss: 'forest_guardian', count: 1 }],
    levelReq: 12,
    rewards: { exp: 2000, gold: 800, items: ['crystal_staff'] }
  },
  {
    id: 'desert_expedition',
    name: 'Expedição ao Deserto',
    description: 'Explore o deserto e derrote 10 Escorpiões e 5 Múmias.',
    npcId: 'elder',
    type: 'kill',
    targets: [{ family: 'scorpion', count: 10 }, { family: 'mummy', count: 5 }],
    levelReq: 15,
    rewards: { exp: 1500, gold: 600 }
  },
  {
    id: 'mountain_climb',
    name: 'Ascensão à Montanha',
    description: 'Enfrente os perigos da montanha. Derrote 5 Golems e 3 Harpias.',
    npcId: 'trainer',
    type: 'kill',
    targets: [{ family: 'golem', count: 5 }, { family: 'harpy', count: 3 }],
    levelReq: 22,
    rewards: { exp: 3000, gold: 1200, items: ['plate_armor'] }
  },
  {
    id: 'dark_incursion',
    name: 'Incursão Sombria',
    description: 'As Terras Sombrias despertaram. Derrote 10 Esqueletos e 5 Demônios.',
    npcId: 'trainer',
    type: 'kill',
    targets: [{ family: 'skeleton', count: 10 }, { family: 'demon', count: 5 }],
    levelReq: 30,
    rewards: { exp: 5000, gold: 2000 }
  },
  {
    id: 'final_boss',
    name: 'O Senhor das Sombras',
    description: 'O mal supremo aguarda. Derrote o Senhor das Sombras para salvar o mundo.',
    npcId: 'elder',
    type: 'kill_boss',
    targets: [{ boss: 'shadow_lord', count: 1 }],
    levelReq: 45,
    rewards: { exp: 20000, gold: 10000, items: ['dragon_slayer'] }
  }
];

export function getAvailableQuests(playerLevel, completedQuests, activeQuests) {
  return QUEST_DATABASE.filter(q => {
    if (completedQuests.includes(q.id)) return false;
    if (activeQuests.some(aq => aq.id === q.id)) return false;
    if (q.levelReq > playerLevel) return false;
    return true;
  });
}