const SAVE_KEY = 'rpg_adventure_save';
const BACKUP_KEY = 'rpg_adventure_backup';

export class SaveSystem {
  save(player, world) {
    const data = {
      version: 2,
      timestamp: Date.now(),
      player: {
        x: player.x,
        y: player.y,
        level: player.level,
        exp: player.exp,
        expToNext: player.expToNext,
        hp: player.hp,
        maxHp: player.maxHp,
        mp: player.mp,
        maxMp: player.maxMp,
        energy: player.energy,
        gold: player.gold,
        statPoints: player.statPoints,
        skillPoints: player.skillPoints,
        combatStyle: player.combatStyle,
        
        baseAtk: player.baseAtk,
        baseMAtk: player.baseMAtk,
        baseDef: player.baseDef,
        baseMDef: player.baseMDef,
        baseAccuracy: player.baseAccuracy,
        baseEvasion: player.baseEvasion,
        baseCritChance: player.baseCritChance,
        baseCritDamage: player.baseCritDamage,
        baseHpRegen: player.baseHpRegen,
        baseMpRegen: player.baseMpRegen,

        equipment: player.equipment,
        inventory: player.inventory,
        inventorySize: player.inventorySize,

        skillLevels: player.skillLevels,
        passiveLevels: player.passiveLevels,

        activeQuests: player.activeQuests,
        completedQuests: player.completedQuests,
        questProgress: player.questProgress,

        professions: player.professions,
        stats: player.stats,
        unlockedAchievements: player.unlockedAchievements,
        exploredChunks: Array.from(player.exploredChunks),

        // === Extensões (Skills Independentes, Bestiário, Coleções) ===
        independentSkills: player.independentSkills,
        bestiary: player.bestiary,
        collections: player.collections
      }
    };

    try {
      // Backup current save
      const current = localStorage.getItem(SAVE_KEY);
      if (current) {
        localStorage.setItem(BACKUP_KEY, current);
      }
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
      return true;
    } catch (e) {
      console.error('Save failed:', e);
      return false;
    }
  }

  load() {
    try {
      let data = localStorage.getItem(SAVE_KEY);
      if (!data) {
        data = localStorage.getItem(BACKUP_KEY);
      }
      if (!data) return null;
      return JSON.parse(data);
    } catch (e) {
      console.error('Load failed:', e);
      return null;
    }
  }

  applySave(player, saveData) {
    if (!saveData || !saveData.player) return false;
    const s = saveData.player;

    player.x = s.x || player.x;
    player.y = s.y || player.y;
    player.level = s.level || 1;
    player.exp = s.exp || 0;
    player.expToNext = s.expToNext || 100;
    player.hp = s.hp || player.maxHp;
    player.maxHp = s.maxHp || 100;
    player.mp = s.mp || player.maxMp;
    player.maxMp = s.maxMp || 50;
    player.energy = s.energy || 100;
    player.gold = s.gold || 0;
    player.statPoints = s.statPoints || 0;
    player.skillPoints = s.skillPoints || 0;
    player.combatStyle = s.combatStyle || 'melee';

    player.baseAtk = s.baseAtk || 5;
    player.baseMAtk = s.baseMAtk || 3;
    player.baseDef = s.baseDef || 2;
    player.baseMDef = s.baseMDef || 1;
    player.baseAccuracy = s.baseAccuracy || 90;
    player.baseEvasion = s.baseEvasion || 5;
    player.baseCritChance = s.baseCritChance || 5;
    player.baseCritDamage = s.baseCritDamage || 150;
    player.baseHpRegen = s.baseHpRegen || 1;
    player.baseMpRegen = s.baseMpRegen || 0.5;

    player.equipment = s.equipment || player.equipment;
    player.inventory = s.inventory || [];
    player.inventorySize = s.inventorySize || 40;

    player.skillLevels = s.skillLevels || {};
    player.passiveLevels = s.passiveLevels || {};

    player.activeQuests = s.activeQuests || [];
    player.completedQuests = s.completedQuests || [];
    player.questProgress = s.questProgress || {};

    player.professions = s.professions || player.professions;
    player.stats = { ...player.stats, ...s.stats };
    player.unlockedAchievements = s.unlockedAchievements || [];
    player.exploredChunks = new Set(s.exploredChunks || []);

    // === Extensões ===
    if (s.independentSkills) player.independentSkills = s.independentSkills;
    if (s.bestiary) player.bestiary = s.bestiary;
    if (s.collections) player.collections = s.collections;

    return true;
  }

  hasSave() {
    return !!localStorage.getItem(SAVE_KEY) || !!localStorage.getItem(BACKUP_KEY);
  }

  deleteSave() {
    localStorage.removeItem(SAVE_KEY);
    localStorage.removeItem(BACKUP_KEY);
  }
}
