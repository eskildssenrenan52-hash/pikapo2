// ============================================================================
// AutoTrainSystem — treinamento automático opcional.
// Procura o monstro mais próximo dentro do raio e dispara ataque básico.
// Respeita limites: pausa em HP baixo ou MP baixo (se estiver em magic).
// ============================================================================
import { distance } from '../utils/math';

export class AutoTrainSystem {
  constructor() {
    this.enabled = false;
    this.radius = 250;
    this.minHpPct = 0.30;
    this.minMpPct = 0.10;
    this.tickInterval = 0.6;
    this.timer = 0;
  }

  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  }

  setRadius(r) { this.radius = Math.max(80, Math.min(500, r)); }
  setMinHpPct(p) { this.minHpPct = Math.max(0.05, Math.min(0.95, p)); }
  setMinMpPct(p) { this.minMpPct = Math.max(0, Math.min(0.95, p)); }

  update(dt, engine) {
    if (!this.enabled || !engine || !engine.player) return;
    const player = engine.player;
    if (player.hp <= 0) return;

    this.timer += dt;
    if (this.timer < this.tickInterval) return;
    this.timer = 0;

    // Limites de segurança
    if (player.hp / player.maxHp < this.minHpPct) return;
    if (player.combatStyle === 'magic' && player.mp / player.maxMp < this.minMpPct) return;

    const ai = engine.inDungeon ? engine.dungeonMonsterAI : engine.monsterAI;
    if (!ai) return;
    const monsters = ai.getActiveMonsters(player.x, player.y, this.radius);
    if (!monsters.length) return;

    // Alvo mais próximo vivo
    let target = null, td = Infinity;
    for (const m of monsters) {
      if (!m.alive) continue;
      const d = distance(player.x, player.y, m.x, m.y);
      if (d < td) { td = d; target = m; }
    }
    if (!target) return;

    // Aponta a direção pro alvo
    const dx = target.x - player.x;
    const dy = target.y - player.y;
    if (Math.abs(dx) > Math.abs(dy)) player.direction = dx > 0 ? 'right' : 'left';
    else player.direction = dy > 0 ? 'down' : 'up';

    engine.combatSystem.playerAttack(player, monsters, engine.world);
  }
}
