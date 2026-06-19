export class PlayerRenderer {
  render(ctx, player, cameraX, cameraY, canvasWidth, canvasHeight) {
    const screenX = player.x - cameraX + canvasWidth / 2;
    const screenY = player.y - cameraY + canvasHeight / 2;

    // Invincibility blink
    if (player.invincibleTimer > 0 && Math.sin(player.invincibleTimer * 30) > 0) return;

    ctx.save();

    // Hit flash
    if (player.hitFlash > 0) {
      ctx.globalAlpha = 0.5 + Math.sin(player.hitFlash * 30) * 0.5;
    }

    const s = player.width / 2;
    const bobY = player.moving ? Math.sin(player.animFrame * Math.PI / 2) * 2 : 0;

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.ellipse(screenX, screenY + s + 2, s * 0.8, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Body
    const bodyColor = '#4a90d9';
    const skinColor = '#ffd4a3';
    
    // Legs (animated)
    ctx.fillStyle = '#3a5a8a';
    if (player.moving) {
      const legOffset = Math.sin(player.animFrame * Math.PI / 2) * 4;
      ctx.fillRect(screenX - 6, screenY + 4 + bobY, 5, 10);
      ctx.fillRect(screenX + 1, screenY + 4 + bobY + legOffset * 0.5, 5, 10);
    } else {
      ctx.fillRect(screenX - 6, screenY + 4, 5, 10);
      ctx.fillRect(screenX + 1, screenY + 4, 5, 10);
    }

    // Boots
    if (player.equipment.boots) {
      ctx.fillStyle = '#654321';
      ctx.fillRect(screenX - 7, screenY + 12 + bobY, 6, 3);
      ctx.fillRect(screenX + 1, screenY + 12 + bobY, 6, 3);
    }

    // Body/armor
    ctx.fillStyle = player.equipment.armor ? this.getEquipColor(player.equipment.armor) : bodyColor;
    ctx.fillRect(screenX - 8, screenY - 8 + bobY, 16, 14);

    // Arms
    const armSwing = player.attacking ? Math.sin(player.attackTimer * 10) * 8 : 0;
    ctx.fillStyle = skinColor;
    // Left arm
    ctx.fillRect(screenX - 12, screenY - 6 + bobY, 4, 10);
    // Right arm (weapon arm)
    ctx.save();
    ctx.translate(screenX + 8, screenY - 4 + bobY);
    ctx.rotate(armSwing * Math.PI / 180);
    ctx.fillRect(0, 0, 4, 10);
    ctx.restore();

    // Gloves
    if (player.equipment.gloves) {
      ctx.fillStyle = this.getEquipColor(player.equipment.gloves);
      ctx.fillRect(screenX - 12, screenY + 2 + bobY, 4, 3);
      ctx.fillRect(screenX + 8, screenY + 2 + bobY, 4, 3);
    }

    // Head
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(screenX, screenY - 14 + bobY, 8, 0, Math.PI * 2);
    ctx.fill();

    // Helmet
    if (player.equipment.helmet) {
      ctx.fillStyle = this.getEquipColor(player.equipment.helmet);
      ctx.beginPath();
      ctx.arc(screenX, screenY - 16 + bobY, 9, Math.PI, Math.PI * 2);
      ctx.fill();
    }

    // Eyes
    ctx.fillStyle = '#333';
    const eyeDir = player.direction === 'left' ? -2 : player.direction === 'right' ? 2 : 0;
    ctx.fillRect(screenX - 3 + eyeDir, screenY - 15 + bobY, 2, 2);
    ctx.fillRect(screenX + 1 + eyeDir, screenY - 15 + bobY, 2, 2);

    // Weapon visual
    if (player.equipment.weapon || player.attacking) {
      this.renderWeapon(ctx, player, screenX, screenY + bobY);
    }

    // Shield visual
    if (player.equipment.offhand) {
      ctx.fillStyle = '#8a8a8a';
      ctx.beginPath();
      const shieldX = player.direction === 'right' ? screenX - 14 : screenX + 10;
      ctx.ellipse(shieldX, screenY - 2 + bobY, 5, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#666';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    ctx.restore();

    // Active buffs visual
    if (player.activeBuffs.length > 0) {
      ctx.strokeStyle = 'rgba(100, 200, 255, 0.4)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(screenX, screenY + bobY, s + 6 + Math.sin(Date.now() / 300) * 2, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Player name / level
    ctx.font = 'bold 10px sans-serif';
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.fillText(`Nv.${player.level}`, screenX, screenY - 28 + bobY);
  }

  renderWeapon(ctx, player, sx, sy) {
    const weapon = player.equipment.weapon;
    const type = weapon ? weapon.type : player.combatStyle;
    const swingAngle = player.attacking ? (player.attackTimer / 0.3) * Math.PI * 0.8 : 0;

    ctx.save();

    const dir = player.direction;
    let wx, wy, rot;

    switch (dir) {
      case 'right': wx = sx + 10; wy = sy - 4; rot = -Math.PI / 4 + swingAngle; break;
      case 'left': wx = sx - 10; wy = sy - 4; rot = Math.PI / 4 - swingAngle; break;
      case 'up': wx = sx + 8; wy = sy - 10; rot = -Math.PI / 2 + swingAngle; break;
      case 'down': wx = sx + 8; wy = sy; rot = swingAngle; break;
      default: wx = sx + 10; wy = sy - 4; rot = 0;
    }

    ctx.translate(wx, wy);
    ctx.rotate(rot);

    if (type === 'melee') {
      // Sword
      ctx.fillStyle = '#c0c0c0';
      ctx.fillRect(-2, -18, 4, 16);
      ctx.fillStyle = '#8b7355';
      ctx.fillRect(-3, -2, 6, 5);
      ctx.fillStyle = '#ffd700';
      ctx.fillRect(-1, -20, 2, 3);
    } else if (type === 'ranged') {
      // Bow
      ctx.strokeStyle = '#8b4513';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, -8, 12, -Math.PI / 3, Math.PI / 3);
      ctx.stroke();
      ctx.strokeStyle = '#ddd';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, -20);
      ctx.lineTo(0, 4);
      ctx.stroke();
    } else if (type === 'magic') {
      // Staff
      ctx.fillStyle = '#8b4513';
      ctx.fillRect(-2, -22, 4, 22);
      ctx.fillStyle = '#8b5cf6';
      ctx.beginPath();
      ctx.arc(0, -24, 4, 0, Math.PI * 2);
      ctx.fill();
      // Glow
      ctx.fillStyle = `rgba(139, 92, 246, ${0.3 + Math.sin(Date.now() / 200) * 0.2})`;
      ctx.beginPath();
      ctx.arc(0, -24, 7, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  getEquipColor(item) {
    if (!item) return '#666';
    const rarityColors = {
      common: '#8a8a8a',
      uncommon: '#3a8a3a',
      rare: '#3a6aba',
      epic: '#8a3aba',
      legendary: '#ba8a1a',
      mythic: '#ba2a2a'
    };
    return rarityColors[item.rarity] || '#666';
  }
}