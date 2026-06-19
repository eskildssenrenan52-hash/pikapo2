export const SKILL_TREES = {
  melee: {
    name: 'Guerreiro',
    icon: '⚔️',
    description: 'Mestre do combate corpo a corpo, resistente e devastador.',
    primaryStat: 'atk',
    color: '#ef4444',
    tiers: [
      {
        name: 'Básico',
        level: 1,
        skills: [
          { id: 'power_strike', name: 'Golpe Poderoso', desc: 'Ataque com 160% de dano físico', level: 1, manaCost: 5, cooldown: 3, damage: 1.6, type: 'active', icon: '⚔️', tags: ['physical', 'single'] },
          { id: 'provoke', name: 'Provocar', desc: 'Força inimigos próximos a atacar você por 5s', level: 3, manaCost: 8, cooldown: 12, type: 'active', icon: '😤', tags: ['buff', 'taunt'], duration: 5 },
          { id: 'battle_stance', name: 'Postura de Batalha', desc: '+15% ATK e +10% DEF por 12s', level: 4, manaCost: 10, cooldown: 20, type: 'buff', duration: 12, atkBonus: 0.15, defBonus: 0.10, icon: '🧍', tags: ['buff'] },
        ]
      },
      {
        name: 'Combate',
        level: 5,
        skills: [
          { id: 'whirlwind', name: 'Redemoinho', desc: 'Ataca todos os inimigos em volta com 120% dano', level: 5, manaCost: 15, cooldown: 8, damage: 1.2, type: 'active', aoe: true, icon: '🌀', tags: ['physical', 'aoe'] },
          { id: 'shield_bash', name: 'Golpe de Escudo', desc: 'Atordoa o inimigo por 2.5s e causa 80% dano', level: 8, manaCost: 10, cooldown: 10, damage: 0.8, type: 'active', stun: 2.5, icon: '🛡️', tags: ['physical', 'stun'] },
          { id: 'cleave', name: 'Clivar', desc: 'Arco frontal 130% dano, sangramento 3s', level: 9, manaCost: 12, cooldown: 5, damage: 1.3, type: 'active', arc: true, bleed: { damage: 8, duration: 3 }, icon: '💫', tags: ['physical', 'bleed'] },
        ]
      },
      {
        name: 'Maestria',
        level: 12,
        skills: [
          { id: 'berserker', name: 'Fúria Berserker', desc: '+40% ATK, -15% DEF, +25% velocidade por 12s', level: 12, manaCost: 20, cooldown: 30, type: 'buff', duration: 12, atkBonus: 0.4, defBonus: -0.15, speedBonus: 0.25, icon: '🩸', tags: ['buff', 'berserker'] },
          { id: 'iron_skin', name: 'Pele de Ferro', desc: '+60% defesa e imunidade a sangramento por 10s', level: 15, manaCost: 25, cooldown: 25, type: 'buff', duration: 10, defBonus: 0.6, icon: '🪨', tags: ['buff', 'defense'] },
          { id: 'execute', name: 'Execução', desc: 'Triplica dano em inimigos < 25% HP', level: 18, manaCost: 18, cooldown: 6, damage: 3.0, type: 'active', executeThreshold: 0.25, icon: '☠️', tags: ['physical', 'execute'] },
        ]
      },
      {
        name: 'Épico',
        level: 22,
        skills: [
          { id: 'warcry', name: 'Grito de Guerra', desc: '+25% ATK para o grupo por 20s', level: 22, manaCost: 30, cooldown: 45, type: 'buff', duration: 20, atkBonus: 0.25, icon: '📣', tags: ['buff', 'aoe'] },
          { id: 'juggernaut', name: 'Juggernaut', desc: 'Invulnerável por 3s, depois +50% ATK por 8s', level: 26, manaCost: 40, cooldown: 60, type: 'buff', duration: 3, invulnerable: true, afterBonus: { atkBonus: 0.5, duration: 8 }, icon: '🔱', tags: ['buff', 'invulnerability'] },
          { id: 'blade_storm', name: 'Tempestade de Lâminas', desc: 'Chuva de lâminas em grande área, 80% dano x4 hits', level: 28, manaCost: 45, cooldown: 18, damage: 0.8, hits: 4, type: 'active', aoe: true, range: 150, icon: '🌪️', tags: ['physical', 'aoe', 'multi-hit'] },
        ]
      },
      {
        name: 'Lendário',
        level: 35,
        skills: [
          { id: 'titan_strike', name: 'Golpe do Titã', desc: '400% dano, arremessa inimigo 200px', level: 35, manaCost: 55, cooldown: 20, damage: 4.0, knockback: 200, type: 'active', icon: '🌋', tags: ['physical', 'knockback'] },
          { id: 'war_god', name: 'Modo Deus da Guerra', desc: '+80% ATK, +60% DEF, regenera 2% HP/s por 15s', level: 40, manaCost: 70, cooldown: 90, type: 'buff', duration: 15, atkBonus: 0.8, defBonus: 0.6, regenPercent: 0.02, icon: '⚡', tags: ['buff', 'ultimate'] },
          { id: 'thousand_cuts', name: 'Mil Cortes', desc: '10 cortes rápidos de 60% dano cada', level: 45, manaCost: 60, cooldown: 25, damage: 0.6, hits: 10, type: 'active', icon: '🗡️', tags: ['physical', 'multi-hit'] },
        ]
      },
    ],
    passives: [
      { id: 'melee_mastery', name: 'Maestria Corpo a Corpo', desc: '+5% dano por nível', maxLevel: 10, icon: '💪', bonus: { stat: 'atk', perLevel: 0.05 } },
      { id: 'tough_skin', name: 'Pele Dura', desc: '+4% defesa por nível', maxLevel: 10, icon: '🛡️', bonus: { stat: 'def', perLevel: 0.04 } },
      { id: 'critical_edge', name: 'Fio Crítico', desc: '+2% chance crítica por nível', maxLevel: 10, icon: '🎯', bonus: { stat: 'crit', perLevel: 2 } },
      { id: 'berserker_blood', name: 'Sangue Berserker', desc: '+3% ATK a cada 20% HP perdido (max 3)', maxLevel: 5, icon: '🩸', bonus: { stat: 'conditional_atk', perLevel: 0.03 } },
      { id: 'iron_will', name: 'Vontade de Ferro', desc: '+50 HP máx por nível', maxLevel: 10, icon: '💖', bonus: { stat: 'hp', perLevel: 50 } },
      { id: 'war_hardened', name: 'Curtido na Guerra', desc: '+1% armadura por nível para cada inimigo próximo', maxLevel: 8, icon: '🪖', bonus: { stat: 'proximity_def', perLevel: 0.01 } },
    ]
  },

  ranged: {
    name: 'Arqueiro',
    icon: '🏹',
    description: 'Precisão letal à distância, armadilhas e mobilidade.',
    primaryStat: 'atk',
    color: '#22c55e',
    tiers: [
      {
        name: 'Básico',
        level: 1,
        skills: [
          { id: 'aimed_shot', name: 'Tiro Certeiro', desc: 'Tiro preciso com 180% dano, +20% precisão', level: 1, manaCost: 5, cooldown: 3, damage: 1.8, type: 'active', range: 220, icon: '🎯', tags: ['ranged', 'single'] },
          { id: 'quick_shot', name: 'Tiro Rápido', desc: '3 tiros seguidos de 60% dano', level: 2, manaCost: 6, cooldown: 4, damage: 0.6, hits: 3, type: 'active', range: 200, icon: '💨', tags: ['ranged', 'multi-hit'] },
          { id: 'camouflage', name: 'Camuflagem', desc: 'Invisível por 5s, próximo ataque +100% dano', level: 4, manaCost: 12, cooldown: 25, type: 'buff', duration: 5, invisible: true, nextAttackBonus: 2.0, icon: '🌿', tags: ['buff', 'stealth'] },
        ]
      },
      {
        name: 'Habilidade',
        level: 5,
        skills: [
          { id: 'multi_shot', name: 'Multi-Tiro', desc: 'Dispara 5 flechas em leque', level: 5, manaCost: 12, cooldown: 6, damage: 0.9, type: 'active', projectiles: 5, icon: '🏹', tags: ['ranged', 'aoe'] },
          { id: 'poison_arrow', name: 'Flecha Venenosa', desc: 'Envenena por 8s (15 dano/s)', level: 8, manaCost: 10, cooldown: 8, damage: 0.6, type: 'active', dot: { damage: 15, duration: 8 }, icon: '☣️', tags: ['ranged', 'dot', 'poison'] },
          { id: 'evasion', name: 'Evasão Tática', desc: '+55% esquiva e +30% velocidade por 6s', level: 9, manaCost: 15, cooldown: 20, type: 'buff', duration: 6, evasionBonus: 0.55, speedBonus: 0.3, icon: '💨', tags: ['buff', 'evasion'] },
        ]
      },
      {
        name: 'Precisão',
        level: 14,
        skills: [
          { id: 'rain_arrows', name: 'Chuva de Flechas', desc: 'Bombardeio em área por 4s, 100% dano/s', level: 14, manaCost: 25, cooldown: 15, damage: 1.0, type: 'active', aoe: true, duration: 4, icon: '🌧️', tags: ['ranged', 'aoe', 'dot'] },
          { id: 'trap', name: 'Armadilha Explosiva', desc: 'Armadilha que explode quando pisada: 200% dano', level: 16, manaCost: 18, cooldown: 12, damage: 2.0, type: 'active', isPlace: true, icon: '💥', tags: ['trap', 'aoe'] },
          { id: 'snipe', name: 'Sniper', desc: 'Tiro de longa distância 350% dano, ignora armadura', level: 20, manaCost: 22, cooldown: 12, damage: 3.5, type: 'active', range: 380, armorPierce: 1.0, icon: '🔭', tags: ['ranged', 'single', 'armor-pierce'] },
        ]
      },
      {
        name: 'Épico',
        level: 24,
        skills: [
          { id: 'shadow_step', name: 'Passo das Sombras', desc: 'Teleporta para atrás do inimigo, ataque +200% dano', level: 24, manaCost: 30, cooldown: 18, damage: 2.0, type: 'active', teleportBehind: true, icon: '🌑', tags: ['ranged', 'mobility'] },
          { id: 'volley', name: 'Salva Total', desc: '20 flechas em área grande, 70% dano cada', level: 28, manaCost: 40, cooldown: 20, damage: 0.7, projectiles: 20, type: 'active', aoe: true, icon: '🌩️', tags: ['ranged', 'aoe', 'multi-hit'] },
          { id: 'marked_prey', name: 'Presa Marcada', desc: 'Marca inimigo: +50% dano recebido por 15s', level: 30, manaCost: 20, cooldown: 25, type: 'active', debuff: { damageTaken: 0.5, duration: 15 }, icon: '🎯', tags: ['debuff'] },
        ]
      },
      {
        name: 'Lendário',
        level: 36,
        skills: [
          { id: 'death_arrow', name: 'Flecha da Morte', desc: '500% dano, cura 50% do dano causado', level: 36, manaCost: 55, cooldown: 22, damage: 5.0, lifesteal: 0.5, type: 'active', range: 350, icon: '💀', tags: ['ranged', 'lifesteal'] },
          { id: 'haste_field', name: 'Campo de Pressa', desc: '+80% velocidade e -60% cooldowns por 10s', level: 40, manaCost: 60, cooldown: 60, type: 'buff', duration: 10, speedBonus: 0.8, cooldownReduction: 0.6, icon: '⚡', tags: ['buff', 'ultimate'] },
          { id: 'arrow_storm', name: 'Tempestade de Flechas', desc: 'Chuva de flechas guiadas, atinge todos os inimigos visíveis', level: 45, manaCost: 70, cooldown: 30, damage: 1.5, type: 'active', aoe: true, homing: true, icon: '☄️', tags: ['ranged', 'aoe', 'homing'] },
        ]
      },
    ],
    passives: [
      { id: 'ranged_mastery', name: 'Maestria à Distância', desc: '+5% dano por nível', maxLevel: 10, icon: '🏹', bonus: { stat: 'rangedDmg', perLevel: 0.05 } },
      { id: 'quick_draw', name: 'Saque Rápido', desc: '-5% cooldown por nível', maxLevel: 10, icon: '⚡', bonus: { stat: 'cooldown', perLevel: -0.05 } },
      { id: 'eagle_eye', name: 'Olho de Águia', desc: '+4% precisão por nível', maxLevel: 10, icon: '👁️', bonus: { stat: 'accuracy', perLevel: 4 } },
      { id: 'assassin_reflexes', name: 'Reflexos de Assassino', desc: '+3% evasão por nível', maxLevel: 8, icon: '🌿', bonus: { stat: 'evasion', perLevel: 3 } },
      { id: 'poison_mastery', name: 'Maestria Venenosa', desc: '+15% dano de veneno por nível', maxLevel: 8, icon: '☣️', bonus: { stat: 'poisonDmg', perLevel: 0.15 } },
      { id: 'predator_instinct', name: 'Instinto de Predador', desc: 'Críticos aumentam ATK em 5% por 5s (stack x3)', maxLevel: 5, icon: '🐆', bonus: { stat: 'critChainBonus', perLevel: 0.05 } },
    ]
  },

  magic: {
    name: 'Mago',
    icon: '✨',
    description: 'Poder arcano devastador, controle de batalha e cura.',
    primaryStat: 'mAtk',
    color: '#3b82f6',
    tiers: [
      {
        name: 'Básico',
        level: 1,
        skills: [
          { id: 'fireball', name: 'Bola de Fogo', desc: 'Projétil explosivo: 160% dano de fogo', level: 1, manaCost: 8, cooldown: 2, damage: 1.6, type: 'active', element: 'fire', range: 200, icon: '🔥', tags: ['magic', 'fire', 'projectile'] },
          { id: 'arcane_bolt', name: 'Raio Arcano', desc: 'Raio instantâneo 140% dano, reduz DEF por 3s', level: 2, manaCost: 7, cooldown: 2, damage: 1.4, type: 'active', element: 'arcane', debuff: { def: -0.2, duration: 3 }, icon: '⚡', tags: ['magic', 'arcane'] },
          { id: 'mana_shield', name: 'Escudo de Mana', desc: 'Absorve dano com mana (1 dano = 1 mana)', level: 4, manaCost: 30, cooldown: 20, type: 'buff', duration: 12, icon: '🔵', tags: ['buff', 'shield'] },
        ]
      },
      {
        name: 'Elementalismo',
        level: 5,
        skills: [
          { id: 'ice_shard', name: 'Estilhaço de Gelo', desc: 'Projétil que desacelera 60% por 4s', level: 5, manaCost: 10, cooldown: 3, damage: 1.3, type: 'active', element: 'ice', slow: 0.6, slowDuration: 4, icon: '❄️', tags: ['magic', 'ice', 'slow'] },
          { id: 'heal', name: 'Cura Arcana', desc: 'Restaura 30% do HP máximo', level: 6, manaCost: 18, cooldown: 8, type: 'active', healPercent: 0.30, icon: '💚', tags: ['heal'] },
          { id: 'lightning', name: 'Cadeia Relâmpago', desc: 'Raio que salta entre 3 inimigos, 200% dano', level: 9, manaCost: 18, cooldown: 5, damage: 2.0, type: 'active', element: 'lightning', chain: 3, icon: '⚡', tags: ['magic', 'lightning', 'chain'] },
        ]
      },
      {
        name: 'Controle',
        level: 13,
        skills: [
          { id: 'freeze', name: 'Congelar', desc: 'Congela inimigo por 4s, 100% dano de gelo', level: 13, manaCost: 20, cooldown: 14, damage: 1.0, type: 'active', element: 'ice', freeze: 4, icon: '🧊', tags: ['magic', 'ice', 'cc'] },
          { id: 'teleport', name: 'Teleporte Arcano', desc: 'Teleporta instantaneamente, remove debuffs', level: 15, manaCost: 20, cooldown: 12, type: 'utility', removesDebuffs: true, icon: '✨', tags: ['utility', 'mobility'] },
          { id: 'vortex', name: 'Vórtice', desc: 'Puxa inimigos para o centro, 120% dano por 3s', level: 17, manaCost: 28, cooldown: 18, damage: 1.2, type: 'active', aoe: true, pull: true, duration: 3, icon: '🌀', tags: ['magic', 'aoe', 'cc'] },
        ]
      },
      {
        name: 'Épico',
        level: 22,
        skills: [
          { id: 'meteor', name: 'Chuva de Meteoros', desc: 'Explosões em área: 300% dano de fogo', level: 22, manaCost: 40, cooldown: 15, damage: 3.0, type: 'active', aoe: true, element: 'fire', icon: '☄️', tags: ['magic', 'fire', 'aoe'] },
          { id: 'blizzard', name: 'Nevasca', desc: 'Nevasca em área por 5s: congela e 80% dano/s', level: 25, manaCost: 45, cooldown: 20, damage: 0.8, type: 'active', aoe: true, element: 'ice', duration: 5, freezeChance: 0.3, icon: '🌨️', tags: ['magic', 'ice', 'aoe', 'dot'] },
          { id: 'arcane_storm', name: 'Tempestade Arcana', desc: 'Dano arcano contínuo em grande área por 6s', level: 28, manaCost: 50, cooldown: 22, damage: 0.6, type: 'active', aoe: true, element: 'arcane', duration: 6, icon: '🌪️', tags: ['magic', 'arcane', 'aoe', 'dot'] },
        ]
      },
      {
        name: 'Lendário',
        level: 36,
        skills: [
          { id: 'supernova', name: 'Supernova', desc: 'Explosão massiva: 600% dano, cega inimigos por 3s', level: 36, manaCost: 70, cooldown: 35, damage: 6.0, type: 'active', aoe: true, element: 'fire', blind: 3, icon: '💥', tags: ['magic', 'fire', 'aoe', 'ultimate'] },
          { id: 'time_stop', name: 'Parar o Tempo', desc: 'Para o tempo por 4s (inimigos congelados)', level: 40, manaCost: 80, cooldown: 90, type: 'active', timeStop: 4, icon: '⏱️', tags: ['utility', 'cc', 'ultimate'] },
          { id: 'arcane_avatar', name: 'Avatar Arcano', desc: '+100% poder mágico e -50% custos por 15s', level: 45, manaCost: 90, cooldown: 90, type: 'buff', duration: 15, magicBonus: 1.0, manaCostReduction: 0.5, icon: '🌌', tags: ['buff', 'ultimate'] },
        ]
      },
    ],
    passives: [
      { id: 'magic_mastery', name: 'Maestria Mágica', desc: '+5% dano mágico por nível', maxLevel: 10, icon: '✨', bonus: { stat: 'mAtk', perLevel: 0.05 } },
      { id: 'mana_regen', name: 'Regeneração de Mana', desc: '+10% regeneração de mana por nível', maxLevel: 10, icon: '💧', bonus: { stat: 'manaRegen', perLevel: 0.10 } },
      { id: 'spell_power', name: 'Poder Arcano', desc: '+3% poder de magia por nível', maxLevel: 10, icon: '🔮', bonus: { stat: 'spellPower', perLevel: 0.03 } },
      { id: 'elemental_affinity', name: 'Afinidade Elemental', desc: '+10% dano elemental por nível', maxLevel: 8, icon: '🌡️', bonus: { stat: 'elementalDmg', perLevel: 0.10 } },
      { id: 'deep_focus', name: 'Foco Profundo', desc: '+40 mana máx e +5% dano crítico por nível', maxLevel: 8, icon: '🧘', bonus: { stat: 'mana', perLevel: 40 } },
      { id: 'arcane_resonance', name: 'Ressonância Arcana', desc: 'Cada kill reduz cooldowns em 0.5s por nível', maxLevel: 6, icon: '🔄', bonus: { stat: 'killCooldown', perLevel: 0.5 } },
    ]
  },

  necromancer: {
    name: 'Necromante',
    icon: '💀',
    description: 'Senhor dos mortos e das trevas. Invoca criaturas e drena a força vital dos inimigos.',
    primaryStat: 'mAtk',
    color: '#a855f7',
    tiers: [
      {
        name: 'Primeiros Passos',
        level: 1,
        skills: [
          { id: 'death_bolt', name: 'Raio da Morte', desc: 'Projétil sombrio: 150% dano trevas, drena 10% HP causado', level: 1, manaCost: 8, cooldown: 2, damage: 1.5, type: 'active', element: 'dark', lifesteal: 0.10, icon: '☠️', tags: ['magic', 'dark', 'lifesteal'] },
          { id: 'summon_skeleton', name: 'Invocar Esqueleto', desc: 'Invoca um esqueleto guerreiro (max 2)', level: 2, manaCost: 20, cooldown: 15, type: 'summon', maxMinions: 2, minionType: 'skeleton', minionHp: 80, minionAtk: 25, icon: '🦴', tags: ['summon', 'minion'] },
          { id: 'corpse_explosion', name: 'Explosão de Cadáver', desc: 'Explode um cadáver: 250% dano em área', level: 4, manaCost: 15, cooldown: 6, damage: 2.5, type: 'active', requiresCorpse: true, aoe: true, element: 'dark', icon: '💣', tags: ['magic', 'dark', 'aoe', 'corpse'] },
        ]
      },
      {
        name: 'Senhorio dos Mortos',
        level: 6,
        skills: [
          { id: 'life_drain', name: 'Drenar Vida', desc: 'Drena 80% dano como HP por 4s', level: 6, manaCost: 18, cooldown: 8, damage: 0.8, type: 'active', lifesteal: 1.0, duration: 4, channeled: true, icon: '🩸', tags: ['magic', 'dark', 'lifesteal', 'channel'] },
          { id: 'summon_zombie', name: 'Invocar Zumbi', desc: 'Invoca zumbi tanque com 200 HP (max 3)', level: 8, manaCost: 25, cooldown: 20, type: 'summon', maxMinions: 3, minionType: 'zombie', minionHp: 200, minionAtk: 15, minionDef: 20, icon: '🧟', tags: ['summon', 'minion', 'tank'] },
          { id: 'dark_curse', name: 'Maldição Sombria', desc: '-30% ATK, -20% VEL, causa 20 dano/s por 8s', level: 9, manaCost: 22, cooldown: 12, type: 'active', debuff: { atk: -0.3, speed: -0.2, dot: 20, duration: 8 }, icon: '🌑', tags: ['debuff', 'dot', 'dark'] },
        ]
      },
      {
        name: 'Domínio Sombrio',
        level: 14,
        skills: [
          { id: 'bone_shield', name: 'Escudo de Ossos', desc: 'Absorve até 40% HP máx em dano por 10s', level: 14, manaCost: 30, cooldown: 25, type: 'buff', shieldAmount: 0.4, duration: 10, icon: '🛡️', tags: ['buff', 'shield', 'dark'] },
          { id: 'summon_wraith', name: 'Invocar Espectro', desc: 'Espectro voador invisível (max 2), ataca à distância', level: 16, manaCost: 35, cooldown: 25, type: 'summon', maxMinions: 2, minionType: 'wraith', minionHp: 120, minionAtk: 45, minionFly: true, icon: '👻', tags: ['summon', 'minion', 'ranged'] },
          { id: 'death_nova', name: 'Nova da Morte', desc: 'Onda de energia sombria: 200% dano em grande área', level: 18, manaCost: 40, cooldown: 15, damage: 2.0, type: 'active', aoe: true, element: 'dark', range: 180, icon: '💀', tags: ['magic', 'dark', 'aoe'] },
        ]
      },
      {
        name: 'Épico das Trevas',
        level: 24,
        skills: [
          { id: 'plague', name: 'Praga das Trevas', desc: 'Infecção que se espalha entre inimigos: 30 dano/s e -50% cura', level: 24, manaCost: 35, cooldown: 20, type: 'active', dot: { damage: 30, duration: 10 }, spread: true, healReduction: 0.5, icon: '🦠', tags: ['magic', 'dark', 'dot', 'debuff'] },
          { id: 'lich_form', name: 'Forma de Lich', desc: 'Transforma em Lich: +60% poder sombrio, imune a poison/bleed por 20s', level: 28, manaCost: 50, cooldown: 60, type: 'buff', duration: 20, darkBonus: 0.6, immunities: ['poison', 'bleed'], icon: '🧙', tags: ['buff', 'transform', 'ultimate'] },
          { id: 'army_of_dead', name: 'Exército dos Mortos', desc: 'Invoca 5 mortos-vivos por 30s (usa corpos próximos)', level: 30, manaCost: 60, cooldown: 45, type: 'summon', minionCount: 5, minionType: 'undead_army', duration: 30, icon: '⚰️', tags: ['summon', 'aoe', 'ultimate'] },
        ]
      },
      {
        name: 'Lendário das Sombras',
        level: 37,
        skills: [
          { id: 'soul_harvest', name: 'Ceifa de Almas', desc: 'Rouba 400% HP dos inimigos próximos, cura proporcionalmente', level: 37, manaCost: 65, cooldown: 25, damage: 4.0, lifesteal: 1.0, type: 'active', aoe: true, element: 'dark', icon: '⚗️', tags: ['magic', 'dark', 'aoe', 'lifesteal'] },
          { id: 'death_coil', name: 'Serpente da Morte', desc: 'Projétil teleguiado 350% dano, ressuscita aliado caído', level: 40, manaCost: 75, cooldown: 30, damage: 3.5, type: 'active', homing: true, element: 'dark', resurrect: true, icon: '🐍', tags: ['magic', 'dark', 'homing', 'resurrection'] },
          { id: 'apocalypse', name: 'Apocalipse', desc: 'Devastação total: 700% dano em enorme área, converte mortos em aliados', level: 46, manaCost: 100, cooldown: 120, damage: 7.0, type: 'active', aoe: true, element: 'dark', range: 300, convertDead: true, icon: '🌑', tags: ['magic', 'dark', 'aoe', 'ultimate'] },
        ]
      },
    ],
    passives: [
      { id: 'dark_mastery', name: 'Maestria das Trevas', desc: '+6% dano sombrio por nível', maxLevel: 10, icon: '🌑', bonus: { stat: 'darkDmg', perLevel: 0.06 } },
      { id: 'undying', name: 'Imortal', desc: '5% de não morrer ao tomar golpe fatal por nível', maxLevel: 5, icon: '💀', bonus: { stat: 'cheatDeath', perLevel: 0.05 } },
      { id: 'minion_master', name: 'Mestre das Invocações', desc: '+15% HP e ATK dos servos por nível', maxLevel: 10, icon: '🦴', bonus: { stat: 'minionBonus', perLevel: 0.15 } },
      { id: 'siphon_soul', name: 'Drenar Alma', desc: 'Kills curam 2% HP por nível', maxLevel: 10, icon: '⚗️', bonus: { stat: 'killHeal', perLevel: 0.02 } },
      { id: 'bone_armor', name: 'Armadura de Ossos', desc: '+5% DEF e +3% resistência a dano físico por nível', maxLevel: 8, icon: '🛡️', bonus: { stat: 'def', perLevel: 0.05 } },
      { id: 'dark_ritual', name: 'Ritual Sombrio', desc: '-8% custo de mana de habilidades sombrias por nível', maxLevel: 6, icon: '🕯️', bonus: { stat: 'darkManaReduction', perLevel: 0.08 } },
    ]
  },
};

// Flatten all skills from tiers into a single array for compatibility
export function getSkillsForStyle(style) {
  const tree = SKILL_TREES[style];
  if (!tree) return { ...SKILL_TREES.melee, skills: SKILL_TREES.melee.tiers.flatMap(t => t.skills), tiers: SKILL_TREES.melee.tiers };
  return {
    ...tree,
    skills: tree.tiers.flatMap(t => t.skills),
  };
}

export function getSkillById(style, skillId) {
  const flat = getSkillsForStyle(style);
  return flat.skills.find(s => s.id === skillId);
}

export const COMBAT_STYLE_NAMES = {
  melee: 'Guerreiro',
  ranged: 'Arqueiro',
  magic: 'Mago',
  necromancer: 'Necromante',
};

export const ALL_COMBAT_STYLES = Object.keys(SKILL_TREES);
