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
    this.hud = document.getElementById('hud');
    this.btnPlayPause = document.getElementById('btn-play-pause');
    this.btnPrev = document.getElementById('btn-prev');
    this.btnNext = document.getElementById('btn-next');
    this.btnTheme = document.getElementById('btn-theme');
    this.btnSync = document.getElementById('btn-sync');
    this.frameIndicator = document.getElementById('frame-indicator');
    this.fpsSlider = document.getElementById('fps-slider');
    this.fpsValue = document.getElementById('fps-value');

    this.renderer = new Renderer(this.canvas);
    this.bgManager = new BackgroundManager();
    this.timer = new Timer();
    this.fox = null;

    this.player = new AnimationPlayer({
      totalFrames: 11,
      fps: 12,
      loop: true,
      autoplay: true,
      onFrameChange: (index) => this.updateFrameIndicator(index),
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

      this.setupControls();
      this.setupKeyboardShortcuts();
      this.updatePlayPauseUI();
      this.updateThemeUI();
      this.updateFrameIndicator(this.player.currentFrame);

      // Start main loop
      this.timer.reset();
      requestAnimationFrame((t) => this.loop(t));
    } catch (error) {
      console.error('Failed to initialize Fox Runner:', error);
      if (this.frameIndicator) {
        this.frameIndicator.textContent = 'ERR ASSETS';
      }
    }
  }

  setupControls() {
    this.btnPlayPause.addEventListener('click', () => {
      this.player.togglePlay();
      this.updatePlayPauseUI();
    });

    this.btnPrev.addEventListener('click', () => {
      this.player.pause();
      this.player.previousFrame();
      this.updatePlayPauseUI();
    });

    this.btnNext.addEventListener('click', () => {
      this.player.pause();
      this.player.nextFrame();
      this.updatePlayPauseUI();
    });

    if (this.btnTheme) {
      this.btnTheme.addEventListener('click', () => {
        this.bgManager.nextBackground();
        this.updateThemeUI();
      });
    }

    if (this.btnSync) {
      this.btnSync.addEventListener('click', () => {
        this.bgManager.toggleSync();
        this.updateThemeUI();
      });
    }

    this.fpsSlider.addEventListener('input', (e) => {
      const fps = parseInt(e.target.value, 10);
      this.player.setFps(fps);
      this.fpsValue.textContent = `${fps} FPS`;
    });
  }

  setupKeyboardShortcuts() {
    window.addEventListener('keydown', (e) => {
      // Prevent scrolling on space / arrows
      if (['Space', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.code)) {
        e.preventDefault();
      }

      if (e.code === 'Space') {
        this.player.togglePlay();
        this.updatePlayPauseUI();
      } else if (e.code === 'KeyS') {
        this.bgManager.toggleSync();
        this.updateThemeUI();
      } else if (e.code === 'KeyB') {
        if (e.shiftKey) {
          this.bgManager.prevBackground();
        } else {
          this.bgManager.nextBackground();
        }
        this.updateThemeUI();
      } else if (e.code >= 'Digit1' && e.code <= 'Digit9') {
        const idx = parseInt(e.code.replace('Digit', ''), 10) - 1;
        this.bgManager.setBackground(idx);
        this.updateThemeUI();
      } else if (e.code === 'Digit0') {
        this.bgManager.setBackground(9); // Background 10
        this.updateThemeUI();
      } else if (e.code === 'Minus') {
        this.bgManager.setBackground(10); // Background 11
        this.updateThemeUI();
      } else if (e.code === 'ArrowLeft') {
        this.player.pause();
        this.player.previousFrame();
        this.updatePlayPauseUI();
      } else if (e.code === 'ArrowRight') {
        this.player.pause();
        this.player.nextFrame();
        this.updatePlayPauseUI();
      } else if (e.code === 'ArrowUp') {
        const newFps = Math.min(60, this.player.fps + 1);
        this.player.setFps(newFps);
        this.fpsSlider.value = newFps;
        this.fpsValue.textContent = `${newFps} FPS`;
      } else if (e.code === 'ArrowDown') {
        const newFps = Math.max(1, this.player.fps - 1);
        this.player.setFps(newFps);
        this.fpsSlider.value = newFps;
        this.fpsValue.textContent = `${newFps} FPS`;
      }
    });
  }

  updatePlayPauseUI() {
    if (this.player.isPlaying) {
      this.btnPlayPause.textContent = 'PAUSE';
      this.btnPlayPause.setAttribute('aria-label', 'Pause animation');
    } else {
      this.btnPlayPause.textContent = 'PLAY';
      this.btnPlayPause.setAttribute('aria-label', 'Play animation');
    }
  }

  updateThemeUI() {
    if (this.btnTheme) {
      const bg = this.bgManager.currentBackground;
      this.btnTheme.textContent = bg ? bg.name : 'BG 01';
    }
    if (this.btnSync) {
      this.btnSync.textContent = this.bgManager.syncWithFrames ? 'SYNC: ON' : 'SYNC: OFF';
      this.btnSync.classList.toggle('active', this.bgManager.syncWithFrames);
    }
  }

  updateFrameIndicator(index) {
    const current = String(index + 1).padStart(2, '0');
    const total = String(this.player.totalFrames).padStart(2, '0');
    this.frameIndicator.textContent = `${current}/${total}`;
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
