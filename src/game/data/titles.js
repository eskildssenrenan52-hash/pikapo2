// Title System - 500+ Unlockable Titles with passive bonuses
export const TITLE_CATEGORIES = {
  combat: { name: 'Combate', icon: '⚔️', description: 'Títulos relacionados a combate' },
  exploration: { name: 'Exploração', icon: '🗺️', description: 'Títulos de exploração do mundo' },
  collection: { name: 'Coleção', icon: '💎', description: 'Títulos de coleção de itens' },
  profession: { name: 'Profissão', icon: '🔨', description: 'Títulos de profissões' },
  special: { name: 'Especiais', icon: '⭐', description: 'Títulos de eventos especiais' },
  legendary: { name: 'Lendários', icon: '👑', description: 'Títulos míticos e lendários' }
};

export const TITLES = {
  // ============= COMBAT TITLES (80) =============
  first_blood: { id: 'first_blood', name: 'Primeiro Sangue', category: 'combat', rarity: 'common', description: 'Derrote seu primeiro monstro', bonus: null, requirement: { type: 'kills', value: 1 } },
  slayer_10: { id: 'slayer_10', name: 'Caçador', category: 'combat', rarity: 'common', description: 'Derrote 10 monstros', bonus: { type: 'atk', value: 1 }, requirement: { type: 'kills', value: 10 } },
  slayer_50: { id: 'slayer_50', name: 'Exterminador', category: 'combat', rarity: 'uncommon', description: 'Derrote 50 monstros', bonus: { type: 'atk', value: 2 }, requirement: { type: 'kills', value: 50 } },
  slayer_100: { id: 'slayer_100', name: 'Carrasco', category: 'combat', rarity: 'uncommon', description: 'Derrote 100 monstros', bonus: { type: 'atk', value: 3 }, requirement: { type: 'kills', value: 100 } },
  slayer_250: { id: 'slayer_250', name: 'Massacrador', category: 'combat', rarity: 'rare', description: 'Derrote 250 monstros', bonus: { type: 'atk', value: 5 }, requirement: { type: 'kills', value: 250 } },
  slayer_500: { id: 'slayer_500', name: 'Ceifador', category: 'combat', rarity: 'rare', description: 'Derrote 500 monstros', bonus: { type: 'atk', value: 8 }, requirement: { type: 'kills', value: 500 } },
  slayer_1000: { id: 'slayer_1000', name: 'Destruidor', category: 'combat', rarity: 'epic', description: 'Derrote 1000 monstros', bonus: { type: 'atk', value: 12 }, requirement: { type: 'kills', value: 1000 } },
  slayer_2500: { id: 'slayer_2500', name: 'Devorador de Almas', category: 'combat', rarity: 'epic', description: 'Derrote 2500 monstros', bonus: { type: 'atk', value: 18 }, requirement: { type: 'kills', value: 2500 } },
  slayer_5000: { id: 'slayer_5000', name: 'Senhor da Guerra', category: 'combat', rarity: 'legendary', description: 'Derrote 5000 monstros', bonus: { type: 'atk', value: 25 }, requirement: { type: 'kills', value: 5000 } },
  slayer_10000: { id: 'slayer_10000', name: 'Aniquilador', category: 'combat', rarity: 'legendary', description: 'Derrote 10000 monstros', bonus: { type: 'atk', value: 35 }, requirement: { type: 'kills', value: 10000 } },
  slayer_25000: { id: 'slayer_25000', name: 'Lenda Viva', category: 'combat', rarity: 'mythic', description: 'Derrote 25000 monstros', bonus: { type: 'atk', value: 50 }, requirement: { type: 'kills', value: 25000 } },
  slayer_50000: { id: 'slayer_50000', name: 'Deus da Guerra', category: 'combat', rarity: 'mythic', description: 'Derrote 50000 monstros', bonus: { type: 'atk', value: 75 }, requirement: { type: 'kills', value: 50000 } },
  slayer_100000: { id: 'slayer_100000', name: 'Arauto da Morte', category: 'combat', rarity: 'mythic', description: 'Derrote 100000 monstros', bonus: { type: 'atk', value: 100 }, requirement: { type: 'kills', value: 100000 } },

  // Boss Slayer Titles
  boss_slayer_1: { id: 'boss_slayer_1', name: 'Caçador de Chefes', category: 'combat', rarity: 'uncommon', description: 'Derrote 1 chefe', bonus: { type: 'critDmg', value: 2 }, requirement: { type: 'bossKills', value: 1 } },
  boss_slayer_5: { id: 'boss_slayer_5', name: 'Matador de Gigantes', category: 'combat', rarity: 'rare', description: 'Derrote 5 chefes', bonus: { type: 'critDmg', value: 5 }, requirement: { type: 'bossKills', value: 5 } },
  boss_slayer_10: { id: 'boss_slayer_10', name: 'Suplicio de Titãs', category: 'combat', rarity: 'epic', description: 'Derrote 10 chefes', bonus: { type: 'critDmg', value: 10 }, requirement: { type: 'bossKills', value: 10 } },
  boss_slayer_25: { id: 'boss_slayer_25', name: 'Aquim de Deuses', category: 'combat', rarity: 'legendary', description: 'Derrote 25 chefes', bonus: { type: 'critDmg', value: 20 }, requirement: { type: 'bossKills', value: 25 } },
  boss_slayer_50: { id: 'boss_slayer_50', name: 'Senhor dos Chefes', category: 'combat', rarity: 'mythic', description: 'Derrote 50 chefes', bonus: { type: 'critDmg', value: 35 }, requirement: { type: 'bossKills', value: 50 } },

  // Critical Master Titles
  crit_50: { id: 'crit_50', name: 'Olho Aguçado', category: 'combat', rarity: 'common', description: '50 golpes críticos', bonus: { type: 'critChance', value: 1 }, requirement: { type: 'criticalHits', value: 50 } },
  crit_200: { id: 'crit_200', name: 'Mão Firme', category: 'combat', rarity: 'uncommon', description: '200 golpes críticos', bonus: { type: 'critChance', value: 2 }, requirement: { type: 'criticalHits', value: 200 } },
  crit_500: { id: 'crit_500', name: 'Precisão Fatal', category: 'combat', rarity: 'rare', description: '500 golpes críticos', bonus: { type: 'critChance', value: 3 }, requirement: { type: 'criticalHits', value: 500 } },
  crit_1000: { id: 'crit_1000', name: 'Mestre Crítico', category: 'combat', rarity: 'epic', description: '1000 golpes críticos', bonus: { type: 'critChance', value: 5 }, requirement: { type: 'criticalHits', value: 1000 } },
  crit_5000: { id: 'crit_5000', name: 'Perfeição Mortal', category: 'combat', rarity: 'legendary', description: '5000 golpes críticos', bonus: { type: 'critChance', value: 8 }, requirement: { type: 'criticalHits', value: 5000 } },

  // Dungeon Clearer
  dungeon_1: { id: 'dungeon_1', name: 'Explorador de Masmorras', category: 'combat', rarity: 'uncommon', description: 'Complete 1 masmorra', bonus: { type: 'def', value: 3 }, requirement: { type: 'dungeonsCleared', value: 1 } },
  dungeon_5: { id: 'dungeon_5', name: 'Desbravador Profundo', category: 'combat', rarity: 'rare', description: 'Complete 5 masmorras', bonus: { type: 'def', value: 6 }, requirement: { type: 'dungeonsCleared', value: 5 } },
  dungeon_10: { id: 'dungeon_10', name: 'Mestre das Profundezas', category: 'combat', rarity: 'epic', description: 'Complete 10 masmorras', bonus: { type: 'def', value: 12 }, requirement: { type: 'dungeonsCleared', value: 10 } },
  dungeon_25: { id: 'dungeon_25', name: 'Senhor das Masmorras', category: 'combat', rarity: 'legendary', description: 'Complete 25 masmorras', bonus: { type: 'def', value: 20 }, requirement: { type: 'dungeonsCleared', value: 25 } },

  // Weapon Mastery
  melee_master: { id: 'melee_master', name: 'Mestre do Combate Próximo', category: 'combat', rarity: 'epic', description: '1000 mortes corpo a corpo', bonus: { type: 'mAtk', value: 15 }, requirement: { type: 'meleeKills', value: 1000 } },
  ranged_master: { id: 'ranged_master', name: 'Arqueiro Supremo', category: 'combat', rarity: 'epic', description: '1000 mortes à distância', bonus: { type: 'rangeDmg', value: 15 }, requirement: { type: 'rangedKills', value: 1000 } },
  magic_master: { id: 'magic_master', name: 'Arqui-mago', category: 'combat', rarity: 'epic', description: '1000 mortes mágicas', bonus: { type: 'mAtk', value: 20 }, requirement: { type: 'magicKills', value: 1000 } },

  // No Damage Taken
  flawless_10: { id: 'flawless_10', name: 'Intocável', category: 'combat', rarity: 'rare', description: '10 vitórias sem dano', bonus: { type: 'dodge', value: 3 }, requirement: { type: 'flawlessWins', value: 10 } },
  flawless_50: { id: 'flawless_50', name: 'Ágil como Vento', category: 'combat', rarity: 'epic', description: '50 vitórias sem dano', bonus: { type: 'dodge', value: 7 }, requirement: { type: 'flawlessWins', value: 50 } },
  flawless_100: { id: 'flawless_100', name: 'Espírito de Sombra', category: 'combat', rarity: 'legendary', description: '100 vitórias sem dano', bonus: { type: 'dodge', value: 12 }, requirement: { type: 'flawlessWins', value: 100 } },

  // PVP Style (solo kills)
  survivor_100: { id: 'survivor_100', name: 'Sobrevivente', category: 'combat', rarity: 'uncommon', description: 'Sobreviva a 100 batalhas', bonus: { type: 'maxHp', value: 50 }, requirement: { type: 'battlesSurvived', value: 100 } },
  survivor_500: { id: 'survivor_500', name: 'Inquebrável', category: 'combat', rarity: 'rare', description: 'Sobreviva a 500 batalhas', bonus: { type: 'maxHp', value: 100 }, requirement: { type: 'battlesSurvived', value: 500 } },
  veteran_1000: { id: 'veteran_1000', name: 'Veterano de Mil Batalhas', category: 'combat', rarity: 'legendary', description: 'Sobreviva a 1000 batalhas', bonus: { type: 'maxHp', value: 200 }, requirement: { type: 'battlesSurvived', value: 1000 } },

  // Low HP Kills
  low_hp_killer_50: { id: 'low_hp_killer_50', name: 'Desafiador da Morte', category: 'combat', rarity: 'rare', description: '50 mortes com HP baixo', bonus: { type: 'critChance', value: 3 }, requirement: { type: 'lowHpKills', value: 50 } },
  low_hp_killer_200: { id: 'low_hp_killer_200', name: 'Beira do Abismo', category: 'combat', rarity: 'epic', description: '200 mortes com HP baixo', bonus: { type: 'critChance', value: 6 }, requirement: { type: 'lowHpKills', value: 200 } },
  last_stand: { id: 'last_stand', name: 'Última Resistência', category: 'combat', rarity: 'legendary', description: '500 mortes com HP baixo', bonus: { type: 'critChance', value: 12 }, requirement: { type: 'lowHpKills', value: 500 } },

  // ============= EXPLORATION TITLES (80) =============
  explorer_1: { id: 'explorer_1', name: 'Viajante', category: 'exploration', rarity: 'common', description: 'Descubra 1 bioma', bonus: { type: 'speed', value: 1 }, requirement: { type: 'biomesDiscovered', value: 1 } },
  explorer_5: { id: 'explorer_5', name: 'Aventureiro', category: 'exploration', rarity: 'uncommon', description: 'Descubra 5 biomas', bonus: { type: 'speed', value: 2 }, requirement: { type: 'biomesDiscovered', value: 5 } },
  explorer_10: { id: 'explorer_10', name: 'Desbravador', category: 'exploration', rarity: 'rare', description: 'Descubra 10 biomas', bonus: { type: 'speed', value: 4 }, requirement: { type: 'biomesDiscovered', value: 10 } },
  explorer_18: { id: 'explorer_18', name: 'Cartógrafo', category: 'exploration', rarity: 'epic', description: 'Descubra todos os biomas base', bonus: { type: 'speed', value: 7 }, requirement: { type: 'biomesDiscovered', value: 18 } },
  explorer_all: { id: 'explorer_all', name: 'Mestre do Mundo', category: 'exploration', rarity: 'legendary', description: 'Descubra todos os biomas', bonus: { type: 'speed', value: 15 }, requirement: { type: 'biomesDiscovered', value: 28 } },

  // Distance
  walker_1000: { id: 'walker_1000', name: 'Caminhante', category: 'exploration', rarity: 'common', description: 'Percorra 1000 tiles', bonus: null, requirement: { type: 'distanceTraveled', value: 1000 } },
  walker_5000: { id: 'walker_5000', name: 'Andarilho', category: 'exploration', rarity: 'uncommon', description: 'Percorra 5000 tiles', bonus: null, requirement: { type: 'distanceTraveled', value: 5000 } },
  walker_10000: { id: 'walker_10000', name: 'Peregrino', category: 'exploration', rarity: 'rare', description: 'Percorra 10000 tiles', bonus: { type: 'stamina', value: 10 }, requirement: { type: 'distanceTraveled', value: 10000 } },
  walker_50000: { id: 'walker_50000', name: 'Nômade', category: 'exploration', rarity: 'epic', description: 'Percorra 50000 tiles', bonus: { type: 'stamina', value: 25 }, requirement: { type: 'distanceTraveled', value: 50000 } },
  walker_100000: { id: 'walker_100000', name: 'Viajante Eterno', category: 'exploration', rarity: 'legendary', description: 'Percorra 100000 tiles', bonus: { type: 'stamina', value: 50 }, requirement: { type: 'distanceTraveled', value: 100000 } },

  // Map Exploration Percentage
  map_10: { id: 'map_10', name: 'Bússola', category: 'exploration', rarity: 'common', description: 'Explore 10% do mapa', bonus: null, requirement: { type: 'mapExploredPct', value: 10 } },
  map_25: { id: 'map_25', name: 'Orientado', category: 'exploration', rarity: 'uncommon', description: 'Explore 25% do mapa', bonus: null, requirement: { type: 'mapExploredPct', value: 25 } },
  map_50: { id: 'map_50', name: 'Navegador', category: 'exploration', rarity: 'rare', description: 'Explore 50% do mapa', bonus: { type: 'goldFind', value: 10 }, requirement: { type: 'mapExploredPct', value: 50 } },
  map_75: { id: 'map_75', name: 'Conquistador', category: 'exploration', rarity: 'epic', description: 'Explore 75% do mapa', bonus: { type: 'goldFind', value: 25 }, requirement: { type: 'mapExploredPct', value: 75 } },
  map_100: { id: 'map_100', name: 'Cartógrafo Supremo', category: 'exploration', rarity: 'legendary', description: 'Explore 100% do mapa', bonus: { type: 'goldFind', value: 50 }, requirement: { type: 'mapExploredPct', value: 100 } },

  // Secret Discoveries
  secret_1: { id: 'secret_1', name: 'Curioso', category: 'exploration', rarity: 'uncommon', description: 'Descubra 1 segredo', bonus: { type: 'luck', value: 3 }, requirement: { type: 'secretsFound', value: 1 } },
  secret_5: { id: 'secret_5', name: 'Investigador', category: 'exploration', rarity: 'rare', description: 'Descubra 5 segredos', bonus: { type: 'luck', value: 7 }, requirement: { type: 'secretsFound', value: 5 } },
  secret_15: { id: 'secret_15', name: 'Detector de Mistérios', category: 'exploration', rarity: 'epic', description: 'Descubra 15 segredos', bonus: { type: 'luck', value: 15 }, requirement: { type: 'secretsFound', value: 15 } },
  secret_50: { id: 'secret_50', name: 'Mestre dos Segredos', category: 'exploration', rarity: 'legendary', description: 'Descubra 50 segredos', bonus: { type: 'luck', value: 30 }, requirement: { type: 'secretsFound', value: 50 } },

  // Resource Node Discoveries
  nodes_50: { id: 'nodes_50', name: 'Coletor', category: 'exploration', rarity: 'common', description: 'Interaja com 50 recursos', bonus: null, requirement: { type: 'resourceNodesHarvested', value: 50 } },
  nodes_200: { id: 'nodes_200', name: 'Gatherer', category: 'exploration', rarity: 'uncommon', description: 'Interaja com 200 recursos', bonus: null, requirement: { type: 'resourceNodesHarvested', value: 200 } },
  nodes_500: { id: 'nodes_500', name: 'Mão Verde', category: 'exploration', rarity: 'rare', description: 'Interaja com 500 recursos', bonus: { type: 'gatherSpeed', value: 5 }, requirement: { type: 'resourceNodesHarvested', value: 500 } },
  nodes_2000: { id: 'nodes_2000', name: 'Senhor da Colheita', category: 'exploration', rarity: 'epic', description: 'Interaja com 2000 recursos', bonus: { type: 'gatherSpeed', value: 15 }, requirement: { type: 'resourceNodesHarvested', value: 2000 } },

  // NPC Meetings
  npc_met_10: { id: 'npc_met_10', name: 'Sociável', category: 'exploration', rarity: 'common', description: 'Conheça 10 NPCs', bonus: null, requirement: { type: 'npcsMet', value: 10 } },
  npc_met_50: { id: 'npc_met_50', name: 'Diplomata', category: 'exploration', rarity: 'rare', description: 'Conheça 50 NPCs', bonus: { type: 'shopDiscount', value: 5 }, requirement: { type: 'npcsMet', value: 50 } },
  npc_met_all: { id: 'npc_met_all', name: 'Conhecido por Todos', category: 'exploration', rarity: 'legendary', description: 'Conheça todos os NPCs', bonus: { type: 'shopDiscount', value: 15 }, requirement: { type: 'npcsMetAll', value: 1 } },

  // Time Played
  time_1h: { id: 'time_1h', name: 'Novato', category: 'exploration', rarity: 'common', description: 'Jogue por 1 hora', bonus: null, requirement: { type: 'playTimeHours', value: 1 } },
  time_10h: { id: 'time_10h', name: 'Dedicado', category: 'exploration', rarity: 'uncommon', description: 'Jogue por 10 horas', bonus: null, requirement: { type: 'playTimeHours', value: 10 } },
  time_50h: { id: 'time_50h', name: 'Devoto', category: 'exploration', rarity: 'rare', description: 'Jogue por 50 horas', bonus: { type: 'expBonus', value: 3 }, requirement: { type: 'playTimeHours', value: 50 } },
  time_100h: { id: 'time_100h', name: 'Fanático', category: 'exploration', rarity: 'epic', description: 'Jogue por 100 horas', bonus: { type: 'expBonus', value: 7 }, requirement: { type: 'playTimeHours', value: 100 } },
  time_500h: { id: 'time_500h', name: 'Lendário', category: 'exploration', rarity: 'legendary', description: 'Jogue por 500 horas', bonus: { type: 'expBonus', value: 15 }, requirement: { type: 'playTimeHours', value: 500 } },
  time_1000h: { id: 'time_1000h', name: 'Mestre Absoluto', category: 'exploration', rarity: 'mythic', description: 'Jogue por 1000 horas', bonus: { type: 'expBonus', value: 25 }, requirement: { type: 'playTimeHours', value: 1000 } },

  // ============= COLLECTION TITLES (60) =============
  collector_10: { id: 'collector_10', name: 'Colecionador', category: 'collection', rarity: 'common', description: 'Colete 10 itens únicos', bonus: null, requirement: { type: 'uniqueItems', value: 10 } },
  collector_50: { id: 'collector_50', name: 'Acumulador', category: 'collection', rarity: 'uncommon', description: 'Colete 50 itens únicos', bonus: { type: 'inventorySpace', value: 5 }, requirement: { type: 'uniqueItems', value: 50 } },
  collector_100: { id: 'collector_100', name: 'Bibliotecário', category: 'collection', rarity: 'rare', description: 'Colete 100 itens únicos', bonus: { type: 'inventorySpace', value: 10 }, requirement: { type: 'uniqueItems', value: 100 } },
  collector_250: { id: 'collector_250', name: 'Museólogo', category: 'collection', rarity: 'epic', description: 'Colete 250 itens únicos', bonus: { type: 'inventorySpace', value: 20 }, requirement: { type: 'uniqueItems', value: 250 } },
  collector_500: { id: 'collector_500', name: 'Arquivista Real', category: 'collection', rarity: 'legendary', description: 'Colete 500 itens únicos', bonus: { type: 'inventorySpace', value: 40 }, requirement: { type: 'uniqueItems', value: 500 } },

  // Gold collected
  gold_1000: { id: 'gold_1000', name: 'Economista', category: 'collection', rarity: 'common', description: 'Acumule 1000 de ouro total', bonus: null, requirement: { type: 'totalGoldEarned', value: 1000 } },
  gold_10000: { id: 'gold_10000', name: 'Próspero', category: 'collection', rarity: 'uncommon', description: 'Acumule 10000 de ouro total', bonus: null, requirement: { type: 'totalGoldEarned', value: 10000 } },
  gold_100000: { id: 'gold_100000', name: 'Rico', category: 'collection', rarity: 'rare', description: 'Acumule 100000 de ouro total', bonus: { type: 'goldFind', value: 10 }, requirement: { type: 'totalGoldEarned', value: 100000 } },
  gold_1000000: { id: 'gold_1000000', name: 'Magnata', category: 'collection', rarity: 'epic', description: 'Acumule 1000000 de ouro total', bonus: { type: 'goldFind', value: 25 }, requirement: { type: 'totalGoldEarned', value: 1000000 } },
  gold_10000000: { id: 'gold_10000000', name: 'Rei do Ouro', category: 'collection', rarity: 'legendary', description: 'Acumule 10000000 de ouro total', bonus: { type: 'goldFind', value: 50 }, requirement: { type: 'totalGoldEarned', value: 10000000 } },

  // Monsters Discovered (Bestiary)
  bestiary_10: { id: 'bestiary_10', name: 'Zoólogo Amador', category: 'collection', rarity: 'uncommon', description: 'Descubra 10 monstros', bonus: { type: 'monsterDmg', value: 2 }, requirement: { type: 'monstersDiscovered', value: 10 } },
  bestiary_30: { id: 'bestiary_30', name: 'Estudioso das Feras', category: 'collection', rarity: 'rare', description: 'Descubra 30 monstros', bonus: { type: 'monsterDmg', value: 5 }, requirement: { type: 'monstersDiscovered', value: 30 } },
  bestiary_50: { id: 'bestiary_50', name: 'Mestre Bestiário', category: 'collection', rarity: 'epic', description: 'Descubra 50 monstros', bonus: { type: 'monsterDmg', value: 10 }, requirement: { type: 'monstersDiscovered', value: 50 } },
  bestiary_all: { id: 'bestiary_all', name: 'Enciclopédia Viva', category: 'collection', rarity: 'legendary', description: 'Descubra todos os monstros', bonus: { type: 'monsterDmg', value: 25 }, requirement: { type: 'monstersDiscoveredAll', value: 1 } },

  // Mounts Collected
  mount_1: { id: 'mount_1', name: 'Montador', category: 'collection', rarity: 'uncommon', description: 'Obtenha 1 montaria', bonus: { type: 'mountSpeed', value: 2 }, requirement: { type: 'mountsOwned', value: 1 } },
  mount_5: { id: 'mount_5', name: 'Cavaleiro', category: 'collection', rarity: 'rare', description: 'Obtenha 5 montarias', bonus: { type: 'mountSpeed', value: 5 }, requirement: { type: 'mountsOwned', value: 5 } },
  mount_15: { id: 'mount_15', name: 'Senhor das Bestas', category: 'collection', rarity: 'epic', description: 'Obtenha 15 montarias', bonus: { type: 'mountSpeed', value: 10 }, requirement: { type: 'mountsOwned', value: 15 } },
  mount_30: { id: 'mount_30', name: 'Domador Lendário', category: 'collection', rarity: 'legendary', description: 'Obtenha 30 montarias', bonus: { type: 'mountSpeed', value: 20 }, requirement: { type: 'mountsOwned', value: 30 } },
  mount_all: { id: 'mount_all', name: 'Mestre dos Animais', category: 'collection', rarity: 'mythic', description: 'Obtenha todas as montarias', bonus: { type: 'mountSpeed', value: 35 }, requirement: { type: 'mountsOwnedAll', value: 1 } },

  // Pets Collected
  pet_1: { id: 'pet_1', name: 'Amigo dos Animais', category: 'collection', rarity: 'uncommon', description: 'Obtenha 1 mascote', bonus: { type: 'petExp', value: 5 }, requirement: { type: 'petsOwned', value: 1 } },
  pet_10: { id: 'pet_10', name: 'Zoólogo', category: 'collection', rarity: 'rare', description: 'Obtenha 10 mascotes', bonus: { type: 'petExp', value: 15 }, requirement: { type: 'petsOwned', value: 10 } },
  pet_25: { id: 'pet_25', name: 'Guardião de Feras', category: 'collection', rarity: 'epic', description: 'Obtenha 25 mascotes', bonus: { type: 'petExp', value: 30 }, requirement: { type: 'petsOwned', value: 25 } },
  pet_50: { id: 'pet_50', name: 'Zoológico Andante', category: 'collection', rarity: 'legendary', description: 'Obtenha 50 mascotes', bonus: { type: 'petExp', value: 50 }, requirement: { type: 'petsOwned', value: 50 } },

  // Rare Items Owned
  rare_1: { id: 'rare_1', name: 'Sortudo', category: 'collection', rarity: 'uncommon', description: 'Obtenha 1 item raro', bonus: null, requirement: { type: 'rareItems', value: 1 } },
  rare_10: { id: 'rare_10', name: 'Sortudo de Verdade', category: 'collection', rarity: 'rare', description: 'Obtenha 10 itens raros', bonus: { type: 'rareFind', value: 5 }, requirement: { type: 'rareItems', value: 10 } },
  rare_25: { id: 'rare_25', name: 'Colecionador de Raridades', category: 'collection', rarity: 'epic', description: 'Obtenha 25 itens raros', bonus: { type: 'rareFind', value: 15 }, requirement: { type: 'rareItems', value: 25 } },

  // Epic Items
  epic_1: { id: 'epic_1', name: 'Portador Épico', category: 'collection', rarity: 'rare', description: 'Obtenha 1 item épico', bonus: { type: 'epicFind', value: 3 }, requirement: { type: 'epicItems', value: 1 } },
  epic_5: { id: 'epic_5', name: 'Aristocrata', category: 'collection', rarity: 'epic', description: 'Obtenha 5 itens épicos', bonus: { type: 'epicFind', value: 10 }, requirement: { type: 'epicItems', value: 5 } },

  // Legendary Items
  legendary_1: { id: 'legendary_1', name: 'Herói Lendário', category: 'collection', rarity: 'epic', description: 'Obtenha 1 item lendário', bonus: { type: 'legendaryFind', value: 5 }, requirement: { type: 'legendaryItems', value: 1 } },
  legendary_5: { id: 'legendary_5', name: 'Mestre das Lendas', category: 'collection', rarity: 'legendary', description: 'Obtenha 5 itens lendários', bonus: { type: 'legendaryFind', value: 15 }, requirement: { type: 'legendaryItems', value: 5 } },

  // ============= PROFESSION TITLES (40) =============
  // Mining
  miner_100: { id: 'miner_100', name: 'Mineiro', category: 'profession', rarity: 'common', description: 'Minere 100 vezes', bonus: { type: 'miningSpeed', value: 3 }, requirement: { type: 'miningActions', value: 100 } },
  miner_500: { id: 'miner_500', name: 'Garimpeiro', category: 'profession', rarity: 'uncommon', description: 'Minere 500 vezes', bonus: { type: 'miningSpeed', value: 7 }, requirement: { type: 'miningActions', value: 500 } },
  miner_2000: { id: 'miner_2000', name: 'Senhor da Mina', category: 'profession', rarity: 'rare', description: 'Minere 2000 vezes', bonus: { type: 'miningSpeed', value: 15 }, requirement: { type: 'miningActions', value: 2000 } },
  miner_10000: { id: 'miner_10000', name: 'Rei da Mineração', category: 'profession', rarity: 'legendary', description: 'Minere 10000 vezes', bonus: { type: 'miningSpeed', value: 30 }, requirement: { type: 'miningActions', value: 10000 } },

  // Woodcutting
  lumber_100: { id: 'lumber_100', name: 'Lenhador', category: 'profession', rarity: 'common', description: 'Corte 100 árvores', bonus: { type: 'woodcuttingSpeed', value: 3 }, requirement: { type: 'woodcuttingActions', value: 100 } },
  lumber_500: { id: 'lumber_500', name: 'Derrubador', category: 'profession', rarity: 'uncommon', description: 'Corte 500 árvores', bonus: { type: 'woodcuttingSpeed', value: 7 }, requirement: { type: 'woodcuttingActions', value: 500 } },
  lumber_2000: { id: 'lumber_2000', name: 'Senhor da Floresta', category: 'profession', rarity: 'rare', description: 'Corte 2000 árvores', bonus: { type: 'woodcuttingSpeed', value: 15 }, requirement: { type: 'woodcuttingActions', value: 2000 } },
  lumber_10000: { id: 'lumber_10000', name: 'Mestre Lenhador', category: 'profession', rarity: 'legendary', description: 'Corte 10000 árvores', bonus: { type: 'woodcuttingSpeed', value: 30 }, requirement: { type: 'woodcuttingActions', value: 10000 } },

  // Fishing
  fisher_100: { id: 'fisher_100', name: 'Pescador', category: 'profession', rarity: 'common', description: 'Pesque 100 vezes', bonus: { type: 'fishingSpeed', value: 3 }, requirement: { type: 'fishingActions', value: 100 } },
  fisher_500: { id: 'fisher_500', name: 'Pescador Profissional', category: 'profession', rarity: 'uncommon', description: 'Pesque 500 vezes', bonus: { type: 'fishingSpeed', value: 7 }, requirement: { type: 'fishingActions', value: 500 } },
  fisher_2000: { id: 'fisher_2000', name: 'Mestre Pescador', category: 'profession', rarity: 'rare', description: 'Pesque 2000 vezes', bonus: { type: 'fishingSpeed', value: 15 }, requirement: { type: 'fishingActions', value: 2000 } },
  fisher_10000: { id: 'fisher_10000', name: 'Lendário do Mar', category: 'profession', rarity: 'legendary', description: 'Pesque 10000 vezes', bonus: { type: 'fishingSpeed', value: 30 }, requirement: { type: 'fishingActions', value: 10000 } },

  // Herbalism
  herbal_100: { id: 'herbal_100', name: 'Herborista', category: 'profession', rarity: 'common', description: 'Colete 100 ervas', bonus: { type: 'herbalismSpeed', value: 3 }, requirement: { type: 'herbalismActions', value: 100 } },
  herbal_500: { id: 'herbal_500', name: 'Botânico', category: 'profession', rarity: 'uncommon', description: 'Colete 500 ervas', bonus: { type: 'herbalismSpeed', value: 7 }, requirement: { type: 'herbalismActions', value: 500 } },
  herbal_2000: { id: 'herbal_2000', name: 'Senhor das Plantas', category: 'profession', rarity: 'rare', description: 'Colete 2000 ervas', bonus: { type: 'herbalismSpeed', value: 15 }, requirement: { type: 'herbalismActions', value: 2000 } },
  herbal_10000: { id: 'herbal_10000', name: 'Mestre da Botânica', category: 'profession', rarity: 'legendary', description: 'Colete 10000 ervas', bonus: { type: 'herbalismSpeed', value: 30 }, requirement: { type: 'herbalismActions', value: 10000 } },

  // Smithing
  smith_10: { id: 'smith_10', name: 'Ferreiro Aprendiz', category: 'profession', rarity: 'uncommon', description: 'Forje 10 itens', bonus: { type: 'smithingQuality', value: 3 }, requirement: { type: 'smithingActions', value: 10 } },
  smith_50: { id: 'smith_50', name: 'Ferreiro', category: 'profession', rarity: 'rare', description: 'Forje 50 itens', bonus: { type: 'smithingQuality', value: 7 }, requirement: { type: 'smithingActions', value: 50 } },
  smith_200: { id: 'smith_200', name: 'Mestre Ferreiro', category: 'profession', rarity: 'epic', description: 'Forje 200 itens', bonus: { type: 'smithingQuality', value: 15 }, requirement: { type: 'smithingActions', value: 200 } },
  smith_1000: { id: 'smith_1000', name: 'Lendário Ferreiro', category: 'profession', rarity: 'legendary', description: 'Forje 1000 itens', bonus: { type: 'smithingQuality', value: 30 }, requirement: { type: 'smithingActions', value: 1000 } },

  // Alchemy
  alchemist_10: { id: 'alchemist_10', name: 'Alquimista Amador', category: 'profession', rarity: 'uncommon', description: 'Crie 10 poções', bonus: { type: 'alchemyPotency', value: 3 }, requirement: { type: 'alchemyActions', value: 10 } },
  alchemist_50: { id: 'alchemist_50', name: 'Alquimista', category: 'profession', rarity: 'rare', description: 'Crie 50 poções', bonus: { type: 'alchemyPotency', value: 7 }, requirement: { type: 'alchemyActions', value: 50 } },
  alchemist_200: { id: 'alchemist_200', name: 'Mestre Alquimista', category: 'profession', rarity: 'epic', description: 'Crie 200 poções', bonus: { type: 'alchemyPotency', value: 15 }, requirement: { type: 'alchemyActions', value: 200 } },
  alchemist_1000: { id: 'alchemist_1000', name: 'Grão-Alquimista', category: 'profession', rarity: 'legendary', description: 'Crie 1000 poções', bonus: { type: 'alchemyPotency', value: 30 }, requirement: { type: 'alchemyActions', value: 1000 } },

  // ============= SPECIAL TITLES (30) =============
  // Event Titles
  first_player: { id: 'first_player', name: 'Pioneiro', category: 'special', rarity: 'legendary', description: 'Um dos primeiros jogadores', bonus: { type: 'expBonus', value: 5 }, requirement: { type: 'special', value: 'first_player' } },
  beta_tester: { id: 'beta_tester', name: 'Beta Tester', category: 'special', rarity: 'epic', description: 'Participou do beta', bonus: { type: 'allStats', value: 1 }, requirement: { type: 'special', value: 'beta_tester' } },
  event_winner: { id: 'event_winner', name: 'Campeão do Evento', category: 'special', rarity: 'legendary', description: 'Venceu um evento especial', bonus: { type: 'allStats', value: 3 }, requirement: { type: 'special', value: 'event_winner' } },
  event_participant: { id: 'event_participant', name: 'Participante do Evento', category: 'special', rarity: 'rare', description: 'Participou de um evento', bonus: null, requirement: { type: 'special', value: 'event_participant' } },

  // Death Related
  deaths_100: { id: 'deaths_100', name: 'Mártir', category: 'special', rarity: 'uncommon', description: 'Morra 100 vezes', bonus: { type: 'revive', value: 1 }, requirement: { type: 'deaths', value: 100 } },
  deaths_500: { id: 'deaths_500', name: 'Persistente', category: 'special', rarity: 'rare', description: 'Morra 500 vezes', bonus: { type: 'revive', value: 3 }, requirement: { type: 'deaths', value: 500 } },
  deaths_1000: { id: 'deaths_1000', name: 'Imortal', category: 'special', rarity: 'legendary', description: 'Morra 1000 vezes', bonus: { type: 'revive', value: 5 }, requirement: { type: 'deaths', value: 1000 } },

  // Lucky
  lucky_1: { id: 'lucky_1', name: 'Sortudo', category: 'special', rarity: 'rare', description: 'Obtenha drop lendário de 0.1%', bonus: { type: 'luckPermanent', value: 5 }, requirement: { type: 'special', value: 'lucky_drop' } },

  // Level Speed
  fast_leveler: { id: 'fast_leveler', name: 'Veloz', category: 'special', rarity: 'rare', description: 'Alcance nível 10 em 1 hora', bonus: { type: 'expBonus', value: 5 }, requirement: { type: 'special', value: 'fast_leveler' } },

  // Social
  helpful: { id: 'helpful', name: 'Colaborador', category: 'special', rarity: 'uncommon', description: 'Ajude outros jogadores', bonus: null, requirement: { type: 'special', value: 'helpful' } },

  // ============= LEGENDARY TITLES (20) =============
  world_first_100: { id: 'world_first_100', name: 'Primeiro a Nível 100 do Servidor', category: 'legendary', rarity: 'mythic', description: 'Primeiro jogador a alcançar nível 100', bonus: { type: 'allStats', value: 10 }, requirement: { type: 'special', value: 'world_first_100' } },
  world_first_max: { id: 'world_first_max', name: 'Primeiro no Topo do Mundo', category: 'legendary', rarity: 'mythic', description: 'Primeiro jogador a alcançar nível máximo', bonus: { type: 'allStats', value: 20 }, requirement: { type: 'special', value: 'world_first_max' } },

  // Completionist
  completionist: { id: 'completionist', name: 'Perfeccionista', category: 'legendary', rarity: 'mythic', description: 'Complete tudo no jogo', bonus: { type: 'allStats', value: 15 }, requirement: { type: 'special', value: 'completionist' } },

  // Millionaire
  millionaire: { id: 'millionaire', name: 'Milionário', category: 'legendary', rarity: 'legendary', description: 'Acumule 1,000,000 de ouro', bonus: { type: 'goldFind', value: 50 }, requirement: { type: 'totalGoldEarned', value: 1000000 } },

  // Boss Master
  boss_master: { id: 'boss_master', name: 'Senhor dos Titãs', category: 'legendary', rarity: 'mythic', description: 'Derrote todos os boss do jogo', bonus: { type: 'bossDmg', value: 25 }, requirement: { type: 'special', value: 'boss_master' } },

  // Explorer Supreme
  explorer_supreme: { id: 'explorer_supreme', name: 'Conquistador dos Reinos', category: 'legendary', rarity: 'mythic', description: 'Explore cada canto do mundo', bonus: { type: 'speed', value: 30 }, requirement: { type: 'special', value: 'explorer_supreme' } },

  // Collector Supreme
  collector_supreme: { id: 'collector_supreme', name: 'Guardião dos Tesouros', category: 'legendary', rarity: 'mythic', description: 'Colete todos os itens', bonus: { type: 'inventorySpace', value: 100 }, requirement: { type: 'special', value: 'collector_supreme' } },

  // Profession Master
  profession_master: { id: 'profession_master', name: 'Mestre dos Ofícios', category: 'legendary', rarity: 'mythic', description: 'Domine todas as profissões', bonus: { type: 'allProfessions', value: 30 }, requirement: { type: 'special', value: 'profession_master' } },

  // Legend
  legend: { id: 'legend', name: 'A Lenda Viva', category: 'legendary', rarity: 'mythic', description: 'Se tornou uma verdadeira lenda', bonus: { type: 'allStats', value: 25 }, requirement: { type: 'special', value: 'legend' } },

  // God Tier
  god_tier: { id: 'god_tier', name: 'Ascendido', category: 'legendary', rarity: 'mythic', description: 'Além da mortalidade', bonus: { type: 'allStats', value: 50 }, requirement: { type: 'special', value: 'god_tier' } },

  // Creator's Blessing
  creators_blessing: { id: 'creators_blessing', name: 'Bênção do Criador', category: 'legendary', rarity: 'mythic', description: 'Presente especial do criador', bonus: { type: 'allStats', value: 100 }, requirement: { type: 'special', value: 'creators_blessing' } }
};

export function getTitleById(id) {
  return TITLES[id] || null;
}

export function getTitlesByCategory(category) {
  return Object.values(TITLES).filter(t => t.category === category);
}

export function getTitlesByRarity(rarity) {
  return Object.values(TITLES).filter(t => t.rarity === rarity);
}

export function checkTitleUnlock(titleId, playerStats) {
  const title = TITLES[titleId];
  if (!title) return false;

  const req = title.requirement;
  if (req.type === 'special') return playerStats.specialTitles?.includes(titleId) || false;

  const statValue = playerStats[req.type] || 0;
  return statValue >= req.value;
}

export function getTitleBonus(titleId) {
  const title = TITLES[titleId];
  return title?.bonus || null;
}

// Get all unlocked titles for a player
export function getUnlockedTitles(playerStats, unlockedTitleIds = []) {
  const unlocked = [];
  for (const [id, title] of Object.entries(TITLES)) {
    if (unlockedTitleIds.includes(id)) {
      unlocked.push(title);
    } else if (checkTitleUnlock(id, playerStats)) {
      unlocked.push(title);
    }
  }
  return unlocked;
}

// Check and return newly unlocked titles
export function checkTitleUnlocks(playerStats, unlockedTitleIds = []) {
  const newlyUnlocked = [];
  for (const [id, title] of Object.entries(TITLES)) {
    if (!unlockedTitleIds.includes(id) && checkTitleUnlock(id, playerStats)) {
      newlyUnlocked.push(title);
    }
  }
  return newlyUnlocked;
}
