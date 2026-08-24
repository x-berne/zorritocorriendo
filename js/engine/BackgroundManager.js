/**
 * BackgroundManager.js
 * 11 High-Fidelity Test Sheet & Risograph Procedural Backgrounds
 * Inspired directly by print proof sheets, calibration charts, and riso graphics.
 */
export class BackgroundManager {
  constructor() {
    this.backgrounds = [
      { id: 'radial-sunburst', name: '01 SUNBURST', render: this.renderSunburst.bind(this) },
      { id: 'diagonal-hazard', name: '02 HAZARD', render: this.renderDiagonalHazard.bind(this) },
      { id: 'concentric-target', name: '03 TARGET', render: this.renderConcentricTarget.bind(this) },
      { id: 'four-circle-clover', name: '04 CLOVER', render: this.renderFourCircleClover.bind(this) },
      { id: 'line-weight-ladder', name: '05 LINE LADDER', render: this.renderLineWeightLadder.bind(this) },
      { id: 'cmyk-matrix-grid', name: '06 CMYK MATRIX', render: this.renderCmykMatrix.bind(this) },
      { id: 'smudge-zone-blocks', name: '07 SMUDGE ZONE', render: this.renderSmudgeZone.bind(this) },
      { id: 'multi-point-starburst', name: '08 STARBURST', render: this.renderMultiPointStar.bind(this) },
      { id: 'split-circle-modular', name: '09 SPLIT CIRCLE', render: this.renderSplitCircle.bind(this) },
      { id: 'halftone-dither-blur', name: '10 DITHER BLUR', render: this.renderHalftoneDither.bind(this) },
      { id: 'checkerboard-sparkle', name: '11 CHECKER SPARKLE', render: this.renderCheckerboardSparkle.bind(this) },
    ];

    this.currentIndex = 0;
    this.syncWithFrames = true; // By default syncs background 1-11 with fox frame 1-11
  }

  get totalBackgrounds() {
    return this.backgrounds.length;
  }

  get currentBackground() {
    return this.backgrounds[this.currentIndex];
  }

  toggleSync() {
    this.syncWithFrames = !this.syncWithFrames;
    return this.syncWithFrames;
  }

  nextBackground() {
    this.syncWithFrames = false;
    this.currentIndex = (this.currentIndex + 1) % this.totalBackgrounds;
    return this.currentBackground;
  }

  prevBackground() {
    this.syncWithFrames = false;
    this.currentIndex = (this.currentIndex - 1 + this.totalBackgrounds) % this.totalBackgrounds;
    return this.currentBackground;
  }

  setBackground(index) {
    this.syncWithFrames = false;
    this.currentIndex = Math.max(0, Math.min(index, this.totalBackgrounds - 1));
    return this.currentBackground;
  }

  /**
   * Main render method with 50% opacity on procedural layers.
   */
  render(ctx, width, height, state = {}) {
    let bgIndex = this.currentIndex;
    if (this.syncWithFrames && typeof state.currentFrame === 'number') {
      bgIndex = state.currentFrame % this.totalBackgrounds;
      this.currentIndex = bgIndex;
    }

    const bg = this.backgrounds[bgIndex] || this.backgrounds[0];

    // 1. Base paper stock (solid 100% opacity)
    this.drawPaperBase(ctx, width, height);

    // 2. Procedural graphics rendered at 50% opacity
    ctx.save();
    ctx.globalAlpha = 0.50;
    bg.render(ctx, width, height, state);
    ctx.restore();

    // 3. Global print sheet crop marks & registration borders at 50% opacity
    ctx.save();
    ctx.globalAlpha = 0.50;
    const margin = Math.max(14, Math.min(24, width * 0.04));
    this.drawGlobalCropMarks(ctx, width, height, margin);
    ctx.restore();
  }

  /**
   * Sprite styling: Solid International Orange (#FF4F00).
   */
  getSpriteStyle() {
    return {
      tintColor: '#FF4F00',
      globalCompositeOperation: 'source-over',
    };
  }

  drawPaperBase(ctx, width, height) {
    ctx.fillStyle = '#F5F1E8';
    ctx.fillRect(0, 0, width, height);
  }

  // ==========================================
  // 01. RADIAL SUNBURST (Ref 1 - Top-Left)
  // ==========================================
  renderSunburst(ctx, width, height, state) {
    const cx = width / 2;
    const cy = height / 2;
    const size = Math.min(width, height) * 0.46;

    ctx.save();
    this.drawMisregisteredHeader(ctx, cx, cy - size * 1.1, 'Jump 484 B', 'HLLE 072 (3)');

    // Overlapping Yellow Circle
    ctx.fillStyle = 'rgba(251, 191, 36, 0.85)';
    ctx.beginPath();
    ctx.arc(cx + size * 0.12, cy, size * 0.52, 0, Math.PI * 2);
    ctx.fill();

    // Overlapping Cyan / Blue Circle
    ctx.fillStyle = 'rgba(2, 132, 199, 0.75)';
    ctx.beginPath();
    ctx.arc(cx - size * 0.28, cy - size * 0.28, size * 0.32, 0, Math.PI * 2);
    ctx.fill();

    // Overlapping Green Circle
    ctx.fillStyle = 'rgba(16, 185, 129, 0.8)';
    ctx.beginPath();
    ctx.arc(cx + size * 0.24, cy + size * 0.24, size * 0.32, 0, Math.PI * 2);
    ctx.fill();

    // Black Radial Rays (Sunburst)
    ctx.strokeStyle = '#121212';
    ctx.lineWidth = 4;
    const rays = 36;
    for (let i = 0; i < rays; i++) {
      const angle = (i * Math.PI * 2) / rays;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * (size * 0.15), cy + Math.sin(angle) * (size * 0.15));
      ctx.lineTo(cx + Math.cos(angle) * (size * 0.58), cy + Math.sin(angle) * (size * 0.58));
      ctx.stroke();
    }

    this.drawMisregisteredFooter(ctx, cx, cy + size * 1.1, '100K');
    ctx.restore();
  }

  // ==========================================
  // 02. DIAGONAL HAZARD BARS (Ref 1 - Top-Right)
  // ==========================================
  renderDiagonalHazard(ctx, width, height, state) {
    const cx = width / 2;
    const cy = height / 2;
    const boxSize = Math.min(width, height) * 0.48;

    ctx.save();
    this.drawMisregisteredHeader(ctx, cx, cy - boxSize * 0.9, 'Noise B1 456 (2)', 'Variant (5)');

    // CMYK Multi-layer Offset Hazard Stripes
    const stripeW = boxSize * 0.16;
    const offsets = [
      { color: 'rgba(251, 191, 36, 0.85)', dx: 14, dy: 0 },   // Yellow
      { color: 'rgba(244, 63, 94, 0.75)', dx: -10, dy: 6 },   // Magenta
      { color: 'rgba(2, 132, 199, 0.8)', dx: 0, dy: -8 },     // Cyan
      { color: 'rgba(18, 18, 18, 0.9)', dx: -4, dy: -4 },     // Key Black
    ];

    offsets.forEach(({ color, dx, dy }) => {
      ctx.save();
      ctx.translate(cx + dx, cy + dy);
      ctx.rotate(-Math.PI / 4);
      ctx.fillStyle = color;

      for (let i = -3; i <= 3; i++) {
        ctx.fillRect(i * stripeW * 2, -boxSize * 0.7, stripeW, boxSize * 1.4);
      }
      ctx.restore();
    });

    this.drawMisregisteredFooter(ctx, cx, cy + boxSize * 0.9, '100K');
    ctx.restore();
  }

  // ==========================================
  // 03. CONCENTRIC TARGET (Ref 1 - Bottom-Left)
  // ==========================================
  renderConcentricTarget(ctx, width, height, state) {
    const cx = width / 2;
    const cy = height / 2;
    const size = Math.min(width, height) * 0.46;

    ctx.save();
    this.drawMisregisteredHeader(ctx, cx, cy - size * 0.95, 'X97M Papa B', 'Calibration #001');

    // 4 Colored Quadrants
    const qSize = size * 0.42;
    ctx.fillStyle = 'rgba(2, 132, 199, 0.85)'; // Top-Left Cyan
    ctx.fillRect(cx - qSize, cy - qSize, qSize, qSize);

    ctx.fillStyle = 'rgba(244, 63, 94, 0.85)'; // Top-Right Magenta
    ctx.fillRect(cx, cy - qSize, qSize, qSize);

    ctx.fillStyle = 'rgba(249, 115, 22, 0.85)'; // Bottom-Left Orange
    ctx.fillRect(cx - qSize, cy, qSize, qSize);

    ctx.fillStyle = 'rgba(251, 191, 36, 0.85)'; // Bottom-Right Yellow
    ctx.fillRect(cx, cy, qSize, qSize);

    // Overlapping Yellow offset circles
    ctx.fillStyle = 'rgba(251, 191, 36, 0.6)';
    ctx.beginPath();
    ctx.arc(cx + qSize * 0.8, cy, qSize * 0.7, 0, Math.PI * 2);
    ctx.fill();

    // Concentric Target Rings
    ctx.strokeStyle = '#121212';
    ctx.lineWidth = 12;
    for (let r = size * 0.16; r <= size * 0.48; r += size * 0.16) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Center Blue Bullseye
    ctx.fillStyle = '#0284C7';
    ctx.beginPath();
    ctx.arc(cx, cy, size * 0.1, 0, Math.PI * 2);
    ctx.fill();

    this.drawMisregisteredFooter(ctx, cx, cy + size * 0.95, '100K');
    ctx.restore();
  }

  // ==========================================
  // 04. FOUR-CIRCLE CLOVER (Ref 1 - Bottom-Right)
  // ==========================================
  renderFourCircleClover(ctx, width, height, state) {
    const cx = width / 2;
    const cy = height / 2;
    const size = Math.min(width, height) * 0.44;

    ctx.save();
    this.drawMisregisteredHeader(ctx, cx, cy - size * 1.05, 'Trivial 27 B 124', 'Reverse.Dr');

    // Central Rotated Blue Diamond
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = 'rgba(2, 132, 199, 0.85)';
    ctx.fillRect(-size * 0.38, -size * 0.38, size * 0.76, size * 0.76);
    ctx.restore();

    // Yellow Offset Glow
    ctx.fillStyle = 'rgba(251, 191, 36, 0.7)';
    ctx.beginPath();
    ctx.arc(cx + size * 0.4, cy, size * 0.4, 0, Math.PI * 2);
    ctx.fill();

    // 4 Large Venn Circles in Dark Olive / Key Black
    const r = size * 0.34;
    const offsets = [
      { x: -r * 0.7, y: -r * 0.7 },
      { x: r * 0.7, y: -r * 0.7 },
      { x: -r * 0.7, y: r * 0.7 },
      { x: r * 0.7, y: r * 0.7 },
    ];

    ctx.fillStyle = 'rgba(28, 38, 28, 0.88)';
    offsets.forEach((o) => {
      ctx.beginPath();
      ctx.arc(cx + o.x, cy + o.y, r, 0, Math.PI * 2);
      ctx.fill();
    });

    this.drawMisregisteredFooter(ctx, cx, cy + size * 1.05, '100K');
    ctx.restore();
  }

  // ==========================================
  // 05. LINE WEIGHT LADDER (Ref 2 - Top Rules)
  // ==========================================
  renderLineWeightLadder(ctx, width, height, state) {
    const margin = 48;
    const startY = height * 0.16;

    ctx.save();
    ctx.fillStyle = '#121212';
    ctx.font = '600 11px "Geist Mono", monospace';
    ctx.fillText('18 PT @FOX_ENGINE, CALIBRATION SERIE 01', margin, startY - 18);
    ctx.fillText('14 PT STROKE WEIGHT RULES & RESOLUTION BARS', margin, startY - 4);

    // Rule Lines with pt sizes
    const rules = [18, 14, 10, 8, 6, 4, 3, 2, 1, 0.5];
    rules.forEach((pt, idx) => {
      const y = startY + idx * 16;
      ctx.strokeStyle = '#121212';
      ctx.lineWidth = pt;
      ctx.beginPath();
      ctx.moveTo(margin + 200, y);
      ctx.lineTo(width - margin, y);
      ctx.stroke();

      ctx.fillStyle = '#444444';
      ctx.font = '500 8px "Geist Mono", monospace';
      ctx.fillText(`${pt} PT`, margin + 160, y + 3);
    });

    // Horizontal CMYK Gradient Strips (from Ref 2)
    const gradY = startY + rules.length * 16 + 24;
    const gradH = 14;
    const colors = [
      { start: '#FBBF24', end: 'rgba(251, 191, 36, 0.1)' },
      { start: '#F43F5E', end: 'rgba(244, 63, 94, 0.1)' },
      { start: '#0284C7', end: 'rgba(2, 132, 199, 0.1)' },
      { start: '#10B981', end: 'rgba(16, 185, 129, 0.1)' },
    ];

    colors.forEach(({ start, end }, idx) => {
      const y = gradY + idx * (gradH + 8);
      const grad = ctx.createLinearGradient(margin, 0, width - margin, 0);
      grad.addColorStop(0, start);
      grad.addColorStop(1, end);

      ctx.fillStyle = grad;
      ctx.fillRect(margin, y, width - margin * 2, gradH);
    });

    ctx.restore();
  }

  // ==========================================
  // 06. CMYK MATRIX GRID (Ref 2 & 3 - Color Matrix)
  // ==========================================
  renderCmykMatrix(ctx, width, height, state) {
    const cx = width / 2;
    const cy = height / 2;
    const matrixSize = Math.min(width * 0.55, height * 0.52);

    ctx.save();
    ctx.fillStyle = '#121212';
    ctx.font = '600 10px "Geist Mono", monospace';
    ctx.fillText('CMYK DENSITY OVERPRINT MATRIX // 8X8 TILES', cx - matrixSize / 2, cy - matrixSize / 2 - 16);

    const cols = 8;
    const rows = 8;
    const cellW = matrixSize / cols;
    const cellH = matrixSize / rows;
    const startX = cx - matrixSize / 2;
    const startY = cy - matrixSize / 2;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const u = c / (cols - 1);
        const v = r / (rows - 1);

        // Mix CMYK / Riso colors procedurally
        const rVal = Math.round(255 * (1 - u * 0.6));
        const gVal = Math.round(255 * (v * 0.8));
        const bVal = Math.round(255 * (u * 0.9));

        ctx.fillStyle = `rgb(${rVal}, ${gVal}, ${bVal})`;
        ctx.fillRect(startX + c * cellW, startY + r * cellH, cellW - 1.5, cellH - 1.5);
      }
    }

    // Diagonal calibration slash line
    ctx.strokeStyle = '#121212';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(startX + matrixSize, startY + matrixSize);
    ctx.stroke();

    ctx.restore();
  }

  // ==========================================
  // 07. SMUDGE ZONE BLOCKS (Ref 3)
  // ==========================================
  renderSmudgeZone(ctx, width, height, state) {
    const margin = 40;
    ctx.save();

    // Big Bold "SMUDGE ZONE!!!" Text
    ctx.fillStyle = '#121212';
    ctx.font = '900 38px "Geist", sans-serif';
    ctx.fillText('SMUDGE ZONE!!!', width * 0.48, height * 0.32);

    ctx.font = '500 12px "Geist Mono", monospace';
    ctx.fillStyle = '#555555';
    ctx.fillText('TEST PROOF AT <http://fox.runner/artRiso>', width * 0.48, height * 0.38);

    // Left Density Block Columns (Yellow, Pink, Blue, Black 80%)
    const blockX = margin + 20;
    const blockY = height * 0.28;
    const blockW = 44;
    const blockH = 160;
    const colors = [
      { name: 'yellow - 80%', color: '#FBBF24' },
      { name: 'pink - 80%', color: '#F43F5E' },
      { name: 'blue - 80%', color: '#0284C7' },
      { name: 'black - 80%', color: '#1E1B4B' },
    ];

    colors.forEach(({ name, color }, idx) => {
      const bx = blockX + idx * (blockW + 4);
      ctx.fillStyle = color;
      ctx.fillRect(bx, blockY, blockW, blockH);

      // Rotated text label
      ctx.save();
      ctx.translate(bx + blockW / 2, blockY - 10);
      ctx.rotate(-Math.PI / 2);
      ctx.font = '500 9px "Geist Mono", monospace';
      ctx.fillStyle = '#121212';
      ctx.fillText(name, 0, 0);
      ctx.restore();
    });

    // Top Grayscale & Color Percentage Ladders (100% ... 10%)
    const ladderX = margin + 20;
    const ladderY = height * 0.10;
    const stepW = 34;
    const stepH = 18;

    for (let s = 10; s >= 1; s--) {
      const x = ladderX + (10 - s) * (stepW + 3);
      ctx.fillStyle = `rgba(18, 18, 18, ${s / 10})`;
      ctx.fillRect(x, ladderY, stepW, stepH);

      ctx.fillStyle = '#666666';
      ctx.font = '500 8px "Geist Mono", monospace';
      ctx.fillText(`${s * 10}%`, x + 6, ladderY - 4);
    }

    ctx.restore();
  }

  // ==========================================
  // 08. MULTI-POINT RETRO STARBURST (Ref 4 - Top Center)
  // ==========================================
  renderMultiPointStar(ctx, width, height, state) {
    const cx = width / 2;
    const cy = height / 2;
    const size = Math.min(width, height) * 0.44;

    ctx.save();
    // Stacked Horizontal Ovals (Left Side)
    const ovalX = cx - size * 1.1;
    const ovalY = cy;
    ctx.fillStyle = 'rgba(2, 132, 199, 0.8)';
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.ellipse(ovalX, ovalY + i * 44, 52, 18, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // 16-Point Multi-Layered Starburst
    const drawStar = (ox, oy, color, radius) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      const points = 16;
      for (let i = 0; i < points * 2; i++) {
        const r = i % 2 === 0 ? radius : radius * 0.45;
        const a = (i * Math.PI) / points;
        const x = cx + ox + Math.cos(a) * r;
        const y = cy + oy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
    };

    // Chromatic offset stars
    drawStar(10, 0, 'rgba(251, 191, 36, 0.85)', size * 0.65); // Yellow
    drawStar(-8, 6, 'rgba(244, 63, 94, 0.78)', size * 0.62);  // Pink
    drawStar(0, -6, 'rgba(2, 132, 199, 0.85)', size * 0.60);  // Cyan
    drawStar(0, 0, 'rgba(18, 18, 18, 0.9)', size * 0.48);     // Black

    ctx.restore();
  }

  // ==========================================
  // 09. SPLIT CIRCLE MODULAR (Ref 4 - Top & Bottom)
  // ==========================================
  renderSplitCircle(ctx, width, height, state) {
    const cx = width / 2;
    const cy = height / 2;
    const size = Math.min(width, height) * 0.42;

    ctx.save();
    // Yellow background tile
    ctx.fillStyle = '#FDE047';
    ctx.fillRect(cx - size * 0.9, cy - size * 0.9, size * 1.8, size * 1.8);

    // Two-tone Split Circle (Pink & Orange)
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-Math.PI / 4);

    // Top half: Magenta
    ctx.fillStyle = '#EC4899';
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.7, Math.PI, 0);
    ctx.fill();

    // Bottom half: Vivid Orange
    ctx.fillStyle = '#F97316';
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.7, 0, Math.PI);
    ctx.fill();

    ctx.restore();

    // Hourglass Triangles on side
    ctx.fillStyle = '#8B5CF6';
    ctx.beginPath();
    ctx.moveTo(cx + size * 1.1, cy - size * 0.6);
    ctx.lineTo(cx + size * 1.6, cy);
    ctx.lineTo(cx + size * 1.1, cy + size * 0.6);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  // ==========================================
  // 10. HALFTONE DITHER & BLUR (Ref 2 & 4)
  // ==========================================
  renderHalftoneDither(ctx, width, height, state) {
    const cx = width / 2;
    const cy = height / 2;
    const size = Math.min(width, height) * 0.46;

    ctx.save();
    // Circular Soft Vignette Gradients
    const drawVignette = (x, y, r, color) => {
      const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
      grad.addColorStop(0, color);
      grad.addColorStop(1, 'rgba(245, 241, 232, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };

    drawVignette(cx - size * 0.6, cy - size * 0.3, size * 0.5, '#0284C7');
    drawVignette(cx + size * 0.6, cy - size * 0.3, size * 0.5, '#F43F5E');
    drawVignette(cx, cy + size * 0.4, size * 0.6, '#FBBF24');

    // Type Scale Calibration
    ctx.fillStyle = '#121212';
    ctx.font = '600 24px "Geist", sans-serif';
    ctx.fillText('72 pt - AaBbCc 123', width * 0.12, height * 0.85);

    ctx.font = '400 13px "Geist Mono", monospace';
    ctx.fillText('CONTINUOUS TONE HALFTONE DITHER PROOF // SERIE 10', width * 0.12, height * 0.90);

    ctx.restore();
  }

  // ==========================================
  // 11. CHECKERBOARD & SPARKLE (Ref 4 - Top & Bottom)
  // ==========================================
  renderCheckerboardSparkle(ctx, width, height, state) {
    const cx = width / 2;
    const cy = height / 2;
    const size = Math.min(width, height) * 0.44;

    ctx.save();
    // Checkerboard Tile (Lime Green & Yellow)
    const tileSize = size * 0.16;
    const gridCols = 5;
    const startX = cx - size * 1.1;
    const startY = cy - size * 0.5;

    for (let r = 0; r < gridCols; r++) {
      for (let c = 0; c < gridCols; c++) {
        ctx.fillStyle = (r + c) % 2 === 0 ? '#84CC16' : '#FDE047';
        ctx.fillRect(startX + c * tileSize, startY + r * tileSize, tileSize, tileSize);
      }
    }

    // Concentric Green Target Rings (Center)
    ctx.strokeStyle = '#65A30D';
    ctx.lineWidth = 4;
    for (let rad = 14; rad <= size * 0.45; rad += 14) {
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 4-Point Diamond Sparkle Star (Right Side)
    const starX = cx + size * 0.9;
    const starY = cy;
    const starR = size * 0.5;

    // Yellow background diamond
    ctx.fillStyle = '#FACC15';
    ctx.fillRect(starX - starR * 0.7, starY - starR * 0.7, starR * 1.4, starR * 1.4);

    // Cyan curve star
    ctx.fillStyle = '#06B6D4';
    ctx.beginPath();
    ctx.moveTo(starX, starY - starR * 0.6);
    ctx.quadraticCurveTo(starX, starY, starX + starR * 0.6, starY);
    ctx.quadraticCurveTo(starX, starY, starX, starY + starR * 0.6);
    ctx.quadraticCurveTo(starX, starY, starX - starR * 0.6, starY);
    ctx.quadraticCurveTo(starX, starY, starX, starY - starR * 0.6);
    ctx.fill();

    // Magenta inner star
    ctx.fillStyle = '#F43F5E';
    ctx.beginPath();
    ctx.moveTo(starX, starY - starR * 0.3);
    ctx.quadraticCurveTo(starX, starY, starX + starR * 0.3, starY);
    ctx.quadraticCurveTo(starX, starY, starX, starY + starR * 0.3);
    ctx.quadraticCurveTo(starX, starY, starX - starR * 0.3, starY);
    ctx.quadraticCurveTo(starX, starY, starX, starY - starR * 0.3);
    ctx.fill();

    ctx.restore();
  }

  // ==========================================
  // HELPERS (Misregistration, Crop Marks, etc.)
  // ==========================================
  drawMisregisteredHeader(ctx, x, y, text1, text2) {
    ctx.font = '700 16px "Geist", sans-serif';
    ctx.textAlign = 'center';

    // Chromatic Aberration Offset layers
    ctx.fillStyle = 'rgba(2, 132, 199, 0.85)'; // Cyan offset
    ctx.fillText(text1, x - 2, y);

    ctx.fillStyle = 'rgba(244, 63, 94, 0.85)'; // Magenta offset
    ctx.fillText(text1, x + 2, y + 1);

    ctx.fillStyle = '#121212';                  // Key Black
    ctx.fillText(text1, x, y);

    if (text2) {
      ctx.font = '500 11px "Geist Mono", monospace';
      ctx.fillStyle = 'rgba(244, 63, 94, 0.75)';
      ctx.fillText(text2, x + 1, y + 14);
      ctx.fillStyle = '#121212';
      ctx.fillText(text2, x, y + 13);
    }
    ctx.textAlign = 'left';
  }

  drawMisregisteredFooter(ctx, x, y, text) {
    ctx.font = '900 18px "Geist", sans-serif';
    ctx.textAlign = 'center';

    // 100K with CMYK arrow trails
    ctx.fillStyle = 'rgba(251, 191, 36, 0.9)';
    ctx.fillText(`${text} ◀◀`, x + 8, y);

    ctx.fillStyle = 'rgba(244, 63, 94, 0.85)';
    ctx.fillText(`${text} ◀`, x + 4, y);

    ctx.fillStyle = 'rgba(2, 132, 199, 0.85)';
    ctx.fillText(`${text}`, x - 2, y);

    ctx.fillStyle = '#121212';
    ctx.fillText(text, x, y);

    ctx.textAlign = 'left';
  }

  drawGlobalCropMarks(ctx, width, height, margin) {
    ctx.save();
    ctx.strokeStyle = '#121212';
    ctx.lineWidth = 1;
    const len = 14;

    // 4 Corner Crop Marks
    ctx.beginPath();
    ctx.moveTo(margin, margin - len); ctx.lineTo(margin, margin);
    ctx.moveTo(margin - len, margin); ctx.lineTo(margin, margin);

    ctx.moveTo(width - margin, margin - len); ctx.lineTo(width - margin, margin);
    ctx.moveTo(width - margin + len, margin); ctx.lineTo(width - margin, margin);

    ctx.moveTo(margin, height - margin + len); ctx.lineTo(margin, height - margin);
    ctx.moveTo(margin - len, height - margin); ctx.lineTo(margin, height - margin);

    ctx.moveTo(width - margin, height - margin + len); ctx.lineTo(width - margin, height - margin);
    ctx.moveTo(width - margin + len, height - margin); ctx.lineTo(width - margin, height - margin);
    ctx.stroke();

    // Center registration crosshairs at top & bottom
    this.drawTargetIcon(ctx, width / 2, margin * 0.6, 6);
    this.drawTargetIcon(ctx, width / 2, height - margin * 0.6, 6);
    this.drawTargetIcon(ctx, margin * 0.6, height / 2, 6);
    this.drawTargetIcon(ctx, width - margin * 0.6, height / 2, 6);

    ctx.restore();
  }

  drawTargetIcon(ctx, x, y, r) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.moveTo(x - r - 3, y); ctx.lineTo(x + r + 3, y);
    ctx.moveTo(x, y - r - 3); ctx.lineTo(x, y + r + 3);
    ctx.stroke();
  }
}
