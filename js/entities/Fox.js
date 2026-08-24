/**
 * Fox.js
 * Represents the fox entity, holding its frames, dimensions, and transform state.
 */
export class Fox {
  /**
   * @param {Object} options
   * @param {HTMLImageElement[]} options.frames - Sequence of SVG images.
   * @param {number} [options.baseWidth=360] - Width in CSS pixels.
   * @param {number} [options.baseHeight=180] - Height in CSS pixels.
   */
  constructor({ frames = [], baseWidth = 360, baseHeight = 180 } = {}) {
    this.frames = frames;
    this.baseWidth = baseWidth;
    this.baseHeight = baseHeight;

    this.position = { x: 0, y: 0 };
    this.speed = { x: 0, y: 0 };
    this.acceleration = { x: 0, y: 0 };
    this.direction = 1; // 1 = right, -1 = left
  }

  /**
   * Updates fox physics / position state (always centered in viewport).
   * @param {number} dt - Delta time.
   * @param {number} centerX - Canvas center X.
   * @param {number} centerY - Canvas center Y.
   */
  update(dt, centerX, centerY) {
    this.position.x = centerX;
    this.position.y = centerY;
  }

  /**
   * Renders the fox using the active frame index.
   * @param {import('../engine/Renderer.js').Renderer} renderer
   * @param {number} frameIndex
   * @param {Object} [style]
   */
  render(renderer, frameIndex, style = {}) {
    if (!this.frames.length) return;
    const safeIndex = Math.max(0, Math.min(frameIndex, this.frames.length - 1));
    const frame = this.frames[safeIndex];

    const naturalWidth = frame.naturalWidth || frame.width || 850;
    const naturalHeight = frame.naturalHeight || frame.height || 530;
    const aspect = naturalWidth / naturalHeight;

    // Responsive scaling based on viewport size (mobile vs desktop)
    const isMobile = renderer.width < 640;
    const maxViewportWidth = isMobile
      ? Math.min(renderer.width * 0.82, 380)
      : Math.min(renderer.width * 0.55, 620);
    const maxViewportHeight = isMobile
      ? Math.min(renderer.height * 0.32, 240)
      : Math.min(renderer.height * 0.45, 380);

    let renderWidth = maxViewportWidth;
    let renderHeight = renderWidth / aspect;

    if (renderHeight > maxViewportHeight) {
      renderHeight = maxViewportHeight;
      renderWidth = renderHeight * aspect;
    }

    renderer.drawSprite(
      frame,
      this.position.x,
      this.position.y,
      renderWidth,
      renderHeight,
      style,
      this.direction
    );
  }
}
