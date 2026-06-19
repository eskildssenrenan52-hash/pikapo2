import { TILE_SIZE, SAVE_INTERVAL } from './constants';
import { eventBus } from './core/EventBus';
import { inputManager } from './core/InputManager';
import { WorldGenerator } from './world/WorldGenerator';
import { WorldRenderer } from './world/WorldRenderer';
import { DungeonGenerator } from './world/DungeonGenerator';
import { createPlayer, updatePlayer, recalculateStats, gainExp, initPlayerExtensions } from './entities/Player';
import { PlayerRenderer } from './rendering/PlayerRenderer';
import { CombatSystem } from './systems/CombatSystem';
import { MonsterAI } from './systems/MonsterAI';
import { WeatherSystem } from './systems/WeatherSystem';
import { SaveSystem } from './systems/SaveSystem';
import { AutoTrainSystem } from './systems/AutoTrainSystem';
import { checkAchievements } from './data/achievements';
import { SKILL_TREES, getSkillsForStyle } from './data/skills';
import { INDEPENDENT_SKILLS } from './data/independentSkills';
import { QUEST_DATABASE, getAvailableQuests } from './data/quests';
import { generateItem, ITEM_TEMPLATES } from './data/items';
import { getDefaultCustomization } from './data/customization';
import { createMonster, createBoss } from './data/monsters';
import { distance } from './utils/math';
import { MOUNTS, MOUNT_CATEGORIES, getMountSpeed } from './data/mounts';
import { PETS, getPetStats } from './data/pets';
import { TITLE_CATEGORIES, getTitleBonus, checkTitleUnlocks } from './data/titles';
import { FACTIONS, getReputationLevel, getAvailableRewards, FACTION_QUESTS } from './data/factions';
import { WORLD_EVENTS, getEventDifficulty, calculateEventRewards } from './data/worldEvents';
import { TREASURE_MAPS, TREASURE_RARITIES, calculateTreasureRewards } from './data/treasureMaps';
import { RELICS, RELIC_SETS, ARTIFACTS, calculateSetBonus, getRelicEffect } from './data/relics';
import { WEEKLY_CHALLENGES, calculateChallengeProgress, getWeeklyChallengeSet, calculateTierReward } from './data/weeklyChallenges';
import { ARENA_MODES, ARENA_BOSSES, generateArenaWave, ARENA_MILESTONES, calculateArenaStats } from './data/arena';
import { MiningSystem } from './systems/MiningSystem';
import { ORES, ORE_RARITIES } from './data/ores';

export class GameEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.running = false;
    this.lastTime = 0;
    this.fps = 0;
    this.frameCount = 0;
    this.fpsTimer = 0;

    this.cameraX = 0;
    this.cameraY = 0;
    this.cameraSmooth = 8;

    this.world = new WorldGenerator(42);
    this.worldRenderer = new WorldRenderer(this.world);
    this.playerRenderer = new PlayerRenderer();
    this.combatSystem = new CombatSystem();
    this.weatherSystem = new WeatherSystem();
    this.saveSystem = new SaveSystem();
    this.autoTrainSystem = new AutoTrainSystem();
    this.monsterAI = null;

    this.player = null;
    this.saveTimer = 0;

    this.inDungeon = false;
    this.currentDungeon = null;
    this.dungeonWorld = null;
    this.dungeonMonsterAI = null;
    this.dungeonFloor = 1;
    this.dungeonBiomeName = null;

    this.activeModal = null;
    this.devMode = false;
    this.devModalOpen = false;
    this.devTeleportTarget = '';

    this.miningSystem = new MiningSystem();
    this.nearOreNode = null;

    this.activeWorldEvents = [];
    this.eventSpawnTimer = 0;
    this.eventCheckInterval = 60;

    this.inArena = false;
    this.arenaMode = 'standard';
    this.arenaWave = 0;
    this.arenaTimer = 0;
    this.arenaActiveEnemies = [];
    this.arenaPowerups = [];

    this.weeklyChallenges = getWeeklyChallengeSet(this.getCurrentWeekNumber());
    this.weeklyStats = {
      monsterKills: 0, bossKills: 0, criticalHits: 0, totalDamage: 0,
      flawlessWins: 0, locationsDiscovered: 0, distanceTraveled: 0,
      dungeonsCompleted: 0, treasureMapsCompleted: 0, arenaHighWave: 0,
    };

    this.uiState = {
      playerHp: 100, playerMaxHp: 100,
      playerMp: 50, playerMaxMp: 50,
      playerEnergy: 100, playerMaxEnergy: 100,
      playerLevel: 1, playerExp: 0, playerExpToNext: 100,
      playerGold: 0,
      combatStyle: 'melee',
      biome: 'town',
      timeOfDay: '08:00',
      weather: 'Limpo',
      period: 'Manha',
      fps: 60,
      notifications: [],
      showLevelUp: false,
      nearNPC: null,
      nearDungeon: null,
      nearOre: null,
      inDungeon: false,
      dungeonFloor: 1,
      dungeonBiome: null,
      inArena: false,
      arenaWave: 0,
      worldEvents: [],
      weeklyChallenges: [],
      equippedTitle: null,
      factionReputations: {},
      activeRelics: [],
    };

    this.uiUpdateCallback = null;
    this.notificationQueue = [];

    eventBus.on('notification', (n) => {
      this.notificationQueue.push({ ...n, timer: 3 });
    });

    eventBus.on('levelUp', (level) => {
      this.uiState.showLevelUp = true;
      this.checkTitleUnlocksOnLevelUp();
      setTimeout(() => { this.uiState.showLevelUp = false; this.updateUI(); }, 3000);
    });

    eventBus.on('playerDeath', () => {
      if (this.player && this.world) {
        this.player.x = this.world.spawnPoint.x;
        this.player.y = this.world.spawnPoint.y;
      }
      if (this.inArena) {
        this.endArena();
      }
    });
  }

  getCurrentWeekNumber() {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 1);
    const diff = now - start;
    const oneWeek = 604800000;
    return Math.ceil(diff / oneWeek);
  }

  async init() {
    this.world.generate();
    this.player = createPlayer(this.world.spawnPoint.x, this.world.spawnPoint.y);

    const starterSword = generateItem('wooden_sword', 'common');
    const starterArmor = generateItem('cloth_armor', 'common');
    const starterPotions = generateItem('health_potion_s', 'common');
    if (starterPotions) { starterPotions.quantity = 5; }
    const starterManaPot = generateItem('mana_potion_s', 'common');
    if (starterManaPot) { starterManaPot.quantity = 3; }

    this.player.inventory.push(starterSword, starterArmor, starterPotions, starterManaPot);

    this.monsterAI = new MonsterAI(this.world);
    this.monsterAI.init();
    this.miningSystem.generateOreNodes(this.world, this.world.seed);

    const saveData = this.saveSystem.load();
    if (saveData) {
      this.saveSystem.applySave(this.player, saveData);
      if (saveData.factionReputations) {
        this.player.factionReputations = saveData.factionReputations;
      }
      if (saveData.unlockedTitles) {
        this.player.unlockedTitles = saveData.unlockedTitles;
      }
      if (saveData.equippedTitle) {
        this.player.equippedTitle = saveData.equippedTitle;
      }
      if (saveData.collectedRelics) {
        this.player.collectedRelics = saveData.collectedRelics;
      }
      if (saveData.arenaStats) {
        this.player.arenaStats = saveData.arenaStats;
      }
      if (saveData.weeklyStats) {
        this.weeklyStats = { ...this.weeklyStats, ...saveData.weeklyStats };
      }
    }

    initPlayerExtensions(this.player);

    if (!this.player.factionReputations) {
      this.player.factionReputations = {};
      Object.keys(FACTIONS).forEach(fId => {
        this.player.factionReputations[fId] = 0;
      });
    }

    if (!this.player.unlockedTitles) {
      this.player.unlockedTitles = [];
    }

    if (!this.player.collectedRelics) {
      this.player.collectedRelics = [];
    }

    if (!this.player.equippedRelics) {
      this.player.equippedRelics = [];
    }

    if (!this.player.arenaStats) {
      this.player.arenaStats = { highestWave: 0, totalWaves: 0, totalKills: 0, bossesDefeated: 0, medalsEarned: 0 };
    }

    if (this.player.activeQuests.length === 0 && this.player.completedQuests.length === 0) {
      const firstQuest = QUEST_DATABASE.find(q => q.id === 'tutorial_1');
      if (firstQuest) this.player.activeQuests.push(firstQuest);
    }

    recalculateStats(this.player);
    this.applyTitleBonus();
    this.applyRelicBonus();
    this.applyFactionBonus();

    inputManager.bind(this.canvas);

    this.bindHotkeys();

    this.cameraX = this.player.x;
    this.cameraY = this.player.y;
  }

  bindHotkeys() {
    eventBus.on('keydown', (code) => {
      if (code === 'Semicolon' || code === 'Quote') {
        this.toggleDevModal();
        return;
      }
      if (code === 'Space') {
        if (this.activeModal) {
          this.closeModal();
          return;
        }
        if (this.uiState.nearNPC) {
          this.openNPC(this.uiState.nearNPC);
          return;
        }
        const ai = this.inDungeon ? this.dungeonMonsterAI : this.monsterAI;
        if (ai) this.combatSystem.playerAttack(this.player, ai.getActiveMonsters(this.player.x, this.player.y), this.world);
      }

      if (code === 'KeyI') { eventBus.emit('togglePanel', 'inventory'); }
      if (code === 'KeyC') { eventBus.emit('togglePanel', 'stats'); }
      if (code === 'KeyJ') { eventBus.emit('togglePanel', 'quests'); }
      if (code === 'KeyK') { eventBus.emit('togglePanel', 'skills'); }
      if (code === 'KeyH') { eventBus.emit('togglePanel', 'mounts'); }
      if (code === 'KeyM') { eventBus.emit('togglePanel', 'achievements'); }
      if (code === 'KeyY') { eventBus.emit('togglePanel', 'titles'); }
      if (code === 'KeyU') { eventBus.emit('togglePanel', 'factions'); }
      if (code === 'KeyO') { eventBus.emit('togglePanel', 'relics'); }
      if (code === 'KeyP') { eventBus.emit('togglePanel', 'events'); }
      if (code === 'KeyL') { eventBus.emit('togglePanel', 'arena'); }
      if (code === 'Escape') { this.closeModal(); eventBus.emit('togglePanel', null); }

      if (code >= 'Digit1' && code <= 'Digit8') {
        const idx = parseInt(code.replace('Digit', '')) - 1;
        this.useSkillByIndex(idx);
      }

      if (code === 'KeyE') {
        if (this.inDungeon) {
          if (this.dungeonWorld && this.dungeonWorld.exitPoint) {
            const exit = this.dungeonWorld.exitPoint;
            const d = Math.sqrt(
              (this.player.x / TILE_SIZE - exit.x) ** 2 + (this.player.y / TILE_SIZE - exit.y) ** 2
            );
            if (d < 5) {
              this.dungeonFloor > 1 ? this.exitDungeon() : this.descendDungeon();
            }
          }
        } else if (this.uiState.nearOre) {
          const drops = this.miningSystem.mineNode(this.uiState.nearOre, this.player);
          if (drops && drops.length > 0) {
            for (const drop of drops) {
              if (this.player.inventory.length < this.player.inventorySize) {
                const existing = this.player.inventory.find(i => i.oreId === drop.oreId && i.stackable && (i.quantity || 1) < 99);
                if (existing) { existing.quantity = (existing.quantity || 1) + 1; }
                else this.player.inventory.push({ ...drop, quantity: 1 });
              }
            }
            eventBus.emit('notification', { type: 'loot', text: `+${drops.length}x ${drops[0].name}` });
          }
        } else if (this.uiState.nearDungeon) {
          this.enterDungeon();
        }
      }

      if (code === 'KeyF' && this.inDungeon) {
        this.descendDungeon();
      }

      if (code === 'Tab') {
        const styles = ['melee', 'ranged', 'magic', 'necromancer'];
        const styleNames = { melee: 'Corpo a Corpo', ranged: 'Longo Alcance', magic: 'Magia', necromancer: 'Necromante' };
        const current = styles.indexOf(this.player.combatStyle);
        this.player.combatStyle = styles[(current + 1) % styles.length];
        eventBus.emit('notification', { text: `Estilo: ${styleNames[this.player.combatStyle]}`, type: 'info' });
        this.updateUI();
      }

      const styleToSkill = { melee: 'melee', ranged: 'distance', magic: 'magic', necromancer: 'magic' };
      const currentSkillId = styleToSkill[this.player.combatStyle];
      if (code === 'KeyQ') this.useIndependentAttackIdx(currentSkillId, 0);
      if (code === 'KeyR') this.useIndependentAttackIdx(currentSkillId, 1);
      if (code === 'KeyZ') this.useIndependentAttackIdx(currentSkillId, 2);
      if (code === 'KeyX') this.useIndependentSpecial(currentSkillId);
      if (code === 'KeyG') this.useIndependentAbilityKind(currentSkillId, 'ability');
      if (code === 'KeyB') this.useIndependentSpecial('defense');
      if (code === 'KeyV') this.useIndependentAbilityKind('defense', 'ability');

      if (code === 'KeyT') {
        const on = this.autoTrainSystem.toggle();
        eventBus.emit('notification', { text: `Auto-treino: ${on ? 'LIGADO' : 'desligado'}`, type: 'info' });
      }

      if (code === 'KeyN') {
        eventBus.emit('togglePanel', 'indepskills');
      }
    });

    eventBus.on('rightclick', () => {
      const ai = this.inDungeon ? this.dungeonMonsterAI : this.monsterAI;
      if (ai) this.combatSystem.playerAttack(this.player, ai.getActiveMonsters(this.player.x, this.player.y), this.world);
    });
  }

  toggleDevModal() {
    this.devModalOpen = !this.devModalOpen;
    this.updateUI();
  }

  setDevModeEnabled(enabled) {
    this.devMode = !!enabled;
    if (this.player) {
      this.player.invulnerable = this.devMode;
      this.player.noClip = this.devMode;
      this.player.devMode = this.devMode;
      if (this.devMode) {
        this.player.hp = this.player.maxHp;
        this.player.mp = this.player.maxMp;
        this.player.energy = this.player.maxEnergy;
      }
    }
    this.updateUI();
  }

  teleportToWorldCoords(worldX, worldY) {
    if (!this.player || Number.isNaN(worldX) || Number.isNaN(worldY)) return false;
    this.player.x = worldX;
    this.player.y = worldY;
    this.cameraX = worldX;
    this.cameraY = worldY;
    this.updateUI();
    return true;
  }

  teleportToTile(tileX, tileY) {
    return this.teleportToWorldCoords(tileX * TILE_SIZE + TILE_SIZE / 2, tileY * TILE_SIZE + TILE_SIZE / 2);
  }

  useSkillByIndex(idx) {
    const treeData = getSkillsForStyle(this.player.combatStyle);
    if (!treeData) return;
    const skill = treeData.skills[idx];
    if (!skill) return;
    if (!this.player.skillLevels[skill.id]) return;
    const ai = this.inDungeon ? this.dungeonMonsterAI : this.monsterAI;
    if (ai) this.combatSystem.useSkill(this.player, skill, ai.getActiveMonsters(this.player.x, this.player.y));
  }

  useIndependentAttackIdx(skillId, idx) {
    const def = INDEPENDENT_SKILLS[skillId];
    if (!def) return;
    const atk = def.attacks[idx];
    if (!atk) return;
    return this.useIndependentAbility(skillId, atk.id);
  }

  useIndependentSpecial(skillId) {
    const def = INDEPENDENT_SKILLS[skillId];
    if (!def) return;
    return this.useIndependentAbility(skillId, def.special.id);
  }

  useIndependentAbilityKind(skillId, kind) {
    const def = INDEPENDENT_SKILLS[skillId];
    if (!def) return;
    const ability = kind === 'special' ? def.special : def.ability;
    return this.useIndependentAbility(skillId, ability.id);
  }

  useIndependentAbility(skillId, abilityId) {
    const def = INDEPENDENT_SKILLS[skillId];
    if (!def) return false;
    let ability = null;
    if (def.special.id === abilityId) ability = { ...def.special, kind: 'special' };
    else if (def.ability.id === abilityId) ability = { ...def.ability, kind: 'ability' };
    else {
      const a = def.attacks.find(a => a.id === abilityId);
      if (a) ability = { ...a, kind: 'attack' };
    }
    if (!ability) return false;
    const ai = this.inDungeon ? this.dungeonMonsterAI : this.monsterAI;
    const monsters = ai ? ai.getActiveMonsters(this.player.x, this.player.y, 400) : [];
    return this.combatSystem.useIndependentAbility(this.player, skillId, ability, monsters);
  }

  start() {
    this.running = true;
    this.lastTime = performance.now();
    requestAnimationFrame((t) => this.gameLoop(t));
  }

  stop() {
    this.running = false;
    this.saveSystem.save(this.player, this.world);
  }

  gameLoop(timestamp) {
    if (!this.running) return;

    const dt = Math.min(0.05, (timestamp - this.lastTime) / 1000);
    this.lastTime = timestamp;

    this.update(dt);
    this.render();

    this.frameCount++;
    this.fpsTimer += dt;
    if (this.fpsTimer >= 1) {
      this.fps = this.frameCount;
      this.frameCount = 0;
      this.fpsTimer = 0;
    }

    requestAnimationFrame((t) => this.gameLoop(t));
  }

  update(dt) {
    inputManager.updateWorldPos(this.cameraX, this.cameraY, this.canvas.width, this.canvas.height);

    if (this.inArena) {
      this.updateArena(dt);
    } else {
      updatePlayer(this.player, dt, this.inDungeon && this.dungeonWorld ? this.dungeonWorld : this.world, inputManager);
    }

    const targetCX = this.player.x;
    const targetCY = this.player.y;
    this.cameraX += (targetCX - this.cameraX) * this.cameraSmooth * dt;
    this.cameraY += (targetCY - this.cameraY) * this.cameraSmooth * dt;

    if (!this.inArena) {
      const activeMonsterAI = this.inDungeon ? this.dungeonMonsterAI : this.monsterAI;
      if (activeMonsterAI) {
        activeMonsterAI.update(dt, this.player.x, this.player.y);
      }
    }

    if (this.inDungeon && this.dungeonWorld && this.dungeonWorld.exitPoint) {
      const exit = this.dungeonWorld.exitPoint;
      const exitDist = Math.sqrt(
        (this.player.x / TILE_SIZE - exit.x) ** 2 + (this.player.y / TILE_SIZE - exit.y) ** 2
      );
      if (exitDist < 3) {
        this.exitDungeon();
      }
    }

    let activeMonsters = [];
    if (this.inArena) {
      activeMonsters = this.arenaActiveEnemies;
    } else {
      const activeMonsterAI = this.inDungeon ? this.dungeonMonsterAI : this.monsterAI;
      activeMonsters = activeMonsterAI ? activeMonsterAI.monsters : [];
    }

    const nearMonsters = activeMonsters.filter(m => {
      const d = distance(this.player.x, this.player.y, m.x, m.y);
      return d < 200;
    });

    for (const monster of nearMonsters) {
      if (monster.state === 'chase' || monster.state === 'idle') {
        this.combatSystem.monsterAttack(monster, this.player);
      }
    }

    this.combatSystem.update(dt, this.player, activeMonsters);

    this.miningSystem.update(dt);
    this._updateNearbyOre();
    this.autoTrainSystem.update(dt, this);
    this.weatherSystem.update(dt);
    this.world.updateMutations?.(dt);

    this.updateWorldEvents(dt);

    this.saveTimer += dt;
    if (this.saveTimer >= SAVE_INTERVAL / 1000) {
      this.saveTimer = 0;
      this.saveGame();
    }

    const newAchievements = checkAchievements(this.player.stats, this.player.unlockedAchievements);
    for (const ach of newAchievements) {
      this.player.unlockedAchievements.push(ach.id);
      if (ach.reward.exp) gainExp(this.player, ach.reward.exp);
      if (ach.reward.gold) this.player.gold += ach.reward.gold;
      eventBus.emit('notification', { text: `Conquista: ${ach.name}!`, type: 'achievement' });
    }

    this.checkQuestCompletion();
    this.checkNPCProximity();
    this.checkDungeonProximity();

    this.notificationQueue = this.notificationQueue.filter(n => {
      n.timer -= dt;
      return n.timer > 0;
    });

    this.updateUI();
  }

  updateWorldEvents(dt) {
    this.eventSpawnTimer += dt;
    if (this.eventSpawnTimer >= this.eventCheckInterval) {
      this.eventSpawnTimer = 0;
      this.trySpawnRandomEvent();
    }

    this.activeWorldEvents = this.activeWorldEvents.filter(event => {
      event.remainingTime -= dt;
      if (event.remainingTime <= 0) {
        eventBus.emit('notification', { text: `${event.icon} ${event.name} terminou!`, type: 'info' });
        return false;
      }
      return true;
    });
  }

  trySpawnRandomEvent() {
    if (this.activeWorldEvents.length >= 3) return;

    const eventTypes = Object.keys(WORLD_EVENTS);
    const randomEventId = eventTypes[Math.floor(Math.random() * eventTypes.length)];
    const eventData = WORLD_EVENTS[randomEventId];

    if (!eventData) return;

    const playerLevel = this.player?.level || 1;
    if (eventData.requirements?.level && playerLevel < eventData.requirements.level) return;

    if (Math.random() > 0.1) return;

    const event = {
      id: randomEventId,
      name: eventData.name,
      icon: eventData.icon,
      description: eventData.description,
      type: eventData.type,
      remainingTime: eventData.duration,
      x: this.player.x + (Math.random() - 0.5) * 500,
      y: this.player.y + (Math.random() - 0.5) * 500,
    };

    this.activeWorldEvents.push(event);
    if (eventData.effects?.biomeMutationChance && Math.random() < eventData.effects.biomeMutationChance) {
      const targetBiomes = ['volcanic_kingdom', 'atlantis', 'sky_fortress', 'mushroom_forest', 'golden_empire', 'shadow_abyss'];
      const target = targetBiomes[Math.floor(Math.random() * targetBiomes.length)];
      const centerX = Math.max(0, Math.min(this.world.width - 1, Math.floor(event.x / TILE_SIZE)));
      const centerY = Math.max(0, Math.min(this.world.height - 1, Math.floor(event.y / TILE_SIZE)));
      this.world.mutateBiomeArea?.(centerX, centerY, 32 + Math.floor(Math.random() * 48), target);
    }
    eventBus.emit('notification', { text: `${event.icon} ${event.name} apareceu!`, type: 'info' });
  }

  startArena(mode = 'standard') {
    this.inArena = true;
    this.arenaMode = mode;
    this.arenaWave = 0;
    this.arenaTimer = 0;
    this.arenaActiveEnemies = [];
    this.arenaPowerups = [];
    this.uiState.inArena = true;
    eventBus.emit('notification', { text: `Arena ${mode} iniciada!`, type: 'info' });
    this.nextArenaWave();
  }

  updateArena(dt) {
    this.arenaTimer += dt;

    if (this.arenaActiveEnemies.length === 0) {
      this.nextArenaWave();
    }

    this.arenaActiveEnemies = this.arenaActiveEnemies.filter(enemy => {
      if (enemy.hp <= 0) {
        this.player.arenaStats.totalKills++;
        this.player.arenaStats.medalsEarned += Math.floor(this.arenaWave / 10);
        this.onMonsterKill(enemy);
        return false;
      }
      return true;
    });

    if (Math.random() < 0.01) {
      this.spawnArenaPowerup();
    }
  }

  nextArenaWave() {
    this.arenaWave++;
    this.player.arenaStats.totalWaves++;

    if (this.arenaWave > this.player.arenaStats.highestWave) {
      this.player.arenaStats.highestWave = this.arenaWave;
    }

    const wave = generateArenaWave(this.arenaWave, this.arenaMode);

    wave.enemies.forEach(e => {
      this.arenaActiveEnemies.push({
        ...e,
        x: this.player.x + (Math.random() - 0.5) * 400,
        y: this.player.y + (Math.random() - 0.5) * 400,
      });
    });

    if (wave.type === 'boss') {
      this.arenaActiveEnemies.push({
        ...wave.boss,
        hp: wave.boss.hp,
        maxHp: wave.boss.hp,
        x: this.player.x,
        y: this.player.y - 150,
      });
      this.player.arenaStats.bossesDefeated++;
    }

    const milestone = ARENA_MILESTONES.find(m => m.wave === this.arenaWave);
    if (milestone) {
      eventBus.emit('notification', { text: `Arena Milestone: ${milestone.name}!`, type: 'achievement' });
      if (milestone.rewards.gold) this.player.gold += milestone.rewards.gold;
      if (milestone.rewards.xp) gainExp(this.player, milestone.rewards.xp);
    }

    this.uiState.arenaWave = this.arenaWave;
    eventBus.emit('notification', { text: `Wave ${this.arenaWave} iniciada!`, type: 'info' });
  }

  spawnArenaPowerup() {
    const powerupTypes = ['heal_orb', 'mana_orb', 'damage_boost', 'speed_boost'];
    const type = powerupTypes[Math.floor(Math.random() * powerupTypes.length)];
    this.arenaPowerups.push({
      type,
      x: this.player.x + (Math.random() - 0.5) * 300,
      y: this.player.y + (Math.random() - 0.5) * 300,
    });
  }

  endArena() {
    this.inArena = false;
    this.uiState.inArena = false;
    this.arenaActiveEnemies = [];
    this.player.x = this.world.spawnPoint.x;
    this.player.y = this.world.spawnPoint.y;
    eventBus.emit('notification', { text: `Arena finalizada na wave ${this.arenaWave}!`, type: 'info' });
  }

  checkQuestCompletion() {
    const completedThisTick = [];
    for (const quest of this.player.activeQuests) {
      const progress = this.player.questProgress[quest.id] || {};
      let complete = true;

      if (quest.targets) {
        for (const target of quest.targets) {
          const key = target.family || target.boss || target.item;
          const current = progress[key] || 0;
          if (current < target.count) {
            complete = false;
            break;
          }
        }
      }

      if (complete) {
        completedThisTick.push(quest);
      }
    }

    for (const quest of completedThisTick) {
      this.player.activeQuests = this.player.activeQuests.filter(q => q.id !== quest.id);
      this.player.completedQuests.push(quest.id);
      this.player.stats.questsCompleted++;

      if (quest.rewards) {
        if (quest.rewards.exp) gainExp(this.player, quest.rewards.exp);
        if (quest.rewards.gold) {
          this.player.gold += quest.rewards.gold;
          this.player.stats.totalGoldEarned += quest.rewards.gold;
        }
        if (quest.rewards.items) {
          for (const itemKey of quest.rewards.items) {
            const item = generateItem(itemKey);
            if (item && this.player.inventory.length < this.player.inventorySize) {
              this.player.inventory.push(item);
            }
          }
        }
      }

      eventBus.emit('notification', { text: `Missao completa: ${quest.name}!`, type: 'quest' });

      if (quest.next) {
        const nextQuest = QUEST_DATABASE.find(q => q.id === quest.next);
        if (nextQuest && !this.player.completedQuests.includes(nextQuest.id)) {
          this.player.activeQuests.push(nextQuest);
          eventBus.emit('notification', { text: `Nova missao: ${nextQuest.name}`, type: 'quest' });
        }
      }
    }
  }

  checkNPCProximity() {
    let nearNPC = null;
    for (const npc of this.world.npcs) {
      const dist = distance(
        this.player.x, this.player.y,
        npc.x * TILE_SIZE + TILE_SIZE / 2,
        npc.y * TILE_SIZE + TILE_SIZE / 2
      );
      if (dist < 50) {
        nearNPC = npc;
        break;
      }
    }
    this.uiState.nearNPC = nearNPC;
  }

  _updateNearbyOre() {
    if (!this.miningSystem || this.inDungeon) { this.uiState.nearOre = null; return; }
    const node = this.miningSystem.getNearbyNode(this.player.x, this.player.y);
    this.uiState.nearOre = node || null;
  }

  renderOreNodes(ctx, w, h) {
    if (!this.miningSystem) return;
    const halfW = w / 2, halfH = h / 2;
    const nodes = this.miningSystem.getVisibleNodes(this.cameraX, this.cameraY, w, h);
    for (const node of nodes) {
      const ore = ORES[node.oreId];
      if (!ore) continue;
      const sx = node.x - this.cameraX + halfW;
      const sy = node.y - this.cameraY + halfH;
      // Glow
      if (ORE_RARITIES[ore.rarity]?.glow) {
        const grd = ctx.createRadialGradient(sx, sy, 0, sx, sy, 18);
        grd.addColorStop(0, ORE_RARITIES[ore.rarity].glow);
        grd.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(sx, sy, 18, 0, Math.PI * 2);
        ctx.fill();
      }
      // Rock body
      ctx.fillStyle = ore.veinColor;
      ctx.beginPath();
      ctx.arc(sx, sy, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = ore.color;
      ctx.beginPath();
      ctx.arc(sx - 2, sy - 2, 6, 0, Math.PI * 2);
      ctx.fill();
      // Sparkle
      ctx.fillStyle = ore.sparkColor || '#fff';
      ctx.globalAlpha = 0.7;
      ctx.beginPath();
      ctx.arc(sx - 3, sy - 4, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      // HP bar
      const pct = node.hp / node.maxHp;
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.fillRect(sx - 8, sy + 11, 16, 3);
      ctx.fillStyle = pct > 0.5 ? '#4ade80' : pct > 0.25 ? '#fbbf24' : '#f43f5e';
      ctx.fillRect(sx - 8, sy + 11, 16 * pct, 3);
    }
  }

  checkDungeonProximity() {
    if (this.inDungeon || this.inArena) return;
    let nearDungeon = null;
    for (const entrance of this.world.dungeonEntrances || []) {
      const dist = distance(this.player.x, this.player.y, entrance.worldX, entrance.worldY);
      if (dist < 60) { nearDungeon = entrance; break; }
    }
    this.uiState.nearDungeon = nearDungeon;
  }

  onMonsterKill(monster) {
    this.weeklyStats.monsterKills++;
    this.weeklyStats.totalDamage += monster.maxHp || 100;

    if (monster.isBoss) {
      this.weeklyStats.bossKills++;
    }

    this.checkTitleUnlocks();
    this.updateFactionReputation('monster_kill', monster);
  }

  enterDungeon() {
    if (!this.uiState.nearDungeon) return;
    const entrance = this.uiState.nearDungeon;
    this.inDungeon = true;
    this.dungeonBiomeName = entrance.biome;
    this.dungeonFloor = 1;
    this.generateDungeonFloor();
    this.weeklyStats.dungeonsCompleted++;
    eventBus.emit('notification', { text: `Entrou na masmorra: ${entrance.name}`, type: 'info' });
  }

  generateDungeonFloor() {
    const dungeon = new DungeonGenerator(this.dungeonBiomeName, this.dungeonFloor, this.world.seed);
    dungeon.generate();
    this.dungeonWorld = dungeon;

    if (dungeon.spawnPoint) {
      this.player.x = dungeon.spawnPoint.x;
      this.player.y = dungeon.spawnPoint.y;
    }

    this.dungeonMonsterAI = new MonsterAI(dungeon);
    this.dungeonMonsterAI.monsters = [];
    this.dungeonMonsterAI.maxMonsters = 1600 + this.dungeonFloor * 400;
    this.dungeonMonsterAI.world = dungeon;

    const biomeMonsters = {
      forest: ['spider', 'bear', 'treant'],
      swamp: ['goblin', 'ogre', 'swamp_witch'],
      desert: ['scorpion', 'mummy', 'sand_worm'],
      mountains: ['golem', 'harpy', 'wyvern'],
      darklands: ['skeleton', 'demon', 'lich', 'shadow_dragon'],
      jungle: ['spider', 'bear', 'treant', 'goblin'],
      volcanic: ['golem', 'demon', 'wyvern'],
      canyon: ['scorpion', 'goblin', 'ogre'],
      enchanted: ['treant', 'swamp_witch', 'harpy'],
      crystal: ['golem', 'wyvern', 'demon'],
      underworld: ['skeleton', 'demon', 'lich', 'shadow_dragon']
    };

    const families = biomeMonsters[this.dungeonBiomeName] || biomeMonsters.forest;
    const levelBonus = (dungeon.dungeonConfig?.levelBonus || 5) + this.dungeonFloor * 2;

    for (let i = 0; i < 20 + this.dungeonFloor * 5; i++) {
      const tx = 2 + Math.floor((dungeon.width - 4) * Math.random());
      const ty = 2 + Math.floor((dungeon.height - 4) * Math.random());
      if (dungeon.isSolid(tx, ty)) continue;
      const familyKey = families[Math.floor(Math.random() * families.length)];
      const level = levelBonus + Math.floor(Math.random() * 5);
      const worldX = tx * TILE_SIZE + TILE_SIZE / 2;
      const worldY = ty * TILE_SIZE + TILE_SIZE / 2;
      const monster = createMonster(familyKey, level, worldX, worldY);
      if (monster) this.dungeonMonsterAI.monsters.push(monster);
    }

    if ([3, 5, 7, 10].includes(this.dungeonFloor)) {
      const bossKeys = ['forest_guardian', 'desert_pharaoh', 'mountain_titan', 'shadow_lord'];
      const bossKey = bossKeys[Math.floor(Math.random() * bossKeys.length)];
      const bx = Math.floor(dungeon.width / 2) * TILE_SIZE + TILE_SIZE / 2;
      const by = Math.floor(dungeon.height / 2) * TILE_SIZE + TILE_SIZE / 2;
      const boss = createBoss(bossKey, bx, by);
      if (boss) {
        boss.level += levelBonus;
        boss.hp = Math.floor(boss.hp * (1 + this.dungeonFloor * 0.3));
        boss.maxHp = boss.hp;
        boss.atk = Math.floor(boss.atk * (1 + this.dungeonFloor * 0.2));
        boss.isBoss = true;
        this.dungeonMonsterAI.monsters.push(boss);
      }
    }

    this.uiState.dungeonFloor = this.dungeonFloor;
    this.uiState.dungeonBiome = this.dungeonBiomeName;
    this.uiState.inDungeon = true;
    this.cameraX = this.player.x;
    this.cameraY = this.player.y;
  }

  descendDungeon() {
    this.dungeonFloor++;
    this.generateDungeonFloor();
    eventBus.emit('notification', { text: `Descendo para o andar ${this.dungeonFloor}...`, type: 'info' });
  }

  exitDungeon() {
    this.inDungeon = false;
    this.dungeonWorld = null;
    this.dungeonMonsterAI = null;
    this.dungeonFloor = 1;

    const entrance = this.uiState.nearDungeon;
    if (entrance) {
      this.player.x = entrance.worldX;
      this.player.y = entrance.worldY;
    } else {
      this.player.x = this.world.spawnPoint.x;
      this.player.y = this.world.spawnPoint.y;
    }

    this.uiState.inDungeon = false;
    this.uiState.dungeonFloor = 1;
    this.uiState.dungeonBiome = null;
    this.cameraX = this.player.x;
    this.cameraY = this.player.y;
    eventBus.emit('notification', { text: 'Retornou a superficie!', type: 'info' });
  }

  checkTitleUnlocksOnLevelUp() {
    this.checkTitleUnlocks();
  }

  checkTitleUnlocks() {
    const stats = {
      level: this.player.level,
      monstersKilled: this.player.stats?.monstersKilled || 0,
      bossesKilled: this.player.stats?.bossesKilled || 0,
      criticalHits: this.player.stats?.criticalHits || 0,
      distanceTraveled: this.player.stats?.distanceTraveled || 0,
      biomesExplored: this.player.biomesExplored || [],
      totalGoldEarned: this.player.stats?.totalGoldEarned || 0,
      questsCompleted: this.player.completedQuests?.length || 0,
      mountsOwned: this.player.mounts?.owned?.length || 0,
      petsOwned: this.player.pets?.owned?.length || 0,
    };

    const unlocked = checkTitleUnlocks(stats, this.player.unlockedTitles);

    for (const title of unlocked) {
      this.player.unlockedTitles.push(title.id);
      eventBus.emit('notification', { text: `Titulo desbloqueado: ${title.name}!`, type: 'achievement' });
    }
  }

  equipTitle(titleId) {
    const title = this.player.unlockedTitles?.find(t => t === titleId) ||
      Object.values(TITLE_CATEGORIES).flat().find(t => t.id === titleId);

    if (!title) return false;

    this.player.equippedTitle = titleId;
    this.applyTitleBonus();
    eventBus.emit('notification', { text: `Titulo equipado: ${title.name || titleId}`, type: 'info' });
    this.updateUI();
    return true;
  }

  applyTitleBonus() {
    if (!this.player.equippedTitle) return;

    const allTitles = Object.values(TITLE_CATEGORIES).flat();
    const title = allTitles.find(t => t.id === this.player.equippedTitle);

    if (!title || !title.bonus) return;

    if (title.bonus.damage) {
      this.player.bonuses = this.player.bonuses || {};
      this.player.bonuses.titleDamage = title.bonus.damage;
    }
    if (title.bonus.defense) {
      this.player.bonuses = this.player.bonuses || {};
      this.player.bonuses.titleDefense = title.bonus.defense;
    }
    if (title.bonus.expBonus) {
      this.player.bonuses = this.player.bonuses || {};
      this.player.bonuses.titleExp = title.bonus.expBonus;
    }
    if (title.bonus.goldBonus) {
      this.player.bonuses = this.player.bonuses || {};
      this.player.bonuses.titleGold = title.bonus.goldBonus;
    }
  }

  updateFactionReputation(event, data) {
    if (!this.player.factionReputations) return;

    for (const factionId of Object.keys(FACTIONS)) {
      const faction = FACTIONS[factionId];
      let gain = 0;

      if (event === 'monster_kill' && factionId === 'order_of_dawn') {
        gain = 5;
      } else if (event === 'monster_kill' && factionId === 'wild_hunt' && data?.isBeast) {
        gain = 3;
      } else if (event === 'boss_kill' && factionId === 'order_of_dawn') {
        gain = 50;
      } else if (event === 'sell_item' && factionId === 'merchants_consortium') {
        gain = Math.floor(data?.value / 100);
      }

      if (gain > 0) {
        this.player.factionReputations[factionId] = (this.player.factionReputations[factionId] || 0) + gain;
      }
    }
  }

  applyFactionBonus() {
    if (!this.player.factionReputations) return;

    for (const [factionId, rep] of Object.entries(this.player.factionReputations)) {
      const faction = FACTIONS[factionId];
      if (!faction) continue;

      const level = getReputationLevel(rep);
      const modifier = level?.modifier || 0;

      if (faction.bonuses?.combat) {
        this.player.bonuses = this.player.bonuses || {};
        for (const [stat, value] of Object.entries(faction.bonuses.combat)) {
          this.player.bonuses[`faction_${stat}`] = value * (1 + modifier);
        }
      }
    }
  }

  applyRelicBonus() {
    if (!this.player.equippedRelics || this.player.equippedRelics.length === 0) return;

    for (const relicId of this.player.equippedRelics) {
      const relic = RELICS.find(r => r.id === relicId);
      if (!relic) continue;

      const effect = getRelicEffect(relic, this.player);
      if (effect?.main) {
        this.player.bonuses = this.player.bonuses || {};
        this.player.bonuses[`relic_${effect.main.stat}`] = effect.main.value;
      }
    }

    for (const setId of Object.keys(RELIC_SETS)) {
      const setBonus = calculateSetBonus(this.player.equippedRelics.map(id => ({ id })), setId);
      if (setBonus && setBonus.activeBonuses?.length > 0) {
        for (const bonus of setBonus.activeBonuses) {
          if (bonus.bonus.stat) {
            this.player.bonuses = this.player.bonuses || {};
            this.player.bonuses[`set_${bonus.bonus.stat}`] = bonus.bonus.value;
          }
        }
      }
    }
  }

  equipRelic(relicId) {
    if (!this.player.collectedRelics?.includes(relicId)) return false;
    if (this.player.equippedRelics?.includes(relicId)) return false;

    this.player.equippedRelics = this.player.equippedRelics || [];
    this.player.equippedRelics.push(relicId);

    this.applyRelicBonus();
    eventBus.emit('notification', { text: `Reliquia equipada!`, type: 'info' });
    this.updateUI();
    return true;
  }

  customizeCharacter(category, optionId, cost) {
    if (!this.player.customization) {
      this.player.customization = getDefaultCustomization();
    }
    if (cost > 0 && this.player.gold < cost) {
      eventBus.emit('notification', { text: 'Ouro insuficiente!', type: 'warning' });
      return false;
    }
    if (cost > 0) {
      this.player.gold -= cost;
    }
    this.player.customization[category] = optionId;
    this.updateUI();
    eventBus.emit('notification', { text: 'Personalizacao aplicada!', type: 'info' });
    return true;
  }

  render() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    ctx.clearRect(0, 0, w, h);

    if (this.inArena) {
      ctx.fillStyle = '#1a1a2e';
      ctx.fillRect(0, 0, w, h);
      this.renderArena(ctx, w, h);
    } else if (this.inDungeon && this.dungeonWorld) {
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, w, h);
      this.renderDungeonWorld(ctx, w, h);
    } else {
      this.worldRenderer.render(ctx, this.cameraX, this.cameraY, w, h, this.weatherSystem.timeOfDay);
      this.worldRenderer.renderResources(ctx, this.cameraX, this.cameraY, w, h);
      this.renderOreNodes(ctx, w, h);
      this.worldRenderer.renderNPCs(ctx, this.cameraX, this.cameraY, w, h);
      this.worldRenderer.renderDungeonEntrances(ctx, this.cameraX, this.cameraY, w, h);
    }

    if (!this.inArena) {
      const activeMonsterAI = this.inDungeon ? this.dungeonMonsterAI : this.monsterAI;
      if (activeMonsterAI) {
        activeMonsterAI.render(ctx, this.cameraX, this.cameraY, w, h);
      }
    } else {
      for (const enemy of this.arenaActiveEnemies) {
        const sx = enemy.x - this.cameraX + w / 2;
        const sy = enemy.y - this.cameraY + h / 2;
        ctx.fillStyle = enemy.isBoss ? '#ff4444' : '#aa3333';
        ctx.beginPath();
        ctx.arc(sx, sy, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.font = '10px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(enemy.name || 'Enemy', sx, sy - 20);
      }
    }

    this.playerRenderer.render(ctx, this.player, this.cameraX, this.cameraY, w, h);
    this.combatSystem.render(ctx, this.cameraX, this.cameraY, w, h);

    if (!this.inDungeon && !this.inArena) {
      this.weatherSystem.render(ctx, w, h);
    }

    if (this.player.attacking) {
      this.renderAttackEffect(ctx, w, h);
    }
  }

  renderArena(ctx, w, h) {
    ctx.fillStyle = '#2a2a4e';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = '#444';
    ctx.lineWidth = 2;
    ctx.strokeRect(50, 50, w - 100, h - 100);

    ctx.fillStyle = '#fff';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`ARENA - Wave ${this.arenaWave}`, w / 2, 40);
  }

  renderDungeonWorld(ctx, w, h) {
    const halfW = w / 2;
    const halfH = h / 2;
    const dungeon = this.dungeonWorld;
    if (!dungeon) return;

    const dw = dungeon.width;
    const dh = dungeon.height;
    const biome = this.dungeonBiomeName || 'darklands';
    const t = Date.now();

    // Per-biome colour palettes
    const PALETTES = {
      forest:              { wall:'#0a1a05', wall2:'#162809', floor:'#1a3010', floor2:'#223818', accent:'#4a8a20' },
      swamp:               { wall:'#0a140a', wall2:'#10200a', floor:'#142010', floor2:'#182814', accent:'#4a7a1a' },
      desert:              { wall:'#2a1c08', wall2:'#3a2810', floor:'#4a3418', floor2:'#5a4020', accent:'#c8a050' },
      mountains:           { wall:'#1a1a22', wall2:'#252530', floor:'#2a2a38', floor2:'#343448', accent:'#a0a8c0' },
      darklands:           { wall:'#0a0510', wall2:'#140a1c', floor:'#1a0a28', floor2:'#22103a', accent:'#8020c0' },
      taiga:               { wall:'#0a1820', wall2:'#102030', floor:'#1a2838', floor2:'#203040', accent:'#80c8e8' },
      savanna:             { wall:'#2a1a08', wall2:'#382410', floor:'#463018', floor2:'#523c20', accent:'#c89020' },
      jungle:              { wall:'#051a08', wall2:'#0a2210', floor:'#0f2a14', floor2:'#143218', accent:'#30c840' },
      volcanic:            { wall:'#1a0800', wall2:'#280c00', floor:'#320f00', floor2:'#440f00', accent:'#ff5500' },
      tundra:              { wall:'#182430', wall2:'#203040', floor:'#2a3a4a', floor2:'#384858', accent:'#80c0e8' },
      canyon:              { wall:'#2a1208', wall2:'#381a0a', floor:'#462010', floor2:'#522814', accent:'#c87040' },
      enchanted:           { wall:'#0a0820', wall2:'#12103a', floor:'#1a1850', floor2:'#222060', accent:'#c080ff' },
      wasteland:           { wall:'#181410', wall2:'#201c18', floor:'#282418', floor2:'#302c20', accent:'#806840' },
      crystal:             { wall:'#081828', wall2:'#102038', floor:'#183048', floor2:'#204058', accent:'#40d8f8' },
      underworld:          { wall:'#1a0000', wall2:'#280000', floor:'#380000', floor2:'#480000', accent:'#ff2020' },
      tropical_archipelago:{ wall:'#051825', wall2:'#0a2235', floor:'#103045', floor2:'#184055', accent:'#20a8d0' },
      corrupted_swamp:     { wall:'#0a1208', wall2:'#121808', floor:'#181e0e', floor2:'#202414', accent:'#606a10' },
      crystal_forest:      { wall:'#081c1c', wall2:'#102828', floor:'#183838', floor2:'#204848', accent:'#40e8e0' },
      volcanic_kingdom:    { wall:'#1c0400', wall2:'#2c0600', floor:'#380800', floor2:'#480a00', accent:'#ff6600' },
      frozen_plains:       { wall:'#0c1a28', wall2:'#122038', floor:'#1a2a40', floor2:'#22344c', accent:'#90d0f0' },
      ancestral_jungle:    { wall:'#041408', wall2:'#081c0c', floor:'#0e2412', floor2:'#142e18', accent:'#28b840' },
      obsidian_desert:     { wall:'#040408', wall2:'#08080e', floor:'#0c0c14', floor2:'#10101c', accent:'#6040a0' },
      dragon_valley:       { wall:'#10020a', wall2:'#180310', floor:'#220416', floor2:'#2c051e', accent:'#c020a0' },
      celestial_kingdom:   { wall:'#1c1808', wall2:'#282410', floor:'#342e14', floor2:'#403818', accent:'#ffd040' },
      shadow_abyss:        { wall:'#000002', wall2:'#020205', floor:'#030308', floor2:'#05050c', accent:'#4000a0' },
      mushroom_forest:     { wall:'#180818', wall2:'#220c22', floor:'#2c1030', floor2:'#381438', accent:'#e060e0' },
      cloud_ocean:         { wall:'#1a1828', wall2:'#242238', floor:'#302e48', floor2:'#3c3a5a', accent:'#c0b0f0' },
      bioluminescent_caves:{ wall:'#020a0a', wall2:'#041212', floor:'#061a18', floor2:'#082220', accent:'#00f8a0' },
      golden_pyramids:     { wall:'#2a2000', wall2:'#382c00', floor:'#4a3800', floor2:'#584400', accent:'#ffd700' },
      araucaria_forest:    { wall:'#081408', wall2:'#0e1c0c', floor:'#142412', floor2:'#1a2e18', accent:'#40a040' },
      lava_sea:            { wall:'#220400', wall2:'#340500', floor:'#460600', floor2:'#580800', accent:'#ff8800' },
      aurora_fields:       { wall:'#0a1828', wall2:'#102238', floor:'#182e48', floor2:'#20385a', accent:'#00f0cc' },
      sunken_ruins:        { wall:'#040c18', wall2:'#081428', floor:'#0c1c38', floor2:'#102448', accent:'#2080d0' },
      bone_desert:         { wall:'#2a2418', wall2:'#363020', floor:'#423c28', floor2:'#4e4830', accent:'#e8d8a0' },
      hanging_gardens:     { wall:'#081408', wall2:'#102010', floor:'#182e18', floor2:'#203820', accent:'#80e850' },
      magnetic_fields:     { wall:'#101018', wall2:'#181820', floor:'#202028', floor2:'#282832', accent:'#80a8d0' },
      ice_forest:          { wall:'#081828', wall2:'#102030', floor:'#182838', floor2:'#203040', accent:'#88d0f8' },
      astral_plains:       { wall:'#0c0818', wall2:'#141028', floor:'#1c1838', floor2:'#241e48', accent:'#a080f0' },
      crystal_volcano:     { wall:'#1a0810', wall2:'#280c18', floor:'#381020', floor2:'#481428', accent:'#ff60a0' },
      blood_swamp:         { wall:'#180000', wall2:'#240000', floor:'#300002', floor2:'#3c0004', accent:'#cc1010' },
      salt_desert:         { wall:'#303028', wall2:'#3c3c30', floor:'#484838', floor2:'#545440', accent:'#e0e0c8' },
      ghost_forest:        { wall:'#141418', wall2:'#1c1c20', floor:'#242428', floor2:'#2c2c32', accent:'#c0c0d0' },
      storm_garden:        { wall:'#080818', wall2:'#0e0e28', floor:'#161638', floor2:'#1c1c48', accent:'#8050f0' },
    };
    const pal = PALETTES[biome] || PALETTES.darklands;

    // Animated liquid colours per type
    const liquidColors = {
      10: () => { const s = 0.5 + Math.sin(t / 1200) * 0.15; return `rgba(20,60,120,${s})`; },  // water
      20: () => { const s = 0.6 + Math.sin(t / 800) * 0.2; return `rgb(${180+s*60|0},${50+s*20|0},0)`; }, // lava
      21: () => `rgba(160,210,240,0.85)`, // ice
      22: () => { const s = Math.sin(t/900); return `rgba(${40},${130+s*20|0},${20},0.8)`; }, // acid
      23: () => { const s = Math.sin(t/1400)*0.2; return `rgba(${10+s*10|0},${0},${30+s*20|0},0.95)`; }, // void
      24: () => `rgba(140,0,10,0.9)`, // blood
      25: () => { const s = Math.sin(t/1100); return `rgba(${30+s*10|0},${80+s*20|0},${20},0.88)`; }, // poison
      26: () => { const s = Math.sin(t/1600)*0.1; return `rgba(${10+s*10|0},${60+s*20|0},${120+s*20|0},0.85)`; }, // deep water
      27: () => { const hue = (t/40)%360; return `hsla(${hue},70%,60%,0.7)`; }, // crystal pool (rainbow)
    };

    for (let ty = 0; ty < dh; ty++) {
      for (let tx = 0; tx < dw; tx++) {
        const idx = ty * dw + tx;
        const tile = dungeon.tiles[idx];
        const solid = dungeon.collisionMap[idx];
        const px = tx * TILE_SIZE - this.cameraX + halfW;
        const py = ty * TILE_SIZE - this.cameraY + halfH;
        const TS = TILE_SIZE;

        if (px < -TS * 2 || px > w + TS || py < -TS * 2 || py > h + TS) continue;

        // ── WALL ──────────────────────────────────────────────────────────
        if (solid && tile === 0) {
          const n = ((tx * 37 + ty * 53) ^ (tx * ty)) & 1;
          ctx.fillStyle = n ? pal.wall : pal.wall2;
          ctx.fillRect(px, py, TS, TS);
          // Top-edge shading line (gives depth)
          ctx.fillStyle = 'rgba(255,255,255,0.04)';
          ctx.fillRect(px, py, TS, 2);
          ctx.fillStyle = 'rgba(0,0,0,0.25)';
          ctx.fillRect(px, py + TS - 2, TS, 2);
          // Crack detail on walls
          if ((tx * 13 + ty * 7) % 11 === 0) {
            ctx.strokeStyle = 'rgba(0,0,0,0.4)';
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(px + 4 + (tx * 7) % 18, py + 6);
            ctx.lineTo(px + 12 + (ty * 5) % 10, py + 22);
            ctx.stroke();
          }
          continue;
        }

        // ── FLOOR ─────────────────────────────────────────────────────────
        if (tile === 1) {
          const n2 = ((tx * 97 + ty * 113) ^ (tx + ty)) & 3;
          const cols = [pal.floor, pal.floor2, pal.floor, pal.floor2];
          ctx.fillStyle = cols[n2];
          ctx.fillRect(px, py, TS, TS);
          // Grid line
          ctx.strokeStyle = 'rgba(0,0,0,0.12)';
          ctx.lineWidth = 0.5;
          ctx.strokeRect(px, py, TS, TS);
          continue;
        }

        // ── LIQUID TYPES ──────────────────────────────────────────────────
        if (tile >= 10 && tile <= 27) {
          const liqFn = liquidColors[tile];
          if (liqFn) {
            // base floor under liquid
            ctx.fillStyle = pal.floor;
            ctx.fillRect(px, py, TS, TS);
            ctx.fillStyle = liqFn();
            ctx.fillRect(px, py, TS, TS);
            // Wave ripple highlight
            const phase = (tx + ty) * 0.4 + t / 900;
            const ripple = Math.sin(phase) * 0.12 + 0.1;
            ctx.fillStyle = `rgba(255,255,255,${ripple})`;
            ctx.fillRect(px + 3, py + 6, TS - 8, 2);
            ctx.fillRect(px + 6, py + 14, TS - 12, 2);
            ctx.fillRect(px + 2, py + 22, TS - 6, 2);
          }
          continue;
        }

        // ── DECORATIVE TILES ──────────────────────────────────────────────
        // 2 = pillar  3 = stalagmite/tree  34 = torch  35 = brazier
        // 36 = bones  40 = arch  41 = rubble  42 = statue
        // 30 = altar  31 = rune circle  32 = throne  33 = chest pedestal
        ctx.fillStyle = pal.floor;
        ctx.fillRect(px, py, TS, TS);

        if (tile === 2) { // pillar
          ctx.fillStyle = pal.wall2;
          ctx.fillRect(px + 8, py + 2, TS - 16, TS - 4);
          ctx.fillStyle = 'rgba(255,255,255,0.08)';
          ctx.fillRect(px + 8, py + 2, 3, TS - 4);
          ctx.fillStyle = pal.wall;
          ctx.fillRect(px + 6, py + 2, 4, 2);
          ctx.fillRect(px + 6, py + TS - 4, 4, 2);

        } else if (tile === 3) { // stalactite/organic decor
          ctx.fillStyle = pal.accent;
          ctx.beginPath();
          ctx.moveTo(px + TS / 2, py + 2);
          ctx.lineTo(px + TS - 4, py + TS - 4);
          ctx.lineTo(px + 4, py + TS - 4);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,0.15)';
          ctx.beginPath();
          ctx.moveTo(px + TS / 2, py + 4);
          ctx.lineTo(px + TS / 2 + 3, py + TS - 6);
          ctx.lineTo(px + TS / 2, py + TS - 4);
          ctx.closePath();
          ctx.fill();

        } else if (tile === 34) { // torch
          // Torch mount
          ctx.fillStyle = '#4a3010';
          ctx.fillRect(px + TS/2 - 2, py + TS - 10, 4, 10);
          // Flame glow
          const flicker = Math.sin(t / 120 + tx) * 3;
          const grd = ctx.createRadialGradient(px + TS/2, py + TS/2 - flicker, 1, px + TS/2, py + TS/2, 12);
          grd.addColorStop(0, 'rgba(255,220,80,0.9)');
          grd.addColorStop(0.5, 'rgba(255,100,20,0.5)');
          grd.addColorStop(1, 'rgba(255,60,0,0)');
          ctx.fillStyle = grd;
          ctx.beginPath();
          ctx.arc(px + TS/2, py + TS/2 - 4 + flicker, 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#fff8c0';
          ctx.beginPath();
          ctx.arc(px + TS/2, py + TS/2 - 5 + flicker, 3, 0, Math.PI * 2);
          ctx.fill();

        } else if (tile === 35) { // brazier
          ctx.fillStyle = '#2a2020';
          ctx.fillRect(px + 6, py + 18, TS - 12, TS - 20);
          ctx.fillRect(px + 10, py + 16, TS - 20, 3);
          // Fire
          const bf = Math.sin(t / 100 + ty) * 4;
          const bgrd = ctx.createRadialGradient(px + TS/2, py + 12 + bf, 1, px + TS/2, py + 16, 10);
          bgrd.addColorStop(0, 'rgba(255,200,50,0.95)');
          bgrd.addColorStop(0.5, 'rgba(255,80,0,0.6)');
          bgrd.addColorStop(1, 'rgba(200,40,0,0)');
          ctx.fillStyle = bgrd;
          ctx.beginPath();
          ctx.ellipse(px + TS/2, py + 14 + bf, 8, 12, 0, 0, Math.PI * 2);
          ctx.fill();

        } else if (tile === 36) { // bones
          ctx.fillStyle = '#d4c8a8';
          ctx.fillRect(px + 4, py + 14, TS - 8, 3);
          ctx.fillRect(px + 12, py + 10, 3, 12);
          ctx.beginPath();
          ctx.arc(px + TS/2, py + 18, 4, 0, Math.PI * 2);
          ctx.fill();

        } else if (tile === 40) { // arch
          ctx.fillStyle = pal.wall;
          ctx.fillRect(px + 0, py, 5, TS);
          ctx.fillRect(px + TS - 5, py, 5, TS);
          ctx.beginPath();
          ctx.arc(px + TS/2, py + 4, TS/2 - 4, Math.PI, Math.PI * 2);
          ctx.fill();

        } else if (tile === 41) { // rubble
          ctx.fillStyle = pal.wall2;
          for (let k = 0; k < 4; k++) {
            const rx2 = (k * 7 + tx) % 20, ry2 = (k * 11 + ty) % 18;
            ctx.fillRect(px + rx2, py + ry2, 4 + k * 2, 3 + k);
          }

        } else if (tile === 42) { // statue
          ctx.fillStyle = pal.wall2;
          ctx.fillRect(px + 10, py + TS - 6, TS - 20, 6); // base
          ctx.fillRect(px + 12, py + 10, TS - 24, TS - 16); // body
          ctx.beginPath();
          ctx.arc(px + TS/2, py + 8, 6, 0, Math.PI * 2);
          ctx.fill(); // head
          ctx.fillStyle = pal.accent;
          ctx.fillRect(px + TS/2 - 1, py + 8, 2, 14); // stripe

        } else if (tile === 30) { // altar
          const at = Math.sin(t / 700) * 0.2 + 0.7;
          ctx.fillStyle = pal.wall;
          ctx.fillRect(px + 4, py + TS - 8, TS - 8, 8);
          ctx.fillRect(px + 6, py + 8, TS - 12, TS - 10);
          ctx.fillStyle = `rgba(${parseInt(pal.accent.slice(1,3),16)},${parseInt(pal.accent.slice(3,5),16)},${parseInt(pal.accent.slice(5,7),16)},${at})`;
          ctx.fillRect(px + 8, py + 10, TS - 16, 4);
          // Glow
          const agrd = ctx.createRadialGradient(px + TS/2, py + 12, 1, px + TS/2, py + 12, 14);
          agrd.addColorStop(0, `rgba(${parseInt(pal.accent.slice(1,3),16)},${parseInt(pal.accent.slice(3,5),16)},${parseInt(pal.accent.slice(5,7),16)},0.4)`);
          agrd.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = agrd;
          ctx.beginPath();
          ctx.arc(px + TS/2, py + 12, 14, 0, Math.PI * 2);
          ctx.fill();

        } else if (tile === 31) { // rune circle
          const rt = (t / 1800) % (Math.PI * 2);
          ctx.strokeStyle = pal.accent;
          ctx.lineWidth = 1.5;
          ctx.globalAlpha = 0.55 + Math.sin(t / 600) * 0.2;
          ctx.beginPath();
          ctx.arc(px + TS/2, py + TS/2, 11, rt, rt + Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(px + TS/2, py + TS/2, 7, -rt, -rt + Math.PI * 2);
          ctx.stroke();
          // Inner star
          ctx.strokeStyle = `rgba(${parseInt(pal.accent.slice(1,3),16)},${parseInt(pal.accent.slice(3,5),16)},${parseInt(pal.accent.slice(5,7),16)},0.8)`;
          ctx.lineWidth = 0.8;
          for (let si = 0; si < 5; si++) {
            const sa = rt + si * Math.PI * 2 / 5;
            ctx.beginPath();
            ctx.moveTo(px + TS/2, py + TS/2);
            ctx.lineTo(px + TS/2 + Math.cos(sa) * 9, py + TS/2 + Math.sin(sa) * 9);
            ctx.stroke();
          }
          ctx.globalAlpha = 1;

        } else if (tile === 32) { // throne
          ctx.fillStyle = pal.wall;
          ctx.fillRect(px + 6, py + TS - 8, TS - 12, 8); // seat
          ctx.fillRect(px + 4, py + 4, 5, TS - 8); // left arm
          ctx.fillRect(px + TS - 9, py + 4, 5, TS - 8); // right arm
          ctx.fillRect(px + 6, py + 2, TS - 12, TS - 8); // back
          ctx.fillStyle = pal.accent;
          ctx.fillRect(px + TS/2 - 2, py + 4, 4, TS - 12); // stripe

        } else if (tile === 33) { // chest pedestal
          ctx.fillStyle = pal.wall;
          ctx.fillRect(px + 8, py + TS - 6, TS - 16, 6);
          ctx.fillRect(px + 10, py + 10, TS - 20, TS - 16);
          ctx.fillStyle = '#a06820';
          ctx.fillRect(px + 10, py + 10, TS - 20, TS - 16);
          ctx.fillStyle = '#c89030';
          ctx.fillRect(px + 12, py + 12, TS - 24, 3);
          ctx.fillRect(px + TS/2 - 2, py + 12, 4, TS - 22);
          const cgrd = ctx.createRadialGradient(px + TS/2, py + TS/2, 1, px + TS/2, py + TS/2, 14);
          cgrd.addColorStop(0, 'rgba(255,200,50,0.4)');
          cgrd.addColorStop(1, 'rgba(255,200,50,0)');
          ctx.fillStyle = cgrd;
          ctx.beginPath();
          ctx.arc(px + TS/2, py + TS/2, 14, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // ── AMBIENT FOG / VIGNETTE ────────────────────────────────────────────
    // Soft radial fog from camera centre (cinematic focus)
    const fogGrd = ctx.createRadialGradient(halfW, halfH, 80, halfW, halfH, Math.max(w, h) * 0.75);
    fogGrd.addColorStop(0, 'rgba(0,0,0,0)');
    fogGrd.addColorStop(1, 'rgba(0,0,0,0.65)');
    ctx.fillStyle = fogGrd;
    ctx.fillRect(0, 0, w, h);

    // ── AMBIENT GLOW PARTICLES (biome accent) ────────────────────────────
    const ar = parseInt(pal.accent.slice(1,3),16);
    const ag = parseInt(pal.accent.slice(3,5),16);
    const ab = parseInt(pal.accent.slice(5,7),16);
    for (let pi = 0; pi < 6; pi++) {
      const px2 = (Math.sin(t / 3000 + pi * 1.3) * 0.4 + 0.5) * w;
      const py2 = (Math.cos(t / 4000 + pi * 0.9) * 0.4 + 0.5) * h;
      const sz = 20 + Math.sin(t / 2000 + pi) * 8;
      const alpha = 0.04 + Math.sin(t / 1500 + pi) * 0.02;
      const grd = ctx.createRadialGradient(px2, py2, 0, px2, py2, sz);
      grd.addColorStop(0, `rgba(${ar},${ag},${ab},${alpha * 2})`);
      grd.addColorStop(1, `rgba(${ar},${ag},${ab},0)`);
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(px2, py2, sz, 0, Math.PI * 2);
      ctx.fill();
    }

    // ── EXIT MARKER ───────────────────────────────────────────────────────
    if (dungeon.exitPoint) {
      const ex = dungeon.exitPoint.x * TILE_SIZE + TILE_SIZE / 2 - this.cameraX + halfW;
      const ey = dungeon.exitPoint.y * TILE_SIZE + TILE_SIZE / 2 - this.cameraY + halfH;
      if (ex > -30 && ex < w + 30 && ey > -30 && ey < h + 30) {
        const pulse = 0.5 + Math.sin(t / 500) * 0.3;
        const egrd = ctx.createRadialGradient(ex, ey, 0, ex, ey, 30);
        egrd.addColorStop(0, `rgba(80,200,255,${pulse * 0.6})`);
        egrd.addColorStop(1, 'rgba(80,200,255,0)');
        ctx.fillStyle = egrd;
        ctx.beginPath(); ctx.arc(ex, ey, 30, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = `rgba(100,220,255,${pulse})`;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(ex, ey, 14, 0, Math.PI * 2); ctx.stroke();
        // Down arrow
        ctx.fillStyle = `rgba(200,240,255,${pulse})`;
        ctx.beginPath();
        ctx.moveTo(ex, ey + 4);
        ctx.lineTo(ex - 6, ey - 6);
        ctx.lineTo(ex + 6, ey - 6);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 9px monospace';
        ctx.fillStyle = `rgba(180,230,255,${pulse * 0.9})`;
        ctx.textAlign = 'center';
        ctx.fillText(dungeon.exitPoint.desc || 'Saída', ex, ey - 24);
      }
    }
  }

  renderAttackEffect(ctx, w, h) {
    const sx = this.player.x - this.cameraX + w / 2;
    const sy = this.player.y - this.cameraY + h / 2;
    const t = this.player.attackTimer / 0.3;
    const style = this.player.combatStyle;

    ctx.globalAlpha = t * 0.6;

    if (style === 'melee') {
      const angle = this.combatSystem.dirToAngle(this.player.direction);
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(sx, sy, 30, angle - Math.PI / 3 * t, angle + Math.PI / 3 * t);
      ctx.stroke();
    } else if (style === 'magic') {
      ctx.fillStyle = '#8b5cf6';
      ctx.beginPath();
      ctx.arc(sx, sy, 20 * (1 - t), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
  }

  updateUI() {
    if (!this.player) return;
    this.uiState.playerHp = Math.floor(this.player.hp);
    this.uiState.playerMaxHp = this.player.maxHp;
    this.uiState.playerMp = Math.floor(this.player.mp);
    this.uiState.playerMaxMp = this.player.maxMp;
    this.uiState.playerEnergy = Math.floor(this.player.energy);
    this.uiState.playerMaxEnergy = this.player.maxEnergy;
    this.uiState.playerLevel = this.player.level;
    this.uiState.playerExp = this.player.exp;
    this.uiState.playerExpToNext = this.player.expToNext;
    this.uiState.playerGold = this.player.gold;
    this.uiState.combatStyle = this.player.combatStyle;
    this.uiState.biome = this.inDungeon ? (this.dungeonBiomeName + '_dungeon') : this.world.getBiome(
      Math.floor(this.player.x / TILE_SIZE),
      Math.floor(this.player.y / TILE_SIZE)
    );
    this.uiState.inDungeon = this.inDungeon;
    this.uiState.dungeonFloor = this.dungeonFloor;
    this.uiState.dungeonBiome = this.dungeonBiomeName;
    this.uiState.timeOfDay = this.weatherSystem.getTimeString();
    this.uiState.weather = this.weatherSystem.getWeatherName();
    this.uiState.period = this.weatherSystem.getPeriodName();
    this.uiState.fps = this.fps;
    this.uiState.notifications = [...this.notificationQueue];
    this.uiState.activeModal = this.activeModal;
    this.uiState.devMode = this.devMode;
    this.uiState.devModalOpen = this.devModalOpen;

    this.uiState.independentSkills = this.player.independentSkills;
    this.uiState.independentCooldowns = { ...this.player.independentCooldowns };
    this.uiState.activeIndependentBuffs = [...this.player.activeIndependentBuffs];
    this.uiState.autoTrain = this.autoTrainSystem.enabled;

    this.uiState.inArena = this.inArena;
    this.uiState.arenaWave = this.arenaWave;
    this.uiState.worldEvents = this.activeWorldEvents;
    this.uiState.equippedTitle = this.player.equippedTitle;
    this.uiState.factionReputations = { ...this.player.factionReputations };

    const weeklyProgress = this.weeklyChallenges.map(c => ({
      ...c,
      progress: calculateChallengeProgress(c, { weeklyStats: this.weeklyStats }),
    }));
    this.uiState.weeklyChallenges = weeklyProgress;

    if (this.uiUpdateCallback) this.uiUpdateCallback({ ...this.uiState });
  }

  onUIUpdate(callback) {
    this.uiUpdateCallback = callback;
  }

  getPlayer() { return this.player; }
  getWorld() { return this.world; }
  getCombatSystem() { return this.combatSystem; }
  getMonsterAI() { return this.monsterAI; }

  equipItem(item) {
    if (!item || item.type !== 'equipment') return;
    let slot = item.slot;
    if (slot === 'ring1' || slot === 'ring2') {
      slot = this.player.equipment.ring1 ? 'ring2' : 'ring1';
    }

    const current = this.player.equipment[slot];
    if (current) {
      this.player.inventory.push(current);
    }

    this.player.inventory = this.player.inventory.filter(i => i.id !== item.id);
    this.player.equipment[slot] = item;
    recalculateStats(this.player);
    this.updateUI();
  }

  unequipItem(slot) {
    const item = this.player.equipment[slot];
    if (!item) return;
    if (this.player.inventory.length >= this.player.inventorySize) {
      eventBus.emit('notification', { text: 'Inventario cheio!', type: 'warning' });
      return;
    }
    this.player.inventory.push(item);
    this.player.equipment[slot] = null;
    recalculateStats(this.player);
    this.updateUI();
  }

  useItem(item) {
    if (item.type !== 'consumable') return;
    if (item.subtype === 'heal') {
      this.player.hp = Math.min(this.player.maxHp, this.player.hp + item.value);
      eventBus.emit('notification', { text: `+${item.value} HP`, type: 'heal' });
    } else if (item.subtype === 'mana') {
      this.player.mp = Math.min(this.player.maxMp, this.player.mp + item.value);
      eventBus.emit('notification', { text: `+${item.value} MP`, type: 'mana' });
    }

    if (item.stackable && item.quantity > 1) {
      item.quantity--;
    } else {
      this.player.inventory = this.player.inventory.filter(i => i.id !== item.id);
    }
    this.updateUI();
  }

  sellItem(item) {
    const price = item.sellPrice || 1;
    this.player.gold += price * (item.quantity || 1);
    this.player.stats.totalGoldEarned += price * (item.quantity || 1);
    this.player.inventory = this.player.inventory.filter(i => i.id !== item.id);
    this.updateFactionReputation('sell_item', { value: price });
    eventBus.emit('notification', { text: `Vendido por ${price * (item.quantity || 1)} ouro`, type: 'gold' });
    this.updateUI();
  }

  setActiveMount(mountId) {
    if (!this.player.mounts.owned.includes(mountId)) {
      eventBus.emit('notification', { text: 'Voce nao possui esta montaria!', type: 'warning' });
      return;
    }

    const mount = MOUNTS[mountId];
    if (!mount) return;

    if (this.player.level < mount.level) {
      eventBus.emit('notification', { text: `Requer nivel ${mount.level}!`, type: 'warning' });
      return;
    }

    this.player.mounts.active = mountId;
    this.player.speed = this.player.baseSpeed * getMountSpeed(mount);
    eventBus.emit('notification', { text: `${mount.icon} ${mount.name} ativado!`, type: 'info' });
    this.updateUI();
  }

  setMountSkin(mountId, skin) {
    if (!this.player.mounts.owned.includes(mountId)) return;
    this.player.mounts.skins[mountId] = skin;
    eventBus.emit('notification', { text: `Skin alterada para ${skin}`, type: 'info' });
    this.updateUI();
  }

  dismissMount() {
    if (!this.player.mounts.active) return;
    const mount = MOUNTS[this.player.mounts.active];
    this.player.mounts.active = null;
    this.player.speed = this.player.baseSpeed;
    eventBus.emit('notification', { text: `${mount?.icon || ''} Montaria desmontada`, type: 'info' });
    this.updateUI();
  }

  setActivePet(petId) {
    if (!this.player.pets.owned.includes(petId)) {
      eventBus.emit('notification', { text: 'Voce nao possui este pet!', type: 'warning' });
      return;
    }

    const pet = PETS[petId];
    if (!pet) return;

    this.player.pets.active = petId;
    eventBus.emit('notification', { text: `${pet.icon} ${pet.name} ativado!`, type: 'info' });
    this.updateUI();
  }

  learnSkill(skillId) {
    if (this.player.skillPoints <= 0) return false;
    const treeData = getSkillsForStyle(this.player.combatStyle);
    const skill = treeData.skills.find(s => s.id === skillId);
    if (!skill) return false;
    if (this.player.level < skill.level) return false;
    if (this.player.skillLevels[skillId]) return false;

    this.player.skillLevels[skillId] = 1;
    this.player.skillPoints--;
    eventBus.emit('notification', { text: `Habilidade aprendida: ${skill.name}!`, type: 'skill' });
    this.updateUI();
    return true;
  }

  upgradePassive(passiveId) {
    if (this.player.skillPoints <= 0) return false;
    const tree = SKILL_TREES[this.player.combatStyle] || SKILL_TREES.melee;
    const passive = tree.passives.find(p => p.id === passiveId);
    if (!passive) return false;

    const current = this.player.passiveLevels[passiveId] || 0;
    if (current >= passive.maxLevel) return false;

    this.player.passiveLevels[passiveId] = current + 1;
    this.player.skillPoints--;
    recalculateStats(this.player);
    return true;
  }

  acceptQuest(questId) {
    const quest = QUEST_DATABASE.find(q => q.id === questId);
    if (!quest) return;
    if (this.player.activeQuests.some(q => q.id === questId)) return;
    if (this.player.completedQuests.includes(questId)) return;
    this.player.activeQuests.push(quest);
    eventBus.emit('notification', { text: `Missao aceita: ${quest.name}`, type: 'quest' });
  }

  forceSave() {
    this.saveGame();
    eventBus.emit('notification', { text: 'Jogo salvo!', type: 'info' });
  }

  saveGame() {
    const saveData = {
      ...this.player,
      factionReputations: this.player.factionReputations,
      unlockedTitles: this.player.unlockedTitles,
      equippedTitle: this.player.equippedTitle,
      collectedRelics: this.player.collectedRelics,
      equippedRelics: this.player.equippedRelics,
      arenaStats: this.player.arenaStats,
      weeklyStats: this.weeklyStats,
    };
    this.saveSystem.save(this.player, this.world);
  }

  allocateStat(stat) {
    if (this.player.statPoints <= 0) return;
    this.player.statPoints--;
    switch (stat) {
      case 'atk': this.player.baseAtk += 2; break;
      case 'mAtk': this.player.baseMAtk += 2; break;
      case 'def': this.player.baseDef += 2; break;
      case 'mDef': this.player.baseMDef += 2; break;
      case 'hp': this.player.maxHp += 15; this.player.hp += 15; break;
      case 'mp': this.player.maxMp += 10; this.player.mp += 10; break;
      case 'spd': this.player.baseSpeed += 5; break;
      case 'crit': this.player.baseCritChance += 1; break;
    }
    recalculateStats(this.player);
    this.updateUI();
  }

  openNPC(npc) {
    this.activeModal = { type: 'npc', npc };
    this.updateUI();
  }

  closeModal() {
    if (!this.activeModal) return;
    this.activeModal = null;
    this.updateUI();
  }

  getMerchantStock() {
    const lvl = this.player.level;
    const keys = ['health_potion_s', 'mana_potion_s', 'leather_armor', 'iron_sword', 'short_bow', 'apprentice_staff', 'wooden_shield'];
    if (lvl >= 8) keys.push('health_potion_m', 'iron_helm', 'leather_pants', 'iron_boots');
    if (lvl >= 15) keys.push('steel_sword', 'crystal_staff', 'chain_armor', 'tower_shield');
    if (lvl >= 25) keys.push('health_potion_l', 'mana_potion_m', 'plate_armor', 'composite_bow');
    return keys.map(k => {
      const item = generateItem(k, 'common');
      if (item) item.shopPrice = Math.max(5, (item.level || 1) * 12);
      return item;
    }).filter(Boolean);
  }

  buyItem(item) {
    const price = item.shopPrice || 1;
    if (this.player.gold < price) {
      eventBus.emit('notification', { text: 'Ouro insuficiente!', type: 'warning' });
      return false;
    }
    if (this.player.inventory.length >= this.player.inventorySize) {
      eventBus.emit('notification', { text: 'Inventario cheio!', type: 'warning' });
      return false;
    }
    this.player.gold -= price;
    const fresh = { ...item, id: `item_${Date.now()}_${Math.random().toString(36).slice(2,6)}`, shopPrice: undefined };
    this.player.inventory.push(fresh);
    eventBus.emit('notification', { text: `Comprado: ${item.name}`, type: 'info' });
    this.updateUI();
    return true;
  }

  depositItem(itemId) {
    if (!this.player.storage) this.player.storage = [];
    const idx = this.player.inventory.findIndex(i => i.id === itemId);
    if (idx < 0) return;
    const [item] = this.player.inventory.splice(idx, 1);
    this.player.storage.push(item);
    this.updateUI();
  }

  withdrawItem(itemId) {
    if (!this.player.storage) return;
    if (this.player.inventory.length >= this.player.inventorySize) {
      eventBus.emit('notification', { text: 'Inventario cheio!', type: 'warning' });
      return;
    }
    const idx = this.player.storage.findIndex(i => i.id === itemId);
    if (idx < 0) return;
    const [item] = this.player.storage.splice(idx, 1);
    this.player.inventory.push(item);
    this.updateUI();
  }

  trainSkillPoint() {
    const cost = 250 + this.player.level * 100;
    if (this.player.gold < cost) {
      eventBus.emit('notification', { text: `Custa ${cost}g (ouro insuficiente)`, type: 'warning' });
      return false;
    }
    this.player.gold -= cost;
    this.player.skillPoints = (this.player.skillPoints || 0) + 1;
    eventBus.emit('notification', { text: `+1 Ponto de Habilidade`, type: 'skill' });
    this.updateUI();
    return true;
  }

  upgradeEquippedItem(slot) {
    const item = this.player.equipment[slot];
    if (!item) return false;
    const cost = (item.level || 1) * 50;
    if (this.player.gold < cost) {
      eventBus.emit('notification', { text: `Custa ${cost}g`, type: 'warning' });
      return false;
    }
    const matIdx = this.player.inventory.findIndex(i => i.type === 'material');
    if (matIdx < 0) {
      eventBus.emit('notification', { text: 'Voce precisa de algum material!', type: 'warning' });
      return false;
    }
    this.player.gold -= cost;
    const mat = this.player.inventory[matIdx];
    if (mat.stackable && mat.quantity > 1) mat.quantity--;
    else this.player.inventory.splice(matIdx, 1);

    item.upgradeLevel = (item.upgradeLevel || 0) + 1;
    for (const k of Object.keys(item.stats || {})) {
      item.stats[k] = Math.ceil(item.stats[k] * 1.1) + 1;
    }
    item.name = item.name.replace(/ \+\d+$/, '') + ` +${item.upgradeLevel}`;
    recalculateStats(this.player);
    eventBus.emit('notification', { text: `${item.name}!`, type: 'info' });
    this.updateUI();
    return true;
  }
}
