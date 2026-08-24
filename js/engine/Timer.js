/**
 * Timer.js
 * Manages deterministic delta time and animation clock.
 */
export class Timer {
  constructor() {
    this.lastTime = 0;
    this.deltaTime = 0;
    this.elapsedTime = 0;
    this.maxDeltaTime = 0.1; // Clamp maximum delta to 100ms to avoid tab switch spikes
    this.accumulator = 0;
  }

  /**
   * Resets the timer baseline to a given timestamp.
   * @param {number} timestamp - Usually performance.now() or DOMHighResTimeStamp.
   */
  reset(timestamp = performance.now()) {
    this.lastTime = timestamp;
    this.deltaTime = 0;
    this.accumulator = 0;
  }

  /**
   * Updates the timer on each animation frame.
   * @param {number} currentTime - Current timestamp from requestAnimationFrame.
   * @returns {number} The delta time in seconds.
   */
  update(currentTime) {
    if (this.lastTime === 0) {
      this.lastTime = currentTime;
      this.deltaTime = 0;
      return 0;
    }

    // Calculate raw delta in seconds
    const rawDelta = (currentTime - this.lastTime) / 1000;
    this.lastTime = currentTime;

    // Clamp delta time to avoid large jumps when tab is inactive
    this.deltaTime = Math.min(rawDelta, this.maxDeltaTime);
    this.elapsedTime += this.deltaTime;
    this.accumulator += this.deltaTime;

    return this.deltaTime;
  }
}
