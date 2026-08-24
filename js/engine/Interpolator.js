/**
 * Interpolator.js
 * Mathematical interpolation utilities for positions, velocities, and parameters.
 */
export class Interpolator {
  /**
   * Linear interpolation between two scalar values.
   * @param {number} start
   * @param {number} end
   * @param {number} t - Factor between 0 and 1.
   * @returns {number}
   */
  static lerp(start, end, t) {
    return start + (end - start) * Math.max(0, Math.min(1, t));
  }

  /**
   * Smooth step interpolation.
   * @param {number} start
   * @param {number} end
   * @param {number} t
   * @returns {number}
   */
  static smoothStep(start, end, t) {
    const clampedT = Math.max(0, Math.min(1, t));
    const smoothT = clampedT * clampedT * (3 - 2 * clampedT);
    return start + (end - start) * smoothT;
  }

  /**
   * 2D vector linear interpolation.
   * @param {{x: number, y: number}} v1
   * @param {{x: number, y: number}} v2
   * @param {number} t
   * @returns {{x: number, y: number}}
   */
  static lerp2D(v1, v2, t) {
    return {
      x: Interpolator.lerp(v1.x, v2.x, t),
      y: Interpolator.lerp(v1.y, v2.y, t),
    };
  }
}
