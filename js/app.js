/**
 * app.js
 * Application entry point and orchestrator.
 */
import { Loader } from './utils/Loader.js';
import { Timer } from './engine/Timer.js';
import { AnimationPlayer } from './engine/AnimationPlayer.js';
import { Renderer } from './engine/Renderer.js';
import { BackgroundManager } from './engine/BackgroundManager.js';
import { Fox } from './entities/Fox.js';

class App {
  constructor() {
    this.canvas = document.getElementById('canvas');

    this.renderer = new Renderer(this.canvas);
    this.bgManager = new BackgroundManager();
    this.timer = new Timer();
    this.fox = null;

    this.player = new AnimationPlayer({
      totalFrames: 11,
      fps: 12,
      loop: true,
      autoplay: true,
    });

    this.init();
  }

  async init() {
    try {
      // 11 SVG frame paths
      const framePaths = Array.from({ length: 11 }, (_, i) => {
        const num = String(i + 1).padStart(2, '0');
        return `./frames/frame${num}.svg`;
      });

      const frames = await Loader.loadSequence(framePaths);
      this.fox = new Fox({ frames });

      this.setupKeyboardShortcuts();

      // Start main loop
      this.timer.reset();
      requestAnimationFrame((t) => this.loop(t));
    } catch (error) {
      console.error('Failed to initialize Fox Runner:', error);
    }
  }

  setupKeyboardShortcuts() {
    window.addEventListener('keydown', (e) => {
      // Prevent scrolling on space / arrows
      if (['Space', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.code)) {
        e.preventDefault();
      }

      if (e.code === 'Space') {
        this.player.togglePlay();
      } else if (e.code === 'KeyS') {
        this.bgManager.toggleSync();
      } else if (e.code === 'KeyB') {
        if (e.shiftKey) {
          this.bgManager.prevBackground();
        } else {
          this.bgManager.nextBackground();
        }
      } else if (e.code >= 'Digit1' && e.code <= 'Digit9') {
        const idx = parseInt(e.code.replace('Digit', ''), 10) - 1;
        this.bgManager.setBackground(idx);
      } else if (e.code === 'Digit0') {
        this.bgManager.setBackground(9); // Background 10
      } else if (e.code === 'Minus') {
        this.bgManager.setBackground(10); // Background 11
      } else if (e.code === 'ArrowLeft') {
        this.player.pause();
        this.player.previousFrame();
      } else if (e.code === 'ArrowRight') {
        this.player.pause();
        this.player.nextFrame();
      } else if (e.code === 'ArrowUp') {
        const newFps = Math.min(60, this.player.fps + 1);
        this.player.setFps(newFps);
      } else if (e.code === 'ArrowDown') {
        const newFps = Math.max(1, this.player.fps - 1);
        this.player.setFps(newFps);
      }
    });
  }

  loop(timestamp) {
    const dt = this.timer.update(timestamp);

    // Update animation state
    this.player.update(dt);

    // 1. Render Background Preset
    this.bgManager.render(
      this.renderer.ctx,
      this.renderer.width,
      this.renderer.height,
      {
        currentFrame: this.player.currentFrame,
        totalFrames: this.player.totalFrames,
        fps: this.player.fps,
      }
    );

    if (this.fox) {
      // Update entity position (centered in viewport)
      const centerX = this.renderer.width / 2;
      const centerY = this.renderer.height / 2;
      this.fox.update(dt, centerX, centerY);

      // Render Sprite with preset style
      const spriteStyle = this.bgManager.getSpriteStyle();
      this.fox.render(this.renderer, this.player.currentFrame, spriteStyle);
    }

    requestAnimationFrame((t) => this.loop(t));
  }
}

// Instantiate on DOM ready
window.addEventListener('DOMContentLoaded', () => {
  new App();
});
