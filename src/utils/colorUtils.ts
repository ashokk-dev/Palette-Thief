export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface ExtractedColor {
  hex: string;
  rgb: RGB;
  isDark: boolean;
  contrastWhite: number;
  contrastBlack: number;
}

function getLuminance(r: number, g: number, b: number) {
  const a = [r, g, b].map(function (v) {
    v /= 255;
    return v <= 0.03928
      ? v / 12.92
      : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

function getContrast(rgb1: RGB, rgb2: RGB) {
  const lum1 = getLuminance(rgb1.r, rgb1.g, rgb1.b);
  const lum2 = getLuminance(rgb2.r, rgb2.g, rgb2.b);
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);
  return (brightest + 0.05) / (darkest + 0.05);
}

export function rgbToHex(r: number, g: number, b: number): string {
  return "#" + [r, g, b].map(x => {
    const hex = Math.round(x).toString(16);
    return hex.length === 1 ? "0" + hex : hex;
  }).join("").toUpperCase();
}

export function hexToRgb(hex: string): RGB | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}

export function analyzeColor(r: number, g: number, b: number): ExtractedColor {
  const rgb = { r, g, b };
  const hex = rgbToHex(r, g, b);
  const contrastWhite = getContrast(rgb, { r: 255, g: 255, b: 255 });
  const contrastBlack = getContrast(rgb, { r: 0, g: 0, b: 0 });
  const isDark = getLuminance(r, g, b) < 0.5;

  return {
    hex,
    rgb,
    isDark,
    contrastWhite,
    contrastBlack,
  };
}

// Simple Median Cut implementation for Color Quantization
export function extractColors(imageData: ImageData, maxColors: number = 8): ExtractedColor[] {
  const pixels: RGB[] = [];
  const data = imageData.data;
  
  // Sample pixels to improve performance (e.g., take every 10th pixel)
  const step = 4 * 10;
  for (let i = 0; i < data.length; i += step) {
    // Ignore highly transparent pixels
    if (data[i + 3] < 128) continue;
    pixels.push({ r: data[i], g: data[i + 1], b: data[i + 2] });
  }

  if (pixels.length === 0) return [];

  const cmap = quantize(pixels, maxColors);
  if (!cmap) return [];
  
  // Convert cmap (array of RGB) to ExtractedColor
  return cmap.map(p => analyzeColor(p.r, p.g, p.b));
}

function quantize(pixels: RGB[], maxColors: number): RGB[] {
  if (pixels.length === 0) return [];

  let boxes = [pixels];

  while (boxes.length < maxColors) {
    // Find the box with the most pixels
    let maxIndex = 0;
    let maxCount = 0;
    for (let i = 0; i < boxes.length; i++) {
      if (boxes[i].length > maxCount) {
        maxCount = boxes[i].length;
        maxIndex = i;
      }
    }

    if (maxCount <= 1) break;

    const box = boxes[maxIndex];
    // Find the channel with the greatest range
    let rMin = 255, rMax = 0, gMin = 255, gMax = 0, bMin = 255, bMax = 0;
    for (let i = 0; i < box.length; i++) {
      const p = box[i];
      if (p.r < rMin) rMin = p.r;
      if (p.r > rMax) rMax = p.r;
      if (p.g < gMin) gMin = p.g;
      if (p.g > gMax) gMax = p.g;
      if (p.b < bMin) bMin = p.b;
      if (p.b > bMax) bMax = p.b;
    }

    const rRange = rMax - rMin;
    const gRange = gMax - gMin;
    const bRange = bMax - bMin;
    
    let channel: 'r' | 'g' | 'b' = 'r';
    if (gRange >= rRange && gRange >= bRange) channel = 'g';
    if (bRange >= rRange && bRange >= gRange) channel = 'b';

    // Sort the box by the channel
    box.sort((a, b) => a[channel] - b[channel]);

    // Split the box
    const medianIndex = Math.floor(box.length / 2);
    const box1 = box.slice(0, medianIndex);
    const box2 = box.slice(medianIndex);

    boxes.splice(maxIndex, 1, box1, box2);
  }

  // Average each box
  return boxes.map(box => {
    let rSum = 0, gSum = 0, bSum = 0;
    for (let i = 0; i < box.length; i++) {
      rSum += box[i].r;
      gSum += box[i].g;
      bSum += box[i].b;
    }
    return {
      r: Math.round(rSum / box.length),
      g: Math.round(gSum / box.length),
      b: Math.round(bSum / box.length)
    };
  });
}
