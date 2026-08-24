/**
 * AnimationPlayer.js
 * Controls playback, frame pacing, and state of frame-by-frame animations.
 */
export class AnimationPlayer {
  /**
   * @param {Object} options
   * @param {number} [options.totalFrames=11]
   * @param {number} [options.fps=12]
   * @param {boolean} [options.loop=true]
   * @param {boolean} [options.autoplay=true]
   * @param {(frameIndex: number) => void} [options.onFrameChange]
   */
  constructor({
    totalFrames = 11,
    fps = 12,
    loop = true,
    autoplay = true,
    onFrameChange = null,
  } = {}) {
    this.totalFrames = totalFrames;
    this.fps = fps;
    this.loop = loop;
    this.isPlaying = autoplay;
    this.currentFrame = 0;
    this.accumulator = 0;
    this.onFrameChange = onFrameChange;
  }

  get frameDuration() {
    return 1 / this.fps;
  }

  /**
   * Advances animation state based on delta time.
   * @param {number} dt - Delta time in seconds.
   */
  update(dt) {
    if (!this.isPlaying || this.totalFrames <= 0) return;

    this.accumulator += dt;
    const duration = this.frameDuration;

    while (this.accumulator >= duration) {
      this.accumulator -= duration;
      this.advanceFrame();
    }
  }

  advanceFrame() {
    if (this.currentFrame + 1 < this.totalFrames) {
      this.currentFrame++;
      this.notifyFrame();
    } else if (this.loop) {
      this.currentFrame = 0;
      this.notifyFrame();
    } else {
      this.isPlaying = false;
    }
  }

  previousFrame() {
    if (this.currentFrame > 0) {
      this.currentFrame--;
    } else if (this.loop) {
      this.currentFrame = this.totalFrames - 1;
    }
    this.notifyFrame();
  }

  nextFrame() {
    this.advanceFrame();
  }

  setFrame(index) {
    const clamped = Math.max(0, Math.min(index, this.totalFrames - 1));
    if (this.currentFrame !== clamped) {
      this.currentFrame = clamped;
      this.accumulator = 0;
      this.notifyFrame();
    }
  }

  setFps(fps) {
    this.fps = Math.max(1, Math.min(fps, 60));
  }

  play() {
    this.isPlaying = true;
  }

  pause() {
    this.isPlaying = false;
  }

  togglePlay() {
    this.isPlaying = !this.isPlaying;
    return this.isPlaying;
  }

  stop() {
    this.pause();
    this.setFrame(0);
  }

  notifyFrame() {
    if (typeof this.onFrameChange === 'function') {
      this.onFrameChange(this.currentFrame);
    }
  }
}
