import { DAY_LENGTH, WEATHER_TYPES } from '../constants';
import { randomChoice, randomRange } from '../utils/math';

export class WeatherSystem {
  constructor() {
    this.timeOfDay = 0.3; // Start at morning
    this.weather = 'clear';
    this.weatherTimer = 120;
    this.particles = [];
    this.maxParticles = 200;
    this.fogOpacity = 0;
    this.lightningFlash = 0;
    this.lightningTimer = 0;
  }

  update(dt) {
    // Day/night cycle
    this.timeOfDay += dt / DAY_LENGTH;
    if (this.timeOfDay >= 1) this.timeOfDay -= 1;

    // Weather changes
    this.weatherTimer -= dt;
    if (this.weatherTimer <= 0) {
      this.weather = randomChoice(WEATHER_TYPES);
      this.weatherTimer = randomRange(60, 300);
    }

    // Update particles based on weather
    if (this.weather === 'rain' || this.weather === 'storm') {
      while (this.particles.length < this.maxParticles) {
        this.particles.push({
          x: Math.random() * 1200,
          y: -10,
          vx: this.weather === 'storm' ? -50 + Math.random() * 20 : -10,
          vy: 200 + Math.random() * 100,
          life: 2
        });
      }
    } else if (this.weather === 'fog') {
      this.fogOpacity = Math.min(0.3, this.fogOpacity + dt * 0.05);
    } else {
      this.fogOpacity = Math.max(0, this.fogOpacity - dt * 0.1);
      this.particles = [];
    }

    // Update rain particles
    this.particles = this.particles.filter(p => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      return p.life > 0 && p.y < 800;
    });

    // Lightning
    if (this.weather === 'storm') {
      this.lightningTimer -= dt;
      if (this.lightningTimer <= 0) {
        this.lightningFlash = 0.3;
        this.lightningTimer = randomRange(3, 10);
      }
    }
    if (this.lightningFlash > 0) this.lightningFlash -= dt;
  }

  render(ctx, width, height) {
    // Rain
    if (this.weather === 'rain' || this.weather === 'storm') {
      ctx.strokeStyle = 'rgba(150, 180, 255, 0.4)';
      ctx.lineWidth = 1;
      for (const p of this.particles) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + p.vx * 0.02, p.y + p.vy * 0.02);
        ctx.stroke();
      }
    }

    // Fog
    if (this.fogOpacity > 0 || this.weather === 'fog') {
      ctx.fillStyle = `rgba(200, 210, 220, ${this.fogOpacity})`;
      ctx.fillRect(0, 0, width, height);
    }

    // Cloudy overlay
    if (this.weather === 'cloudy') {
      ctx.fillStyle = 'rgba(100, 110, 130, 0.15)';
      ctx.fillRect(0, 0, width, height);
    }

    // Lightning flash
    if (this.lightningFlash > 0) {
      ctx.fillStyle = `rgba(255, 255, 255, ${this.lightningFlash})`;
      ctx.fillRect(0, 0, width, height);
    }
  }

  getTimeString() {
    const hours = Math.floor(this.timeOfDay * 24);
    const minutes = Math.floor((this.timeOfDay * 24 - hours) * 60);
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  }

  getWeatherName() {
    const names = {
      clear: 'Limpo ☀️',
      cloudy: 'Nublado ☁️',
      rain: 'Chuva 🌧️',
      storm: 'Tempestade ⛈️',
      fog: 'Neblina 🌫️'
    };
    return names[this.weather] || 'Limpo';
  }

  getPeriodName() {
    const t = this.timeOfDay;
    if (t < 0.2) return 'Madrugada';
    if (t < 0.3) return 'Amanhecer';
    if (t < 0.5) return 'Manhã';
    if (t < 0.6) return 'Tarde';
    if (t < 0.7) return 'Entardecer';
    if (t < 0.85) return 'Noite';
    return 'Meia-noite';
  }
}