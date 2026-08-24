/**
 * Loader.js
 * Asynchronous asset loader for SVG sprite sequences.
 */
export class Loader {
  /**
   * Loads a single image/SVG file.
   * @param {string} src - File path or URL.
   * @returns {Promise<HTMLImageElement>}
   */
  static loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = (err) => reject(new Error(`Failed to load asset: ${src}`));
      img.src = src;
    });
  }

  /**
   * Loads a sequence of image/SVG frames in parallel.
   * @param {string[]} paths - Array of frame paths.
   * @param {(progress: number, total: number) => void} [onProgress] - Optional progress callback.
   * @returns {Promise<HTMLImageElement[]>}
   */
  static async loadSequence(paths, onProgress = null) {
    let loadedCount = 0;
    const total = paths.length;

    const promises = paths.map(async (path) => {
      const img = await Loader.loadImage(path);
      loadedCount++;
      if (onProgress) {
        onProgress(loadedCount, total);
      }
      return img;
    });

    return Promise.all(promises);
  }
}
