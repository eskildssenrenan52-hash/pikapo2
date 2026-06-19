export const ACHIEVEMENTS = [
  // Combat
  { id: 'first_kill', name: 'Primeiro Abate', desc: 'Derrote seu primeiro monstro', category: 'combat', condition: { stat: 'monstersKilled', value: 1 }, reward: { exp: 50 } },
  { id: 'slayer_10', name: 'Caçador', desc: 'Derrote 10 monstros', category: 'combat', condition: { stat: 'monstersKilled', value: 10 }, reward: { exp: 200 } },
  { id: 'slayer_100', name: 'Exterminador', desc: 'Derrote 100 monstros', category: 'combat', condition: { stat: 'monstersKilled', value: 100 }, reward: { exp: 1000, gold: 500 } },
  { id: 'slayer_500', name: 'Massacrador', desc: 'Derrote 500 monstros', category: 'combat', condition: { stat: 'monstersKilled', value: 500 }, reward: { exp: 5000, gold: 2000 } },
  { id: 'slayer_1000', name: 'Lenda da Batalha', desc: 'Derrote 1000 monstros', category: 'combat', condition: { stat: 'monstersKilled', value: 1000 }, reward: { exp: 15000, gold: 5000 } },
  { id: 'boss_slayer_1', name: 'Caçador de Chefes', desc: 'Derrote um chefe', category: 'combat', condition: { stat: 'bossesKilled', value: 1 }, reward: { exp: 1000 } },
  { id: 'boss_slayer_all', name: 'Deus da Guerra', desc: 'Derrote todos os chefes', category: 'combat', condition: { stat: 'bossesKilled', value: 4 }, reward: { exp: 10000, gold: 5000 } },
  { id: 'critical_master', name: 'Mestre Crítico', desc: 'Acerte 100 golpes críticos', category: 'combat', condition: { stat: 'criticalHits', value: 100 }, reward: { exp: 500 } },
  
  // Exploration
  { id: 'explorer_10', name: 'Explorador', desc: 'Explore 10% do mapa', category: 'exploration', condition: { stat: 'mapExplored', value: 10 }, reward: { exp: 300 } },
  { id: 'explorer_25', name: 'Aventureiro', desc: 'Explore 25% do mapa', category: 'exploration', condition: { stat: 'mapExplored', value: 25 }, reward: { exp: 1000 } },
  { id: 'explorer_50', name: 'Desbravador', desc: 'Explore 50% do mapa', category: 'exploration', condition: { stat: 'mapExplored', value: 50 }, reward: { exp: 3000, gold: 1000 } },
  { id: 'explorer_100', name: 'Cartógrafo Supremo', desc: 'Explore 100% do mapa', category: 'exploration', condition: { stat: 'mapExplored', value: 100 }, reward: { exp: 10000, gold: 5000 } },
  { id: 'distance_1000', name: 'Andarilho', desc: 'Percorra 1000 tiles', category: 'exploration', condition: { stat: 'distanceTraveled', value: 1000 }, reward: { exp: 200 } },
  { id: 'distance_10000', name: 'Peregrino', desc: 'Percorra 10000 tiles', category: 'exploration', condition: { stat: 'distanceTraveled', value: 10000 }, reward: { exp: 1500 } },
  
  // Progression
  { id: 'level_5', name: 'Aprendiz', desc: 'Alcance o nível 5', category: 'progression', condition: { stat: 'level', value: 5 }, reward: { gold: 100 } },
  { id: 'level_10', name: 'Aventureiro', desc: 'Alcance o nível 10', category: 'progression', condition: { stat: 'level', value: 10 }, reward: { gold: 300 } },
  { id: 'level_20', name: 'Veterano', desc: 'Alcance o nível 20', category: 'progression', condition: { stat: 'level', value: 20 }, reward: { gold: 800 } },
  { id: 'level_30', name: 'Herói', desc: 'Alcance o nível 30', category: 'progression', condition: { stat: 'level', value: 30 }, reward: { gold: 2000 } },
  { id: 'level_50', name: 'Lenda Viva', desc: 'Alcance o nível 50', category: 'progression', condition: { stat: 'level', value: 50 }, reward: { gold: 5000 } },
  { id: 'gold_1000', name: 'Próspero', desc: 'Acumule 1000 de ouro', category: 'progression', condition: { stat: 'totalGoldEarned', value: 1000 }, reward: { exp: 300 } },
  { id: 'gold_10000', name: 'Rico', desc: 'Acumule 10000 de ouro', category: 'progression', condition: { stat: 'totalGoldEarned', value: 10000 }, reward: { exp: 1500 } },
  
  // Quests
  { id: 'quest_1', name: 'Ajudante', desc: 'Complete 1 missão', category: 'quests', condition: { stat: 'questsCompleted', value: 1 }, reward: { exp: 100 } },
  { id: 'quest_5', name: 'Aventureiro Dedicado', desc: 'Complete 5 missões', category: 'quests', condition: { stat: 'questsCompleted', value: 5 }, reward: { exp: 500, gold: 200 } },
  { id: 'quest_10', name: 'Herói do Povo', desc: 'Complete 10 missões', category: 'quests', condition: { stat: 'questsCompleted', value: 10 }, reward: { exp: 2000, gold: 1000 } }
];

export function checkAchievements(stats, unlocked) {
  const newUnlocks = [];
  for (const ach of ACHIEVEMENTS) {
    if (unlocked.includes(ach.id)) continue;
    const statValue = stats[ach.condition.stat] || 0;
    if (statValue >= ach.condition.value) {
      newUnlocks.push(ach);
    }
  }
  return newUnlocks;
}