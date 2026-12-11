import * as THREE from 'three';
import { BottleArchitectureId } from '../../data/fragrances';

export interface BrushedMetalMaps {
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
}

export interface GlassCraftMaps {
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  /** Gold filigree overlay map (color + alpha) for chased metallic relief on glass */
  goldMap: THREE.CanvasTexture;
}

export interface GoldDecalMaps {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
}

export interface CapDetailMaps {
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

const metalCache = new Map<string, BrushedMetalMaps>();
const glassCache = new Map<string, GlassCraftMaps>();
const decalCache = new Map<string, GoldDecalMaps>();
const capCache = new Map<string, CapDetailMaps>();

function createSeededRandom(seedInit: number) {
  let seed = seedInit;
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

/**
 * Micro-brushed gold roughness + bump textures for luxury collars, frames, and caps.
 */
export function getBrushedMetalMaps(variant: 'champagne' | 'antique'): BrushedMetalMaps {
  const cached = metalCache.get(variant);
  if (cached) return cached;

  const size = 512;
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  const baseRough = variant === 'champagne' ? 42 : 64;
  rCtx.fillStyle = `rgb(${baseRough},${baseRough},${baseRough})`;
  rCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = 'rgb(128,128,128)';
  bCtx.fillRect(0, 0, size, size);

  const rand = createSeededRandom(variant === 'champagne' ? 1337 : 4242);

  for (let i = 0; i < 2800; i++) {
    const y = rand() * size;
    const x = rand() * size;
    const len = 35 + rand() * 150;
    const delta = (rand() - 0.5) * 32;
    const rv = Math.max(16, Math.min(130, Math.round(baseRough + delta)));
    const bv = Math.max(96, Math.min(162, Math.round(128 + delta * 0.75)));

    rCtx.strokeStyle = `rgba(${rv},${rv},${rv},0.48)`;
    rCtx.lineWidth = 0.65 + rand() * 0.85;
    rCtx.beginPath();
    rCtx.moveTo(x, y);
    rCtx.lineTo(x + len, y);
    rCtx.stroke();

    bCtx.strokeStyle = `rgba(${bv},${bv},${bv},0.42)`;
    bCtx.lineWidth = 0.65 + rand() * 0.85;
    bCtx.beginPath();
    bCtx.moveTo(x, y);
    bCtx.lineTo(x + len, y);
    bCtx.stroke();
  }

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(2, 2);

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 2);

  const res = { roughnessMap, bumpMap };
  metalCache.set(variant, res);
  return res;
}

/**
 * Generates high-resolution glass engraving (bump + roughness) AND delicate chased
 * gold filigree overlay textures mapped smoothly around each flacon:
 * - 'garden': jasmine & orange-blossom botanical filigree + fluted crystal facets
 * - 'desert': wind-rippled Sahara dune contours + lower golden sand filigree
 * - 'royal-arch': 8-point Fez zellige geometric glass relief + royal arch gold arabesques
 */
export function getGlassCraftMaps(shape: BottleArchitectureId): GlassCraftMaps {
  const cached = glassCache.get(shape);
  if (cached) return cached;

  const w = 1024;
  const h = 1024;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = w;
  roughCanvas.height = h;
  const rCtx = roughCanvas.getContext('2d')!;

  const goldCanvas = document.createElement('canvas');
  goldCanvas.width = w;
  goldCanvas.height = h;
  const gCtx = goldCanvas.getContext('2d')!;

  // Smooth polished optical crystal base
  bCtx.fillStyle = 'rgb(128,128,128)';
  bCtx.fillRect(0, 0, w, h);

  rCtx.fillStyle = 'rgb(10,10,10)';
  rCtx.fillRect(0, 0, w, h);

  gCtx.clearRect(0, 0, w, h);

  const strokeEngraving = (
    drawFn: (ctx: CanvasRenderingContext2D) => void,
    lw = 2.0,
    withGold = false,
    goldColor = '#D6B676'
  ) => {
    bCtx.strokeStyle = withGold ? 'rgba(210,210,210,0.85)' : 'rgba(84,84,84,0.72)';
    bCtx.lineWidth = lw;
    bCtx.beginPath();
    drawFn(bCtx);
    bCtx.stroke();

    rCtx.strokeStyle = withGold ? 'rgba(65,65,65,0.85)' : 'rgba(115,115,115,0.72)';
    rCtx.lineWidth = lw + 0.6;
    rCtx.beginPath();
    drawFn(rCtx);
    rCtx.stroke();

    if (withGold) {
      gCtx.strokeStyle = goldColor;
      gCtx.lineWidth = lw + 0.4;
      gCtx.beginPath();
      drawFn(gCtx);
      gCtx.stroke();
    }
  };

  if (shape === 'garden') {
    // Upper faceted crystal lines (subtle refractive cuts)
    for (let i = 0; i < 24; i++) {
      const x = (i / 24) * w;
      strokeEngraving((ctx) => {
        ctx.moveTo(x, h * 0.14);
        ctx.lineTo(x, h * 0.36);
      }, 1.5, false);
    }

    // Intricate chased champagne-gold botanical jasmine & orange blossom filigree
    // framing the lower flanks & base corners (UV u=0.25 is front center, u=0.75 is back)
    const drawBotanicalCluster = (cx: number, cy: number, dir: number, scale: number) => {
      // Main scrolling vine
      strokeEngraving(
        (ctx) => {
          ctx.moveTo(cx, cy + 160 * scale);
          ctx.bezierCurveTo(
            cx + 45 * dir * scale,
            cy + 90 * scale,
            cx - 35 * dir * scale,
            cy + 10 * scale,
            cx + 22 * dir * scale,
            cy - 125 * scale
          );
        },
        3.0,
        true,
        '#DFC286'
      );

      // Secondary curling tendril
      strokeEngraving(
        (ctx) => {
          ctx.moveTo(cx + 12 * dir * scale, cy + 75 * scale);
          ctx.bezierCurveTo(
            cx + 68 * dir * scale,
            cy + 50 * scale,
            cx + 76 * dir * scale,
            cy - 15 * scale,
            cx + 42 * dir * scale,
            cy - 45 * scale
          );
        },
        2.1,
        true,
        '#D2B272'
      );

      // 5-petal jasmine & orange blossoms + leaves
      const blossoms = [
        [20 * dir, -110, 0.95],
        [48 * dir, -35, 0.78],
        [-22 * dir, 15, 0.88],
        [32 * dir, 95, 1.05],
      ];

      blossoms.forEach(([ox, oy, bs]) => {
        const fx = cx + ox * scale;
        const fy = cy + oy * scale;
        for (let p = 0; p < 5; p++) {
          const ang = (p / 5) * Math.PI * 2 - Math.PI / 2;
          strokeEngraving(
            (ctx) => {
              ctx.ellipse(
                fx + Math.cos(ang) * 16 * bs * scale,
                fy + Math.sin(ang) * 16 * bs * scale,
                13 * bs * scale,
                6.2 * bs * scale,
                ang,
                0,
                Math.PI * 2
              );
            },
            1.9,
            true,
            '#E6CB92'
          );
        }
        // Gold blossom center
        gCtx.fillStyle = '#E6CB92';
        gCtx.beginPath();
        gCtx.arc(fx, fy, 4.2 * bs * scale, 0, Math.PI * 2);
        gCtx.fill();
      });

      // Botanical leaves along stem
      const leaves = [
        [-18 * dir, -62, -0.7],
        [28 * dir, -2, 0.65],
        [-14 * dir, 58, -0.8],
        [44 * dir, 128, 0.55],
      ];
      leaves.forEach(([lx, ly, rot]) => {
        const px = cx + lx * scale;
        const py = cy + ly * scale;
        strokeEngraving(
          (ctx) => {
            ctx.ellipse(px, py, 20 * scale, 7.5 * scale, rot * dir, 0, Math.PI * 2);
          },
          1.7,
          true,
          '#C9A664'
        );
      });
    };

    // Place botanical clusters symmetrically on left & right of front arch (u=0.25) and back (u=0.75)
    drawBotanicalCluster(w * 0.09, h * 0.68, 1, 1.05);
    drawBotanicalCluster(w * 0.41, h * 0.68, -1, 1.05);
    drawBotanicalCluster(w * 0.59, h * 0.68, 1, 1.05);
    drawBotanicalCluster(w * 0.91, h * 0.68, -1, 1.05);
  } else if (shape === 'desert') {
    // Wind-rippled Sahara sand engravings wrapping organically across the lower/mid wave
    for (let row = 0; row < 34; row++) {
      const tRow = row / 34;
      const baseY = h * 0.36 + tRow * h * 0.56;
      const isGoldFiligree = row >= 12 && row <= 26 && row % 2 === 0;
      const amp = 22 + Math.sin(row * 0.38) * 14;
      const phase = row * 0.42;

      strokeEngraving(
        (ctx) => {
          for (let step = 0; step <= 96; step++) {
            const u = step / 96;
            const x = u * w;
            // Diagonal dune sweep around bottle
            const sweep = Math.sin(u * Math.PI * 2 + 0.5) * 48;
            const y =
              baseY +
              sweep +
              Math.sin(u * Math.PI * 6 + phase) * amp * 0.35 +
              Math.cos(u * Math.PI * 10 - phase) * 5;
            if (step === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
        },
        isGoldFiligree ? 2.1 : 1.35,
        isGoldFiligree,
        row % 4 === 0 ? '#DFBC74' : '#C3964D'
      );
    }

    // Fine scattered micro-stippled golden sand grains along the lower dune fold
    const rand = createSeededRandom(9091);
    for (let i = 0; i < 1600; i++) {
      const u = rand();
      const x = u * w;
      const sweep = Math.sin(u * Math.PI * 2 + 0.5) * 48;
      const y = h * 0.58 + sweep + (rand() - 0.5) * 165;
      const r = 0.8 + rand() * 1.9;
      gCtx.fillStyle = `rgba(222, 186, 114, ${0.28 + rand() * 0.48})`;
      gCtx.beginPath();
      gCtx.arc(x, y, r, 0, Math.PI * 2);
      gCtx.fill();

      bCtx.fillStyle = `rgba(205,205,205,0.65)`;
      bCtx.beginPath();
      bCtx.arc(x, y, r, 0, Math.PI * 2);
      bCtx.fill();
    }
  } else {
    // 'royal-arch' — Fine 8-point Moroccan zellige geometric relief + gold arabesque border
    const cell = 56;
    for (let gy = h * 0.22; gy < h * 0.84; gy += cell) {
      for (let gx = 0; gx < w; gx += cell) {
        const cx = gx + cell / 2;
        const cy = gy + cell / 2;
        const r = cell * 0.32;
        // Subtle etched sapphire zellige lattice everywhere
        strokeEngraving((ctx) => {
          ctx.rect(cx - r, cy - r, r * 2, r * 2);
        }, 1.25, false);
        strokeEngraving((ctx) => {
          const d = r * 1.38;
          ctx.moveTo(cx, cy - d);
          ctx.lineTo(cx + d, cy);
          ctx.lineTo(cx, cy + d);
          ctx.lineTo(cx - d, cy);
          ctx.closePath();
        }, 1.25, false);
      }
    }

    // Ornate antique-gold geometric zellige filigree band along sides & lower plinth
    const drawGoldZelligeBand = (uStart: number, uEnd: number, yStart: number, yEnd: number) => {
      const step = 48;
      for (let y = yStart; y <= yEnd; y += step) {
        for (let x = uStart * w; x <= uEnd * w; x += step) {
          const r = step * 0.34;
          strokeEngraving(
            (ctx) => {
              ctx.rect(x - r, y - r, r * 2, r * 2);
              const d = r * 1.4;
              ctx.moveTo(x, y - d);
              ctx.lineTo(x + d, y);
              ctx.lineTo(x, y + d);
              ctx.lineTo(x - d, y);
              ctx.closePath();
            },
            1.6,
            true,
            '#D4B26E'
          );
        }
      }
    };

    // Left flank, right flank, and lower arch base filigree
    drawGoldZelligeBand(0.02, 0.14, h * 0.34, h * 0.82);
    drawGoldZelligeBand(0.36, 0.48, h * 0.34, h * 0.82);
    drawGoldZelligeBand(0.52, 0.64, h * 0.34, h * 0.82);
    drawGoldZelligeBand(0.86, 0.98, h * 0.34, h * 0.82);
  }

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.ClampToEdgeWrapping;
  bumpMap.anisotropy = 8;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.ClampToEdgeWrapping;
  roughnessMap.anisotropy = 8;

  const goldMap = new THREE.CanvasTexture(goldCanvas);
  goldMap.colorSpace = THREE.SRGBColorSpace;
  goldMap.wrapS = THREE.RepeatWrapping;
  goldMap.wrapT = THREE.ClampToEdgeWrapping;
  goldMap.anisotropy = 8;

  const res = { bumpMap, roughnessMap, goldMap };
  glassCache.set(shape, res);
  return res;
}

/**
 * Generates crisp gold-leaf engraved typography & Moroccan lilac crest
 * with transparent background — applied directly onto the glass front face
 * (no opaque sticker box!).
 */
export function getGoldEngravingDecal(
  shape: BottleArchitectureId,
  fragranceName: string
): GoldDecalMaps {
  const key = `${shape}:${fragranceName}`;
  const cached = decalCache.get(key);
  if (cached) return cached;

  const w = 1024;
  const h = 1024;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = w;
  colorCanvas.height = h;
  const cCtx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext('2d')!;

  cCtx.clearRect(0, 0, w, h);
  bCtx.fillStyle = 'rgb(128,128,128)';
  bCtx.fillRect(0, 0, w, h);

  const goldLight = shape === 'garden' ? '#E9D39E' : '#E4C37D';
  const goldDeep = shape === 'garden' ? '#C4A05B' : '#B78E45';

  const drawCrestAndType = (ctx: CanvasRenderingContext2D, isBump: boolean) => {
    const cx = w / 2;
    const ey = 320;

    if (isBump) {
      ctx.strokeStyle = 'rgb(225,225,225)';
      ctx.fillStyle = 'rgb(225,225,225)';
    } else {
      const grad = ctx.createLinearGradient(cx - 240, 260, cx + 240, 680);
      grad.addColorStop(0, goldLight);
      grad.addColorStop(0.5, '#F5E4B8');
      grad.addColorStop(1, goldDeep);
      ctx.strokeStyle = grad;
      ctx.fillStyle = grad;
    }

    // Ornate Moroccan floral-lilac diamond crest (like reference image)
    ctx.save();
    ctx.translate(cx, ey);
    ctx.lineWidth = 4;

    // Outer 8-point geometric floral outline
    for (let i = 0; i < 4; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 2);
      ctx.beginPath();
      ctx.moveTo(0, -64);
      ctx.bezierCurveTo(24, -40, 22, -16, 0, 0);
      ctx.bezierCurveTo(-22, -16, -24, -40, 0, -64);
      ctx.stroke();

      ctx.rotate(Math.PI / 4);
      ctx.beginPath();
      ctx.moveTo(0, -46);
      ctx.quadraticCurveTo(12, -24, 0, 0);
      ctx.quadraticCurveTo(-12, -24, 0, -46);
      ctx.stroke();
      ctx.restore();
    }

    ctx.beginPath();
    ctx.arc(0, 0, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Crisp luxury serif wordmark
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '500 108px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('L I L É O R A', cx, 490);

    ctx.font = '400 40px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Maison de Parfums', cx, 575);

    // Subtle hairline rule & creation title
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 170, 632);
    ctx.lineTo(cx + 170, 632);
    ctx.stroke();

    ctx.font = '500 30px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(fragranceName, cx, 688);
  };

  drawCrestAndType(cCtx, false);
  drawCrestAndType(bCtx, true);

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 8;

  const res = { map, bumpMap };
  decalCache.set(key, res);
  return res;
}

/**
 * Generates high-detail engraved surface maps for each sculptural cap:
 * - 'garden': Delicate petal veining & brushed champagne gold
 * - 'desert': Swirling directional liquid-gold grain
 * - 'royal-arch': Intricate recessed 8-point zellige filigree panels for The Golden Seal
 */
export function getCapDetailMaps(shape: BottleArchitectureId): CapDetailMaps {
  const cached = capCache.get(shape);
  if (cached) return cached;

  const size = 512;
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  bCtx.fillStyle = 'rgb(128,128,128)';
  bCtx.fillRect(0, 0, size, size);

  rCtx.fillStyle = shape === 'desert' ? 'rgb(42,42,42)' : 'rgb(52,52,52)';
  rCtx.fillRect(0, 0, size, size);

  const rand = createSeededRandom(shape === 'garden' ? 301 : shape === 'desert' ? 602 : 903);

  // Subtle brushed directional grain across all caps
  for (let i = 0; i < 1400; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 20 + rand() * 85;
    const v = Math.round(115 + rand() * 28);
    bCtx.strokeStyle = `rgba(${v},${v},${v},0.35)`;
    bCtx.lineWidth = 0.8;
    bCtx.beginPath();
    bCtx.moveTo(x, y);
    bCtx.lineTo(x + len, y + (shape === 'desert' ? 12 : 0));
    bCtx.stroke();
  }

  if (shape === 'royal-arch') {
    // Rich octagonal recessed zellige arabesque medallions
    const cols = 8;
    const panelW = size / cols;
    for (let c = 0; c < cols; c++) {
      const px = c * panelW + panelW / 2;
      const py = size / 2;

      // Raised octagonal frame border
      bCtx.strokeStyle = 'rgb(215,215,215)';
      bCtx.lineWidth = 4;
      bCtx.strokeRect(c * panelW + 6, 36, panelW - 12, size - 72);

      rCtx.strokeStyle = 'rgb(24,24,24)';
      rCtx.lineWidth = 4;
      rCtx.strokeRect(c * panelW + 6, 36, panelW - 12, size - 72);

      // Recessed dark patina inside panel for dramatic antique-gold contrast
      rCtx.fillStyle = 'rgba(115,115,115,0.45)';
      rCtx.fillRect(c * panelW + 10, 44, panelW - 20, size - 88);

      // Fine zellige star-lattice inside each face
      const step = 32;
      for (let y = 64; y <= size - 64; y += step) {
        bCtx.strokeStyle = 'rgb(195,195,195)';
        bCtx.lineWidth = 1.6;
        bCtx.beginPath();
        bCtx.rect(px - 10, y - 10, 20, 20);
        bCtx.moveTo(px, y - 15);
        bCtx.lineTo(px + 15, y);
        bCtx.lineTo(px, y + 15);
        bCtx.lineTo(px - 15, y);
        bCtx.closePath();
        bCtx.stroke();
      }
      // Subtle center rosette
      bCtx.beginPath();
      bCtx.arc(px, py, 12, 0, Math.PI * 2);
      bCtx.stroke();
    }
  } else if (shape === 'garden') {
    // Delicate vertical botanical ribs
    for (let i = 0; i < 32; i++) {
      const x = (i / 32) * size;
      bCtx.strokeStyle = 'rgba(185,185,185,0.55)';
      bCtx.lineWidth = 1.6;
      bCtx.beginPath();
      bCtx.moveTo(x, 0);
      bCtx.lineTo(x, size);
      bCtx.stroke();
    }
  }

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;

  const res = { bumpMap, roughnessMap };
  capCache.set(shape, res);
  return res;
}
