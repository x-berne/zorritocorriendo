/**
 * Renderer.js
 * High-performance 2D Canvas renderer with resolution management and clean scaling.
 */
export class Renderer {
  /**
   * @param {HTMLCanvasElement} canvas
   */
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.dpr = window.devicePixelRatio || 1;
    this.width = 0;
    this.height = 0;

    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  /**
   * Resizes the canvas to match window dimensions with HiDPI support.
   */
  resize() {
    this.dpr = window.devicePixelRatio || 1;
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);

    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;

    // Scale context so drawing units match CSS pixels
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.ctx.imageSmoothingEnabled = true;
    this.ctx.imageSmoothingQuality = 'high';
  }

  /**
   * Clears canvas with solid black.
   */
  clear() {
    this.ctx.fillStyle = '#000000';
    this.ctx.fillRect(0, 0, this.width, this.height);
  }

  /**
   * Draws an image centered at (x, y) with specified dimensions, style, and horizontal direction.
   * Supports exact solid tinting (e.g. International Orange #FF4F00) via offscreen composite.
   * @param {HTMLImageElement} image
   * @param {number} x - Center X coordinate in CSS pixels.
   * @param {number} y - Center Y coordinate in CSS pixels.
   * @param {number} width - Render width in CSS pixels.
   * @param {number} height - Render height in CSS pixels.
   * @param {Object} [style] - Filter, composite styling or exact tintColor.
   * @param {number} [direction=1] - 1 for right, -1 for left.
   */
  drawSprite(image, x, y, width, height, style = {}, direction = 1) {
    if (!image) return;
    const drawX = Math.round(x - width / 2);
    const drawY = Math.round(y - height / 2);

    this.ctx.save();
    if (direction === -1) {
      this.ctx.translate(x, y);
      this.ctx.scale(-1, 1);
      this.ctx.translate(-x, -y);
    }

    if (style.tintColor) {
      if (!this.tintCanvas) {
        this.tintCanvas = document.createElement('canvas');
        this.tintCtx = this.tintCanvas.getContext('2d');
      }
      this.tintCanvas.width = Math.round(width * this.dpr);
      this.tintCanvas.height = Math.round(height * this.dpr);
      this.tintCtx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.tintCtx.clearRect(0, 0, width, height);

      this.tintCtx.drawImage(image, 0, 0, width, height);
      this.tintCtx.globalCompositeOperation = 'source-in';
      this.tintCtx.fillStyle = style.tintColor;
      this.tintCtx.fillRect(0, 0, width, height);

      this.ctx.drawImage(this.tintCanvas, 0, 0, this.tintCanvas.width, this.tintCanvas.height, drawX, drawY, width, height);
    } else {
      if (style.globalCompositeOperation) {
        this.ctx.globalCompositeOperation = style.globalCompositeOperation;
      }
      if (style.filter) {
        this.ctx.filter = style.filter;
      }
      this.ctx.drawImage(image, drawX, drawY, Math.round(width), Math.round(height));
    }
    this.ctx.restore();
  }
}
