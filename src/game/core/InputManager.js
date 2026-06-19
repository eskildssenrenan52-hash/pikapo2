import { eventBus } from './EventBus';

class InputManager {
  constructor() {
    this.keys = {};
    this.mousePos = { x: 0, y: 0 };
    this.mouseWorldPos = { x: 0, y: 0 };
    this.mouseDown = false;
    this.rightMouseDown = false;
    this.clickTarget = null;
    this.touchActive = false;
    this.joystick = { active: false, dx: 0, dy: 0 };
    this.bound = false;
  }

  bind(canvas) {
    if (this.bound) return;
    this.bound = true;
    this.canvas = canvas;

    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      this.keys[e.code] = true;
      eventBus.emit('keydown', e.code, e);
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.code)) {
        e.preventDefault();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false;
      eventBus.emit('keyup', e.code);
    });

    canvas.addEventListener('mousedown', (e) => {
      if (e.button === 0) {
        this.mouseDown = true;
        this.clickTarget = { x: this.mouseWorldPos.x, y: this.mouseWorldPos.y };
        eventBus.emit('click', this.mouseWorldPos);
      } else if (e.button === 2) {
        this.rightMouseDown = true;
        eventBus.emit('rightclick', this.mouseWorldPos);
      }
    });

    canvas.addEventListener('mouseup', (e) => {
      if (e.button === 0) this.mouseDown = false;
      if (e.button === 2) this.rightMouseDown = false;
    });

    canvas.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      this.mousePos.x = e.clientX - rect.left;
      this.mousePos.y = e.clientY - rect.top;
    });

    canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    // Touch support
    canvas.addEventListener('touchstart', (e) => {
      e.preventDefault();
      this.touchActive = true;
      const touch = e.touches[0];
      const rect = canvas.getBoundingClientRect();
      this.mousePos.x = touch.clientX - rect.left;
      this.mousePos.y = touch.clientY - rect.top;
      this.mouseDown = true;
      eventBus.emit('click', this.mouseWorldPos);
    });

    canvas.addEventListener('touchmove', (e) => {
      e.preventDefault();
      const touch = e.touches[0];
      const rect = canvas.getBoundingClientRect();
      this.mousePos.x = touch.clientX - rect.left;
      this.mousePos.y = touch.clientY - rect.top;
    });

    canvas.addEventListener('touchend', (e) => {
      this.touchActive = false;
      this.mouseDown = false;
    });
  }

  isKeyDown(code) {
    return !!this.keys[code];
  }

  getMovementVector() {
    let dx = 0, dy = 0;
    if (this.isKeyDown('KeyW') || this.isKeyDown('ArrowUp')) dy -= 1;
    if (this.isKeyDown('KeyS') || this.isKeyDown('ArrowDown')) dy += 1;
    if (this.isKeyDown('KeyA') || this.isKeyDown('ArrowLeft')) dx -= 1;
    if (this.isKeyDown('KeyD') || this.isKeyDown('ArrowRight')) dx += 1;

    if (this.joystick.active) {
      dx += this.joystick.dx;
      dy += this.joystick.dy;
    }

    const len = Math.sqrt(dx * dx + dy * dy);
    if (len > 1) { dx /= len; dy /= len; }
    return { x: dx, y: dy };
  }

  updateWorldPos(cameraX, cameraY, canvasWidth, canvasHeight) {
    this.mouseWorldPos.x = this.mousePos.x + cameraX - canvasWidth / 2;
    this.mouseWorldPos.y = this.mousePos.y + cameraY - canvasHeight / 2;
  }
}

export const inputManager = new InputManager();
