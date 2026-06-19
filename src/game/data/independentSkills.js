// ============================================================================
// SKILLS INDEPENDENTES (estilo Rucoy Online)
// Sistema separado da árvore de SKILLS_TREES (que continua intacto).
// Cada skill possui:
//   - level, xp, xpToNext (curva lenta tipo Rucoy)
//   - bônus passivos aplicados em runtime (NÃO substitui stats existentes — soma)
//   - 1 Poder Especial (ultimate)
//   - 1 Habilidade (utility / buff)
//   - 1 Mecânica passiva exclusiva
//   - 3 Ataques (Atk1/Atk2/Atk3) com escala diferente, mana e cooldown próprios
// ============================================================================

export const INDEPENDENT_SKILL_IDS = ['melee', 'distance', 'magic', 'defense'];

// Curva de XP: lenta no início, brutal no fim (sensação de progressão Rucoy)
// xpToNext(level) = floor(50 * level^1.6)
export function xpToNextForLevel(level) {
  return Math.max(20, Math.floor(50 * Math.pow(level, 1.6)));
}

// Para gerar a XP total acumulada até certo nível (usado em ranking)
export function totalXpForLevel(level) {
  let sum = 0;
  for (let i = 1; i < level; i++) sum += xpToNextForLevel(i);
  return sum;
}

// Bônus aplicados pelo nível da skill — pequenos, somam aos stats base.
// (Veja IndependentSkillsSystem.applyBonuses para a fórmula exata.)
export const INDEPENDENT_SKILLS = {
  melee: {
    id: 'melee',
    name: 'Combate Corpo a Corpo',
    short: 'Melee',
    icon: '⚔️',
    color: '#ef4444',
    desc: 'Treinada atacando inimigos com espadas, machados e maças.',
    xpRule: 'Causar dano físico em combate corpo a corpo (estilo Melee).',
    bonusDescription: '+1% dano físico por nível, +1 HP máximo por nível.',
    special: {
      id: 'melee_blade_storm',
      name: 'Tempestade de Lâminas',
      icon: '🌪️',
      desc: 'Canaliza um redemoinho de lâminas atacando todos ao redor com 250% de dano.',
      manaCost: 40, cooldown: 60, damage: 2.5, aoe: true, radius: 130,
      minLevel: 10
    },
    ability: {
      id: 'melee_taunt',
      name: 'Provocar',
      icon: '😡',
      desc: 'Força todos os monstros próximos a focarem em você por 6s.',
      manaCost: 15, cooldown: 25, duration: 6, radius: 200, type: 'utility',
      minLevel: 5
    },
    mechanic: {
      id: 'melee_blood_thirst',
      name: 'Sede de Sangue',
      icon: '🩸',
      desc: 'Cada inimigo morto em combate corpo a corpo cura 2% do seu HP máximo.'
    },
    attacks: [
      { id: 'melee_atk1', name: 'Golpe Rápido', icon: '🗡️', desc: 'Ataque ágil de baixo custo.',
        manaCost: 0, cooldown: 0.8, damage: 1.10, range: 45 },
      { id: 'melee_atk2', name: 'Estocada', icon: '⚔️', desc: 'Investida precisa com +40% chance crítica.',
        manaCost: 8, cooldown: 4, damage: 1.50, range: 55, critBonus: 40, minLevel: 5 },
      { id: 'melee_atk3', name: 'Esmagamento', icon: '💥', desc: 'Golpe brutal que atordoa o alvo por 1.5s.',
        manaCost: 16, cooldown: 9, damage: 1.95, range: 55, stun: 1.5, minLevel: 15 }
    ]
  },

  distance: {
    id: 'distance',
    name: 'Combate à Distância',
    short: 'Distance',
    icon: '🏹',
    color: '#22c55e',
    desc: 'Treinada disparando arcos, bestas e armas de longo alcance.',
    xpRule: 'Causar dano com arcos/bestas (estilo Ranged).',
    bonusDescription: '+1% dano à distância por nível, +0.3% chance crítica por nível.',
    special: {
      id: 'distance_arrow_rain',
      name: 'Chuva de Mil Flechas',
      icon: '🌧️',
      desc: 'Conjura uma chuva massiva de flechas que atinge uma grande área 5 vezes.',
      manaCost: 50, cooldown: 70, damage: 0.9, aoe: true, radius: 180, ticks: 5,
      minLevel: 10
    },
    ability: {
      id: 'distance_falcon_eye',
      name: 'Olhos de Falcão',
      icon: '🦅',
      desc: '+50% precisão, +30% alcance e revela inimigos próximos por 10s.',
      manaCost: 18, cooldown: 30, duration: 10, type: 'buff', evasionBonus: 0, atkBonus: 0,
      accuracyBonus: 50, rangeBonus: 0.30,
      minLevel: 5
    },
    mechanic: {
      id: 'distance_critical_range',
      name: 'Distância Crítica',
      icon: '🎯',
      desc: 'Alvos a mais de 120px de distância recebem +25% de dano dos seus tiros.'
    },
    attacks: [
      { id: 'distance_atk1', name: 'Tiro Preciso', icon: '🏹', desc: 'Disparo certeiro de baixo custo.',
        manaCost: 0, cooldown: 1.0, damage: 1.15, range: 220, ranged: true },
      { id: 'distance_atk2', name: 'Flecha Tripla', icon: '🎯', desc: 'Dispara 3 flechas em leque.',
        manaCost: 10, cooldown: 5, damage: 0.85, range: 220, ranged: true, projectiles: 3,
        spread: 0.35, minLevel: 5 },
      { id: 'distance_atk3', name: 'Tiro Penetrante', icon: '➳', desc: 'Flecha que atravessa todos os inimigos em linha.',
        manaCost: 18, cooldown: 10, damage: 1.70, range: 320, ranged: true, pierce: true,
        minLevel: 15 }
    ]
  },

  magic: {
    id: 'magic',
    name: 'Magia Arcana',
    short: 'Magic',
    icon: '🔮',
    color: '#a855f7',
    desc: 'Treinada lançando feitiços com cajados e varinhas.',
    xpRule: 'Causar dano mágico com magias e ataques mágicos.',
    bonusDescription: '+1% dano mágico por nível, +0.5% regeneração de mana por nível.',
    special: {
      id: 'magic_arcane_obliteration',
      name: 'Aniquilação Arcana',
      icon: '☄️',
      desc: 'Invoca um meteoro arcano que devasta tudo em uma área enorme com 350% mAtk.',
      manaCost: 80, cooldown: 90, damage: 3.5, aoe: true, radius: 200, element: 'arcane',
      minLevel: 10
    },
    ability: {
      id: 'magic_arcane_focus',
      name: 'Foco Arcano',
      icon: '🧠',
      desc: '-50% no custo de mana de todos os feitiços por 10s.',
      manaCost: 12, cooldown: 35, duration: 10, type: 'buff', manaCostMul: 0.5,
      minLevel: 5
    },
    mechanic: {
      id: 'magic_echo',
      name: 'Eco Mágico',
      icon: '🔁',
      desc: '15% de chance dos seus ataques mágicos atingirem o alvo duas vezes.'
    },
    attacks: [
      { id: 'magic_atk1', name: 'Bola de Fogo', icon: '🔥', desc: 'Projétil de fogo padrão.',
        manaCost: 5, cooldown: 1.2, damage: 1.30, range: 200, magic: true, element: 'fire' },
      { id: 'magic_atk2', name: 'Raio Congelante', icon: '❄️', desc: 'Congela e desacelera o alvo (-50% velocidade) por 3s.',
        manaCost: 12, cooldown: 5, damage: 1.10, range: 200, magic: true, element: 'ice',
        slow: { factor: 0.5, duration: 3 }, minLevel: 5 },
      { id: 'magic_atk3', name: 'Trovão Divino', icon: '⚡', desc: 'Raio instantâneo que ignora 50% da defesa mágica.',
        manaCost: 22, cooldown: 9, damage: 1.85, range: 240, magic: true, element: 'lightning',
        defPierce: 0.5, instant: true, minLevel: 15 }
    ]
  },

  defense: {
    id: 'defense',
    name: 'Defesa',
    short: 'Defense',
    icon: '🛡️',
    color: '#3b82f6',
    desc: 'Treinada recebendo dano em combate e bloqueando ataques.',
    xpRule: 'Receber dano de inimigos (qualquer fonte de combate).',
    bonusDescription: '+0.5% redução de dano por nível, +2 HP máximo por nível, +0.2% esquiva por nível.',
    special: {
      id: 'defense_unbreakable_fortress',
      name: 'Fortaleza Inquebrável',
      icon: '🏰',
      desc: 'Concede invulnerabilidade total por 4 segundos.',
      manaCost: 60, cooldown: 120, duration: 4, type: 'invulnerability',
      minLevel: 10
    },
    ability: {
      id: 'defense_steel_reflex',
      name: 'Reflexo de Aço',
      icon: '🪞',
      desc: 'Devolve 60% do dano recebido ao agressor por 8s.',
      manaCost: 20, cooldown: 30, duration: 8, type: 'buff', reflect: 0.6,
      minLevel: 5
    },
    mechanic: {
      id: 'defense_innate_resistance',
      name: 'Resistência Inata',
      icon: '🪨',
      desc: 'Cada nível de Defesa reduz permanentemente em 0.5% o dano recebido (máx 50%).'
    },
    attacks: [
      { id: 'defense_atk1', name: 'Investida Defensiva', icon: '🛡️', desc: 'Avança e empurra o inimigo para trás.',
        manaCost: 0, cooldown: 1.5, damage: 0.70, range: 50, knockback: 80 },
      { id: 'defense_atk2', name: 'Pancada de Escudo', icon: '🔨', desc: 'Pancada brutal que atordoa o alvo por 2s.',
        manaCost: 12, cooldown: 6, damage: 0.95, range: 50, stun: 2.0, minLevel: 5 },
      { id: 'defense_atk3', name: 'Guarda Inflexível', icon: '⚜️', desc: 'Bloqueia o próximo ataque recebido e contra-ataca com 280% de dano.',
        manaCost: 25, cooldown: 14, damage: 2.80, range: 60, blockNext: true, minLevel: 15 }
    ]
  }
};

// Helper: pega todas as definições "achatadas" (special/ability/attacks) por skill
export function getAllAbilitiesFor(skillId) {
  const s = INDEPENDENT_SKILLS[skillId];
  if (!s) return [];
  return [
    { ...s.special, kind: 'special', parent: skillId },
    { ...s.ability, kind: 'ability', parent: skillId },
    ...s.attacks.map(a => ({ ...a, kind: 'attack', parent: skillId }))
  ];
}
