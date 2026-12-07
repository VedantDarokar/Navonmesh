import * as THREE from "three";
import { getCachedImage } from "./assetPreloader";
import principalImg from "../assets/principal.png";
import jadhaoImg from "../assets/jadhao.png";
import paraskarImg from "../assets/paraskar.jpeg";
import trikalImg from "../assets/trikal.jpeg";
import patilImg from "../assets/JMPatil.jpeg";
import nawgageImg from "../assets/navgage .jpeg";
import padiyaImg from "../assets/padiya .jpeg";
import kucharImg from "../assets/pawan kuchar.jpeg";
import taleImg from "../assets/anand tale .jpeg";
import thuteImg from "../assets/thute.png";
import kankaleImg from "../assets/kankale.png";
import zamareImg from "../assets/zamare.png";
import dharmaleImg from "../assets/dharmale.png";
import buteImg from "../assets/bute.png";
import gawandeImg from "../assets/gawande.png";
import mishraImg from "../assets/mishra.png";
import wahileImg from "../assets/ganesh_wahile.png";
import rutujaImg from "../assets/rutuja_latest_v2.png";
import atharvaTayadeImg from "../assets/atharva_tayade.png";
import nihalImg from "../assets/nihal_latest.png";
import vedantImg from "../assets/vedant_latest.png";
import abhishekImg from "../assets/abhishek_new.png";
import sanskrutiImg from "../assets/sanskruti.png";
import krushnaImg from "../assets/krushna.png";
import tanmayImg from "../assets/tanmay.png";
import ajinkyaImg from "../assets/ajinkya.png";
import prarthnaImg from "../assets/prarthna.jpeg";
import chakradharImg from "../assets/chakradhar.png";
import hanzalaImg from "../assets/hanzala_khan.png";
import omKondeImg from "../assets/om_konde_latest.png";
import shrinitImg from "../assets/shrinit_latest.png";
import sushantAkhareImg from "../assets/sushant_akhare.png";
import campusMapBlueprintImg from "../assets/campus_map_v2.png";
export const CAMPUS_MAP_BLUEPRINT_IMG = campusMapBlueprintImg;

function loadImageCached(src, onReady) {
  if (!src) return;
  const cached = getCachedImage(src);
  if (cached && cached.complete && cached.naturalWidth > 0) {
    onReady(cached);
    return;
  }
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => onReady(img);
  img.src = src;
}

function repaintWhenFontsReady(paintFn) {
  if (typeof document === "undefined" || !document.fonts || !document.fonts.ready) return;
  if (document.fonts.status === "loaded") return;
  document.fonts.ready.then(() => paintFn());
}

export const ROOM4_CAMPUS_MAP_LAYOUT = {
  canvasW: 2048,
  canvasH: 1184,
  bpX: 124,
  bpY: 72,
  bpW: 1800,
  bpH: 1020,
  entrance: { u: 0.165, v: 0.585 },
  mainRoadV: 0.585,
};

export const ROOM4_CAMPUS_VENUES = [
  {
    id: "hackathon",
    code: "01",
    name: "HACKATHON VENUE",
    shortLabel: "HACKATHON",
    subtitle: "Gymnasium · Sports Complex-I",
    detail: "GYMNASIUM (SPORTS COMPLEX-I)  •  STRAIGHT ALONG MAIN AVENUE FROM MAIN ENTRANCE",
    color: "#f5c156",
    markers: [
      { u: 0.390, v: 0.635, label: "Gymnasium", overviewOffset: [0, 52], focusOffset: [0, -56] },
    ],
  },
  {
    id: "mess",
    code: "02",
    name: "MESS & CANTEEN",
    shortLabel: "MESS & CANTEEN",
    subtitle: "College Mess & Canteen",
    detail: "COLLEGE MESS & CANTEEN  •  EAST CAMPUS PAST BOYS HOSTELS",
    color: "#f0944d",
    markers: [
      { u: 0.782, v: 0.618, label: "Canteen", overviewOffset: [16, 52], focusOffset: [16, -54] },
      { u: 0.645, v: 0.635, label: "College Mess", overviewOffset: null, focusOffset: [-10, 54] },
    ],
  },
  {
    id: "project",
    code: "03",
    name: "PROJECT COMPETITION",
    shortLabel: "PROJECT COMP.",
    subtitle: "Swadhyay Kaksha",
    detail: "SWADHYAY KAKSHA  •  SOUTH-WEST BLOCK NEAR AUDITORIUM & RESEARCH CENTRE",
    color: "#7cc7e8",
    markers: [
      { u: 0.272, v: 0.645, label: "Swadhyay Kaksha", overviewOffset: [-40, -52], focusOffset: [-20, -56] },
    ],
  },
  {
    id: "restrooms",
    code: "04",
    name: "REST ROOMS",
    shortLabel: "REST ROOMS",
    subtitle: "Academic, Sports & Hostel Blocks",
    detail: "CAMPUS REST ROOMS  •  VIDYA BHAWAN, CENTRAL LIBRARY & HOSTEL ZONE (3 POINTS)",
    color: "#6dd3a0",
    markers: [
      { u: 0.520, v: 0.625, label: "Central Restrooms", overviewOffset: [34, 54], focusOffset: [20, 54] },
      { u: 0.355, v: 0.510, label: "Admin Restrooms", overviewOffset: null, focusOffset: [-18, -54] },
      { u: 0.675, v: 0.548, label: "Hostel Restrooms", overviewOffset: null, focusOffset: [18, -54] },
    ],
  },
  {
    id: "conference",
    code: "05",
    name: "CONFERENCE VENUE",
    shortLabel: "CONFERENCE",
    subtitle: "Vidya Bhawan · Seminar Hall",
    detail: "VIDYA BHAWAN & NEW SEMINAR HALL  •  CENTRAL ACADEMIC COMPLEX",
    color: "#c4a8f0",
    markers: [
      { u: 0.452, v: 0.525, label: "Vidya Bhawan", overviewOffset: [10, -52], focusOffset: [-10, -56] },
      { u: 0.598, v: 0.555, label: "Seminar Hall", overviewOffset: null, focusOffset: [24, 54] },
    ],
  },
  {
    id: "accommodation",
    code: "06",
    name: "ACCOMMODATION",
    shortLabel: "HOSTELS",
    subtitle: "3 Girls & 5 Boys Hostels",
    detail: "RESIDENTIAL HOSTELS  •  3 GIRLS HOSTELS (NORTH) & 5 BOYS HOSTELS (SOUTH)",
    color: "#ef9ab0",
    markers: [
      { u: 0.678, v: 0.500, label: "Girls Hostels", overviewOffset: [0, -52], focusOffset: [0, -54] },
      { u: 0.720, v: 0.628, label: "Boys Hostels", overviewOffset: null, focusOffset: [12, 54] },
    ],
  },
];

export const DEFAULT_CENTER_WALL_STAFF = {
  mentors: [
    { name: "Dr. S. B. Somani", role: "Principal", image: principalImg },
    { name: "Dr. S. S. Jadhao", role: "Convener", image: jadhaoImg },
  ],
  hods: [
    { name: "Dr. S. R. Paraskar", role: "HOD, Electrical Engg.", image: paraskarImg },
    { name: "Dr. S. P. Trikal", role: "HOD, Mechanical Engg.", image: trikalImg },
    { name: "Dr. J. M. Patil", role: "HOD, CSE", image: patilImg },
    { name: "Dr. D. D. Nawgaje", role: "HOD, E&TC", image: nawgageImg },
    { name: "Dr. S. D. Padiya", role: "HOD, IT", image: padiyaImg },
    { name: "Dr. P. M. Kuchar", role: "HOD, MBA", image: kucharImg },
    { name: "Dr. A. S. Tale", role: "HOD, Applied Sci. & Hum.", image: taleImg },
  ],
  faculty: [
    { name: "Dr. V. K. Thute", role: "Faculty Advisor", image: thuteImg },
    { name: "Dr. R. S. Kankale", role: "Faculty Advisor", image: kankaleImg },
    { name: "Dr. R. A. Zamare", role: "Faculty Advisor", image: zamareImg },
    { name: "Dr. N. S. Dharmale", role: "Faculty Advisor", image: dharmaleImg },
    { name: "Miss P. P. Bute", role: "Faculty Advisor", image: buteImg },
    { name: "Dr. J. S. Gawande", role: "Faculty Advisor", image: gawandeImg },
    { name: "Dr. S. M. Mishra", role: "Faculty Advisor", image: mishraImg },
    { name: "Mr. Ganesh Wahile", role: "E-Cell Faculty Advisor", image: wahileImg },
  ],
};

export const DEFAULT_LEFT_WALL_CORE_TEAM = {
  // Unified Executive Council (16 members: 6 + 5 + 5)
  row1: [
    { name: "Rutuja Deshmukh", role: "Institute Coordinator", image: rutujaImg },
    { name: "Atharva Tayade", role: "Institute Coordinator", image: atharvaTayadeImg },
    { name: "Nihal Kankal", role: "Executive Head", image: nihalImg },
    { name: "Vedant Darokar", role: "Executive Head", image: vedantImg },
    { name: "Abhishek Kanherkar", role: "Executive Council", image: abhishekImg },
    { name: "Sanskruti Kakade", role: "Decoration and Management Head", image: sanskrutiImg },
  ],
  row2: [
    { name: "Shrinit Chavan", role: "Coordinators President", image: shrinitImg },
    { name: "Gayatri Rode", role: "Srijan Head", image: rutujaImg },
    { name: "Om Konde", role: "Srijan Head", image: omKondeImg },
    { name: "Krushna Kokate", role: "Ankur Head", image: krushnaImg },
    { name: "Tanmay Kurhekar", role: "Udbhav Head", image: tanmayImg },
  ],
  row3: [
    { name: "Ajinkya Surange", role: "Accommodation and Logistics Head", image: ajinkyaImg },
    { name: "Prarthna Kale", role: "Documentation Head", image: prarthnaImg },
    { name: "Chakradhar Mahale", role: "Treasurer", image: chakradharImg },
    { name: "Hanzala Khan", role: "Logistics", image: hanzalaImg },
    { name: "Sushant Akhare", role: "Kalaspandan Head", image: sushantAkhareImg },
  ],
};

/**
 * Helper to wrap text cleanly on a 2D Canvas
 */
function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let cy = y;
  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, cy);
      line = words[i];
      cy += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, cy);
  return cy + lineHeight;
}

/**
 * Helper: configure crisp anisotropy & sRGB colorSpace on a CanvasTexture
 */
function finalizeCanvasTexture(canvas, repeatX = 1, repeatY = 1) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

/**
 * Helper: render a standalone 3D emblem/logo texture with custom high-quality
 * browser-downsampled power-of-two mipmaps (eliminates GPU box-filter blur),
 * interior-only unsharp contrast enhancement, and optional dark-wall edge/caption lift.
 */
export function createCrispLogoTexture(
  logoSrc,
  {
    baseSize = 1024,
    padRatio = 0.06,
    sharpen = 0.45,
    keylineAlpha = 0,
    bottomCaptionColor = null,
    shadowAlpha = 0.46,
    shadowBlur = 14,
    shadowOffsetY = 6,
    anisotropy = 16,
  } = {}
) {
  const mipSizes = [];
  for (let s = baseSize; s >= 1; s = s >> 1) {
    mipSizes.push(s);
  }

  const mipCanvases = mipSizes.map((s) => {
    const c = document.createElement("canvas");
    c.width = s;
    c.height = s;
    return c;
  });

  const tex = new THREE.CanvasTexture(mipCanvases[0]);
  tex.mipmaps = mipCanvases;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;

  const applyInteriorSharpen = (ctx, size, amount) => {
    if (amount <= 0 || size < 128) return;
    const imgData = ctx.getImageData(0, 0, size, size);
    const src = imgData.data;
    const out = new Uint8ClampedArray(src);
    const stride = size * 4;
    for (let y = 1; y < size - 1; y++) {
      const rowOffset = y * stride;
      for (let x = 1; x < size - 1; x++) {
        const i = rowOffset + x * 4;
        if (src[i + 3] < 210) continue;
        const iL = i - 4;
        const iR = i + 4;
        const iU = i - stride;
        const iD = i + stride;
        if (
          src[iL + 3] < 210 ||
          src[iR + 3] < 210 ||
          src[iU + 3] < 210 ||
          src[iD + 3] < 210
        ) {
          continue;
        }
        for (let c = 0; c < 3; c++) {
          const avg =
            (src[iL + c] + src[iR + c] + src[iU + c] + src[iD + c]) * 0.25;
          out[i + c] = src[i + c] + (src[i + c] - avg) * amount;
        }
      }
    }
    imgData.data.set(out);
    ctx.putImageData(imgData, 0, 0);
  };

  // Draws ONLY the blurred shadow/halo (image shifted off-canvas) so foreground anti-aliased edges never thicken
  const drawPureShadowBehind = (
    targetCtx,
    srcImg,
    x,
    y,
    w,
    h,
    color,
    blur,
    offX,
    offY
  ) => {
    const shift = targetCtx.canvas.width * 4;
    targetCtx.save();
    targetCtx.globalCompositeOperation = "destination-over";
    targetCtx.shadowColor = color;
    targetCtx.shadowBlur = blur;
    targetCtx.shadowOffsetX = shift + offX;
    targetCtx.shadowOffsetY = offY;
    targetCtx.drawImage(srcImg, x - shift, y, w, h);
    targetCtx.restore();
  };

  const renderMipLevel = (img, targetCanvas, size, levelIdx) => {
    const ctx = targetCanvas.getContext("2d");
    ctx.clearRect(0, 0, size, size);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const pad = size * padRatio;
    const drawW = size - pad * 2;
    const drawH = size - pad * 2;

    // 1. Crisp foreground logo pass (drawn ONCE onto isolated canvas for interior-only unsharp mask)
    const fgCanvas = document.createElement("canvas");
    fgCanvas.width = size;
    fgCanvas.height = size;
    const fgCtx = fgCanvas.getContext("2d");
    fgCtx.imageSmoothingEnabled = true;
    fgCtx.imageSmoothingQuality = "high";
    fgCtx.drawImage(img, pad, pad, drawW, drawH);

    // Optional clean dark-wall recoloring strictly for the detached bottom caption ("EST.1983", y >= 94.4%)
    if (bottomCaptionColor && size >= 64) {
      const stripY = pad + drawH * 0.944;
      fgCtx.save();
      fgCtx.beginPath();
      fgCtx.rect(0, stripY, size, size - stripY);
      fgCtx.clip();
      fgCtx.globalCompositeOperation = "source-atop";
      fgCtx.fillStyle = bottomCaptionColor;
      fgCtx.fillRect(0, stripY, size, size - stripY);
      fgCtx.restore();
    }

    if (size <= 64) {
      ctx.drawImage(fgCanvas, 0, 0);
      return;
    }

    const levelSharpen =
      levelIdx === 0
        ? sharpen * 0.65
        : levelIdx === 1
          ? sharpen
          : levelIdx === 2
            ? sharpen * 0.95
            : sharpen * 0.55;
    applyInteriorSharpen(fgCtx, size, levelSharpen);

    ctx.drawImage(fgCanvas, 0, 0);

    const scale = size / baseSize;

    // 2. Optional tight subtle warm-ivory keyline strictly behind dark crest silhouette
    if (keylineAlpha > 0) {
      drawPureShadowBehind(
        ctx,
        img,
        pad,
        pad,
        drawW,
        drawH,
        `rgba(244, 232, 212, ${keylineAlpha})`,
        Math.max(1, 5.0 * scale),
        0,
        0
      );
    }

    // 3. Soft dark drop shadow strictly behind everything for grounded architectural depth
    if (shadowAlpha > 0) {
      drawPureShadowBehind(
        ctx,
        img,
        pad,
        pad,
        drawW,
        drawH,
        `rgba(0, 0, 0, ${shadowAlpha})`,
        Math.max(1, shadowBlur * scale),
        0,
        shadowOffsetY * scale
      );
    }
  };

  const paintAllMips = (img) => {
    mipCanvases.forEach((canvas, idx) => {
      renderMipLevel(img, canvas, mipSizes[idx], idx);
    });
    tex.needsUpdate = true;
  };

  if (logoSrc) {
    loadImageCached(logoSrc, (img) => {
      paintAllMips(img);
    });
  }

  return tex;
}

/**
 * Composite an image asset + razor-sharp typography onto a 2048x1024 mural texture.
 * Re-renders automatically once image loads and web fonts are ready.
 */
export function createMuralTexture({
  imageSrc,
  eyebrow,
  eyebrowColor = "#e8943c",
  titleLines,
  subtitle,
  subtitleStyle = "sans", // "serif" | "sans" | "mono"
  layout = "bottom-left", // "bottom-left" | "right-mid"
  scrimSide = "bottom",
}) {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  const tex = finalizeCanvasTexture(canvas);

  let loadedImg = null;

  const paint = () => {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Dark fallback base
    ctx.fillStyle = "#0e0b09";
    ctx.fillRect(0, 0, w, h);

    // Draw background artwork with cover scaling
    if (loadedImg) {
      const imgAspect = loadedImg.width / loadedImg.height;
      const canvasAspect = w / h;
      let dw = w;
      let dh = h;
      let dx = 0;
      let dy = 0;
      if (imgAspect > canvasAspect) {
        dh = h;
        dw = h * imgAspect;
        dx = (w - dw) / 2;
      } else {
        dw = w;
        dh = w / imgAspect;
        dy = (h - dh) / 2;
      }
      ctx.drawImage(loadedImg, dx, dy, dw, dh);
    }

    // Readability scrim matching reference lighting
    if (scrimSide === "bottom") {
      const grad = ctx.createLinearGradient(0, h * 0.48, 0, h);
      grad.addColorStop(0, "rgba(6, 6, 10, 0)");
      grad.addColorStop(0.55, "rgba(6, 6, 10, 0.42)");
      grad.addColorStop(1, "rgba(4, 4, 8, 0.88)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    } else if (scrimSide === "right") {
      const grad = ctx.createLinearGradient(w * 0.35, 0, w, 0);
      grad.addColorStop(0, "rgba(10, 8, 6, 0)");
      grad.addColorStop(0.45, "rgba(10, 8, 6, 0.42)");
      grad.addColorStop(1, "rgba(8, 6, 4, 0.72)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }

    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "left";

    if (layout === "right-mid") {
      // Exact layout of Room 1 Left Wall: "THE ORIGIN / EVERY REVOLUTION HAS AN ORIGIN"
      const tx = w * 0.47;
      let ty = h * 0.36;

      ctx.font = '700 26px "JetBrains Mono", monospace';
      ctx.fillStyle = eyebrowColor;
      ctx.fillText(eyebrow, tx, ty);

      ty += 76;
      ctx.font = '800 72px "Orbitron", "Bruno Ace SC", sans-serif';
      ctx.fillStyle = "#ffffff";
      ctx.shadowColor = "rgba(0, 0, 0, 0.65)";
      ctx.shadowBlur = 18;
      titleLines.forEach((ln) => {
        ctx.fillText(ln, tx, ty);
        ty += 82;
      });
      ctx.shadowBlur = 0;

      if (subtitle) {
        ty += 12;
        ctx.font = '400 32px "Lora", Georgia, serif';
        ctx.fillStyle = "rgba(242, 236, 226, 0.92)";
        const subLines = Array.isArray(subtitle) ? subtitle : [subtitle];
        subLines.forEach((s) => {
          ctx.fillText(s, tx, ty);
          ty += 46;
        });
      }
    } else {
      // Exact layout of Chapter 01, 02, 03, 04, 05 back/side murals
      const tx = w * 0.085;
      let ty = h * 0.74;

      ctx.font = '700 24px "JetBrains Mono", monospace';
      ctx.fillStyle = eyebrowColor;
      ctx.fillText(eyebrow, tx, ty);

      ty += 86;
      ctx.font = '800 84px "Orbitron", "Bruno Ace SC", sans-serif';
      ctx.fillStyle = "#ffffff";
      ctx.shadowColor = "rgba(0, 0, 0, 0.75)";
      ctx.shadowBlur = 20;
      titleLines.forEach((ln) => {
        ctx.fillText(ln, tx, ty);
        ty += 92;
      });
      ctx.shadowBlur = 0;

      if (subtitle) {
        ty -= 28;
        ctx.font =
          subtitleStyle === "mono"
            ? '400 28px "JetBrains Mono", monospace'
            : '400 30px "Space Grotesk", "Inter", sans-serif';
        ctx.fillStyle = "rgba(235, 238, 245, 0.88)";
        ctx.fillText(subtitle, tx, ty);
      }
    }

    tex.needsUpdate = true;
  };

  if (imageSrc) {
    const cached = getCachedImage(imageSrc);
    if (cached && cached.complete && cached.naturalWidth > 0) {
      loadedImg = cached;
      paint();
    } else {
      paint();
      loadImageCached(imageSrc, (img) => {
        loadedImg = img;
        paint();
      });
    }
  } else {
    paint();
  }

  repaintWhenFontsReady(paint);

  return tex;
}

// ============================================================================
// ROOM 1 TEXTURES — WARM MUSEUM PARQUET, FLUTED WOOD & CHAPTER 1 INTRO WALL
// ============================================================================

/**
 * Deterministic hash in [0, 1) for seamless wrapped herringbone plank variation
 */
function hash2D(x, y, salt = 0) {
  let n = Math.imul(x + 374761393, 668265263) ^ Math.imul(y + 1274126177, 2246822519) ^ Math.imul(salt, 3266489917);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

/**
 * Room 1 Mirror-Polished Glossy Dark Emperador Brown Marble Floor
 * Rich chocolate/espresso-walnut polished marble slabs with flowing warm caramel,
 * bronze, and champagne mineral veins designed to layer over a real-time Reflector.
 * Returns { map, bumpMap, emissiveMap } tiled seamlessly with zero edge seams.
 */
export function createParquetFloorMaps() {
  const size = 1024;

  // 1. Diffuse Color Canvas — Rich Lustrous Dark Emperador Chocolate-Walnut Brown Marble
  const diffCanvas = document.createElement("canvas");
  diffCanvas.width = size;
  diffCanvas.height = size;
  const ctx = diffCanvas.getContext("2d");

  ctx.fillStyle = "#3f2414";
  ctx.fillRect(0, 0, size, size);

  // 2. Bump Height Canvas — Ultra-smooth glass-polished marble face with crisp slab seams
  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext("2d");
  bCtx.fillStyle = "#d8d8d8";
  bCtx.fillRect(0, 0, size, size);

  // 2x2 large luxury polished brown marble slabs per 1024px tile
  const tilesPerSide = 2;
  const tileSize = size / tilesPerSide;
  const slabPalette = [
    [82, 48, 26],
    [72, 41, 22],
    [90, 54, 30],
    [76, 44, 24],
  ];

  for (let ty = 0; ty < tilesPerSide; ty++) {
    for (let tx = 0; tx < tilesPerSide; tx++) {
      const px = tx * tileSize;
      const py = ty * tileSize;
      const [r0, g0, b0] = slabPalette[(ty * tilesPerSide + tx) % slabPalette.length];

      // Glossy diagonal depth gradient across each marble slab
      const grad = ctx.createLinearGradient(px, py, px + tileSize, py + tileSize);
      grad.addColorStop(0.0, `rgb(${r0 + 12}, ${g0 + 8}, ${b0 + 5})`);
      grad.addColorStop(0.45, `rgb(${r0}, ${g0}, ${b0})`);
      grad.addColorStop(1.0, `rgb(${Math.max(18, r0 - 12)}, ${Math.max(10, g0 - 8)}, ${Math.max(5, b0 - 5)})`);
      ctx.fillStyle = grad;
      ctx.fillRect(px, py, tileSize, tileSize);

      // Rich mineral depth clouds inside each Emperador marble slab
      for (let c = 0; c < 14; c++) {
        const h1 = hash2D(tx * 17 + c, ty * 23 + c, 11);
        const h2 = hash2D(tx * 31 + c, ty * 13 + c, 29);
        const h3 = hash2D(tx * 7 + c, ty * 19 + c, 53);
        const cx = px + h1 * tileSize;
        const cy = py + h2 * tileSize;
        const rad = 55 + h3 * 140;
        const cloud = ctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
        const isWarm = c % 2 === 0;
        cloud.addColorStop(
          0,
          isWarm ? "rgba(154, 102, 58, 0.22)" : "rgba(26, 12, 5, 0.28)"
        );
        cloud.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = cloud;
        ctx.fillRect(px, py, tileSize, tileSize);
      }

      // Organic flowing golden-caramel & warm cream marble veins clipped to each slab
      ctx.save();
      ctx.beginPath();
      ctx.rect(px, py, tileSize, tileSize);
      ctx.clip();

      for (let v = 0; v < 7; v++) {
        const hv1 = hash2D(tx * 19 + v, ty * 37, 61);
        const hv2 = hash2D(tx * 43 + v, ty * 11, 89);
        const hv3 = hash2D(tx * 29 + v, ty * 53, 103);
        const startX = px - 30 + hv1 * (tileSize * 0.45);
        const startY = py + hv2 * tileSize;
        const isGoldVein = v % 3 === 0;

        // Soft diffused outer vein aura
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        let cx = startX;
        let cy = startY;
        const steps = 9;
        for (let s = 1; s <= steps; s++) {
          const t = s / steps;
          const nx = startX + t * (tileSize + 60);
          const wave = Math.sin(t * Math.PI * (1.8 + hv3 * 1.6) + v * 1.4) * (28 + hv1 * 34);
          const ny = startY + (hv3 - 0.5) * 160 * t + wave;
          ctx.quadraticCurveTo((cx + nx) * 0.5, (cy + ny) * 0.5 + (hv2 - 0.5) * 18, nx, ny);
          cx = nx;
          cy = ny;
        }
        ctx.strokeStyle = isGoldVein
          ? "rgba(224, 174, 114, 0.20)"
          : "rgba(176, 122, 74, 0.16)";
        ctx.lineWidth = isGoldVein ? 5.5 : 3.2;
        ctx.stroke();

        // Crisp fine inner vein filament
        ctx.strokeStyle = isGoldVein
          ? "rgba(248, 214, 162, 0.34)"
          : "rgba(218, 172, 120, 0.24)";
        ctx.lineWidth = isGoldVein ? 1.35 : 0.9;
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  // Polished dark-bronze beveled slab joints
  const seamPositions = [0, tileSize, size];
  ctx.save();
  ctx.strokeStyle = "rgba(24, 12, 5, 0.78)";
  ctx.lineWidth = 2.6;
  seamPositions.forEach((pos) => {
    ctx.beginPath();
    ctx.moveTo(pos, 0);
    ctx.lineTo(pos, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, pos);
    ctx.lineTo(size, pos);
    ctx.stroke();
  });

  // Crisp glossy champagne highlight along bevel edge
  ctx.strokeStyle = "rgba(232, 186, 130, 0.24)";
  ctx.lineWidth = 1.0;
  seamPositions.forEach((pos) => {
    const off = pos === size ? -2 : 2;
    ctx.beginPath();
    ctx.moveTo(pos + off, 0);
    ctx.lineTo(pos + off, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, pos + off);
    ctx.lineTo(size, pos + off);
    ctx.stroke();
  });
  ctx.restore();

  // Matching recessed bevels in bump map
  bCtx.save();
  bCtx.strokeStyle = "#353535";
  bCtx.lineWidth = 3.0;
  seamPositions.forEach((pos) => {
    bCtx.beginPath();
    bCtx.moveTo(pos, 0);
    bCtx.lineTo(pos, size);
    bCtx.stroke();

    bCtx.beginPath();
    bCtx.moveTo(0, pos);
    bCtx.lineTo(size, pos);
    bCtx.stroke();
  });
  bCtx.restore();

  // Neutral black emissive canvas
  const emissiveCanvas = document.createElement("canvas");
  emissiveCanvas.width = 64;
  emissiveCanvas.height = 64;
  const eCtx = emissiveCanvas.getContext("2d");
  eCtx.fillStyle = "#000000";
  eCtx.fillRect(0, 0, 64, 64);

  const repeatX = 4;
  const repeatY = 4.4;

  const map = finalizeCanvasTexture(diffCanvas, repeatX, repeatY);
  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(repeatX, repeatY);
  bumpMap.anisotropy = 4;
  bumpMap.needsUpdate = true;

  const emissiveMap = finalizeCanvasTexture(emissiveCanvas, 1, 1);

  return { map, bumpMap, emissiveMap };
}

export function createParquetFloorTexture() {
  return createParquetFloorMaps().map;
}

export function createFlutedWoodWallTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  // Warm dark walnut base matching refrence_video_01.mp4 Room 1 wood walls
  const grad = ctx.createLinearGradient(0, 0, 0, 1024);
  grad.addColorStop(0, "#462511");
  grad.addColorStop(0.45, "#5a3217");
  grad.addColorStop(1, "#3b1e0d");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  // Vertical architectural wooden slats / planks
  const slatCount = 16;
  const slatW = 1024 / slatCount;
  for (let i = 0; i < slatCount; i++) {
    const x = i * slatW;
    const tone = ((i * 11) % 7) - 3;
    const sg = ctx.createLinearGradient(x, 0, x + slatW, 0);
    sg.addColorStop(0, `rgba(24, 10, 4, 0.52)`);
    sg.addColorStop(0.08, `rgba(${105 + tone * 4}, ${60 + tone * 3}, ${28 + tone * 2}, 0.35)`);
    sg.addColorStop(0.5, `rgba(${120 + tone * 4}, ${70 + tone * 3}, ${34 + tone * 2}, 0.22)`);
    sg.addColorStop(0.92, `rgba(45, 22, 8, 0.32)`);
    sg.addColorStop(1, `rgba(18, 8, 2, 0.6)`);
    ctx.fillStyle = sg;
    ctx.fillRect(x, 0, slatW, 1024);

    // Subtle vertical wood grain streaks
    ctx.strokeStyle = "rgba(255, 195, 130, 0.04)";
    ctx.lineWidth = 1;
    for (let k = 0; k < 5; k++) {
      const gx = x + 10 + k * ((slatW - 18) / 5);
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, 1024);
      ctx.stroke();
    }
  }

  // Dark bottom baseboard molding
  ctx.fillStyle = "#1c0e06";
  ctx.fillRect(0, 965, 1024, 59);
  ctx.fillStyle = "rgba(204, 144, 76, 0.25)";
  ctx.fillRect(0, 963, 1024, 3);

  return finalizeCanvasTexture(canvas, 2, 1);
}

/**
 * Hand-finished architectural brown wood grain texture + subtle bump map
 * for sculpted 3D museum picture frames & wall millwork (seamless repeat in X & Y).
 * Variants: "walnut" (rich dark brown), "chestnut" (warm medium brown), "espresso" (deep shadow liner).
 */
export function createWalnutFrameMaps(variant = "walnut") {
  const size = 512;
  const diffCanvas = document.createElement("canvas");
  diffCanvas.width = size;
  diffCanvas.height = size;
  const ctx = diffCanvas.getContext("2d");

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext("2d");

  const palettes = {
    walnut: {
      top: "#6b3e1f",
      mid: "#583117",
      bot: "#472611",
      darkFiber: "rgba(28, 13, 5, 0.34)",
      lightFiber: "rgba(154, 100, 56, 0.18)",
      pore: "rgba(20, 9, 3, 0.42)",
    },
    chestnut: {
      top: "#8a562e",
      mid: "#754623",
      bot: "#61381a",
      darkFiber: "rgba(42, 20, 8, 0.30)",
      lightFiber: "rgba(186, 126, 74, 0.22)",
      pore: "rgba(32, 14, 5, 0.34)",
    },
    espresso: {
      top: "#3a1f0f",
      mid: "#2b160a",
      bot: "#1f0f06",
      darkFiber: "rgba(10, 4, 1, 0.42)",
      lightFiber: "rgba(96, 56, 28, 0.14)",
      pore: "rgba(8, 3, 1, 0.5)",
    },
  };
  const p = palettes[variant] || palettes.walnut;

  const baseGrad = ctx.createLinearGradient(0, 0, 0, size);
  baseGrad.addColorStop(0.0, p.top);
  baseGrad.addColorStop(0.5, p.mid);
  baseGrad.addColorStop(1.0, p.bot);
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, size, size);

  bCtx.fillStyle = "#888888";
  bCtx.fillRect(0, 0, size, size);

  // Seamless periodic horizontal wood grain ribbons
  const bandCount = 56;
  for (let i = 0; i < bandCount; i++) {
    const y0 = (i / bandCount) * size;
    const amp = 2.0 + ((i * 19) % 5) * 0.9;
    const phase = ((i * 37) % 100) * 0.0628;
    const freq = i % 3 === 0 ? 1 : 2;
    const isDark = i % 2 === 0;

    ctx.strokeStyle = isDark ? p.darkFiber : p.lightFiber;
    ctx.lineWidth = isDark ? 2.4 + (i % 3) * 0.9 : 1.5 + (i % 2) * 0.8;
    ctx.beginPath();
    for (let x = 0; x <= size; x += 8) {
      const t = (x / size) * Math.PI * 2;
      const y = y0 + Math.sin(t * freq + phase) * amp + Math.cos(t * 2 - phase) * (amp * 0.35);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Matching subtle fiber depth on bump map
    bCtx.strokeStyle = isDark ? "rgba(68, 68, 68, 0.32)" : "rgba(168, 168, 168, 0.26)";
    bCtx.lineWidth = isDark ? 2.0 : 1.3;
    bCtx.beginPath();
    for (let x = 0; x <= size; x += 16) {
      const t = (x / size) * Math.PI * 2;
      const y = y0 + Math.sin(t * freq + phase) * amp;
      if (x === 0) bCtx.moveTo(x, y);
      else bCtx.lineTo(x, y);
    }
    bCtx.stroke();
  }

  // Fine organic dark wood pores running along grain
  for (let i = 0; i < 620; i++) {
    const px = (i * 173 + (i % 7) * 29) % size;
    const py = (i * 311 + Math.floor(i / 13) * 19) % size;
    const len = 10 + (i % 22);
    ctx.fillStyle = p.pore;
    ctx.fillRect(px, py, len, 1.2);
    bCtx.fillStyle = "rgba(45, 45, 45, 0.45)";
    bCtx.fillRect(px, py, len, 1.2);
  }

  const mapH = finalizeCanvasTexture(diffCanvas, 0.55, 0.55);
  mapH.wrapS = THREE.RepeatWrapping;
  mapH.wrapT = THREE.RepeatWrapping;

  const mapV = mapH.clone();
  mapV.rotation = Math.PI / 2;
  mapV.needsUpdate = true;

  const bumpH = new THREE.CanvasTexture(bumpCanvas);
  bumpH.wrapS = THREE.RepeatWrapping;
  bumpH.wrapT = THREE.RepeatWrapping;
  bumpH.repeat.set(0.55, 0.55);
  bumpH.anisotropy = 4;
  bumpH.needsUpdate = true;

  const bumpV = bumpH.clone();
  bumpV.rotation = Math.PI / 2;
  bumpV.needsUpdate = true;

  return { mapH, mapV, bumpH, bumpV };
}

/**
 * Classic Architectural Recessed Paneled Wood Wainscoting Frieze Texture
 * Warm natural walnut/oak coffered wall panels above the Room 1 Origin Mural.
 */
export function createWoodWainscotingHeaderTexture() {
  const w = 1024;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  // Warm medium walnut-oak architectural wood base
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0.0, "#5c361a");
  bg.addColorStop(0.18, "#764824");
  bg.addColorStop(0.55, "#7e4e28");
  bg.addColorStop(0.86, "#693e1e");
  bg.addColorStop(1.0, "#4a2912");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle horizontal fine wood grain fibers across stiles & rails
  for (let i = 0; i < 64; i++) {
    const gy = (i / 64) * h;
    ctx.strokeStyle = i % 2 === 0 ? "rgba(38, 18, 6, 0.14)" : "rgba(196, 138, 82, 0.09)";
    ctx.lineWidth = i % 3 === 0 ? 1.6 : 1.0;
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.bezierCurveTo(w * 0.33, gy + ((i % 3) - 1) * 2.5, w * 0.66, gy - ((i % 3) - 1) * 2.5, w, gy);
    ctx.stroke();
  }

  // Two classic recessed rectangular coffered panels per seamless tile
  const panels = 2;
  const cellW = w / panels;
  const padX = 36;
  const padTop = 34;
  const padBot = 36;

  for (let i = 0; i < panels; i++) {
    const x0 = i * cellW;
    const rx = x0 + padX;
    const ry = padTop;
    const rw = cellW - padX * 2;
    const rh = h - padTop - padBot;

    // Subtle vertical stile join seam between adjacent wall bays
    ctx.fillStyle = "rgba(26, 11, 3, 0.42)";
    ctx.fillRect(x0, 0, 3, h);
    ctx.fillStyle = "rgba(182, 124, 72, 0.14)";
    ctx.fillRect(x0 + 3, 0, 2, h);

    // Outer mitered molding channel (shadowed recessed groove)
    ctx.fillStyle = "rgba(30, 14, 5, 0.55)";
    ctx.fillRect(rx - 7, ry - 7, rw + 14, rh + 14);

    // Warm beveled molding frame surround (top/left shadow inside recess, bottom/right catch light)
    const panelBg = ctx.createLinearGradient(rx, ry, rx, ry + rh);
    panelBg.addColorStop(0.0, "#5a3418");
    panelBg.addColorStop(0.22, "#6c4120");
    panelBg.addColorStop(0.82, "#744623");
    panelBg.addColorStop(1.0, "#623a1b");
    ctx.fillStyle = panelBg;
    ctx.fillRect(rx, ry, rw, rh);

    // Subtle inner wood grain inside recessed panel
    ctx.save();
    ctx.beginPath();
    ctx.rect(rx, ry, rw, rh);
    ctx.clip();
    for (let g = 0; g < 18; g++) {
      const py = ry + (g / 18) * rh;
      ctx.strokeStyle = g % 2 === 0 ? "rgba(34, 15, 5, 0.12)" : "rgba(185, 128, 76, 0.08)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(rx, py);
      ctx.lineTo(rx + rw, py + ((g % 3) - 1) * 1.5);
      ctx.stroke();
    }
    ctx.restore();

    // Top & left recessed interior shadow (overhead museum lighting)
    ctx.strokeStyle = "rgba(24, 10, 3, 0.65)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(rx + 2, ry + rh - 2);
    ctx.lineTo(rx + 2, ry + 2);
    ctx.lineTo(rx + rw - 2, ry + 2);
    ctx.stroke();

    // Bottom & right warm catch-light bevel lip
    ctx.strokeStyle = "rgba(196, 138, 82, 0.42)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(rx + rw - 1.5, ry + 2);
    ctx.lineTo(rx + rw - 1.5, ry + rh - 1.5);
    ctx.lineTo(rx + 2, ry + rh - 1.5);
    ctx.stroke();

    // Crisp inner raised center panel bevel line (classic wainscoting double-profile detail)
    const inset = 18;
    ctx.strokeStyle = "rgba(28, 12, 4, 0.48)";
    ctx.lineWidth = 2;
    ctx.strokeRect(rx + inset, ry + inset, rw - inset * 2, rh - inset * 2);

    ctx.strokeStyle = "rgba(192, 134, 78, 0.24)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(rx + inset + 2, ry + rh - inset - 2);
    ctx.lineTo(rx + inset + 2, ry + inset + 2);
    ctx.lineTo(rx + rw - inset - 2, ry + inset + 2);
    ctx.stroke();
  }

  // Subtle top ceiling shadow & bottom cornice contact shadow
  const topShadow = ctx.createLinearGradient(0, 0, 0, 28);
  topShadow.addColorStop(0, "rgba(12, 5, 2, 0.68)");
  topShadow.addColorStop(1, "rgba(12, 5, 2, 0)");
  ctx.fillStyle = topShadow;
  ctx.fillRect(0, 0, w, 28);

  const botShadow = ctx.createLinearGradient(0, h - 22, 0, h);
  botShadow.addColorStop(0, "rgba(16, 7, 2, 0)");
  botShadow.addColorStop(1, "rgba(16, 7, 2, 0.55)");
  ctx.fillStyle = botShadow;
  ctx.fillRect(0, h - 22, w, 22);

  return finalizeCanvasTexture(canvas, 6, 1);
}

export function createChapter1IntroTexture(logoSrc = null) {
  // Exact 1.418 aspect matching the 6.44m x 4.54m central matte architectural feature panel
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1444;
  const ctx = canvas.getContext("2d");
  const tex = finalizeCanvasTexture(canvas);

  let loadedLogo = null;

  const paint = () => {
    const w = canvas.width;
    const h = canvas.height;
    const cx = w * 0.5;

    // 1. Calm, Aesthetic Matte Warm Charcoal-Taupe Architectural Micro-Cement Background
    const baseGrad = ctx.createLinearGradient(0, 0, 0, h);
    baseGrad.addColorStop(0.0, "#2d2621");
    baseGrad.addColorStop(0.45, "#25201c");
    baseGrad.addColorStop(1.0, "#1d1916");
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle organic Venetian matte plaster tonal variations (simple, refined, zero harsh blotches)
    for (let i = 0; i < 36; i++) {
      const mx = hash2D(i, 19, 41) * w;
      const my = hash2D(i, 53, 73) * h;
      const rad = 180 + hash2D(i, 89, 107) * 280;
      const cloud = ctx.createRadialGradient(mx, my, 12, mx, my, rad);
      const warm = i % 2 === 0;
      cloud.addColorStop(
        0.0,
        warm ? "rgba(214, 192, 166, 0.022)" : "rgba(10, 7, 5, 0.036)"
      );
      cloud.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
      ctx.fillStyle = cloud;
      ctx.fillRect(mx - rad, my - rad, rad * 2, rad * 2);
    }

    // Ultra-fine matte mineral wall micro-grain
    for (let i = 0; i < 12000; i++) {
      const gx = (i * 257 + (i % 19) * 43) % w;
      const gy = (i * 193 + Math.floor(i / 23) * 31) % h;
      ctx.fillStyle =
        i % 2 === 0 ? "rgba(246, 232, 214, 0.012)" : "rgba(0, 0, 0, 0.026)";
      ctx.fillRect(gx, gy, 2, 2);
    }

    // Whisper-subtle vertical architectural stone-slab joint hairlines for minimalist gallery polish
    [w * 0.25, w * 0.5, w * 0.75].forEach((sx) => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.085)";
      ctx.fillRect(sx, 0, 1.5, h);
      ctx.fillStyle = "rgba(248, 234, 214, 0.022)";
      ctx.fillRect(sx + 1.5, 0, 1, h);
    });

    // 2. Restrained, Soft Architectural Depth Vignette & Gentle Indirect Gallery Lighting (NO neon blowout!)
    const leftEdgeShadow = ctx.createLinearGradient(0, 0, w * 0.065, 0);
    leftEdgeShadow.addColorStop(0.0, "rgba(10, 7, 5, 0.34)");
    leftEdgeShadow.addColorStop(0.45, "rgba(10, 7, 5, 0.10)");
    leftEdgeShadow.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
    ctx.fillStyle = leftEdgeShadow;
    ctx.fillRect(0, 0, w * 0.065, h);

    const rightEdgeShadow = ctx.createLinearGradient(w, 0, w * 0.935, 0);
    rightEdgeShadow.addColorStop(0.0, "rgba(10, 7, 5, 0.34)");
    rightEdgeShadow.addColorStop(0.45, "rgba(10, 7, 5, 0.10)");
    rightEdgeShadow.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
    ctx.fillStyle = rightEdgeShadow;
    ctx.fillRect(w * 0.935, 0, w * 0.065, h);

    const botEdgeShadow = ctx.createLinearGradient(0, h, 0, h * 0.91);
    botEdgeShadow.addColorStop(0.0, "rgba(8, 6, 4, 0.36)");
    botEdgeShadow.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
    ctx.fillStyle = botEdgeShadow;
    ctx.fillRect(0, h * 0.91, w, h * 0.09);

    // Whisper-soft top gallery ceiling downlight wash (gentle, natural, never harsh)
    const gentleTopWash = ctx.createRadialGradient(cx, -40, 40, cx, h * 0.14, w * 0.44);
    gentleTopWash.addColorStop(0.0, "rgba(248, 232, 206, 0.14)");
    gentleTopWash.addColorStop(0.42, "rgba(222, 190, 148, 0.055)");
    gentleTopWash.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
    ctx.fillStyle = gentleTopWash;
    ctx.fillRect(0, 0, w, h * 0.62);

    // Minimalist recessed hairline champagne-gold architectural perimeter inlay frame
    const frameInsetX = 64;
    const frameInsetY = 56;
    ctx.save();
    ctx.strokeStyle = "rgba(216, 178, 120, 0.24)";
    ctx.lineWidth = 1.6;
    ctx.strokeRect(
      frameInsetX,
      frameInsetY,
      w - frameInsetX * 2,
      h - frameInsetY * 2
    );

    // Subtle delicate inner corner L-accents for clean architectural detail
    const cLen = 28;
    const cOff = 10;
    const fx0 = frameInsetX + cOff;
    const fy0 = frameInsetY + cOff;
    const fx1 = w - frameInsetX - cOff;
    const fy1 = h - frameInsetY - cOff;
    ctx.strokeStyle = "rgba(216, 178, 120, 0.42)";
    ctx.lineWidth = 1.8;
    const corners = [
      [fx0, fy0 + cLen, fx0, fy0, fx0 + cLen, fy0],
      [fx1 - cLen, fy0, fx1, fy0, fx1, fy0 + cLen],
      [fx0, fy1 - cLen, fx0, fy1, fx0 + cLen, fy1],
      [fx1 - cLen, fy1, fx1, fy1, fx1, fy1 - cLen],
    ];
    corners.forEach(([x0, y0, xm, ym, x1, y1]) => {
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(xm, ym);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    });
    ctx.restore();

    // Helper for custom letter-spaced text rendering
    const measureTrackedText = (str, tracking) => {
      let total = 0;
      for (let i = 0; i < str.length; i++) {
        total += ctx.measureText(str[i]).width;
        if (i < str.length - 1) total += tracking;
      }
      return total;
    };

    const drawTrackedText = (str, x, y, tracking) => {
      let curX = x;
      for (let i = 0; i < str.length; i++) {
        const ch = str[i];
        ctx.fillText(ch, curX, y);
        curX += ctx.measureText(ch).width + tracking;
      }
      return curX;
    };

    // Helper for sleek matte brushed-champagne-gold hairline divider bars
    const drawBrassBar = (x1, y1, x2, y2, thickness = 2.0, faded = false) => {
      ctx.save();
      ctx.lineCap = "round";
      const g = ctx.createLinearGradient(x1, y1, x2, y2);
      if (faded) {
        g.addColorStop(0.0, "rgba(214, 176, 118, 0.08)");
        g.addColorStop(0.5, "rgba(218, 182, 124, 0.56)");
        g.addColorStop(1.0, "rgba(214, 176, 118, 0.08)");
      } else {
        g.addColorStop(0.0, "rgba(214, 176, 118, 0.65)");
        g.addColorStop(0.5, "rgba(232, 198, 142, 0.78)");
        g.addColorStop(1.0, "rgba(202, 162, 102, 0.28)");
      }
      ctx.strokeStyle = g;
      ctx.lineWidth = thickness;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.restore();
    };

    // 3. Top-Center SSGMCE Official College Emblem (clean, refined presentation with natural soft shadow)
    if (loadedLogo) {
      const logoH = h * 0.21;
      const ratio = loadedLogo.width / Math.max(1, loadedLogo.height);
      const logoW = logoH * ratio;
      const logoX = cx - logoW / 2;
      const logoY = h * 0.064;

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.shadowColor = "rgba(0, 0, 0, 0.48)";
      ctx.shadowBlur = 14;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 6;
      ctx.drawImage(loadedLogo, logoX, logoY, logoW, logoH);
      ctx.restore();
    }

    // 4. Eyebrow: "CHAPTER 01" + Clean Full-Span Champagne-Gold Architectural Rule
    const leftX = w * 0.105;
    const rightMarginX = w * 0.895;
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";

    const eyebrowY = h * 0.312;
    ctx.save();
    ctx.font = '600 34px "JetBrains Mono", "Space Grotesk", sans-serif';
    ctx.fillStyle = "#d8b377";
    ctx.shadowColor = "rgba(0, 0, 0, 0.35)";
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 2;
    const eyebrowEndX = drawTrackedText("CHAPTER 01", leftX, eyebrowY, 4.5);
    ctx.restore();

    drawBrassBar(eyebrowEndX + 28, eyebrowY - 11, rightMarginX, eyebrowY - 11, 2.0, false);

    // 5. Crisp Minimalist Architectural Headline: "THE GENESIS OF / NAVONMESH"
    const drawCleanHeadline = (text, x, y) => {
      ctx.save();
      ctx.font = '700 108px "Space Grotesk", "Montserrat", "Inter", sans-serif';
      const tracking = 3.2;

      const faceGrad = ctx.createLinearGradient(0, y - 84, 0, y + 6);
      faceGrad.addColorStop(0.0, "#f7f1e8");
      faceGrad.addColorStop(0.55, "#ede2d2");
      faceGrad.addColorStop(1.0, "#d8c8b2");
      ctx.fillStyle = faceGrad;
      ctx.shadowColor = "rgba(0, 0, 0, 0.38)";
      ctx.shadowBlur = 12;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 5;
      drawTrackedText(text, x, y, tracking);
      ctx.restore();
    };

    drawCleanHeadline("THE GENESIS OF", leftX, h * 0.422);
    drawCleanHeadline("NAVONMESH", leftX, h * 0.518);

    // 6. Two-Column Calm Editorial Copy + Subtle Vertical Champagne-Gold Hairline Divider
    const divX = w * 0.522;
    const colGapHalf = 58;
    const leftColMaxW = divX - leftX - colGapHalf;
    const rightColX = divX + colGapHalf;
    const rightColMaxW = rightMarginX - rightColX;
    const colY = h * 0.642;
    const lineH = 54;

    ctx.save();
    ctx.font = '400 34px "Inter", "Space Grotesk", sans-serif';
    ctx.fillStyle = "rgba(232, 224, 214, 0.90)";
    ctx.shadowColor = "rgba(0, 0, 0, 0.28)";
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 2;

    const leftEndY = drawWrappedText(
      ctx,
      "Since 2026, NAVONMESH at Shri Sant Gajanan Maharaj College of Engineering, Shegaon, has envisioned a national platform celebrating innovation, ingenuity and technological excellence.",
      leftX,
      colY,
      leftColMaxW,
      lineH
    );

    drawWrappedText(
      ctx,
      "A five-day national-level extravaganza featuring hackathons, project competitions, pitching, student conferences and technical workshops.",
      rightColX,
      colY,
      rightColMaxW,
      lineH
    );
    ctx.restore();

    // Subtle vertical champagne-gold rule spanning editorial block cleanly
    drawBrassBar(divX, colY - 34, divX, leftEndY - 24, 1.8, true);

    // 7. Bottom Centered Editorial Serif Tagline Flanked by Delicate Horizontal Rules
    const tagY = h * 0.878;
    const tagline = "Five Days. Limitless Innovation. One Vision.";
    ctx.save();
    ctx.font = 'italic 500 38px "Lora", Georgia, serif';
    ctx.fillStyle = "#d8b377";
    ctx.shadowColor = "rgba(0, 0, 0, 0.32)";
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 2;
    const tagTracking = 0.6;
    const tagW = measureTrackedText(tagline, tagTracking);
    const tagStartX = cx - tagW / 2;
    drawTrackedText(tagline, tagStartX, tagY, tagTracking);
    ctx.restore();

    const ruleY = tagY - 11;
    const ruleGap = 36;
    drawBrassBar(leftX, ruleY, tagStartX - ruleGap, ruleY, 1.8, true);
    drawBrassBar(tagStartX + tagW + ruleGap, ruleY, rightMarginX, ruleY, 1.8, true);

    tex.needsUpdate = true;
  };

  if (logoSrc) {
    const cached = getCachedImage(logoSrc);
    if (cached && cached.complete && cached.naturalWidth > 0) {
      loadedLogo = cached;
      paint();
    } else {
      paint();
      loadImageCached(logoSrc, (img) => {
        loadedLogo = img;
        paint();
      });
    }
  } else {
    paint();
  }
  repaintWhenFontsReady(paint);
  return tex;
}

/**
 * Room 1 Warm Matte Architectural Stone-Beige / Greige Plaster Texture
 * Subtle fine Venetian mineral plaster micro-texture + warm architectural stone tone
 * matching the luxury beige surround walls and perimeter ceiling soffit in the reference render.
 */
export function createRoom1PlasterWallTexture(repeatX = 4, repeatY = 1, showSeams = true) {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  // Warm stone-beige / taupe-greige base gradient
  const grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0.0, "#baaa95");
  grad.addColorStop(0.28, "#b1a08a");
  grad.addColorStop(0.76, "#a4937d");
  grad.addColorStop(1.0, "#93826d");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle organic stone-plaster tonal clouding
  for (let i = 0; i < 42; i++) {
    const cx = hash2D(i, 17, 71) * size;
    const cy = hash2D(i, 43, 83) * size;
    const rad = 110 + hash2D(i, 67, 97) * 180;
    const cloud = ctx.createRadialGradient(cx, cy, 8, cx, cy, rad);
    const warm = i % 2 === 0;
    cloud.addColorStop(
      0,
      warm ? "rgba(224, 206, 182, 0.085)" : "rgba(74, 58, 42, 0.065)"
    );
    cloud.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = cloud;
    ctx.fillRect(0, 0, size, size);
  }

  // Ultra-fine matte plaster sand grain
  for (let i = 0; i < 6000; i++) {
    const gx = (i * 197 + (i % 13) * 31) % size;
    const gy = (i * 353 + Math.floor(i / 17) * 23) % size;
    ctx.fillStyle =
      i % 2 === 0 ? "rgba(255, 244, 228, 0.028)" : "rgba(42, 30, 18, 0.032)";
    ctx.fillRect(gx, gy, 2, 2);
  }

  // Subtle architectural vertical panel seam lines (optional — off for smooth ceiling soffit)
  if (showSeams) {
    ctx.strokeStyle = "rgba(62, 46, 30, 0.14)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(2, 0);
    ctx.lineTo(2, size);
    ctx.stroke();

    ctx.strokeStyle = "rgba(246, 232, 212, 0.09)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(4, 0);
    ctx.lineTo(4, size);
    ctx.stroke();
  }

  return finalizeCanvasTexture(canvas, repeatX, repeatY);
}

/**
 * Shared exact cubic-Bezier parametric curves for the Room 1 Back Feature Wall
 * (Navonmesh Exhibition & Prize Pool Wall).
 * Coordinates are normalized: u in [0, 1] left-to-right, v in [0, 1] floor-to-ceiling.
 * Both the 3D extruded sculpted wings / LED rim tubes in Techkriti3DRoom.jsx and
 * the 3200x1360 high-res canvas textures share these exact helpers for sub-millimeter alignment.
 */
function sampleCubicBezierSegments(segments, stepsPerSeg = 22) {
  const pts = [];
  for (let s = 0; s < segments.length; s++) {
    const [p0, p1, p2, p3] = segments[s];
    const startIdx = s === 0 ? 0 : 1;
    for (let i = startIdx; i <= stepsPerSeg; i++) {
      const t = i / stepsPerSeg;
      const mt = 1 - t;
      const u =
        mt * mt * mt * p0[0] +
        3 * mt * mt * t * p1[0] +
        3 * mt * t * t * p2[0] +
        t * t * t * p3[0];
      const v =
        mt * mt * mt * p0[1] +
        3 * mt * mt * t * p1[1] +
        3 * mt * t * t * p2[1] +
        t * t * t * p3[1];
      pts.push([u, v]);
    }
  }
  return pts;
}

const NAVONMESH_OUTER_LEFT_SEGS = [
  // Top ceiling edge curving gently inward to upper cove neck (v = 1.00 -> 0.855)
  [
    [0.108, 1.0],
    [0.126, 0.958],
    [0.138, 0.905],
    [0.138, 0.855],
  ],
  // Sweeping graceful S-curve outward to mid-height rounded wing apex (v = 0.855 -> 0.500)
  [
    [0.138, 0.855],
    [0.138, 0.755],
    [0.015, 0.612],
    [0.015, 0.5],
  ],
  // Symmetrical sweeping curve inward down to lower cove neck (v = 0.500 -> 0.115)
  [
    [0.015, 0.5],
    [0.015, 0.388],
    [0.164, 0.235],
    [0.164, 0.115],
  ],
  // Clean sculpted vertical foot meeting marble floor (v = 0.115 -> 0.000)
  [
    [0.164, 0.115],
    [0.164, 0.065],
    [0.162, 0.028],
    [0.160, 0.0],
  ],
];

const NAVONMESH_INNER_LEFT_SEGS = [
  // Upper inner wing contour descending from ceiling alongside outer curve (v = 1.00 -> 0.855)
  [
    [0.180, 1.0],
    [0.185, 0.945],
    [0.186, 0.900],
    [0.186, 0.855],
  ],
  // Sweeping outward parallel to outer wing to form bold sculptural matte cheek rib (v = 0.855 -> 0.500)
  [
    [0.186, 0.855],
    [0.186, 0.758],
    [0.095, 0.635],
    [0.095, 0.5],
  ],
  // Graceful rounded bottom-left sweep into horizontal base beneath the 5 events (v = 0.500 -> 0.158)
  [
    [0.095, 0.5],
    [0.095, 0.295],
    [0.155, 0.158],
    [0.290, 0.158],
  ],
];

export function getNavonmeshOuterLeftCurvePoints(stepsPerSeg = 24) {
  return sampleCubicBezierSegments(NAVONMESH_OUTER_LEFT_SEGS, stepsPerSeg);
}

export function getNavonmeshInnerLeftCurvePoints(stepsPerSeg = 22) {
  return sampleCubicBezierSegments(NAVONMESH_INNER_LEFT_SEGS, stepsPerSeg);
}

/**
 * Photorealistic Warm Backlit Champagne-Gold Recessed Alcove Texture for Room 1 Back Wall.
 * Uses multi-pass Gaussian canvas blur to simulate silky, banding-free indirect LED cove light
 * washing smoothly across matte champagne-taupe architectural plaster behind the floating S-curve wings.
 */
export function createRoom1NavonmeshAlcoveTexture() {
  const w = 1600;
  const h = 680;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const tex = finalizeCanvasTexture(canvas);

  // 1. Rich warm satin champagne-bronze architectural plaster base
  const baseGrad = ctx.createLinearGradient(0, 0, 0, h);
  baseGrad.addColorStop(0.0, "#6d5237");
  baseGrad.addColorStop(0.22, "#60472f");
  baseGrad.addColorStop(0.50, "#503a25");
  baseGrad.addColorStop(0.76, "#6f5337");
  baseGrad.addColorStop(1.0, "#8c6943");
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, w, h);

  // 2. Silky multi-pass Gaussian blurred indirect LED radiance radiating from BOTH outer S-curves
  const outerLeft = getNavonmeshOuterLeftCurvePoints(28);
  const drawSmoothCurveBacklight = (mirror) => {
    const tracePath = () => {
      ctx.beginPath();
      outerLeft.forEach(([u, v], idx) => {
        const px = (mirror ? 1 - u : u) * w;
        const py = (1 - v) * h;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
    };

    const passes = [
      { blur: 52, lw: 92, col: "rgba(232, 178, 112, 0.55)" },
      { blur: 28, lw: 48, col: "rgba(248, 204, 138, 0.68)" },
      { blur: 12, lw: 22, col: "rgba(255, 228, 176, 0.84)" },
      { blur: 4, lw: 8, col: "rgba(255, 246, 224, 0.96)" },
    ];
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    passes.forEach(({ blur, lw, col }) => {
      ctx.filter = `blur(${blur}px)`;
      ctx.strokeStyle = col;
      ctx.lineWidth = lw;
      tracePath();
      ctx.stroke();
    });
    ctx.filter = "none";
    ctx.restore();
  };
  drawSmoothCurveBacklight(false);
  drawSmoothCurveBacklight(true);

  // 3. Silky warm-gold indirect floor cove wash along bottom pockets (left & right)
  const floorWash = ctx.createLinearGradient(0, h, 0, h * 0.62);
  floorWash.addColorStop(0.0, "rgba(255, 238, 198, 0.92)");
  floorWash.addColorStop(0.10, "rgba(255, 214, 150, 0.62)");
  floorWash.addColorStop(0.36, "rgba(230, 174, 104, 0.28)");
  floorWash.addColorStop(0.72, "rgba(190, 134, 72, 0.08)");
  floorWash.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
  ctx.fillStyle = floorWash;
  ctx.fillRect(0, h * 0.62, w, h * 0.38);

  // 4. Warm top ceiling cove wash along upper pockets
  const topWash = ctx.createLinearGradient(0, 0, 0, h * 0.28);
  topWash.addColorStop(0.0, "rgba(255, 234, 188, 0.78)");
  topWash.addColorStop(0.24, "rgba(242, 196, 130, 0.34)");
  topWash.addColorStop(0.65, "rgba(205, 150, 88, 0.08)");
  topWash.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
  ctx.fillStyle = topWash;
  ctx.fillRect(0, 0, w, h * 0.28);

  // 5. Soft warm indirect glow hugging the lower alcove outer corner (u = 0.015 & 0.985)
  [w * 0.015, w * 0.985].forEach((ex) => {
    const isLeft = ex < w * 0.5;
    const sideGlow = ctx.createLinearGradient(
      ex,
      0,
      ex + (isLeft ? 95 : -95),
      0
    );
    sideGlow.addColorStop(0.0, "rgba(255, 224, 172, 0.52)");
    sideGlow.addColorStop(0.28, "rgba(235, 182, 114, 0.20)");
    sideGlow.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
    ctx.fillStyle = sideGlow;
    ctx.fillRect(isLeft ? ex : ex - 95, h * 0.49, 95, h * 0.51);
  });

  // 6. Soft architectural occlusion shadow right beside the upper fluted wood columns (u = 0.068 & 0.932)
  const leftFluteShadow = ctx.createLinearGradient(w * 0.068, 0, w * 0.108, 0);
  leftFluteShadow.addColorStop(0.0, "rgba(18, 11, 5, 0.52)");
  leftFluteShadow.addColorStop(0.55, "rgba(18, 11, 5, 0.16)");
  leftFluteShadow.addColorStop(1.0, "rgba(18, 11, 5, 0.0)");
  ctx.fillStyle = leftFluteShadow;
  ctx.fillRect(w * 0.068, 0, w * 0.040, h * 0.52);

  const rightFluteShadow = ctx.createLinearGradient(w * 0.932, 0, w * 0.892, 0);
  rightFluteShadow.addColorStop(0.0, "rgba(18, 11, 5, 0.52)");
  rightFluteShadow.addColorStop(0.55, "rgba(18, 11, 5, 0.16)");
  rightFluteShadow.addColorStop(1.0, "rgba(18, 11, 5, 0.0)");
  ctx.fillStyle = rightFluteShadow;
  ctx.fillRect(w * 0.892, 0, w * 0.040, h * 0.52);

  // Subtle matte mineral micro-grain on top so glow feels tactile like architectural plaster
  for (let i = 0; i < 6500; i++) {
    const gx = (i * 227 + (i % 17) * 37) % w;
    const gy = (i * 173 + Math.floor(i / 29) * 31) % h;
    ctx.fillStyle =
      i % 2 === 0 ? "rgba(255, 236, 204, 0.015)" : "rgba(24, 14, 6, 0.022)";
    ctx.fillRect(gx, gy, 2, 2);
  }

  tex.needsUpdate = true;
  return tex;
}

/**
 * Room 1 Back Feature Wall: Luxury Navonmesh Exhibition Showcase Wall
 * Exact recreation of the reference design:
 * - Velvety matte dark espresso-charcoal architectural centerpiece with 3 warm overhead spotlight washes
 * - Sculpted inner recessed rounded contour with subtle champagne-gold rim accent
 * - Header split by vertical gold divider: Official SSGMCE College Logo + Name (left)
 *   and Official Navonmesh Logo + "A FESTIVAL OF INNOVATION & TECHNOLOGY" (right)
 * - 5 symmetrical event columns separated by thin fading gold dividers:
 *   SRIJAN (₹78,000) | ANKUR (₹26,000) | Udbhav | VAYU VEGA (₹26,000) | Pitching Competition
 * - Luminous rounded gold-bordered "TOTAL PRIZE POOL / ₹1,30,000+" centerpiece pill with flanking light lines
 * Native 3200x1360 aspect (2.353) matching the 11.00m x 4.68m sculptural curved wall 1:1.
 */
export function createRoom1GravityWallTexture(
  collegeLogoSrc = null,
  navonmeshLogoSrc = null,
  { renderLogosInWall = true } = {}
) {
  const w = 3200;
  const h = 1360;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const tex = finalizeCanvasTexture(canvas);

  let loadedCollegeLogo = null;
  let loadedNavonmeshLogo = null;
  const innerLeftPts = getNavonmeshInnerLeftCurvePoints(24);

  const paint = () => {
    ctx.clearRect(0, 0, w, h);

    // 1. Deep velvety matte dark espresso-charcoal architectural surface
    const baseGrad = ctx.createLinearGradient(0, 0, 0, h);
    baseGrad.addColorStop(0.0, "#1f1711");
    baseGrad.addColorStop(0.28, "#1b140e");
    baseGrad.addColorStop(0.68, "#16100b");
    baseGrad.addColorStop(1.0, "#100b07");
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, w, h);

    // Ultra-fine matte architectural plaster/cladding micro-grain
    for (let i = 0; i < 14000; i++) {
      const gx = (i * 251 + (i % 19) * 43) % w;
      const gy = (i * 181 + Math.floor(i / 23) * 31) % h;
      ctx.fillStyle =
        i % 2 === 0 ? "rgba(255, 224, 182, 0.014)" : "rgba(0, 0, 0, 0.036)";
      ctx.fillRect(gx, gy, 2, 2);
    }

    // 2. Restrained, softly dimmed overhead architectural lighting (keeps header & both logos calm and glare-free)
    const topCoveWash = ctx.createLinearGradient(0, 0, 0, h * 0.085);
    topCoveWash.addColorStop(0.0, "rgba(255, 224, 174, 0.055)");
    topCoveWash.addColorStop(0.45, "rgba(222, 164, 96, 0.018)");
    topCoveWash.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
    ctx.fillStyle = topCoveWash;
    ctx.fillRect(0, 0, w, h * 0.085);

    // Three gentle, low-glare ceiling downlight scallops (softened so neither top logo is washed out)
    [
      { x: w * 0.22, r: h * 0.54, a0: 0.065, a1: 0.026 },
      { x: w * 0.50, r: h * 0.62, a0: 0.085, a1: 0.034 },
      { x: w * 0.78, r: h * 0.54, a0: 0.065, a1: 0.026 },
    ].forEach(({ x, r, a0, a1 }) => {
      const cone = ctx.createRadialGradient(x, -45, 24, x, h * 0.18, r);
      cone.addColorStop(0.0, `rgba(255, 222, 166, ${a0})`);
      cone.addColorStop(0.32, `rgba(226, 164, 88, ${a1})`);
      cone.addColorStop(0.68, "rgba(146, 90, 38, 0.010)");
      cone.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
      ctx.fillStyle = cone;
      ctx.fillRect(0, 0, w, h);
    });

    // Broad warm ambient museum center bloom focused on the 5 event columns & hero prize pool (not the top logos)
    const centerGlow = ctx.createRadialGradient(
      w * 0.5,
      h * 0.58,
      60,
      w * 0.5,
      h * 0.58,
      w * 0.40
    );
    centerGlow.addColorStop(0.0, "rgba(246, 192, 114, 0.11)");
    centerGlow.addColorStop(0.55, "rgba(192, 130, 62, 0.040)");
    centerGlow.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
    ctx.fillStyle = centerGlow;
    ctx.fillRect(0, h * 0.20, w, h * 0.80);

    // Soft warm glow cast behind & below the bench base
    const bottomGlow = ctx.createRadialGradient(
      w * 0.5,
      h * 0.88,
      40,
      w * 0.5,
      h * 0.85,
      w * 0.30
    );
    bottomGlow.addColorStop(0.0, "rgba(255, 206, 134, 0.18)");
    bottomGlow.addColorStop(0.55, "rgba(212, 144, 68, 0.06)");
    bottomGlow.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
    ctx.fillStyle = bottomGlow;
    ctx.fillRect(0, h * 0.55, w, h * 0.45);

    // 3. Sculpted Inner Recessed Niche Contour (matching Image 1's sleek dark recessed lozenge & subtle gold edge)
    const traceInnerContour = () => {
      ctx.beginPath();
      innerLeftPts.forEach(([u, v], idx) => {
        const px = u * w;
        const py = (1 - v) * h;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      // Bottom horizontal span connecting left sweep to right sweep (v = 0.158 -> y = 1145)
      ctx.lineTo((1 - 0.29) * w, (1 - 0.158) * h);
      for (let i = innerLeftPts.length - 1; i >= 0; i--) {
        const [u, v] = innerLeftPts[i];
        ctx.lineTo((1 - u) * w, (1 - v) * h);
      }
    };

    // Subtle dark architectural recess shadow along the inner contour lip
    ctx.save();
    traceInnerContour();
    ctx.strokeStyle = "rgba(5, 3, 1, 0.72)";
    ctx.lineWidth = 18;
    ctx.shadowColor = "rgba(0, 0, 0, 0.65)";
    ctx.shadowBlur = 22;
    ctx.stroke();

    // Soft warm golden specular catch-light along the sculpted inner bezel
    const rimGrad = ctx.createLinearGradient(0, h * 0.16, 0, h * 0.86);
    rimGrad.addColorStop(0.0, "rgba(235, 192, 126, 0.12)");
    rimGrad.addColorStop(0.28, "rgba(242, 202, 138, 0.48)");
    rimGrad.addColorStop(0.62, "rgba(248, 212, 150, 0.56)");
    rimGrad.addColorStop(0.88, "rgba(222, 174, 108, 0.34)");
    rimGrad.addColorStop(1.0, "rgba(186, 136, 74, 0.18)");
    traceInnerContour();
    ctx.shadowBlur = 8;
    ctx.shadowColor = "rgba(245, 194, 114, 0.24)";
    ctx.strokeStyle = rimGrad;
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.restore();

    // Helper for tracked text measurement & rendering
    const measureTracked = (str, tracking) => {
      let total = 0;
      for (let i = 0; i < str.length; i++) {
        total += ctx.measureText(str[i]).width;
        if (i < str.length - 1) total += tracking;
      }
      return total;
    };

    const drawTrackedLeft = (str, x, y, tracking) => {
      let cx = x;
      for (let i = 0; i < str.length; i++) {
        const ch = str[i];
        ctx.fillText(ch, cx, y);
        cx += ctx.measureText(ch).width + tracking;
      }
      return cx;
    };

    const drawTrackedCenter = (str, cx, y, tracking) => {
      const total = measureTracked(str, tracking);
      drawTrackedLeft(str, cx - total / 2, y, tracking);
    };

    // Helper: sleek fading champagne-gold horizontal hairline rule
    const drawGoldHRule = (cx, y, halfLen, lineW = 1.8, alpha = 0.48) => {
      ctx.save();
      const g = ctx.createLinearGradient(cx - halfLen, y, cx + halfLen, y);
      g.addColorStop(0.0, "rgba(226, 182, 114, 0.0)");
      g.addColorStop(0.22, `rgba(232, 190, 124, ${alpha})`);
      g.addColorStop(0.5, `rgba(246, 214, 156, ${Math.min(1, alpha * 1.25)})`);
      g.addColorStop(0.78, `rgba(232, 190, 124, ${alpha})`);
      g.addColorStop(1.0, "rgba(226, 182, 114, 0.0)");
      ctx.strokeStyle = g;
      ctx.lineWidth = lineW;
      ctx.beginPath();
      ctx.moveTo(cx - halfLen, y);
      ctx.lineTo(cx + halfLen, y);
      ctx.stroke();
      ctx.restore();
    };

    // Helper: metallic vertical champagne-gold text gradient
    const makeGoldTextGrad = (yTop, yBot, bright = false) => {
      const g = ctx.createLinearGradient(0, yTop, 0, yBot);
      if (bright) {
        g.addColorStop(0.0, "#fff2c9");
        g.addColorStop(0.45, "#f3cb7c");
        g.addColorStop(1.0, "#d29642");
      } else {
        g.addColorStop(0.0, "#f9e3b2");
        g.addColorStop(0.5, "#e8c079");
        g.addColorStop(1.0, "#c8964c");
      }
      return g;
    };

    // =========================================================================
    // 4. TOP HEADER LOCKUP: OFFICIAL COLLEGE LOGO + NAME | OFFICIAL NAVONMESH LOGO
    // =========================================================================
    const centerX = w * 0.5;

    // Subtle vertical gold center divider between College lockup & Navonmesh lockup
    ctx.save();
    const hdrDivGrad = ctx.createLinearGradient(0, 96, 0, 276);
    hdrDivGrad.addColorStop(0.0, "rgba(224, 182, 118, 0.08)");
    hdrDivGrad.addColorStop(0.22, "rgba(236, 198, 136, 0.58)");
    hdrDivGrad.addColorStop(0.78, "rgba(236, 198, 136, 0.58)");
    hdrDivGrad.addColorStop(1.0, "rgba(224, 182, 118, 0.08)");
    ctx.strokeStyle = hdrDivGrad;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(centerX, 96);
    ctx.lineTo(centerX, 276);
    ctx.stroke();
    ctx.restore();

    // --- 4A. LEFT HEADER: Official SSGMCE College Logo + 3-Line Institution Name ---
    const collegeLogoCX = 842;
    const collegeLogoCY = 186;
    if (renderLogosInWall) {
      if (loadedCollegeLogo) {
        const logoH = 186;
        const aspect =
          loadedCollegeLogo.width / Math.max(1, loadedCollegeLogo.height);
        const logoW = logoH * aspect;

        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.shadowColor = "rgba(0, 0, 0, 0.48)";
        ctx.shadowBlur = 12;
        ctx.shadowOffsetY = 4;
        ctx.drawImage(
          loadedCollegeLogo,
          collegeLogoCX - logoW / 2,
          collegeLogoCY - logoH / 2,
          logoW,
          logoH
        );
        ctx.restore();
      } else {
        // Graceful golden crest placeholder if image not yet decoded
        ctx.save();
        ctx.strokeStyle = "#e6c07c";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(collegeLogoCX, collegeLogoCY, 68, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 3-Line College Name directly beside the logo (EXACT Image 1 phrasing & rhythm)
    ctx.save();
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.font = '500 26px "Montserrat", "Space Grotesk", "Inter", sans-serif';
    ctx.fillStyle = "#dfd0b6";
    ctx.shadowColor = "rgba(0, 0, 0, 0.48)";
    ctx.shadowBlur = 8;
    const collegeTextX = 984;
    drawTrackedLeft("SHRI SANT GAJANAN", collegeTextX, 152, 1.5);
    drawTrackedLeft("MAHARAJ COLLEGE OF ENGINEERING,", collegeTextX, 192, 1.3);
    drawTrackedLeft("SHEGAON", collegeTextX, 232, 1.6);
    ctx.restore();

    // --- 4B. RIGHT HEADER: Official Navonmesh Logo + Tagline ---
    const navonmeshCX = 2022;
    if (renderLogosInWall) {
      if (loadedNavonmeshLogo) {
        const nLogoH = 186;
        const nAspect =
          loadedNavonmeshLogo.width / Math.max(1, loadedNavonmeshLogo.height);
        const nLogoW = Math.min(525, nLogoH * nAspect);
        const drawH = nLogoW / Math.max(0.1, nAspect);
        const nX = navonmeshCX - nLogoW / 2;
        const nY = 52 + (182 - drawH) * 0.5;

        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 4;
        ctx.drawImage(loadedNavonmeshLogo, nX, nY, nLogoW, drawH);
        ctx.restore();
      } else {
        ctx.save();
        ctx.textAlign = "left";
        ctx.font = '700 66px "Montserrat", "Space Grotesk", sans-serif';
        ctx.fillStyle = makeGoldTextGrad(120, 200, true);
        drawTrackedCenter("NAVONMESH", navonmeshCX, 198, 9.0);
        ctx.restore();
      }
    }

    // Tagline centered cleanly under the Navonmesh logo (EXACT Image 1 wording)
    ctx.save();
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.font = '500 20px "Montserrat", "Space Grotesk", "Inter", sans-serif';
    ctx.fillStyle = "#cfb488";
    ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
    ctx.shadowBlur = 6;
    drawTrackedCenter(
      "A FESTIVAL OF INNOVATION & TECHNOLOGY",
      navonmeshCX,
      258,
      2.3
    );
    ctx.restore();

    // =========================================================================
    // 5. MIDDLE SHOWCASE ROW — 5 SYMMETRICAL EVENT COLUMNS & 4 VERTICAL DIVIDERS
    // =========================================================================
    const colXs = [585, 1092, 1600, 2108, 2615];
    const divXs = [838, 1346, 1854, 2362];

    // 4 sleek vertical fading champagne-gold dividers separating the 5 columns
    divXs.forEach((dx) => {
      ctx.save();
      const dg = ctx.createLinearGradient(0, 368, 0, 868);
      dg.addColorStop(0.0, "rgba(232, 190, 122, 0.0)");
      dg.addColorStop(0.14, "rgba(232, 190, 122, 0.46)");
      dg.addColorStop(0.5, "rgba(244, 208, 146, 0.56)");
      dg.addColorStop(0.86, "rgba(232, 190, 122, 0.46)");
      dg.addColorStop(1.0, "rgba(232, 190, 122, 0.0)");
      ctx.strokeStyle = dg;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(dx, 368);
      ctx.lineTo(dx, 868);
      ctx.stroke();
      ctx.restore();
    });

    const iconY = 432;

    // Shared soft warm circular halo behind each event icon
    const drawIconAura = (cx, cy, withRing = false) => {
      ctx.save();
      const aura = ctx.createRadialGradient(cx, cy, 8, cx, cy, 78);
      aura.addColorStop(0.0, "rgba(255, 224, 166, 0.22)");
      aura.addColorStop(0.55, "rgba(230, 174, 96, 0.07)");
      aura.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, 78, 0, Math.PI * 2);
      ctx.fill();

      if (withRing) {
        ctx.strokeStyle = "rgba(232, 192, 128, 0.42)";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(cx, cy, 56, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    };

    // --- Icon 1: SRIJAN `</>` inside gold circle ---
    {
      const cx = colXs[0];
      drawIconAura(cx, iconY, true);
      ctx.save();
      ctx.strokeStyle = makeGoldTextGrad(iconY - 30, iconY + 30, true);
      ctx.lineWidth = 5.4;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.shadowColor = "rgba(255, 212, 138, 0.35)";
      ctx.shadowBlur = 10;
      // Left `<`
      ctx.beginPath();
      ctx.moveTo(cx - 17, iconY - 17);
      ctx.lineTo(cx - 34, iconY);
      ctx.lineTo(cx - 17, iconY + 17);
      ctx.stroke();
      // Right `>`
      ctx.beginPath();
      ctx.moveTo(cx + 17, iconY - 17);
      ctx.lineTo(cx + 34, iconY);
      ctx.lineTo(cx + 17, iconY + 17);
      ctx.stroke();
      // Center `/`
      ctx.beginPath();
      ctx.moveTo(cx + 7, iconY - 22);
      ctx.lineTo(cx - 7, iconY + 22);
      ctx.stroke();
      ctx.restore();
    }

    // --- Icon 2: ANKUR Sprouting Plant Seedling ---
    {
      const cx = colXs[1];
      drawIconAura(cx, iconY, false);
      ctx.save();
      const grad = makeGoldTextGrad(iconY - 40, iconY + 42, true);
      ctx.fillStyle = grad;
      ctx.strokeStyle = grad;
      ctx.shadowColor = "rgba(255, 212, 138, 0.34)";
      ctx.shadowBlur = 10;

      // Central stem
      ctx.lineWidth = 4.6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(cx, iconY + 26);
      ctx.quadraticCurveTo(cx, iconY + 2, cx, iconY - 12);
      ctx.stroke();

      // Left sculpted leaf
      ctx.beginPath();
      ctx.moveTo(cx - 2, iconY - 4);
      ctx.bezierCurveTo(cx - 38, iconY - 6, cx - 44, iconY - 38, cx - 22, iconY - 40);
      ctx.bezierCurveTo(cx - 2, iconY - 42, cx - 2, iconY - 16, cx - 2, iconY - 4);
      ctx.closePath();
      ctx.fill();

      // Right sculpted leaf
      ctx.beginPath();
      ctx.moveTo(cx + 2, iconY - 6);
      ctx.bezierCurveTo(cx + 38, iconY - 8, cx + 44, iconY - 38, cx + 22, iconY - 40);
      ctx.bezierCurveTo(cx + 2, iconY - 42, cx + 2, iconY - 18, cx + 2, iconY - 6);
      ctx.closePath();
      ctx.fill();

      // Curved soil mound base
      ctx.beginPath();
      ctx.ellipse(cx, iconY + 32, 34, 10, 0, Math.PI, Math.PI * 2);
      ctx.lineTo(cx + 34, iconY + 35);
      ctx.lineTo(cx - 34, iconY + 35);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // --- Icon 3: Udbhav Open Book inside subtle ring ---
    {
      const cx = colXs[2];
      drawIconAura(cx, iconY, true);
      ctx.save();
      const grad = makeGoldTextGrad(iconY - 30, iconY + 32, true);
      ctx.fillStyle = grad;
      ctx.strokeStyle = grad;
      ctx.shadowColor = "rgba(255, 212, 138, 0.34)";
      ctx.shadowBlur = 10;

      // Left open page
      ctx.beginPath();
      ctx.moveTo(cx - 3, iconY - 16);
      ctx.quadraticCurveTo(cx - 20, iconY - 24, cx - 35, iconY - 21);
      ctx.lineTo(cx - 35, iconY + 18);
      ctx.quadraticCurveTo(cx - 20, iconY + 15, cx - 3, iconY + 23);
      ctx.closePath();
      ctx.fill();

      // Right open page
      ctx.beginPath();
      ctx.moveTo(cx + 3, iconY - 16);
      ctx.quadraticCurveTo(cx + 20, iconY - 24, cx + 35, iconY - 21);
      ctx.lineTo(cx + 35, iconY + 18);
      ctx.quadraticCurveTo(cx + 20, iconY + 15, cx + 3, iconY + 23);
      ctx.closePath();
      ctx.fill();

      // Bottom open book cover cradle line
      ctx.lineWidth = 3.2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(cx - 40, iconY + 23);
      ctx.quadraticCurveTo(cx - 18, iconY + 21, cx, iconY + 29);
      ctx.quadraticCurveTo(cx + 18, iconY + 21, cx + 40, iconY + 23);
      ctx.stroke();
      ctx.restore();
    }

    // --- Icon 4: VAYU VEGA Sleek Quadcopter Drone ---
    {
      const cx = colXs[3];
      drawIconAura(cx, iconY, false);
      ctx.save();
      const grad = makeGoldTextGrad(iconY - 32, iconY + 34, true);
      ctx.fillStyle = grad;
      ctx.strokeStyle = grad;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.shadowColor = "rgba(255, 212, 138, 0.35)";
      ctx.shadowBlur = 10;

      // Main horizontal arm bar
      ctx.lineWidth = 5.0;
      ctx.beginPath();
      ctx.moveTo(cx - 44, iconY - 4);
      ctx.lineTo(cx + 44, iconY - 4);
      ctx.stroke();

      // Central fuselage body + gimbal camera pod
      ctx.beginPath();
      ctx.roundRect(cx - 22, iconY - 12, 44, 16, 7);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, iconY + 10, 8, 0, Math.PI * 2);
      ctx.fill();

      // 4 Rotor shafts + spinning propeller blades (outer left/right + inner angled)
      [-44, -24, 24, 44].forEach((ox, idx) => {
        const stemTop = idx === 0 || idx === 3 ? iconY - 17 : iconY - 15;
        const propHalf = idx === 0 || idx === 3 ? 17 : 12;
        ctx.lineWidth = 3.6;
        ctx.beginPath();
        ctx.moveTo(cx + ox, iconY - 4);
        ctx.lineTo(cx + ox, stemTop);
        ctx.stroke();

        ctx.lineWidth = 4.0;
        ctx.beginPath();
        ctx.moveTo(cx + ox - propHalf, stemTop);
        ctx.lineTo(cx + ox + propHalf, stemTop);
        ctx.stroke();
      });

      // Angled landing skids
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.moveTo(cx - 18, iconY + 4);
      ctx.lineTo(cx - 26, iconY + 26);
      ctx.lineTo(cx - 16, iconY + 26);
      ctx.moveTo(cx + 18, iconY + 4);
      ctx.lineTo(cx + 26, iconY + 26);
      ctx.lineTo(cx + 16, iconY + 26);
      ctx.stroke();
      ctx.restore();
    }

    // --- Icon 5: Pitching Competition Speaker at Podium inside gold circle ---
    {
      const cx = colXs[4];
      drawIconAura(cx, iconY, true);
      ctx.save();
      const grad = makeGoldTextGrad(iconY - 38, iconY + 38, true);
      ctx.fillStyle = grad;
      ctx.strokeStyle = grad;
      ctx.shadowColor = "rgba(255, 212, 138, 0.35)";
      ctx.shadowBlur = 10;

      // Speaker head
      ctx.beginPath();
      ctx.arc(cx, iconY - 22, 10.5, 0, Math.PI * 2);
      ctx.fill();

      // Speaker shoulders/torso behind lectern
      ctx.beginPath();
      ctx.moveTo(cx - 18, iconY + 2);
      ctx.quadraticCurveTo(cx - 18, iconY - 10, cx, iconY - 10);
      ctx.quadraticCurveTo(cx + 18, iconY - 10, cx + 18, iconY + 2);
      ctx.closePath();
      ctx.fill();

      // Podium top tabletop bar
      ctx.beginPath();
      ctx.roundRect(cx - 26, iconY + 2, 52, 8, 3);
      ctx.fill();

      // Tapered podium lectern body
      ctx.beginPath();
      ctx.moveTo(cx - 21, iconY + 11);
      ctx.lineTo(cx + 21, iconY + 11);
      ctx.lineTo(cx + 16, iconY + 34);
      ctx.lineTo(cx - 16, iconY + 34);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // --- Event Column Typography (EXACT Image 1 content, spacing & gold hierarchy) ---
    const drawColumnHeader = (cx, title, y = 550) => {
      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";
      ctx.font = '700 45px "Montserrat", "Space Grotesk", sans-serif';
      ctx.fillStyle = makeGoldTextGrad(y - 36, y + 6, true);
      ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
      ctx.shadowBlur = 10;
      ctx.fillText(title, cx, y);
      ctx.restore();
    };

    const drawPrizeBlock = (cx, amountText) => {
      // Upper subtle fading gold rule
      drawGoldHRule(cx, 690, 148, 1.8, 0.44);

      // "PRIZE POOL" tracked label
      ctx.save();
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
      ctx.font = '600 24px "Montserrat", "Inter", sans-serif';
      ctx.fillStyle = "#e2c593";
      ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
      ctx.shadowBlur = 6;
      drawTrackedCenter("PRIZE POOL", cx, 734, 2.8);
      ctx.restore();

      // Lower subtle fading gold rule directly below PRIZE POOL
      drawGoldHRule(cx, 752, 138, 1.4, 0.34);

      // Bold luminous gold Rupee Prize Amount
      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";
      ctx.font = '700 62px "Montserrat", "Inter", "Segoe UI", sans-serif';
      ctx.fillStyle = makeGoldTextGrad(774, 834, true);
      ctx.shadowColor = "rgba(255, 198, 108, 0.30)";
      ctx.shadowBlur = 16;
      ctx.fillText(amountText, cx, 824);
      ctx.restore();
    };

    // Column 1: SRIJAN
    drawColumnHeader(colXs[0], "SRIJAN", 552);
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.font = '400 29px "Inter", "Space Grotesk", sans-serif';
    ctx.fillStyle = "#e6d6bc";
    ctx.fillText("24 HR Hackathon", colXs[0], 600);
    ctx.textAlign = "left";
    ctx.font = '600 23px "Montserrat", "Inter", sans-serif';
    ctx.fillStyle = "#ddc08e";
    drawTrackedCenter("3 CATEGORIES", colXs[0], 652, 2.2);
    ctx.restore();
    drawPrizeBlock(colXs[0], "₹78,000");

    // Column 2: ANKUR
    drawColumnHeader(colXs[1], "ANKUR", 552);
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.font = '400 29px "Inter", "Space Grotesk", sans-serif';
    ctx.fillStyle = "#e6d6bc";
    ctx.fillText("National Level", colXs[1], 602);
    ctx.fillText("Project Competition", colXs[1], 642);
    ctx.restore();
    drawPrizeBlock(colXs[1], "₹26,000");

    // Column 3: Udbhav
    drawColumnHeader(colXs[2], "Udbhav", 552);
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.font = '400 29px "Inter", "Space Grotesk", sans-serif';
    ctx.fillStyle = "#e6d6bc";
    ctx.fillText("National Level", colXs[2], 602);
    ctx.fillText("Student Conference", colXs[2], 642);
    ctx.restore();
    drawGoldHRule(colXs[2], 690, 148, 1.8, 0.40);
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.font = '500 30px "Inter", "Space Grotesk", sans-serif';
    ctx.fillStyle = "#ebd9bc";
    ctx.fillText("Best Paper Awards", colXs[2], 758);
    ctx.fillText("& Paper Publication", colXs[2], 802);
    ctx.restore();

    // Column 4: VAYU VEGA
    drawColumnHeader(colXs[3], "VAYU VEGA", 552);
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.font = '400 29px "Inter", "Space Grotesk", sans-serif';
    ctx.fillStyle = "#e6d6bc";
    ctx.fillText("National Level", colXs[3], 602);
    ctx.fillText("Drone Competition", colXs[3], 642);
    ctx.restore();
    drawPrizeBlock(colXs[3], "₹26,000");

    // Column 5: Pitching Competition
    drawColumnHeader(colXs[4], "Pitching", 564);
    drawColumnHeader(colXs[4], "Competition", 618);
    drawGoldHRule(colXs[4], 690, 148, 1.8, 0.40);
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.font = '500 30px "Inter", "Space Grotesk", sans-serif';
    ctx.fillStyle = "#ebd9bc";
    ctx.fillText("For SSGMCE", colXs[4], 758);
    ctx.fillText("Students Only", colXs[4], 802);
    ctx.restore();

    // =========================================================================
    // 6. BOTTOM CENTERPIECE: "TOTAL PRIZE POOL / ₹1,30,000+" GLOWING PILL BADGE
    // =========================================================================
    const pillW = 910;
    const pillH = 166;
    const pillX = centerX - pillW / 2;
    const pillY = 948;
    const pillR = 30;

    // Symmetrical glowing horizontal accent light lines flanking the pill (EXACT Image 1 motif!)
    const drawFlankBars = (dir) => {
      const startX = dir < 0 ? pillX - 20 : pillX + pillW + 20;
      const endX1 = dir < 0 ? pillX - 410 : pillX + pillW + 410;
      const endX2 = dir < 0 ? pillX - 285 : pillX + pillW + 285;
      const y1 = pillY + pillH * 0.48;
      const y2 = y1 + 18;

      ctx.save();
      // Primary luminous gold streak
      const g1 = ctx.createLinearGradient(startX, y1, endX1, y1);
      g1.addColorStop(0.0, "rgba(255, 224, 162, 0.88)");
      g1.addColorStop(0.35, "rgba(244, 198, 122, 0.56)");
      g1.addColorStop(1.0, "rgba(220, 164, 86, 0.0)");
      ctx.strokeStyle = g1;
      ctx.lineWidth = 4.2;
      ctx.shadowColor = "rgba(255, 206, 126, 0.45)";
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.moveTo(startX, y1);
      ctx.lineTo(endX1, y1);
      ctx.stroke();

      // Secondary delicate lower streak
      const g2 = ctx.createLinearGradient(startX, y2, endX2, y2);
      g2.addColorStop(0.0, "rgba(232, 184, 114, 0.44)");
      g2.addColorStop(0.5, "rgba(218, 166, 94, 0.22)");
      g2.addColorStop(1.0, "rgba(218, 166, 94, 0.0)");
      ctx.shadowBlur = 0;
      ctx.strokeStyle = g2;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(startX, y2);
      ctx.lineTo(endX2, y2);
      ctx.stroke();
      ctx.restore();
    };
    drawFlankBars(-1);
    drawFlankBars(1);

    // Dark recessed interior fill of the hero badge
    ctx.save();
    const pillFill = ctx.createLinearGradient(0, pillY, 0, pillY + pillH);
    pillFill.addColorStop(0.0, "#19120c");
    pillFill.addColorStop(0.55, "#150f0a");
    pillFill.addColorStop(1.0, "#1d140c");
    ctx.fillStyle = pillFill;
    ctx.beginPath();
    ctx.roundRect(pillX, pillY, pillW, pillH, pillR);
    ctx.fill();

    // Soft warm glow from bottom border inside the pill
    const pillInnerGlow = ctx.createRadialGradient(
      centerX,
      pillY + pillH,
      20,
      centerX,
      pillY + pillH * 0.72,
      pillW * 0.48
    );
    pillInnerGlow.addColorStop(0.0, "rgba(248, 194, 112, 0.14)");
    pillInnerGlow.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
    ctx.fillStyle = pillInnerGlow;
    ctx.fill();
    ctx.restore();

    // Glowing gold rounded pill border with clean top gap for "TOTAL PRIZE POOL" label!
    const topGapHalf = 216;
    ctx.save();
    const borderGrad = ctx.createLinearGradient(pillX, pillY, pillX + pillW, pillY + pillH);
    borderGrad.addColorStop(0.0, "#e2b265");
    borderGrad.addColorStop(0.28, "#f7d694");
    borderGrad.addColorStop(0.5, "#d8a04f");
    borderGrad.addColorStop(0.75, "#f7d694");
    borderGrad.addColorStop(1.0, "#dfa858");

    ctx.strokeStyle = borderGrad;
    ctx.lineWidth = 3.6;
    ctx.lineCap = "round";
    ctx.shadowColor = "rgba(255, 200, 112, 0.48)";
    ctx.shadowBlur = 18;

    ctx.beginPath();
    // Start right of top label gap -> top-right corner -> right edge -> bottom-right -> bottom -> bottom-left -> left -> top-left -> left of gap
    ctx.moveTo(centerX + topGapHalf, pillY);
    ctx.lineTo(pillX + pillW - pillR, pillY);
    ctx.arcTo(pillX + pillW, pillY, pillX + pillW, pillY + pillR, pillR);
    ctx.lineTo(pillX + pillW, pillY + pillH - pillR);
    ctx.arcTo(
      pillX + pillW,
      pillY + pillH,
      pillX + pillW - pillR,
      pillY + pillH,
      pillR
    );
    ctx.lineTo(pillX + pillR, pillY + pillH);
    ctx.arcTo(pillX, pillY + pillH, pillX, pillY + pillH - pillR, pillR);
    ctx.lineTo(pillX, pillY + pillR);
    ctx.arcTo(pillX, pillY, pillX + pillR, pillY, pillR);
    ctx.lineTo(centerX - topGapHalf, pillY);
    ctx.stroke();
    ctx.restore();

    // Top inline label: "TOTAL PRIZE POOL" breaking seamlessly across top pill border
    ctx.save();
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = '600 30px "Montserrat", "Space Grotesk", sans-serif';
    ctx.fillStyle = "#f2d6a0";
    ctx.shadowColor = "rgba(0, 0, 0, 0.65)";
    ctx.shadowBlur = 10;
    drawTrackedCenter("TOTAL PRIZE POOL", centerX, pillY, 4.6);
    ctx.restore();

    // Hero Centerpiece Amount: "₹1,30,000+"
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.font = '700 96px "Montserrat", "Inter", "Segoe UI", sans-serif';
    ctx.fillStyle = makeGoldTextGrad(pillY + 42, pillY + 138, true);
    ctx.shadowColor = "rgba(255, 204, 114, 0.36)";
    ctx.shadowBlur = 22;
    ctx.fillText("₹1,30,000+", centerX, pillY + 126);
    ctx.restore();

    tex.needsUpdate = true;
  };

  const loadLogo = (src, assign) => {
    if (!src) return;
    const cached = getCachedImage(src);
    if (cached && cached.complete && cached.naturalWidth > 0) {
      assign(cached);
    } else {
      loadImageCached(src, (img) => {
        assign(img);
        paint();
      });
    }
  };

  loadLogo(collegeLogoSrc, (img) => {
    loadedCollegeLogo = img;
  });
  loadLogo(navonmeshLogoSrc, (img) => {
    loadedNavonmeshLogo = img;
  });

  paint();
  repaintWhenFontsReady(paint);
  return tex;
}

/**
 * Room 1 Back-Right Corner: Luminous Warm Amber-Gold Backlight Wall Halo behind the 2 Rotating Brass Gears
 * Peaks right around the gear rim & teeth and feathers smoothly onto the dark matte espresso wall.
 */
export function createGearBacklightHaloTexture() {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const cx = size / 2;
  const cy = size / 2;

  ctx.clearRect(0, 0, size, size);

  // Broad warm golden-amber outer wall bloom peaking near the gear rim & teeth
  const outer = ctx.createRadialGradient(cx, cy, size * 0.14, cx, cy, size * 0.5);
  outer.addColorStop(0.0, "rgba(255, 206, 118, 0.28)");
  outer.addColorStop(0.42, "rgba(255, 224, 152, 0.88)");
  outer.addColorStop(0.58, "rgba(255, 192, 92, 0.92)");
  outer.addColorStop(0.72, "rgba(232, 134, 38, 0.44)");
  outer.addColorStop(0.86, "rgba(182, 86, 18, 0.14)");
  outer.addColorStop(1.0, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = outer;
  ctx.fillRect(0, 0, size, size);

  // Crisp bright warm rim ring right behind the gear perimeter & inner hub
  const rim = ctx.createRadialGradient(cx, cy, size * 0.28, cx, cy, size * 0.39);
  rim.addColorStop(0.0, "rgba(255, 232, 170, 0.0)");
  rim.addColorStop(0.48, "rgba(255, 240, 194, 0.65)");
  rim.addColorStop(0.72, "rgba(255, 206, 118, 0.35)");
  rim.addColorStop(1.0, "rgba(255, 172, 68, 0.0)");
  ctx.fillStyle = rim;
  ctx.fillRect(0, 0, size, size);

  return finalizeCanvasTexture(canvas);
}

/**
 * Room 1 Trophy Corner: Ornate Deep-Mahogany Crest Shield Texture
 * Features rich lacquered mahogany wood grain, golden scroll banner, central engraved medallion,
 * and symmetrical perimeter miniature brass shield plaques (matching the reference display).
 */
export function createTrophyShieldTexture() {
  const w = 512;
  const h = 640;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  // Deep lacquered mahogany wood base with warm specular studio vignette
  const bg = ctx.createRadialGradient(w * 0.45, h * 0.36, 20, w * 0.5, h * 0.5, w * 0.72);
  bg.addColorStop(0.0, "#6d261a");
  bg.addColorStop(0.45, "#4c1710");
  bg.addColorStop(0.85, "#320d08");
  bg.addColorStop(1.0, "#1f0704");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle vertical mahogany grain streaks
  for (let i = 0; i < 120; i++) {
    const gx = (i / 120) * w;
    ctx.strokeStyle = i % 2 === 0 ? "rgba(180, 92, 58, 0.06)" : "rgba(12, 2, 0, 0.14)";
    ctx.lineWidth = 2 + (i % 3);
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx + Math.sin(i * 0.7) * 8, h);
    ctx.stroke();
  }

  // Helper: draw miniature polished brass shield plaque
  const drawMiniShield = (mx, my, mw, mh) => {
    ctx.save();
    ctx.translate(mx, my);
    ctx.beginPath();
    ctx.moveTo(-mw / 2, -mh * 0.48);
    ctx.lineTo(mw / 2, -mh * 0.48);
    ctx.lineTo(mw / 2, mh * 0.08);
    ctx.quadraticCurveTo(mw / 2, mh * 0.42, 0, mh * 0.54);
    ctx.quadraticCurveTo(-mw / 2, mh * 0.42, -mw / 2, mh * 0.08);
    ctx.closePath();
    const g = ctx.createLinearGradient(-mw / 2, -mh / 2, mw / 2, mh / 2);
    g.addColorStop(0.0, "#f9e3a8");
    g.addColorStop(0.45, "#d8a852");
    g.addColorStop(1.0, "#8f621f");
    ctx.fillStyle = g;
    ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 3;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "#fff1c6";
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  };

  // Top curved golden scroll ribbon banner
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(w * 0.25, h * 0.19);
  ctx.quadraticCurveTo(w * 0.5, h * 0.125, w * 0.75, h * 0.19);
  ctx.lineTo(w * 0.72, h * 0.26);
  ctx.quadraticCurveTo(w * 0.5, h * 0.198, w * 0.28, h * 0.26);
  ctx.closePath();
  const scrollGrad = ctx.createLinearGradient(w * 0.25, h * 0.14, w * 0.75, h * 0.26);
  scrollGrad.addColorStop(0.0, "#c8953d");
  scrollGrad.addColorStop(0.5, "#fae4a8");
  scrollGrad.addColorStop(1.0, "#b8822e");
  ctx.fillStyle = scrollGrad;
  ctx.shadowColor = "rgba(0, 0, 0, 0.5)";
  ctx.shadowBlur = 8;
  ctx.fill();
  ctx.strokeStyle = "#fff2cb";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  // Central ornate circular golden emblem medallion + wreath ring
  const medX = w * 0.5;
  const medY = h * 0.45;
  const medR = 72;
  ctx.save();
  const ringGrad = ctx.createRadialGradient(medX - 18, medY - 18, 8, medX, medY, medR + 12);
  ringGrad.addColorStop(0.0, "#fff2c2");
  ringGrad.addColorStop(0.55, "#d8a64c");
  ringGrad.addColorStop(1.0, "#7c5218");
  ctx.fillStyle = ringGrad;
  ctx.shadowColor = "rgba(0, 0, 0, 0.65)";
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.arc(medX, medY, medR + 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  // Inner dark bronze medallion face + gold crest motif
  ctx.fillStyle = "#2b190d";
  ctx.beginPath();
  ctx.arc(medX, medY, medR - 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#f4d382";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Stylized golden inner trophy/star icon inside medallion
  ctx.fillStyle = "#f9e09b";
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 34 : 15;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = medX + Math.cos(a) * r;
    const py = medY + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Symmetrical perimeter miniature golden winner shields (left column, right column, bottom trio)
  const miniCoords = [
    [0.21, 0.34],
    [0.22, 0.50],
    [0.26, 0.65],
    [0.79, 0.34],
    [0.78, 0.50],
    [0.74, 0.65],
    [0.37, 0.77],
    [0.50, 0.82],
    [0.63, 0.77],
  ];
  miniCoords.forEach(([ux, uy]) => drawMiniShield(w * ux, h * uy, 44, 52));

  return finalizeCanvasTexture(canvas);
}

/**
 * Room 1 Trophy Corner: High-DPI Engraved Glass & Black-Gold Award Plaque Textures
 * Variants:
 *  - "excellence": Angled smoked-black/gold plaque ("Excellence / in Competitions" + 5-point gold star)
 *  - "learn": Framed matte-black & gold border plaque (Graduation cap + laurel wreath + "Learn / Compete / Excel")
 *  - "laurel_disc": Circular etched translucent clear-glass disc with graduation cap & laurel wreath
 *  - "top_acrylic": Slim angled smoked glass trophy award with laurel wreath & subtle honor lines
 */
export function createTrophyAwardPlaqueTexture(variant = "excellence") {
  const isDisc = variant === "laurel_disc";
  const w = 512;
  const h = isDisc ? 512 : 640;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const tex = finalizeCanvasTexture(canvas);

  const drawGoldStar = (cx, cy, outerR, innerR) => {
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    const g = ctx.createLinearGradient(cx - outerR, cy - outerR, cx + outerR, cy + outerR);
    g.addColorStop(0.0, "#fff4c8");
    g.addColorStop(0.45, "#e6b858");
    g.addColorStop(1.0, "#9b6b1f");
    ctx.fillStyle = g;
    ctx.shadowColor = "rgba(255, 200, 96, 0.45)";
    ctx.shadowBlur = 14;
    ctx.fill();
    ctx.restore();
  };

  const drawLaurelGradEmblem = (cx, cy, radius, strokeColor = "#e8be66") => {
    ctx.save();
    ctx.strokeStyle = strokeColor;
    ctx.fillStyle = strokeColor;

    // Left & right curved laurel branches with paired leaves
    [-1, 1].forEach((side) => {
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.arc(
        cx,
        cy,
        radius,
        side < 0 ? Math.PI * 0.62 : Math.PI * 0.38,
        side < 0 ? Math.PI * 1.28 : -Math.PI * 0.28,
        side > 0
      );
      ctx.stroke();

      for (let i = 0; i < 7; i++) {
        const t = i / 6;
        const angle =
          side < 0
            ? Math.PI * (0.68 + t * 0.54)
            : Math.PI * (0.32 - t * 0.54);
        const lx = cx + Math.cos(angle) * radius;
        const ly = cy + Math.sin(angle) * radius;
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(angle + (side < 0 ? 0.45 : -0.45));
        ctx.beginPath();
        ctx.ellipse(0, -10, 5.5, 13, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    });

    // Stylized Mortarboard (Graduation Cap) centered inside wreath
    const capY = cy - 6;
    ctx.beginPath();
    ctx.moveTo(cx, capY - 26);
    ctx.lineTo(cx + 46, capY - 6);
    ctx.lineTo(cx, capY + 14);
    ctx.lineTo(cx - 46, capY - 6);
    ctx.closePath();
    ctx.fill();

    // Cap crown band
    ctx.beginPath();
    ctx.moveTo(cx - 26, capY + 6);
    ctx.lineTo(cx - 26, capY + 24);
    ctx.quadraticCurveTo(cx, capY + 34, cx + 26, capY + 24);
    ctx.lineTo(cx + 26, capY + 6);
    ctx.quadraticCurveTo(cx, capY + 18, cx - 26, capY + 6);
    ctx.closePath();
    ctx.fill();

    // Tassel drop
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(cx + 38, capY - 3);
    ctx.lineTo(cx + 38, capY + 24);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 38, capY + 26, 4.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  };

  const paint = () => {
    ctx.clearRect(0, 0, w, h);

    if (variant === "laurel_disc") {
      const cx = w / 2;
      const cy = h / 2;
      const r = w * 0.47;

      // Translucent etched circular crystal-glass body
      const glassGrad = ctx.createLinearGradient(0, 0, w, h);
      glassGrad.addColorStop(0.0, "rgba(255, 240, 210, 0.24)");
      glassGrad.addColorStop(0.45, "rgba(180, 155, 120, 0.10)");
      glassGrad.addColorStop(1.0, "rgba(255, 224, 172, 0.22)");
      ctx.fillStyle = glassGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      // Diagonal glass specular reflection streak
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();
      const sheen = ctx.createLinearGradient(w * 0.1, 0, w * 0.65, h * 0.55);
      sheen.addColorStop(0.0, "rgba(255, 250, 238, 0.0)");
      sheen.addColorStop(0.45, "rgba(255, 248, 232, 0.16)");
      sheen.addColorStop(0.65, "rgba(255, 248, 232, 0.0)");
      ctx.fillStyle = sheen;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();

      // Crisp frosted crystal outer bevel & inner ring
      ctx.strokeStyle = "rgba(255, 236, 198, 0.72)";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(cx, cy, r - 3, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(232, 194, 128, 0.36)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, r - 18, 0, Math.PI * 2);
      ctx.stroke();

      drawLaurelGradEmblem(cx, cy + 8, 124, "rgba(248, 218, 154, 0.92)");
    } else if (variant === "learn") {
      // Matte velvet-black plaque face with crisp golden double frame
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0.0, "#191512");
      bg.addColorStop(0.5, "#110e0c");
      bg.addColorStop(1.0, "#0b0907");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Subtle warm glass highlight across upper-left corner
      const sheen = ctx.createLinearGradient(0, 0, w * 0.7, h * 0.45);
      sheen.addColorStop(0.0, "rgba(255, 232, 186, 0.10)");
      sheen.addColorStop(1.0, "rgba(255, 232, 186, 0.0)");
      ctx.fillStyle = sheen;
      ctx.fillRect(0, 0, w, h);

      // Crisp champagne-gold architectural inset border
      ctx.strokeStyle = "#d9a94e";
      ctx.lineWidth = 7;
      ctx.strokeRect(26, 26, w - 52, h - 52);
      ctx.strokeStyle = "rgba(246, 218, 152, 0.42)";
      ctx.lineWidth = 2;
      ctx.strokeRect(38, 38, w - 76, h - 76);

      // Top graduation cap + laurel wreath emblem
      drawLaurelGradEmblem(w / 2, h * 0.30, 88, "#ebd082");

      // Stacked warm gold typography: "Learn / Compete / Excel"
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#f2cd78";
      ctx.shadowColor = "rgba(255, 198, 92, 0.28)";
      ctx.shadowBlur = 8;
      ctx.font = '600 54px "Space Grotesk", "Inter", sans-serif';
      ctx.fillText("Learn", w / 2, h * 0.60);
      ctx.fillText("Compete", w / 2, h * 0.72);
      ctx.fillText("Excel", w / 2, h * 0.84);
      ctx.shadowBlur = 0;
    } else if (variant === "top_acrylic") {
      // Sleek tall smoked-glass acrylic honor award for top shelf (slanted top edge matches 3D silhouette)
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0.0, "rgba(38, 30, 22, 0.86)");
      bg.addColorStop(0.5, "rgba(18, 14, 10, 0.90)");
      bg.addColorStop(1.0, "rgba(32, 24, 16, 0.88)");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(246, 212, 148, 0.70)";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(18, h - 18);
      ctx.lineTo(w - 18, h - 18);
      ctx.lineTo(w - 18, 24);
      ctx.lineTo(18, h * 0.20 + 24);
      ctx.closePath();
      ctx.stroke();

      drawLaurelGradEmblem(w / 2, h * 0.45, 86, "#f0cb78");

      // Fine engraved golden honor lines below wreath
      ctx.fillStyle = "rgba(242, 206, 134, 0.82)";
      ctx.fillRect(w * 0.24, h * 0.68, w * 0.52, 8);
      ctx.fillStyle = "rgba(232, 192, 118, 0.58)";
      ctx.fillRect(w * 0.30, h * 0.74, w * 0.40, 5);
      ctx.fillRect(w * 0.34, h * 0.79, w * 0.32, 4);
    } else {
      // "excellence" — Angled smoked-black/gold acrylic plaque ("Excellence / in Competitions" + gold star)
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0.0, "#241d17");
      bg.addColorStop(0.45, "#120e0b");
      bg.addColorStop(1.0, "#0b0806");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Sleek diagonal glass light reflection across top edge
      const sheen = ctx.createLinearGradient(0, 0, w, h * 0.55);
      sheen.addColorStop(0.0, "rgba(255, 236, 198, 0.16)");
      sheen.addColorStop(0.45, "rgba(255, 224, 168, 0.04)");
      sheen.addColorStop(1.0, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = sheen;
      ctx.fillRect(0, 0, w, h);

      // Crisp golden inset border following the slanted acrylic crown silhouette
      ctx.strokeStyle = "rgba(238, 194, 114, 0.66)";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(18, h - 18);
      ctx.lineTo(w - 18, h - 18);
      ctx.lineTo(w - 18, 24);
      ctx.lineTo(18, h * 0.20 + 24);
      ctx.closePath();
      ctx.stroke();

      // Raised golden 5-point star emblem in upper-center
      drawGoldStar(w / 2, h * 0.38, 72, 29);

      // Crisp warm-gold typography: "Excellence / in Competitions"
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#f2ce7c";
      ctx.shadowColor = "rgba(255, 198, 92, 0.28)";
      ctx.shadowBlur = 8;
      ctx.font = '600 50px "Space Grotesk", "Inter", sans-serif';
      ctx.fillText("Excellence", w / 2, h * 0.62);
      ctx.font = '500 40px "Space Grotesk", "Inter", sans-serif';
      ctx.fillStyle = "#e8be6c";
      ctx.fillText("in Competitions", w / 2, h * 0.72);
      ctx.shadowBlur = 0;

      // Subtle gold accent underline
      ctx.fillStyle = "rgba(235, 190, 104, 0.65)";
      ctx.fillRect(w * 0.32, h * 0.80, w * 0.36, 3);
    }

    tex.needsUpdate = true;
  };

  paint();
  repaintWhenFontsReady(paint);
  return tex;
}

// ============================================================================
// ROOM 2 TEXTURES — DARK GRID FLOOR, CHAPTER 2 INTRO WALL, RIGHT-WALL POSTERS
// ============================================================================

/**
 * Mirror-Polished Dark Obsidian Marble Slab Texture for Room 2
 * Designed to layer over a real-time Three.js Reflector so posters, golden baseboard
 * LED cove strips, spotlights, and murals reflect realistically across dark veined marble!
 */
export function createObsidianMarbleFloorTexture() {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  // Deep obsidian-charcoal base
  ctx.fillStyle = "#08080a";
  ctx.fillRect(0, 0, size, size);

  // Subtle smoky slate-charcoal mineral clouding
  for (let i = 0; i < 36; i++) {
    const cx = hash2D(i, 17, 3) * size;
    const cy = hash2D(i, 53, 9) * size;
    const rad = 110 + hash2D(i, 91, 5) * 190;
    const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
    const warm = i % 3 === 0;
    g.addColorStop(0, warm ? "rgba(42, 32, 24, 0.24)" : "rgba(32, 35, 42, 0.22)");
    g.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }

  // Organic delicate marble veins (subtle smoky grey-gold & slate filaments)
  ctx.save();
  for (let v = 0; v < 26; v++) {
    let vx = hash2D(v, 3, 19) * size;
    let vy = hash2D(v, 7, 23) * size;
    const isGoldVein = v % 5 === 0;
    ctx.strokeStyle = isGoldVein
      ? "rgba(186, 138, 82, 0.11)"
      : "rgba(145, 152, 165, 0.09)";
    ctx.lineWidth = 0.8 + hash2D(v, 11, 29) * 1.6;
    ctx.beginPath();
    ctx.moveTo(vx, vy);
    for (let s = 0; s < 14; s++) {
      vx += (hash2D(v, s, 41) - 0.35) * 95;
      vy += (hash2D(v, s, 59) - 0.5) * 70;
      ctx.lineTo(vx, vy);
    }
    ctx.stroke();
  }
  ctx.restore();

  // Large-format architectural marble slab seams (2x2 slabs per tile)
  const slabs = 2;
  const step = size / slabs;
  ctx.strokeStyle = "rgba(0, 0, 0, 0.82)";
  ctx.lineWidth = 3;
  for (let i = 0; i <= slabs; i++) {
    const p = i * step;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(255, 220, 170, 0.05)";
  ctx.lineWidth = 1;
  for (let i = 0; i < slabs; i++) {
    const p = i * step + 2.5;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  return finalizeCanvasTexture(canvas, 7, 2.6);
}

export function createDarkGridFloorTexture() {
  return createObsidianMarbleFloorTexture();
}

/**
 * Minimalist Matte-Black Architectural Gallery Wall Texture for Room 2
 * Matches the ultra-clean sleek obsidian exhibition gallery in the reference images:
 * deep velvet matte black with subtle micro-plaster texture and a gentle warm amber
 * upward bounce-graze right along the golden baseboard LED cove strip.
 */
export function createRoom2GalleryWallTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  const baseGrad = ctx.createLinearGradient(0, 0, 0, 1024);
  baseGrad.addColorStop(0.0, "#070708");
  baseGrad.addColorStop(0.15, "#0b0a0a");
  baseGrad.addColorStop(0.82, "#0b0a0a");
  baseGrad.addColorStop(0.93, "#1b120b");
  baseGrad.addColorStop(0.985, "#422712");
  baseGrad.addColorStop(1.0, "#8c5320");
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle ultra-fine matte architectural plaster grain so spotlights render velvety smooth
  for (let i = 0; i < 4800; i++) {
    const gx = (i * 173) % 1024;
    const gy = (i * 317 + Math.floor(i / 11) * 29) % 1024;
    ctx.fillStyle = i % 2 === 0 ? "rgba(255, 220, 180, 0.015)" : "rgba(0, 0, 0, 0.04)";
    ctx.fillRect(gx, gy, 2, 2);
  }

  return finalizeCanvasTexture(canvas, 6, 1);
}

/**
 * Soft incandescent warm amber-orange point bloom texture
 */
export function createBulbGlowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  grad.addColorStop(0.0, "rgba(255, 248, 224, 1.0)");
  grad.addColorStop(0.18, "rgba(255, 198, 108, 0.92)");
  grad.addColorStop(0.42, "rgba(255, 128, 36, 0.45)");
  grad.addColorStop(0.72, "rgba(210, 82, 14, 0.12)");
  grad.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  return finalizeCanvasTexture(canvas);
}

/**
 * Signature Architectural Museum Wall-Wash Downlight Scallop Texture
 * Creates the iconic warm golden bell-shaped wall glow directly beneath each black
 * ceiling track spotlight right above the top champagne-gold frame edge!
 */
export function createWarmSpotlightBeamTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  const w = 512;
  const h = 1024;

  // 1. Parabolic architectural wall-wash scallop glow fanning smoothly from ceiling track
  for (let y = 0; y < h; y += 2) {
    const v = y / h;
    const halfSpread = 22 + Math.pow(v, 0.72) * 232;
    const topFade = Math.min(1, v / 0.045);
    const verticalDecay = Math.pow(Math.max(0, 1 - v), 1.65);
    const intensity = topFade * verticalDecay;
    if (intensity <= 0.002) continue;

    const grad = ctx.createLinearGradient(w / 2 - halfSpread, y, w / 2 + halfSpread, y);
    grad.addColorStop(0.0, "rgba(255, 160, 62, 0)");
    grad.addColorStop(0.24, `rgba(255, 175, 82, ${(intensity * 0.18).toFixed(4)})`);
    grad.addColorStop(0.42, `rgba(255, 214, 142, ${(intensity * 0.44).toFixed(4)})`);
    grad.addColorStop(0.5, `rgba(255, 240, 198, ${(intensity * 0.62).toFixed(4)})`);
    grad.addColorStop(0.58, `rgba(255, 214, 142, ${(intensity * 0.44).toFixed(4)})`);
    grad.addColorStop(0.76, `rgba(255, 175, 82, ${(intensity * 0.18).toFixed(4)})`);
    grad.addColorStop(1.0, "rgba(255, 160, 62, 0)");

    ctx.fillStyle = grad;
    ctx.fillRect(0, y, w, 2.5);
  }

  // 2. Concentrated warm tungsten scallop peak right below the track spotlight fixture
  const scallop = ctx.createRadialGradient(w / 2, 120, 8, w / 2, 165, 210);
  scallop.addColorStop(0.0, "rgba(255, 242, 206, 0.85)");
  scallop.addColorStop(0.32, "rgba(255, 196, 114, 0.48)");
  scallop.addColorStop(0.68, "rgba(232, 142, 54, 0.14)");
  scallop.addColorStop(1.0, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = scallop;
  ctx.fillRect(0, 0, w, 460);

  return finalizeCanvasTexture(canvas);
}

/**
 * Soft warm golden ambient halo resting gently around the focused artwork frame
 */
export function createWarmWallPoolTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createRadialGradient(256, 195, 14, 256, 240, 248);
  grad.addColorStop(0.0, "rgba(255, 224, 168, 0.46)");
  grad.addColorStop(0.34, "rgba(245, 172, 86, 0.24)");
  grad.addColorStop(0.68, "rgba(198, 114, 38, 0.08)");
  grad.addColorStop(1.0, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  return finalizeCanvasTexture(canvas);
}

/**
 * Seamless Luxury Matte-Black "CHAPTER 02 / THE GRAND CONFLUENCE OF INNOVATION" Gallery Intro Wall
 * Includes official Navonmesh logo prominently above CHAPTER 02.
 */
export function createChapter2IntroTexture(logoSrc = null) {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  const tex = finalizeCanvasTexture(canvas);

  let loadedLogo = null;

  const paint = () => {
    const w = canvas.width;
    const h = canvas.height;

    // Seamless matte-black gallery background with warm golden LED floor-edge bounce
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0.0, "#080809");
    bg.addColorStop(0.84, "#0b0a0a");
    bg.addColorStop(0.95, "#23160c");
    bg.addColorStop(1.0, "#5c3718");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Warm museum overhead downlight scallops washing above logo & headline
    const spot1 = ctx.createRadialGradient(w * 0.48, h * 0.14, 15, w * 0.48, h * 0.24, w * 0.34);
    spot1.addColorStop(0.0, "rgba(255, 212, 152, 0.24)");
    spot1.addColorStop(0.45, "rgba(232, 152, 74, 0.08)");
    spot1.addColorStop(1.0, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = spot1;
    ctx.fillRect(0, 0, w, h);

    const spot2 = ctx.createRadialGradient(w * 0.2, h * 0.12, 10, w * 0.2, h * 0.22, w * 0.24);
    spot2.addColorStop(0.0, "rgba(255, 206, 140, 0.24)");
    spot2.addColorStop(0.5, "rgba(225, 140, 62, 0.07)");
    spot2.addColorStop(1.0, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = spot2;
    ctx.fillRect(0, 0, w, h);

    const lx = w * 0.11;

    // Official Navonmesh logo prominently above CHAPTER 02
    if (loadedLogo) {
      const logoH = 172;
      const ratio = loadedLogo.width / Math.max(1, loadedLogo.height);
      const logoW = logoH * ratio;
      const logoX = lx - 14;
      const logoY = 48;

      ctx.save();
      ctx.shadowColor = "rgba(255, 206, 138, 0.28)";
      ctx.shadowBlur = 18;
      ctx.drawImage(loadedLogo, logoX, logoY, logoW, logoH);
      ctx.restore();
    }

    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";

    // "CHAPTER 02" eyebrow + refined thin horizontal golden hairline rule
    ctx.font = '700 32px "Space Grotesk", "JetBrains Mono", sans-serif';
    ctx.fillStyle = "#d99d5e";
    ctx.fillText("CHAPTER 02", lx, h * 0.285);

    const lineGrad = ctx.createLinearGradient(lx + 265, 0, lx + 920, 0);
    lineGrad.addColorStop(0.0, "rgba(222, 166, 98, 0.72)");
    lineGrad.addColorStop(1.0, "rgba(222, 166, 98, 0.0)");
    ctx.strokeStyle = lineGrad;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(lx + 265, h * 0.275);
    ctx.lineTo(lx + 920, h * 0.275);
    ctx.stroke();

    // Clean sleek geometric white headline
    ctx.font = '700 80px "Space Grotesk", "Orbitron", sans-serif';
    ctx.fillStyle = "#f7f5f2";
    ctx.fillText("THE GRAND CONFLUENCE", lx, h * 0.39);
    ctx.fillText("OF INNOVATION", lx, h * 0.48);

    // Refined editorial copy
    ctx.font = '400 29px "Space Grotesk", "Inter", sans-serif';
    ctx.fillStyle = "rgba(222, 216, 210, 0.86)";
    drawWrappedText(
      ctx,
      "Experience an extraordinary convergence of technological brilliance through six distinguished platforms — SRIJAN, ANKUR, UDBHAV, VAYUVEGA, exclusive student pitching and premier technical workshops. From intensive 24-hour innovation challenges to national-level competitions and intellectual discourse, NAVONMESH celebrates the pioneers shaping tomorrow.",
      lx,
      h * 0.57,
      1440,
      44
    );

    // Signature thin warm-gold accent bar underneath paragraph
    ctx.fillStyle = "#d8964a";
    ctx.fillRect(lx, h * 0.815, 210, 4);

    // Closing signature tagline
    ctx.font = 'italic 600 33px "Lora", Georgia, serif';
    ctx.fillStyle = "#f2c48d";
    ctx.fillText(
      "Six Experiences. One National Platform. Infinite Possibilities.",
      lx,
      h * 0.885
    );

    tex.needsUpdate = true;
  };

  if (logoSrc) {
    const cached = getCachedImage(logoSrc);
    if (cached && cached.complete && cached.naturalWidth > 0) {
      loadedLogo = cached;
      paint();
    } else {
      paint();
      loadImageCached(logoSrc, (img) => {
        loadedLogo = img;
        paint();
      });
    }
  } else {
    paint();
  }
  repaintWhenFontsReady(paint);
  return tex;
}

/**
 * Crisp Luxury Gallery Label beneath each thin champagne-gold framed exhibit
 * Renders clean white main title + subtle warm champagne-gold subtitle line.
 */
export function createPosterLabelTexture(title, subtitle = "") {
  const canvas = document.createElement("canvas");
  canvas.width = 1600;
  canvas.height = 300;
  const ctx = canvas.getContext("2d");
  const tex = finalizeCanvasTexture(canvas);

  const paint = () => {
    ctx.clearRect(0, 0, 1600, 300);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Main title in refined clean museum typography, auto-fitted to avoid horizontal clipping
    let titleSize = 112;
    while (titleSize > 64) {
      ctx.font = `700 ${titleSize}px "Space Grotesk", "Orbitron", sans-serif`;
      if (ctx.measureText(title).width <= 1480) break;
      titleSize -= 2;
    }
    ctx.font = `700 ${titleSize}px "Space Grotesk", "Orbitron", sans-serif`;
    ctx.fillStyle = "#f8f5f0";
    ctx.shadowColor = "rgba(255, 198, 128, 0.38)";
    ctx.shadowBlur = 14;
    ctx.fillText(title, 800, subtitle ? 94 : 150);
    ctx.shadowBlur = 0;

    if (subtitle) {
      let subSize = 56;
      while (subSize > 36) {
        ctx.font = `600 ${subSize}px "JetBrains Mono", "Space Grotesk", monospace`;
        if (ctx.measureText(subtitle).width <= 1500) break;
        subSize -= 2;
      }
      ctx.font = `600 ${subSize}px "JetBrains Mono", "Space Grotesk", monospace`;
      ctx.fillStyle = "rgba(236, 186, 122, 0.96)";
      ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
      ctx.shadowBlur = 6;
      ctx.fillText(subtitle, 800, 200);
      ctx.shadowBlur = 0;
    }

    tex.needsUpdate = true;
  };

  paint();
  repaintWhenFontsReady(paint);
  return tex;
}

/**
 * Bespoke high-resolution editorial poster illustrations for the 5 Right-Wall Summits
 * matching frames 00:44 - 00:48 of refrence_video_01.mp4
 */
export function createEditorialSummitPoster(variant) {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  const w = 768;
  const h = 1024;

  if (variant === "econclave" || variant === "vision360") {
    // Photographic low-key monochrome chiaroscuro keynote speaker portrait (no hard vector outline!)
    const base = ctx.createRadialGradient(w * 0.5, h * 0.36, 30, w * 0.5, h * 0.5, h * 0.65);
    base.addColorStop(0.0, "#24262b");
    base.addColorStop(0.35, "#0d0e11");
    base.addColorStop(1.0, "#020203");
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);

    // Soft atmospheric overhead studio backlight cone
    const cone = ctx.createLinearGradient(w * 0.5, 0, w * 0.5, h * 0.9);
    cone.addColorStop(0.0, "rgba(255, 255, 255, 0.24)");
    cone.addColorStop(0.45, "rgba(210, 220, 235, 0.08)");
    cone.addColorStop(1.0, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = cone;
    ctx.beginPath();
    ctx.moveTo(w * 0.34, 0);
    ctx.lineTo(w * 0.66, 0);
    ctx.lineTo(w * 0.95, h);
    ctx.lineTo(w * 0.05, h);
    ctx.closePath();
    ctx.fill();

    // Soft bright key backlight halo directly behind head & shoulders
    const rimHalo = ctx.createRadialGradient(
      variant === "econclave" ? w * 0.56 : w * 0.44,
      h * 0.34,
      16,
      variant === "econclave" ? w * 0.54 : w * 0.46,
      h * 0.38,
      260
    );
    rimHalo.addColorStop(0.0, "rgba(255, 255, 255, 0.52)");
    rimHalo.addColorStop(0.38, "rgba(205, 210, 220, 0.16)");
    rimHalo.addColorStop(1.0, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = rimHalo;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    if (variant === "vision360") {
      ctx.translate(w, 0);
      ctx.scale(-1, 1);
    }

    // Soft blurred outer photographic rim light (painted underneath silhouette)
    ctx.save();
    ctx.filter = "blur(6px)";
    ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
    ctx.beginPath();
    ctx.ellipse(w * 0.505, h * 0.33, 74, 92, -0.04, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(w * 0.16, h);
    ctx.quadraticCurveTo(w * 0.2, h * 0.56, w * 0.38, h * 0.47);
    ctx.lineTo(w * 0.65, h * 0.465);
    ctx.quadraticCurveTo(w * 0.83, h * 0.55, w * 0.87, h);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Deep pitch-black velvet silhouette shifted 5px left so ONLY the natural right rim catches light!
    const silGrad = ctx.createLinearGradient(w * 0.25, h * 0.3, w * 0.72, h * 0.85);
    silGrad.addColorStop(0.0, "#070709");
    silGrad.addColorStop(0.7, "#0c0d10");
    silGrad.addColorStop(1.0, "#040405");
    ctx.fillStyle = silGrad;

    // Head
    ctx.beginPath();
    ctx.ellipse(w * 0.49, h * 0.332, 72, 90, -0.04, 0, Math.PI * 2);
    ctx.fill();

    // Neck & tailored blazer silhouette
    ctx.beginPath();
    ctx.moveTo(w * 0.14, h);
    ctx.quadraticCurveTo(w * 0.19, h * 0.57, w * 0.37, h * 0.475);
    ctx.lineTo(w * 0.44, h * 0.42);
    ctx.lineTo(w * 0.54, h * 0.42);
    ctx.lineTo(w * 0.63, h * 0.472);
    ctx.quadraticCurveTo(w * 0.81, h * 0.555, w * 0.85, h);
    ctx.closePath();
    ctx.fill();

    // Subtle facial profile specular highlight on lit side
    const cheekSpec = ctx.createRadialGradient(w * 0.545, h * 0.33, 2, w * 0.545, h * 0.33, 48);
    cheekSpec.addColorStop(0.0, "rgba(255, 255, 255, 0.22)");
    cheekSpec.addColorStop(1.0, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = cheekSpec;
    ctx.beginPath();
    ctx.ellipse(w * 0.49, h * 0.332, 72, 90, -0.04, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Subtle analog photographic film grain
    for (let i = 0; i < 2400; i++) {
      const gx = (i * 199) % w;
      const gy = (i * 353) % h;
      ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.05)";
      ctx.fillRect(gx, gy, 2, 2);
    }
  } else if (variant === "sustainability") {
    // Wind turbines against fiery golden-orange sunset (00:45)
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#1c0d08");
    sky.addColorStop(0.28, "#6e290d");
    sky.addColorStop(0.54, "#d46218");
    sky.addColorStop(0.72, "#ffae38");
    sky.addColorStop(0.84, "#2c1308");
    sky.addColorStop(1, "#0d0604");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Radiant setting sun on horizon
    const sun = ctx.createRadialGradient(w * 0.52, h * 0.68, 12, w * 0.52, h * 0.68, 250);
    sun.addColorStop(0, "#fff8d6");
    sun.addColorStop(0.22, "rgba(255, 200, 90, 0.9)");
    sun.addColorStop(0.55, "rgba(240, 110, 28, 0.35)");
    sun.addColorStop(1, "rgba(200, 70, 10, 0)");
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, w, h);

    // Distant horizon clouds
    ctx.fillStyle = "rgba(95, 32, 10, 0.32)";
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.ellipse(w * (0.15 + i * 0.16), h * (0.38 + (i % 3) * 0.08), 160, 24, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Rolling dark silhouette hills
    ctx.fillStyle = "#160a05";
    ctx.beginPath();
    ctx.moveTo(0, h * 0.77);
    ctx.quadraticCurveTo(w * 0.3, h * 0.71, w * 0.62, h * 0.76);
    ctx.quadraticCurveTo(w * 0.85, h * 0.79, w, h * 0.74);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    // Draw 3 realistic silhouetted wind turbines
    const drawTurbine = (tx, ty, scale, rot) => {
      ctx.save();
      ctx.translate(tx, ty);
      ctx.fillStyle = "#0e0603";
      // Tapered mast
      ctx.beginPath();
      ctx.moveTo(-6 * scale, 220 * scale);
      ctx.lineTo(-2.2 * scale, 0);
      ctx.lineTo(2.2 * scale, 0);
      ctx.lineTo(6 * scale, 220 * scale);
      ctx.closePath();
      ctx.fill();

      // Nacelle hub
      ctx.beginPath();
      ctx.arc(0, 0, 7 * scale, 0, Math.PI * 2);
      ctx.fill();

      // 3 aerodynamic rotor blades
      for (let b = 0; b < 3; b++) {
        ctx.save();
        ctx.rotate(rot + (b * Math.PI * 2) / 3);
        ctx.beginPath();
        ctx.moveTo(-3 * scale, 0);
        ctx.quadraticCurveTo(-6 * scale, -58 * scale, -1.2 * scale, -142 * scale);
        ctx.lineTo(1.2 * scale, -142 * scale);
        ctx.quadraticCurveTo(4 * scale, -52 * scale, 3 * scale, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    };

    drawTurbine(w * 0.26, h * 0.52, 0.82, 0.25);
    drawTurbine(w * 0.56, h * 0.45, 1.08, -0.35);
    drawTurbine(w * 0.79, h * 0.56, 0.68, 0.72);
  } else if (variant === "industry4") {
    // Royal-blue articulated industrial robotic arm on dark smart factory floor (00:46)
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#091324");
    bg.addColorStop(0.5, "#102038");
    bg.addColorStop(1, "#070b14");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Industrial rim bokeh glow
    const glow1 = ctx.createRadialGradient(w * 0.3, h * 0.32, 10, w * 0.3, h * 0.32, 320);
    glow1.addColorStop(0, "rgba(56, 152, 255, 0.38)");
    glow1.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, w, h);

    const glow2 = ctx.createRadialGradient(w * 0.78, h * 0.72, 10, w * 0.78, h * 0.72, 260);
    glow2.addColorStop(0, "rgba(255, 145, 50, 0.28)");
    glow2.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, w, h);

    // Factory grid lines
    ctx.strokeStyle = "rgba(110, 180, 255, 0.08)";
    ctx.lineWidth = 1.5;
    for (let y = 0; y < h; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Pedestal base
    ctx.fillStyle = "#1c2838";
    ctx.fillRect(w * 0.24, h * 0.78, w * 0.38, h * 0.22);
    ctx.fillStyle = "#2b6be0";
    ctx.fillRect(w * 0.28, h * 0.73, w * 0.3, h * 0.06);

    // Lower arm segment (royal blue metallic)
    ctx.save();
    ctx.translate(w * 0.43, h * 0.73);
    ctx.rotate(-0.42);
    const armGrad1 = ctx.createLinearGradient(-44, 0, 44, 0);
    armGrad1.addColorStop(0, "#103a8c");
    armGrad1.addColorStop(0.35, "#3a86ff");
    armGrad1.addColorStop(0.7, "#1e56c5");
    armGrad1.addColorStop(1, "#0b2458");
    ctx.fillStyle = armGrad1;
    ctx.beginPath();
    ctx.roundRect(-42, -310, 84, 310, 32);
    ctx.fill();
    ctx.strokeStyle = "rgba(180, 220, 255, 0.45)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Upper forearm segment
    ctx.translate(0, -285);
    ctx.rotate(1.18);
    ctx.fillStyle = armGrad1;
    ctx.beginPath();
    ctx.roundRect(-30, -250, 60, 255, 24);
    ctx.fill();
    ctx.stroke();

    // Wrist & Precision End-Effector Gripper
    ctx.translate(0, -238);
    ctx.fillStyle = "#cfd8e3";
    ctx.beginPath();
    ctx.arc(0, 0, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ff9d3b";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-18, -22);
    ctx.lineTo(-26, -78);
    ctx.moveTo(18, -22);
    ctx.lineTo(26, -78);
    ctx.stroke();
    ctx.restore();

    // Servo Joint Hubs
    [
      [w * 0.43, h * 0.73, 48],
      [w * 0.28, h * 0.48, 38],
    ].forEach(([jx, jy, jr]) => {
      ctx.beginPath();
      ctx.arc(jx, jy, jr, 0, Math.PI * 2);
      ctx.fillStyle = "#162030";
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#80c0ff";
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(jx, jy, jr * 0.45, 0, Math.PI * 2);
      ctx.fillStyle = "#3a86ff";
      ctx.fill();
    });
  } else if (variant === "womenpanel") {
    // Vibrant blue & purple conference spotlight stage with speaker (00:47)
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#0b0820");
    bg.addColorStop(0.5, "#171042");
    bg.addColorStop(1, "#080614");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Crossing stage spotlight cones (electric blue & magenta-violet)
    const cone1 = ctx.createLinearGradient(w * 0.1, 0, w * 0.75, h * 0.9);
    cone1.addColorStop(0, "rgba(70, 150, 255, 0.55)");
    cone1.addColorStop(0.6, "rgba(70, 150, 255, 0.14)");
    cone1.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = cone1;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w * 0.32, 0);
    ctx.lineTo(w * 0.88, h);
    ctx.lineTo(w * 0.28, h);
    ctx.closePath();
    ctx.fill();

    const cone2 = ctx.createLinearGradient(w * 0.9, 0, w * 0.25, h * 0.9);
    cone2.addColorStop(0, "rgba(210, 75, 255, 0.48)");
    cone2.addColorStop(0.6, "rgba(210, 75, 255, 0.12)");
    cone2.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = cone2;
    ctx.beginPath();
    ctx.moveTo(w * 0.68, 0);
    ctx.lineTo(w, 0);
    ctx.lineTo(w * 0.72, h);
    ctx.lineTo(w * 0.12, h);
    ctx.closePath();
    ctx.fill();

    // Stage floor reflection glow
    const floorGlow = ctx.createRadialGradient(w * 0.5, h * 0.88, 20, w * 0.5, h * 0.88, 320);
    floorGlow.addColorStop(0, "rgba(130, 180, 255, 0.35)");
    floorGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = floorGlow;
    ctx.fillRect(0, h * 0.7, w, h * 0.3);

    // Keynote speaker figure standing center stage with microphone
    ctx.save();
    ctx.fillStyle = "#121024";
    ctx.strokeStyle = "rgba(180, 210, 255, 0.82)";
    ctx.lineWidth = 3.2;
    ctx.shadowColor = "rgba(110, 175, 255, 0.8)";
    ctx.shadowBlur = 14;

    // Head & hair silhouette
    ctx.beginPath();
    ctx.ellipse(w * 0.48, h * 0.34, 48, 56, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Draped hair contour
    ctx.beginPath();
    ctx.moveTo(w * 0.42, h * 0.32);
    ctx.quadraticCurveTo(w * 0.36, h * 0.43, w * 0.40, h * 0.50);
    ctx.lineTo(w * 0.56, h * 0.50);
    ctx.quadraticCurveTo(w * 0.60, h * 0.42, w * 0.54, h * 0.32);
    ctx.closePath();
    ctx.fill();

    // Blazer & torso
    ctx.beginPath();
    ctx.moveTo(w * 0.33, h * 0.92);
    ctx.lineTo(w * 0.37, h * 0.49);
    ctx.quadraticCurveTo(w * 0.48, h * 0.44, w * 0.59, h * 0.49);
    ctx.lineTo(w * 0.63, h * 0.92);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Expressive gesturing right arm + mic in left hand
    ctx.beginPath();
    ctx.moveTo(w * 0.58, h * 0.52);
    ctx.lineTo(w * 0.72, h * 0.45);
    ctx.lineTo(w * 0.75, h * 0.48);
    ctx.lineTo(w * 0.60, h * 0.60);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Stage podium edge on right
    ctx.shadowBlur = 0;
    ctx.fillStyle = "rgba(18, 22, 48, 0.9)";
    ctx.fillRect(w * 0.66, h * 0.62, w * 0.2, h * 0.38);
    ctx.strokeStyle = "rgba(120, 175, 255, 0.45)";
    ctx.strokeRect(w * 0.66, h * 0.62, w * 0.2, h * 0.38);
    ctx.restore();
  }

  // Subtle vignette around poster edges
  const vig = ctx.createRadialGradient(w / 2, h / 2, w * 0.32, w / 2, h / 2, h * 0.68);
  vig.addColorStop(0, "rgba(0,0,0,0)");
  vig.addColorStop(1, "rgba(0,0,0,0.42)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);

  return finalizeCanvasTexture(canvas);
}

// ============================================================================
// PORTAL 2 LUXURY ARCHED ENTRANCE TEXTURES (ROOM 2 -> ROOM 3)
// ============================================================================

/**
 * Mirror-Polished Warm Cream / Champagne Marble Floor Texture for Portal 2
 * Layered translucently over a real-time Three.js Reflector so glowing golden arches,
 * vertical LED trim strips, backlit HACKATHON displays, and crimson carpet shimmer cleanly!
 */
export function createCreamMarbleFloorTexture() {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  // Warm polished ivory-champagne marble base
  const base = ctx.createLinearGradient(0, 0, size, size);
  base.addColorStop(0.0, "#dcd1c2");
  base.addColorStop(0.5, "#cfc2b0");
  base.addColorStop(1.0, "#d8ccb9");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  // Soft warm taupe & cream mineral clouding
  for (let i = 0; i < 38; i++) {
    const cx = hash2D(i, 19, 7) * size;
    const cy = hash2D(i, 43, 11) * size;
    const rad = 110 + hash2D(i, 79, 5) * 200;
    const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
    const light = i % 2 === 0;
    g.addColorStop(0, light ? "rgba(255, 248, 236, 0.34)" : "rgba(148, 128, 108, 0.24)");
    g.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }

  // Delicate organic golden-taupe marble veining
  ctx.save();
  for (let v = 0; v < 28; v++) {
    let vx = hash2D(v, 5, 17) * size;
    let vy = hash2D(v, 11, 29) * size;
    ctx.strokeStyle =
      v % 4 === 0 ? "rgba(176, 142, 98, 0.22)" : "rgba(116, 98, 82, 0.16)";
    ctx.lineWidth = 0.9 + hash2D(v, 13, 31) * 1.8;
    ctx.beginPath();
    ctx.moveTo(vx, vy);
    for (let s = 0; s < 14; s++) {
      vx += (hash2D(v, s, 47) - 0.36) * 90;
      vy += (hash2D(v, s, 61) - 0.5) * 68;
      ctx.lineTo(vx, vy);
    }
    ctx.stroke();
  }
  ctx.restore();

  // Large-format luxury polished slab joints (2x2 slabs per repeat)
  const slabs = 2;
  const step = size / slabs;
  ctx.strokeStyle = "rgba(95, 78, 62, 0.32)";
  ctx.lineWidth = 2.5;
  for (let i = 0; i <= slabs; i++) {
    const p = i * step;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  return finalizeCanvasTexture(canvas, 2, 6);
}

/**
 * Rich Plush Royal-Crimson Velvet Ceremonial Carpet Texture
 */
export function createLuxuryCrimsonCarpetTexture() {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  // Deep velvety royal crimson with subtly shaded side edges for plush depth
  const grad = ctx.createLinearGradient(0, 0, size, 0);
  grad.addColorStop(0.0, "#680408");
  grad.addColorStop(0.05, "#a00b11");
  grad.addColorStop(0.5, "#b80e16");
  grad.addColorStop(0.95, "#a00b11");
  grad.addColorStop(1.0, "#680408");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle plush velvet weave grain
  for (let i = 0; i < 6500; i++) {
    const x = (i * 137) % size;
    const y = (i * 251 + Math.floor(i / 13) * 19) % size;
    ctx.fillStyle =
      i % 2 === 0 ? "rgba(255, 110, 95, 0.055)" : "rgba(42, 0, 2, 0.14)";
    ctx.fillRect(x, y, 2, 2);
  }

  return finalizeCanvasTexture(canvas, 1, 7);
}

/**
 * Smooth Warm Taupe-Champagne Venetian Plaster Texture for Portal 2 Barrel Vaults & Piers
 */
export function createTaupePlasterVaultTexture() {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0.0, "#8d7c6b");
  grad.addColorStop(0.5, "#7e6e5e");
  grad.addColorStop(1.0, "#706051");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 3600; i++) {
    const x = (i * 113) % size;
    const y = (i * 227 + Math.floor(i / 9) * 23) % size;
    ctx.fillStyle =
      i % 2 === 0 ? "rgba(255, 240, 220, 0.045)" : "rgba(38, 28, 20, 0.06)";
    ctx.fillRect(x, y, 2, 2);
  }

  return finalizeCanvasTexture(canvas, 3, 2);
}

/**
 * Symmetrical Warm Golden Up-and-Down Architectural Wall Sconce Feathered Light Cone Texture
 */
export function createSconceUpDownGlowTexture() {
  const w = 512;
  const h = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  const drawHalfCone = (dir) => {
    // dir = -1 (upward from center), +1 (downward from center)
    const startY = h / 2 + dir * 24;
    const maxLen = h * 0.45;
    for (let d = 0; d < maxLen; d += 2) {
      const v = d / maxLen;
      const y = startY + dir * d;
      const halfSpread = 16 + Math.pow(v, 0.78) * 195;
      const nearFade = Math.min(1, v / 0.05);
      const decay = Math.pow(Math.max(0, 1 - v), 1.75);
      const alpha = nearFade * decay;
      if (alpha <= 0.002) continue;

      const grad = ctx.createLinearGradient(w / 2 - halfSpread, y, w / 2 + halfSpread, y);
      grad.addColorStop(0.0, "rgba(255, 178, 78, 0)");
      grad.addColorStop(0.26, `rgba(255, 198, 112, ${(alpha * 0.22).toFixed(4)})`);
      grad.addColorStop(0.5, `rgba(255, 242, 206, ${(alpha * 0.78).toFixed(4)})`);
      grad.addColorStop(0.74, `rgba(255, 198, 112, ${(alpha * 0.22).toFixed(4)})`);
      grad.addColorStop(1.0, "rgba(255, 178, 78, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, y - 1, w, 2.5);
    }

    // Hot warm tungsten glow spot right at the sconce opening
    const hotY = startY + dir * 32;
    const hot = ctx.createRadialGradient(w / 2, hotY, 4, w / 2, hotY, 96);
    hot.addColorStop(0.0, "rgba(255, 248, 224, 0.92)");
    hot.addColorStop(0.38, "rgba(255, 205, 126, 0.42)");
    hot.addColorStop(1.0, "rgba(255, 150, 48, 0)");
    ctx.fillStyle = hot;
    ctx.fillRect(0, hotY - 100, w, 200);
  };

  drawHalfCone(-1);
  drawHalfCone(1);

  return finalizeCanvasTexture(canvas);
}

/**
 * Tall Backlit Dark-Navy "</> HACKATHON / CODE • BUILD • INNOVATE" Sidewall Lightbox Texture
 * Composites razor-sharp vector typography, subtle indigo PCB corner traces, and a dark-studio
 * coding-team photograph matching the luxury Portal 2 entrance reference!
 */
export function createPortalHackathonPanelTexture(photoSrc) {
  const w = 1024;
  const h = 2048;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const tex = finalizeCanvasTexture(canvas);

  let loadedImg = null;

  const paint = () => {
    // 1. Deep midnight-indigo exhibition backdrop
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.0, "#070b18");
    bg.addColorStop(0.45, "#0d142a");
    bg.addColorStop(0.78, "#090d1b");
    bg.addColorStop(1.0, "#05070f");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle royal-blue atmospheric halo behind headline
    const glow = ctx.createRadialGradient(w * 0.5, h * 0.34, 24, w * 0.5, h * 0.34, w * 0.62);
    glow.addColorStop(0.0, "rgba(56, 98, 210, 0.24)");
    glow.addColorStop(0.55, "rgba(26, 48, 120, 0.08)");
    glow.addColorStop(1.0, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // 2. Subtle high-tech PCB circuit traces in top & bottom corners
    ctx.save();
    ctx.strokeStyle = "rgba(82, 132, 248, 0.24)";
    ctx.fillStyle = "rgba(116, 166, 255, 0.38)";
    ctx.lineWidth = 3;
    const drawCornerTraces = (flipX, flipY) => {
      ctx.save();
      ctx.translate(flipX ? w : 0, flipY ? h : 0);
      ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);
      const traces = [
        [[0, 90], [110, 90], [175, 155], [270, 155]],
        [[0, 165], [85, 165], [140, 220], [140, 320]],
        [[0, 245], [58, 245], [96, 283], [215, 283]],
        [[110, 0], [110, 55], [160, 105], [320, 105]],
      ];
      traces.forEach((pts) => {
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
        ctx.stroke();
        const end = pts[pts.length - 1];
        ctx.beginPath();
        ctx.arc(end[0], end[1], 6, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    };
    drawCornerTraces(false, false);
    drawCornerTraces(true, false);
    drawCornerTraces(false, true);
    drawCornerTraces(true, true);
    ctx.restore();

    // 3. Lower-half dark-studio coding team photograph (feathered cleanly into midnight navy!)
    if (loadedImg) {
      const photoTop = h * 0.49;
      const photoH = h - photoTop;
      const imgRatio = loadedImg.width / loadedImg.height;
      const boxRatio = w / photoH;
      let sx = 0, sy = 0, sw = loadedImg.width, sh = loadedImg.height;
      if (imgRatio > boxRatio) {
        sw = loadedImg.height * boxRatio;
        sx = (loadedImg.width - sw) / 2;
      } else {
        sh = loadedImg.width / boxRatio;
        sy = (loadedImg.height - sh) / 2;
      }
      ctx.save();
      ctx.drawImage(loadedImg, sx, sy, sw, sh, 0, photoTop, w, photoH);
      // Smooth top-edge feather & subtle midnight-blue tone integration
      const fade = ctx.createLinearGradient(0, photoTop - 10, 0, photoTop + photoH * 0.42);
      fade.addColorStop(0.0, "#0a0f20");
      fade.addColorStop(0.28, "rgba(10, 15, 32, 0.85)");
      fade.addColorStop(0.65, "rgba(10, 15, 32, 0.28)");
      fade.addColorStop(1.0, "rgba(10, 15, 32, 0.0)");
      ctx.fillStyle = fade;
      ctx.fillRect(0, photoTop - 10, w, photoH * 0.44);

      const botFade = ctx.createLinearGradient(0, h - 220, 0, h);
      botFade.addColorStop(0.0, "rgba(5, 7, 15, 0)");
      botFade.addColorStop(1.0, "rgba(5, 7, 15, 0.85)");
      ctx.fillStyle = botFade;
      ctx.fillRect(0, h - 220, w, 220);
      ctx.restore();
    }

    // 4. Crisp Luminous White "</>" Vector Code Icon
    ctx.save();
    ctx.strokeStyle = "#f4f7ff";
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.shadowColor = "rgba(180, 212, 255, 0.55)";
    ctx.shadowBlur = 18;
    const iconY = h * 0.24;
    // Left chevron "<"
    ctx.beginPath();
    ctx.moveTo(w * 0.37, iconY - 62);
    ctx.lineTo(w * 0.27, iconY);
    ctx.lineTo(w * 0.37, iconY + 62);
    ctx.stroke();
    // Center slash "/"
    ctx.beginPath();
    ctx.moveTo(w * 0.54, iconY - 82);
    ctx.lineTo(w * 0.46, iconY + 82);
    ctx.stroke();
    // Right chevron ">"
    ctx.beginPath();
    ctx.moveTo(w * 0.63, iconY - 62);
    ctx.lineTo(w * 0.73, iconY);
    ctx.lineTo(w * 0.63, iconY + 62);
    ctx.stroke();
    ctx.restore();

    // 5. Crisp Geometric "NAVONMESH" Headline + "CODE • BUILD • INNOVATE" Subtitle
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(165, 200, 255, 0.45)";
    ctx.shadowBlur = 16;
    ctx.font = '700 112px "Space Grotesk", "Orbitron", sans-serif';
    ctx.fillStyle = "#ffffff";
    ctx.fillText("NAVONMESH", w * 0.5, h * 0.355);

    ctx.shadowBlur = 0;
    ctx.font = '500 38px "JetBrains Mono", "Space Grotesk", sans-serif';
    ctx.fillStyle = "rgba(218, 230, 255, 0.88)";
    ctx.fillText("CODE  •  BUILD  •  INNOVATE", w * 0.5, h * 0.415);

    // 6. Warm-Gold Backlit Hairline Perimeter Accent Frame
    ctx.strokeStyle = "rgba(255, 224, 168, 0.9)";
    ctx.lineWidth = 8;
    ctx.strokeRect(12, 12, w - 24, h - 24);

    tex.needsUpdate = true;
  };

  if (photoSrc) {
    const cached = getCachedImage(photoSrc);
    if (cached && cached.complete && cached.naturalWidth > 0) {
      loadedImg = cached;
      paint();
    } else {
      paint();
      loadImageCached(photoSrc, (img) => {
        loadedImg = img;
        paint();
      });
    }
  } else {
    paint();
  }

  repaintWhenFontsReady(paint);
  return tex;
}

// ============================================================================
// ROOM 3 TEXTURES — TRAVERTINE STONE, TERRAZZO FLOOR & SOCIAL WELFARE SCREEN
// ============================================================================

export function createStoneFloorTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#c4b2a2";
  ctx.fillRect(0, 0, 512, 512);

  // Fine warm travertine/terrazzo mineral speckle
  for (let i = 0; i < 3500; i++) {
    const x = (i * 73) % 512;
    const y = (i * 197 + Math.floor(i / 7) * 31) % 512;
    const r = 0.8 + (i % 3) * 0.6;
    ctx.fillStyle = i % 2 === 0 ? "rgba(120, 96, 78, 0.14)" : "rgba(255, 248, 240, 0.16)";
    ctx.fillRect(x, y, r, r);
  }

  return finalizeCanvasTexture(canvas, 5, 5);
}

export function createTravertineWallTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#b09c8e");
  grad.addColorStop(0.5, "#a69284");
  grad.addColorStop(1, "#988477");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 2000; i++) {
    const x = (i * 89) % 512;
    const y = (i * 149) % 512;
    ctx.fillStyle = i % 2 === 0 ? "rgba(70, 56, 48, 0.06)" : "rgba(255, 245, 236, 0.08)";
    ctx.fillRect(x, y, 3, 1.5);
  }

  return finalizeCanvasTexture(canvas, 3, 1);
}

/**
 * Warm Textured Bronze-Umber Shrine Wall with Luminous Side Cove Backlighting
 * Exact visual match to reference: warm matte dark-bronze plaster richly bathed by soft
 * warm-gold indirect cove lighting washing inward from BOTH left & right fluted pilasters,
 * plus a gentle low-intensity warm glow right beneath the overhead black cylinder spotlight.
 */
export function createShrineBackdropTexture() {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  // Warm matte dark-bronze / espresso plaster base
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0.0, "#2b2017");
  bg.addColorStop(0.45, "#36281c");
  bg.addColorStop(0.85, "#2f2318");
  bg.addColorStop(1.0, "#241a12");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Fine horizontal & organic Venetian plaster / woven linen texture grain
  for (let i = 0; i < 6800; i++) {
    const gx = (i * 181) % w;
    const gy = (i * 293 + Math.floor(i / 13) * 19) % h;
    ctx.fillStyle = i % 2 === 0 ? "rgba(255, 224, 184, 0.022)" : "rgba(0, 0, 0, 0.032)";
    ctx.fillRect(gx, gy, 2.5, 1.5);
  }

  // Signature Left & Right Vertical Backlit Warm-Gold Cove Light Washes curving inward!
  const leftCove = ctx.createLinearGradient(0, 0, w * 0.28, 0);
  leftCove.addColorStop(0.0, "rgba(255, 232, 180, 0.78)");
  leftCove.addColorStop(0.08, "rgba(248, 194, 114, 0.46)");
  leftCove.addColorStop(0.32, "rgba(214, 146, 72, 0.18)");
  leftCove.addColorStop(0.7, "rgba(162, 102, 46, 0.05)");
  leftCove.addColorStop(1.0, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = leftCove;
  ctx.fillRect(0, 0, w * 0.28, h);

  const rightCove = ctx.createLinearGradient(w, 0, w * 0.72, 0);
  rightCove.addColorStop(0.0, "rgba(255, 232, 180, 0.78)");
  rightCove.addColorStop(0.08, "rgba(248, 194, 114, 0.46)");
  rightCove.addColorStop(0.32, "rgba(214, 146, 72, 0.18)");
  rightCove.addColorStop(0.7, "rgba(162, 102, 46, 0.05)");
  rightCove.addColorStop(1.0, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = rightCove;
  ctx.fillRect(w * 0.72, 0, w * 0.28, h);

  // Subtle restrained warm golden glow right at top-center beneath the cylinder spotlight
  const spotWash = ctx.createRadialGradient(w * 0.5, 0, 6, w * 0.5, h * 0.08, w * 0.24);
  spotWash.addColorStop(0.0, "rgba(255, 224, 162, 0.36)");
  spotWash.addColorStop(0.42, "rgba(232, 170, 92, 0.14)");
  spotWash.addColorStop(1.0, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = spotWash;
  ctx.fillRect(0, 0, w, h);

  return finalizeCanvasTexture(canvas);
}

/**
 * Refined Top Sanctuary Eyebrow Banner above the Portrait Frame:
 * "─────────   By the Divine Blessings of   ─────────"
 */
export function createDivineBlessingsTopHeaderTexture() {
  const w = 2048;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const tex = finalizeCanvasTexture(canvas);

  const paint = () => {
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2;
    const cy = h / 2;

    // Symmetrical tapered golden needle rules flanking the phrase
    [-1, 1].forEach((dir) => {
      const xStart = cx + dir * 515;
      const xEnd = cx + dir * 940;
      const lg = ctx.createLinearGradient(xStart, cy, xEnd, cy);
      lg.addColorStop(0.0, "rgba(248, 214, 152, 0.92)");
      lg.addColorStop(0.55, "rgba(230, 184, 112, 0.58)");
      lg.addColorStop(1.0, "rgba(230, 184, 112, 0.0)");
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.moveTo(xStart, cy - 3);
      ctx.lineTo(xEnd, cy);
      ctx.lineTo(xStart, cy + 3);
      ctx.closePath();
      ctx.fill();
    });

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.save();
    ctx.font = '500 72px "Lora", Georgia, serif';
    ctx.shadowColor = "rgba(18, 10, 5, 0.88)";
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 3;
    ctx.fillStyle = "#f7dfb3";
    ctx.fillText("With the Divine Blessings of", cx, cy);
    ctx.restore();

    tex.needsUpdate = true;
  };

  paint();
  repaintWhenFontsReady(paint);
  return tex;
}

/**
 * Crisp Sacred Antique-Gold Devanagari Title placed directly beneath the Portrait & Rose Haar:
 * "|| श्री संत गजानन महाराज, शेगाव ||"
 */
export function createGajananHeaderTexture() {
  const w = 2048;
  const h = 280;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const tex = finalizeCanvasTexture(canvas);

  const paint = () => {
    ctx.clearRect(0, 0, w, h);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Rich dark espresso drop shadow + clean stroke backing for 100% razor-sharp legibility
    ctx.save();
    ctx.font = '700 96px "Noto Serif Devanagari", "Nirmala UI", "Mangal", serif';
    ctx.lineJoin = "round";
    ctx.shadowColor = "rgba(14, 8, 4, 0.95)";
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 5;
    ctx.strokeStyle = "rgba(30, 18, 8, 0.82)";
    ctx.lineWidth = 7;
    ctx.strokeText("|| श्री संत गजानन महाराज, शेगाव ||", w / 2, h / 2);

    const textGrad = ctx.createLinearGradient(0, h * 0.22, 0, h * 0.78);
    textGrad.addColorStop(0.0, "#fff4d6");
    textGrad.addColorStop(0.5, "#f0c97f");
    textGrad.addColorStop(1.0, "#c89444");
    ctx.fillStyle = textGrad;
    ctx.shadowColor = "rgba(18, 10, 4, 0.72)";
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 3;
    ctx.fillText("|| श्री संत गजानन महाराज, शेगाव ||", w / 2, h / 2);
    ctx.restore();

    tex.needsUpdate = true;
  };

  paint();
  repaintWhenFontsReady(paint);
  return tex;
}

/**
 * Smooth Exponential Horizontal Gradient Texture for Vertical Backlit Gold Cove Lighting
 * Eliminates any hard rectangular light edge by fading smoothly from luminous gold (x=0) to 0.0 alpha (x=1).
 */
export function createVerticalCoveWashTexture() {
  const w = 512;
  const h = 64;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, w, 0);
  grad.addColorStop(0.0, "rgba(255, 238, 194, 0.92)");
  grad.addColorStop(0.06, "rgba(255, 206, 128, 0.56)");
  grad.addColorStop(0.18, "rgba(242, 168, 82, 0.26)");
  grad.addColorStop(0.42, "rgba(210, 134, 54, 0.09)");
  grad.addColorStop(0.74, "rgba(170, 98, 34, 0.025)");
  grad.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  return finalizeCanvasTexture(canvas);
}

/**
 * Luxurious Seamless Single-Slab White & Warm-Gold Veined Calacatta Marble Texture
 * Full 2048x512 single-repeat slab with zero center seam across the altar plinth!
 */
export function createCalacattaMarbleTexture() {
  const w = 2048;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  // Warm polished alabaster-cream marble base
  const base = ctx.createLinearGradient(0, 0, w, h);
  base.addColorStop(0.0, "#e6ddd2");
  base.addColorStop(0.35, "#f0e8dd");
  base.addColorStop(0.68, "#e5dacb");
  base.addColorStop(1.0, "#ece3d7");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  // Soft cloudy warm taupe mineral shading across the full slab
  for (let i = 0; i < 48; i++) {
    const cx = hash2D(i, 17, 5) * w;
    const cy = hash2D(i, 37, 11) * h;
    const rad = 110 + hash2D(i, 61, 7) * 210;
    const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
    g.addColorStop(0, i % 2 === 0 ? "rgba(142, 122, 102, 0.22)" : "rgba(255, 250, 242, 0.32)");
    g.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  // Dramatic flowing diagonal Calacatta smoky brown-grey & warm gold marble veins
  ctx.save();
  for (let v = 0; v < 42; v++) {
    let vx = hash2D(v, 3, 19) * w - 180;
    let vy = hash2D(v, 9, 23) * h;
    const isGold = v % 3 === 0;
    const isBold = v % 5 === 0;

    ctx.strokeStyle = isGold
      ? "rgba(176, 134, 78, 0.22)"
      : "rgba(96, 80, 68, 0.20)";
    ctx.lineWidth = isBold ? 11.0 : 4.6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(vx, vy);
    const pts = [[vx, vy]];
    for (let s = 0; s < 16; s++) {
      vx += 46 + (hash2D(v, s, 41) - 0.35) * 68;
      vy += (hash2D(v, s, 59) - 0.42) * 60;
      pts.push([vx, vy]);
      ctx.lineTo(vx, vy);
    }
    ctx.stroke();

    ctx.strokeStyle = isGold
      ? "rgba(164, 118, 56, 0.48)"
      : "rgba(74, 60, 50, 0.46)";
    ctx.lineWidth = isBold ? 2.6 : 1.3;
    ctx.beginPath();
    pts.forEach(([px, py], idx) => (idx === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
    ctx.stroke();
  }
  ctx.restore();

  return finalizeCanvasTexture(canvas, 1, 1);
}

/**
 * Bookmatched Luxury Warm-Beige / Champagne Calacatta Veined Marble Wall Texture
 * Crafted for the expansive left & right marble wings flanking the Gajanan Maharaj sanctuary:
 * luminous warm ivory-latte stone with dramatic silky diagonal smoky-taupe & warm-gold veining
 * and a soft ambient amber bounce along the bottom baseboard LED edge.
 */
export function createSanctuaryMarbleWallTexture(flipHorizontal = false) {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  ctx.save();
  if (flipHorizontal) {
    ctx.translate(size, 0);
    ctx.scale(-1, 1);
  }

  // Luminous warm champagne-sandstone marble base
  const base = ctx.createLinearGradient(0, 0, size, size);
  base.addColorStop(0.0, "#c8b8a4");
  base.addColorStop(0.28, "#dacdbe");
  base.addColorStop(0.58, "#cfc0ac");
  base.addColorStop(0.84, "#dbd0c0");
  base.addColorStop(1.0, "#c7b6a0");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  // Soft cloudy mineral shading in ivory cream & warm smoky umber
  for (let i = 0; i < 62; i++) {
    const cx = hash2D(i, 13, 7) * size;
    const cy = hash2D(i, 29, 11) * size;
    const rad = 90 + hash2D(i, 47, 5) * 230;
    const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
    const tone = i % 3;
    if (tone === 0) {
      g.addColorStop(0, "rgba(255, 248, 236, 0.28)");
    } else if (tone === 1) {
      g.addColorStop(0, "rgba(138, 118, 96, 0.22)");
    } else {
      g.addColorStop(0, "rgba(176, 148, 112, 0.16)");
    }
    g.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }

  // Dramatic flowing diagonal Calacatta veins (sweeping cleanly top-left -> bottom-right)
  for (let v = 0; v < 46; v++) {
    const startSide = v % 2 === 0;
    let vx = startSide ? hash2D(v, 3, 19) * size * 0.9 - 160 : -140;
    let vy = startSide ? -120 : hash2D(v, 9, 23) * size * 0.92;
    const isGold = v % 4 === 0;
    const isBold = v % 5 === 0;

    const pts = [[vx, vy]];
    for (let s = 0; s < 20; s++) {
      // Predominantly ~42-degree diagonal flow with organic mineral meandering
      vx += 52 + (hash2D(v, s, 41) - 0.38) * 58;
      vy += 44 + (hash2D(v, s, 59) - 0.44) * 52;
      pts.push([vx, vy]);
    }

    // Pass 1: Broad smoky mineral shadow aura
    ctx.strokeStyle = isGold
      ? "rgba(178, 136, 80, 0.13)"
      : "rgba(104, 86, 68, 0.14)";
    ctx.lineWidth = isBold ? 24.0 : 12.0;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    pts.forEach(([px, py], idx) => (idx === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
    ctx.stroke();

    // Pass 2: Mid-width translucent taupe / champagne vein
    ctx.strokeStyle = isGold
      ? "rgba(168, 124, 66, 0.24)"
      : "rgba(86, 70, 56, 0.24)";
    ctx.lineWidth = isBold ? 6.8 : 3.2;
    ctx.beginPath();
    pts.forEach(([px, py], idx) => (idx === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
    ctx.stroke();

    // Pass 3: Crisp sharp mineral fissure core
    ctx.strokeStyle = isGold
      ? "rgba(156, 110, 50, 0.36)"
      : "rgba(66, 52, 40, 0.38)";
    ctx.lineWidth = isBold ? 2.1 : 1.1;
    ctx.beginPath();
    pts.forEach(([px, py], idx) => (idx === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
    ctx.stroke();

    // Delicate tributary fork veins branching off primary fissures
    if (v % 2 === 0 && pts.length > 8) {
      const forkIdx = 4 + (v % 8);
      let [fx, fy] = pts[forkIdx];
      ctx.strokeStyle = isGold
        ? "rgba(166, 122, 62, 0.26)"
        : "rgba(78, 62, 48, 0.26)";
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(fx, fy);
      for (let b = 0; b < 6; b++) {
        fx += 34 + (hash2D(v, b + 30, 71) - 0.3) * 44;
        fy += 18 + (hash2D(v, b + 30, 83) - 0.55) * 48;
        ctx.lineTo(fx, fy);
      }
      ctx.stroke();
    }
  }

  ctx.restore();

  // Gentle warm golden bounce along very bottom edge from continuous floor baseboard LED strip
  const baseGlow = ctx.createLinearGradient(0, size * 0.86, 0, size);
  baseGlow.addColorStop(0.0, "rgba(255, 198, 116, 0.0)");
  baseGlow.addColorStop(0.65, "rgba(255, 204, 124, 0.16)");
  baseGlow.addColorStop(1.0, "rgba(255, 226, 166, 0.42)");
  ctx.fillStyle = baseGlow;
  ctx.fillRect(0, size * 0.86, size, size * 0.14);

  return finalizeCanvasTexture(canvas, 1, 1);
}

/**
 * Seamless Mirror-Polished Cream Calacatta Marble Floor Glaze for Room 3 Sanctuary
 * Layered translucently over a real-time Three.js Reflector (unlit MeshBasicMaterial)
 * for luminous champagne-ivory reflections with zero artificial specular hotspots.
 */
export function createSanctuaryMarbleFloorTexture() {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  const base = ctx.createLinearGradient(0, 0, size, size);
  base.addColorStop(0.0, "#e5dcd0");
  base.addColorStop(0.45, "#ded3c4");
  base.addColorStop(1.0, "#e8dfd2");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  // Soft cloudy alabaster & warm champagne veining clouds
  for (let i = 0; i < 44; i++) {
    const cx = hash2D(i, 23, 7) * size;
    const cy = hash2D(i, 41, 13) * size;
    const rad = 120 + hash2D(i, 67, 5) * 220;
    const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
    g.addColorStop(0, i % 2 === 0 ? "rgba(255, 250, 242, 0.34)" : "rgba(154, 136, 116, 0.18)");
    g.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }

  // Subtle flowing warm-taupe & pale-gold marble veins (clean, seamless — no heavy dark grid)
  ctx.save();
  for (let v = 0; v < 26; v++) {
    let vx = hash2D(v, 7, 19) * size - 100;
    let vy = hash2D(v, 13, 31) * size;
    ctx.strokeStyle =
      v % 3 === 0 ? "rgba(180, 144, 96, 0.18)" : "rgba(118, 102, 86, 0.16)";
    ctx.lineWidth = 1.2 + hash2D(v, 17, 37) * 2.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(vx, vy);
    for (let s = 0; s < 14; s++) {
      vx += 56 + (hash2D(v, s, 53) - 0.35) * 68;
      vy += (hash2D(v, s, 61) - 0.45) * 54;
      ctx.lineTo(vx, vy);
    }
    ctx.stroke();
  }
  ctx.restore();

  // Whisper-subtle polished slab seams so reflections remain sleek & uninterrupted
  ctx.strokeStyle = "rgba(128, 112, 96, 0.12)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(0, 0, size, size);
  ctx.beginPath();
  ctx.moveTo(size / 2, 0);
  ctx.lineTo(size / 2, size);
  ctx.moveTo(0, size / 2);
  ctx.lineTo(size, size / 2);
  ctx.stroke();

  return finalizeCanvasTexture(canvas, 3, 2.4);
}

/**
 * Authentic Traditional Indian Zendu (Marigold) & Rose Temple Haar Composer
 * Renders a lush, densely-threaded golden-yellow & saffron-orange zendu (Tagetes erecta)
 * temple garland using supersampled multi-tier ruffled marigold blooms (~160 individually shaded
 * crinkled florets per bloom), harmoniously woven with real studio-photographed crimson & pink
 * roses, crisp white mogra (jasmine) accents, and fresh dark-green leaves along the middle
 * sections and regal center bottom pendant, complete with a matching physical drop shadow.
 */
export function createChromaKeyedHaarTextures(haarImgSrc) {
  const w = 1024;
  const h = 1365;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  const shadowCanvas = document.createElement("canvas");
  shadowCanvas.width = 512;
  shadowCanvas.height = 682;
  const sCtx = shadowCanvas.getContext("2d");

  const map = finalizeCanvasTexture(canvas);
  const shadowMap = finalizeCanvasTexture(shadowCanvas);

  // Supersampled 256x256 botanical Zendu (Marigold) pom-pom bloom generator
  // Paints 6 concentric ruffled layers of scalloped, crinkled marigold florets with
  // deep saffron-ochre inter-petal occlusion shadows & warm overhead candlelight rim sheen!
  const createZenduMarigoldSprite = (palette, seed) => {
    const sz = 256;
    const c = document.createElement("canvas");
    c.width = sz;
    c.height = sz;
    const g = c.getContext("2d");
    const cx = sz / 2;
    const cy = sz / 2;

    // 1. Deep warm marigold pom-pom core shadow under-body (irregular fluffy edge)
    const bodyGrad = g.createRadialGradient(cx - 10, cy - 14, 10, cx, cy, 102);
    bodyGrad.addColorStop(0.0, palette.mid);
    bodyGrad.addColorStop(0.55, palette.deep);
    bodyGrad.addColorStop(0.86, palette.crevice);
    bodyGrad.addColorStop(1.0, "rgba(80, 28, 0, 0)");
    g.fillStyle = bodyGrad;
    g.beginPath();
    for (let a = 0; a < 40; a++) {
      const ang = (a / 40) * Math.PI * 2;
      const rr = 92 + (hash2D(a, seed, 11) - 0.5) * 14;
      const px = cx + Math.cos(ang) * rr;
      const py = cy + Math.sin(ang) * rr;
      if (a === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
    g.closePath();
    g.fill();

    // 2. 6 Concentric tiers of ruffled, wavy-tipped marigold florets from outer rim inward
    const tiers = [
      { count: 34, radius: 74, pLen: 36, pWid: 15, shade: 0.86 },
      { count: 30, radius: 60, pLen: 33, pWid: 14, shade: 0.94 },
      { count: 26, radius: 46, pLen: 29, pWid: 13, shade: 1.0 },
      { count: 22, radius: 33, pLen: 24, pWid: 11.5, shade: 1.04 },
      { count: 16, radius: 20, pLen: 19, pWid: 10, shade: 0.96 },
      { count: 10, radius: 9, pLen: 14, pWid: 8.5, shade: 0.85 },
    ];

    tiers.forEach((tier, tIdx) => {
      for (let i = 0; i < tier.count; i++) {
        const jitterA = (hash2D(i, tIdx + seed * 7, 17) - 0.5) * (Math.PI * 2 / tier.count) * 0.65;
        const ang = (i / tier.count) * Math.PI * 2 + tIdx * 0.37 + jitterA;
        const rOff = tier.radius + (hash2D(i, tIdx + seed * 13, 29) - 0.5) * 8;
        const bx = cx + Math.cos(ang) * rOff;
        const by = cy + Math.sin(ang) * rOff;

        // Top-front directional temple lighting (upper petals catch sunlit highlight, lower deepen)
        const dirLight = -Math.sin(ang) * 0.55 - Math.cos(ang) * 0.2; // positive toward top-left
        const pLen = tier.pLen * (0.86 + hash2D(i, tIdx + seed * 19, 37) * 0.28);
        const pWid = tier.pWid * (0.84 + hash2D(i, tIdx + seed * 23, 43) * 0.32);

        g.save();
        g.translate(bx, by);
        g.rotate(ang + Math.PI / 2);

        // Soft micro-shadow tucked beneath each ruffled floret for dense 3D marigold depth
        g.shadowColor = "rgba(72, 24, 0, 0.52)";
        g.shadowBlur = 4;
        g.shadowOffsetY = 2;

        // Floret gradient: deep burnt-saffron base -> vibrant marigold mid -> bright ruffled tip
        const fg = g.createLinearGradient(0, 6, 0, -pLen);
        fg.addColorStop(0.0, palette.crevice);
        fg.addColorStop(0.32, dirLight > 0.15 ? palette.mid : palette.deep);
        fg.addColorStop(0.76, dirLight > 0.0 ? palette.bright : palette.mid);
        fg.addColorStop(1.0, dirLight > 0.1 ? palette.tip : palette.bright);
        g.fillStyle = fg;

        // Organic crinkled double-scalloped marigold floret silhouette (Tagetes erecta)
        const notch = pLen * (0.14 + hash2D(i, tIdx, 53) * 0.1);
        const asym = (hash2D(i, tIdx + seed, 61) - 0.5) * 3.5;
        g.beginPath();
        g.moveTo(-pWid * 0.34, 4);
        g.bezierCurveTo(
          -pWid * 1.05,
          -pLen * 0.36,
          -pWid * 0.92,
          -pLen * 0.88,
          -pWid * 0.34 + asym,
          -pLen
        );
        // Wavy crinkled marigold tip cleft
        g.quadraticCurveTo(asym * 0.5, -pLen + notch, pWid * 0.34 + asym, -pLen * 0.96);
        g.bezierCurveTo(
          pWid * 0.94,
          -pLen * 0.82,
          pWid * 1.05,
          -pLen * 0.34,
          pWid * 0.34,
          4
        );
        g.closePath();
        g.fill();

        // Crisp sunlit edge highlight along the crinkled petal tip
        g.shadowColor = "transparent";
        g.strokeStyle = dirLight > -0.1 ? palette.rim : "rgba(185, 86, 4, 0.35)";
        g.lineWidth = 1.25;
        g.beginPath();
        g.moveTo(-pWid * 0.58, -pLen * 0.78);
        g.quadraticCurveTo(-pWid * 0.25 + asym, -pLen * 1.02, asym * 0.5, -pLen + notch * 0.85);
        g.quadraticCurveTo(pWid * 0.28 + asym, -pLen * 0.98, pWid * 0.58, -pLen * 0.74);
        g.stroke();

        g.restore();
      }
    });

    // 3. Tight ruffled marigold center tuft (warm saffron-gold pinwheel core)
    const centerGlow = g.createRadialGradient(cx, cy, 1, cx, cy, 24);
    centerGlow.addColorStop(0.0, palette.crevice);
    centerGlow.addColorStop(0.55, palette.deep);
    centerGlow.addColorStop(1.0, "rgba(255, 165, 10, 0)");
    g.fillStyle = centerGlow;
    g.beginPath();
    g.arc(cx, cy, 24, 0, Math.PI * 2);
    g.fill();

    for (let cIdx = 0; cIdx < 14; cIdx++) {
      const ca = (cIdx / 14) * Math.PI * 2 + seed;
      g.save();
      g.translate(cx + Math.cos(ca) * 5, cy + Math.sin(ca) * 5);
      g.rotate(ca);
      g.fillStyle = cIdx % 2 === 0 ? palette.bright : palette.tip;
      g.beginPath();
      g.ellipse(0, -6, 4.5, 8.5, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }

    // 4. Overall subtle 3D spherical bloom shading (highlights top-front, shades bottom rim)
    g.globalCompositeOperation = "source-atop";
    const sph = g.createRadialGradient(cx - 28, cy - 34, 12, cx + 12, cy + 20, 128);
    sph.addColorStop(0.0, "rgba(255, 252, 214, 0.24)");
    sph.addColorStop(0.55, "rgba(255, 195, 65, 0.0)");
    sph.addColorStop(1.0, "rgba(76, 26, 2, 0.34)");
    g.fillStyle = sph;
    g.fillRect(0, 0, sz, sz);
    g.globalCompositeOperation = "source-over";

    return c;
  };

  // Pre-build 6 distinct photorealistic Zendu (Marigold) bloom variations
  const zenduGoldenPalettes = [
    {
      crevice: "#8f3c02",
      deep: "#d97a04",
      mid: "#f5aa0c",
      bright: "#ffc81e",
      tip: "#ffe868",
      rim: "rgba(255, 245, 162, 0.68)",
    },
    {
      crevice: "#994604",
      deep: "#e08b06",
      mid: "#fab912",
      bright: "#ffd42c",
      tip: "#fff086",
      rim: "rgba(255, 248, 178, 0.72)",
    },
    {
      crevice: "#843402",
      deep: "#cf6d02",
      mid: "#ee9c08",
      bright: "#ffba16",
      tip: "#ffe056",
      rim: "rgba(255, 234, 138, 0.65)",
    },
  ];
  const zenduSaffronPalettes = [
    {
      crevice: "#782402",
      deep: "#c74b04",
      mid: "#e86e08",
      bright: "#ff9216",
      tip: "#ffc448",
      rim: "rgba(255, 214, 118, 0.64)",
    },
    {
      crevice: "#852d02",
      deep: "#d45a05",
      mid: "#f2810a",
      bright: "#ffa61c",
      tip: "#ffd462",
      rim: "rgba(255, 224, 136, 0.66)",
    },
  ];

  const goldenZendus = zenduGoldenPalettes.map((p, idx) => createZenduMarigoldSprite(p, idx + 1));
  const saffronZendus = zenduSaffronPalettes.map((p, idx) => createZenduMarigoldSprite(p, idx + 11));

  const composeHaar = (roseAssets) => {
    ctx.clearRect(0, 0, w, h);

    // Helper: paint natural pointed dark-emerald mango/rose leaves peeking behind the zendu garland
    const drawLeaf = (lx, ly, angle, scale = 1.0) => {
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(angle);
      ctx.scale(scale, scale);
      const lg = ctx.createLinearGradient(0, -30, 0, 26);
      lg.addColorStop(0.0, "#3a7638");
      lg.addColorStop(0.5, "#215024");
      lg.addColorStop(1.0, "#102e14");
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.moveTo(0, -32);
      ctx.quadraticCurveTo(17, -6, 0, 26);
      ctx.quadraticCurveTo(-17, -6, 0, -32);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(148, 206, 122, 0.44)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, -25);
      ctx.lineTo(0, 22);
      ctx.stroke();
      ctx.restore();
    };

    // Helper: draw subtle crisp white mogra (jasmine) cluster if roseAssets missing fallback
    const drawMograFallback = (mx, my, sz) => {
      ctx.save();
      ctx.translate(mx, my);
      for (let m = 0; m < 7; m++) {
        const ang = (m / 7) * Math.PI * 2;
        const rr = m === 0 ? 0 : sz * 0.24;
        const g = ctx.createRadialGradient(
          Math.cos(ang) * rr - 3,
          Math.sin(ang) * rr - 3,
          2,
          Math.cos(ang) * rr,
          Math.sin(ang) * rr,
          sz * 0.26
        );
        g.addColorStop(0, "#fffdf6");
        g.addColorStop(0.7, "#efe6d4");
        g.addColorStop(1, "rgba(180, 165, 140, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(Math.cos(ang) * rr, Math.sin(ang) * rr, sz * 0.26, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    // Graceful, symmetrical, proper U-drape hugging the walnut frame corners
    // (Leaves Gajanan Maharaj's entire face, pagdi & golden arch 100% open and unobstructed!)
    const uWaypoints = [
      [142, 106],
      [136, 268],
      [142, 456],
      [166, 650],
      [226, 836],
      [340, 982],
      [512, 1054],
      [684, 982],
      [798, 836],
      [858, 650],
      [882, 456],
      [888, 268],
      [882, 106],
    ];

    const sampleCatmull = (t) => {
      const n = uWaypoints.length - 1;
      const f = Math.min(Math.max(t, 0), 1) * n;
      const i = Math.min(Math.floor(f), n - 1);
      const u = f - i;
      const p0 = uWaypoints[Math.max(0, i - 1)];
      const p1 = uWaypoints[i];
      const p2 = uWaypoints[Math.min(n, i + 1)];
      const p3 = uWaypoints[Math.min(n, i + 2)];
      const u2 = u * u;
      const u3 = u2 * u;
      const x =
        0.5 *
        (2 * p1[0] +
          (-p0[0] + p2[0]) * u +
          (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * u2 +
          (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * u3);
      const y =
        0.5 *
        (2 * p1[1] +
          (-p0[1] + p2[1]) * u +
          (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * u2 +
          (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * u3);
      return [x, y];
    };

    const drawBloomAt = (bloomCanvas, x, y, drawSz, rot, shadowAlpha = 0.44) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.shadowColor = `rgba(28, 10, 2, ${shadowAlpha})`;
      ctx.shadowBlur = 9;
      ctx.shadowOffsetY = 3;
      ctx.drawImage(bloomCanvas, -drawSz / 2, -drawSz / 2, drawSz, drawSz);
      ctx.restore();
    };

    // Symmetrical Middle Rose & White Mogra Accent Positions woven cleanly between Zendu sections!
    // Left strand: t in [0..0.5], Right strand: mirrored at (1 - t)
    const middleRoseZones = [
      { t: 0.165, type: "band" }, // Upper-middle rose + mogra band (left)
      { t: 0.305, type: "heroBand" }, // Prominent center-middle rose + mogra band (left)
      { t: 0.415, type: "single" }, // Lower-curve rose accent between zendu (left)
      { t: 0.585, type: "single" }, // Lower-curve rose accent between zendu (right)
      { t: 0.695, type: "heroBand" }, // Prominent center-middle rose + mogra band (right)
      { t: 0.835, type: "band" }, // Upper-middle rose + mogra band (right)
    ];

    // Pass A: Fresh dark-emerald leaves peeking delicately behind the zendu & flanking every rose band
    const leafSteps = 44;
    for (let i = 0; i <= leafSteps; i++) {
      const t = i / leafSteps;
      const [px, py] = sampleCatmull(t);
      const side = px < w / 2 ? -1 : 1;
      if (i % 2 === 0) {
        drawLeaf(px + side * 32, py + 4, side * 0.92 + Math.sin(i * 1.9) * 0.25, 0.95);
      }
      if (i % 3 === 1 && i > 2 && i < leafSteps - 2) {
        drawLeaf(px - side * 28, py - 2, -side * 1.0 + Math.cos(i * 1.5) * 0.25, 0.82);
      }
    }

    // Extra lush green leaves cradling the symmetrical middle rose bands
    middleRoseZones.forEach((zone) => {
      const [zx, zy] = sampleCatmull(zone.t);
      const side = zx < w / 2 ? -1 : 1;
      drawLeaf(zx + side * 36, zy - 14, side * 0.65, 1.05);
      drawLeaf(zx + side * 36, zy + 16, side * 1.35, 1.0);
      drawLeaf(zx - side * 32, zy + 4, -side * 1.0, 0.88);
    });

    // Pass B: Densely-threaded, lush, unbroken Zendu (Marigold) Garland Strands!
    // 96 tightly overlapping ruffled marigold blooms (~26px spacing for 82-92px blooms = ZERO bead gaps!)
    const zenduSteps = 96;
    for (let i = 0; i <= zenduSteps; i++) {
      const t = i / zenduSteps;
      const [px, py] = sampleCatmull(t);

      // Slightly pause direct marigold overlap right in the core of the middle rose bands so roses shine cleanly
      let inRoseCore = false;
      for (const z of middleRoseZones) {
        const halfSpan = z.type === "heroBand" ? 0.024 : z.type === "band" ? 0.018 : 0.012;
        if (Math.abs(t - z.t) < halfSpan) {
          inRoseCore = true;
          break;
        }
      }
      if (inRoseCore) continue;

      // Natural golden-yellow dominance (~76%) accented with warm saffron-orange zendu (~24%)
      const useSaffron =
        i % 5 === 0 ||
        (Math.abs(t - 0.5) < 0.055 && i % 2 === 0);
      const bloomSprite = useSaffron
        ? saffronZendus[i % saffronZendus.length]
        : goldenZendus[i % goldenZendus.length];

      // Subtle alternating organic horizontal & vertical offset so the haar feels thick, soft & hand-strung
      const sway = (i % 2 === 0 ? 1 : -1) * (4.5 + hash2D(i, 7, 13) * 4.5);
      const jx = sway + Math.sin(i * 3.7) * 3;
      const jy = Math.cos(i * 2.9) * 3;
      // Gently fuller near the graceful lower U-curve, sleek & neat along top vertical edges
      const curveFullness = 1.0 + Math.sin(t * Math.PI) * 0.12;
      const sz = (80 + (i % 3) * 5) * curveFullness;
      const rot = (hash2D(i, 19, 31) - 0.5) * Math.PI * 2;
      drawBloomAt(bloomSprite, px + jx, py + jy, sz, rot, 0.36);
    }

    // Lush rounded top-left & top-right zendu clusters crowning both frame corners cleanly
    drawBloomAt(goldenZendus[0], 144, 94, 84, 0.25, 0.38);
    drawBloomAt(saffronZendus[0], 130, 124, 72, -0.7, 0.36);
    drawBloomAt(goldenZendus[1], 880, 94, 84, -0.25, 0.38);
    drawBloomAt(saffronZendus[1], 894, 124, 72, 0.7, 0.36);

    // Pass C: Real Studio-Photographed Roses + White Mogra Pearls woven cleanly between the Zendu!
    const drawMograAt = (x, y, sz, rot) => {
      if (roseAssets && roseAssets.mograCluster) {
        drawBloomAt(roseAssets.mograCluster, x, y, sz, rot, 0.32);
      } else {
        drawMograFallback(x, y, sz);
      }
    };

    middleRoseZones.forEach((zone, zIdx) => {
      const [zx, zy] = sampleCatmull(zone.t);
      const [pxPrev, pyPrev] = sampleCatmull(Math.max(0, zone.t - 0.018));
      const [pxNext, pyNext] = sampleCatmull(Math.min(1, zone.t + 0.018));

      if (zone.type === "heroBand") {
        // Prominent middle band: white mogra collar -> twin rich crimson & rani-pink roses -> white mogra collar
        drawMograAt(pxPrev, pyPrev, 58, zIdx * 0.8);
        drawMograAt(pxNext, pyNext, 58, -zIdx * 0.8);
        if (roseAssets) {
          const [m1x, m1y] = sampleCatmull(zone.t - 0.008);
          const [m2x, m2y] = sampleCatmull(zone.t + 0.008);
          drawBloomAt(roseAssets.crimsonRose, m1x, m1y, 76, 0.35 * (zIdx % 2 ? 1 : -1), 0.48);
          drawBloomAt(
            roseAssets.raniRoses[zIdx % roseAssets.raniRoses.length],
            m2x,
            m2y,
            76,
            -0.4 * (zIdx % 2 ? 1 : -1),
            0.48
          );
          drawBloomAt(roseAssets.crimsonRose, zx, zy, 68, 0.15, 0.45);
        }
      } else if (zone.type === "band") {
        // Upper-middle band: delicate white mogra pearls flanking a rich real pink-crimson rose
        drawMograAt(pxPrev, pyPrev, 54, zIdx * 1.1);
        drawMograAt(pxNext, pyNext, 54, -zIdx * 1.1);
        if (roseAssets) {
          drawBloomAt(
            roseAssets.raniRoses[(zIdx + 1) % roseAssets.raniRoses.length],
            zx,
            zy,
            78,
            0.45 * (zIdx % 2 ? 1 : -1),
            0.48
          );
        }
      } else {
        // Lower-curve harmonious rose jewel nestled directly between golden zendu marigolds
        if (roseAssets) {
          drawBloomAt(roseAssets.crimsonRose, zx, zy, 74, 0.25 * (zIdx % 2 ? 1 : -1), 0.46);
        }
      }
    });

    // Pass D: Center Bottom Rose Medallion & Regal Traditional Zendu + Rose Hanging Tassel (Gonda)
    drawLeaf(474, 1084, -0.82, 1.0);
    drawLeaf(550, 1084, 0.82, 1.0);
    drawLeaf(486, 1172, -0.55, 0.84);
    drawLeaf(538, 1172, 0.55, 0.84);
    drawLeaf(494, 1244, -0.4, 0.72);
    drawLeaf(530, 1244, 0.4, 0.72);

    // Rich golden-saffron zendu cushion blooms meeting at the bottom center V
    drawBloomAt(goldenZendus[1], 472, 1046, 86, -0.35, 0.42);
    drawBloomAt(goldenZendus[2], 552, 1046, 86, 0.35, 0.42);
    drawBloomAt(saffronZendus[0], 512, 1054, 90, 0.1, 0.44);

    // Centerpiece real crimson-red rose medallion sitting proud over the bottom V-junction
    if (roseAssets) {
      drawBloomAt(roseAssets.crimsonRose, 512, 1058, 80, 0.15, 0.5);
    }

    // Regal hanging temple tassel: Mogra collar -> Golden Zendu -> Real Rose -> Mogra -> Saffron Zendu Tip
    drawMograAt(512, 1112, 58, 0.4);
    drawBloomAt(goldenZendus[0], 512, 1158, 80, -0.25, 0.42);
    if (roseAssets) {
      drawBloomAt(roseAssets.raniRoses[4], 512, 1206, 72, 0.2, 0.48);
    }
    drawMograAt(512, 1244, 48, 0.9);
    drawBloomAt(saffronZendus[1], 512, 1280, 62, 0.15, 0.42);

    map.needsUpdate = true;

    // 4. Generate matching soft blurred physical drop-shadow silhouette directly from the zendu-rose haar!
    sCtx.clearRect(0, 0, shadowCanvas.width, shadowCanvas.height);
    sCtx.save();
    sCtx.filter = "blur(9px)";
    sCtx.drawImage(canvas, 0, 0, shadowCanvas.width, shadowCanvas.height);
    sCtx.globalCompositeOperation = "source-in";
    sCtx.fillStyle = "rgba(12, 6, 2, 0.74)";
    sCtx.fillRect(0, 0, shadowCanvas.width, shadowCanvas.height);
    sCtx.restore();
    shadowMap.needsUpdate = true;
  };

  const processHaarImage = (img) => {
    // 1. Chroma-key source studio rose photo at 512x682 (4x faster CPU pass, identical floral density)
    const srcCanvas = document.createElement("canvas");
    srcCanvas.width = 512;
    srcCanvas.height = 682;
    const srcCtx = srcCanvas.getContext("2d", { willReadFrequently: true });
    srcCtx.drawImage(img, 0, 0, 512, 682);
    const imgData = srcCtx.getImageData(0, 0, 512, 682);
    const data = imgData.data;

    for (let i = 0; i < data.length; i += 4) {
      let r = data[i];
      let g = data[i + 1];
      let b = data[i + 2];
      const maxRG = r > g ? r : g;
      const blueExcess = b - maxRG;

      if (blueExcess > 65) {
        data[i + 3] = 0;
        continue;
      } else if (blueExcess > 14) {
        const t = (blueExcess - 14) / (65 - 14);
        data[i + 3] = Math.round((1 - t * t) * 255);
        b = Math.min(b, Math.round(maxRG * 0.88));
      }

      r = Math.min(255, Math.round(r * 0.96));
      g = Math.min(255, Math.round(g * 0.86 + r * 0.04));
      b = Math.min(255, Math.round(b * 0.76));
      data[i] = r;
      data[i + 1] = g;
      data[i + 2] = b;
    }
    srcCtx.putImageData(imgData, 0, 0);

    // 2. Slice real individual studio-photographed roses & mogra with soft organic scalloped petal feathering
    const extractBloom = (sxOrig, syOrig, radOrig) => {
      const sx = Math.round(sxOrig * 0.5);
      const sy = Math.round(syOrig * 0.5);
      const rad = Math.max(12, Math.round(radOrig * 0.5));
      const bc = document.createElement("canvas");
      const sz = rad * 2;
      bc.width = sz;
      bc.height = sz;
      const bCtx = bc.getContext("2d");
      bCtx.drawImage(srcCanvas, sx - rad, sy - rad, sz, sz, 0, 0, sz, sz);
      bCtx.globalCompositeOperation = "destination-in";
      const mask = bCtx.createRadialGradient(rad, rad, rad * 0.52, rad, rad, rad * 0.96);
      mask.addColorStop(0.0, "rgba(255, 255, 255, 1.0)");
      mask.addColorStop(0.76, "rgba(255, 255, 255, 0.94)");
      mask.addColorStop(1.0, "rgba(255, 255, 255, 0.0)");
      bCtx.fillStyle = mask;
      bCtx.fillRect(0, 0, sz, sz);
      return bc;
    };

    const roseAssets = {
      raniRoses: [
        extractBloom(142, 66, 48),
        extractBloom(158, 174, 48),
        extractBloom(884, 68, 48),
        extractBloom(858, 184, 48),
        extractBloom(504, 1148, 52),
      ],
      crimsonRose: extractBloom(506, 1004, 52),
      mograCluster: extractBloom(506, 1074, 48),
    };

    composeHaar(roseAssets);
  };

  if (haarImgSrc) {
    const cachedHaar = getCachedImage(haarImgSrc);
    if (cachedHaar && cachedHaar.complete && cachedHaar.naturalWidth > 0) {
      processHaarImage(cachedHaar);
    } else {
      composeHaar(null);
      loadImageCached(haarImgSrc, processHaarImage);
    }
  } else {
    composeHaar(null);
  }

  return { map, shadowMap };
}

/**
 * Multi-Layered Fresh Pink Rose & Mogra Rosette Bloom Texture for the Sacred Haar Garland
 * variant 0: deep Rani pink rose, variant 1: soft blush-rose pink, variant 2: fresh ivory mogra/jasmine
 */
export function createPinkRoseBloomTexture(variant = 0) {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const cx = size / 2;
  const cy = size / 2;

  ctx.clearRect(0, 0, size, size);

  const palettes = [
    // Deep velvety Rani pink rose
    {
      outer: "#f27ca6",
      mid: "#d9326c",
      inner: "#9c1242",
      core: "#6a0828",
      rim: "rgba(255, 224, 238, 0.65)",
      shadow: "rgba(58, 6, 24, 0.45)",
    },
    // Fresh lush blush-pink rose
    {
      outer: "#fcb2cd",
      mid: "#ea5b8e",
      inner: "#bd2259",
      core: "#830e38",
      rim: "rgba(255, 240, 246, 0.72)",
      shadow: "rgba(74, 12, 34, 0.38)",
    },
    // Fresh ivory-white mogra/jasmine accent floret
    {
      outer: "#fffdf8",
      mid: "#f3eadb",
      inner: "#dfd0b6",
      core: "#c6a868",
      rim: "rgba(255, 255, 255, 0.85)",
      shadow: "rgba(85, 68, 44, 0.30)",
    },
  ];
  const pal = palettes[variant % palettes.length];

  // Soft outer depth ring
  const baseGlow = ctx.createRadialGradient(cx, cy, 24, cx, cy, 118);
  baseGlow.addColorStop(0.0, pal.mid);
  baseGlow.addColorStop(0.76, pal.outer);
  baseGlow.addColorStop(1.0, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = baseGlow;
  ctx.beginPath();
  ctx.arc(cx, cy, 118, 0, Math.PI * 2);
  ctx.fill();

  // Concentric overlapping spiral rose petals (outer -> mid -> inner bud)
  const rings = [
    { count: 7, dist: 56, rx: 48, ry: 42, fill: pal.outer, rotOff: 0.2 },
    { count: 6, dist: 40, rx: 40, ry: 34, fill: pal.mid, rotOff: 0.75 },
    { count: 5, dist: 24, rx: 30, ry: 25, fill: pal.inner, rotOff: 1.3 },
    { count: 4, dist: 11, rx: 19, ry: 16, fill: pal.core, rotOff: 0.4 },
  ];

  rings.forEach((ring) => {
    for (let i = 0; i < ring.count; i++) {
      const a = (i / ring.count) * Math.PI * 2 + ring.rotOff;
      const px = cx + Math.cos(a) * ring.dist;
      const py = cy + Math.sin(a) * ring.dist;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(a + Math.PI / 2);

      // Petal shadow crease
      ctx.fillStyle = pal.shadow;
      ctx.beginPath();
      ctx.ellipse(0, 4, ring.rx * 0.96, ring.ry * 0.96, 0, 0, Math.PI * 2);
      ctx.fill();

      // Velvety petal gradient
      const pg = ctx.createRadialGradient(0, -ring.ry * 0.35, 3, 0, 0, ring.rx);
      pg.addColorStop(0.0, pal.rim);
      pg.addColorStop(0.28, ring.fill);
      pg.addColorStop(1.0, pal.inner);
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.ellipse(0, 0, ring.rx, ring.ry, 0, 0, Math.PI * 2);
      ctx.fill();

      // Delicate curled petal edge highlight
      ctx.strokeStyle = pal.rim;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, ring.rx * 0.86, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      ctx.restore();
    }
  });

  // Tightly furled inner rose spiral heart
  ctx.save();
  ctx.strokeStyle = pal.rim;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  for (let t = 0; t < Math.PI * 3.2; t += 0.18) {
    const r = 2 + t * 2.1;
    const x = cx + Math.cos(t) * r;
    const y = cy + Math.sin(t) * r;
    if (t === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.restore();

  return finalizeCanvasTexture(canvas);
}

/**
 * Sacred Traditional Brass Diva Lamp Teardrop Flame Texture
 */
export function createDivaFlameTexture() {
  const w = 256;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, w, h);

  // Outer warm saffron-orange feathered glow aura
  const aura = ctx.createRadialGradient(w * 0.5, h * 0.62, 10, w * 0.5, h * 0.55, w * 0.48);
  aura.addColorStop(0.0, "rgba(255, 224, 128, 0.95)");
  aura.addColorStop(0.4, "rgba(255, 144, 28, 0.52)");
  aura.addColorStop(0.75, "rgba(220, 74, 8, 0.16)");
  aura.addColorStop(1.0, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, w, h);

  // Sculpted teardrop flame silhouette
  const drawTeardrop = (scaleX, scaleY, yOffset, gradColors) => {
    ctx.save();
    ctx.translate(w * 0.5, h * 0.86 + yOffset);
    ctx.scale(scaleX, scaleY);
    const fg = ctx.createLinearGradient(0, -340, 0, 20);
    gradColors.forEach(([stop, col]) => fg.addColorStop(stop, col));
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.moveTo(0, -340);
    ctx.bezierCurveTo(68, -210, 96, -80, 0, 14);
    ctx.bezierCurveTo(-96, -80, -68, -210, 0, -340);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  drawTeardrop(1.0, 1.0, 0, [
    [0.0, "rgba(255, 118, 18, 0.9)"],
    [0.45, "rgba(255, 192, 54, 0.98)"],
    [0.85, "rgba(255, 242, 184, 1.0)"],
    [1.0, "rgba(120, 170, 255, 0.85)"],
  ]);

  drawTeardrop(0.56, 0.68, -6, [
    [0.0, "rgba(255, 232, 142, 0.95)"],
    [0.5, "rgba(255, 252, 228, 1.0)"],
    [1.0, "rgba(255, 255, 255, 1.0)"],
  ]);

  return finalizeCanvasTexture(canvas);
}

/**
 * Ethereal Soft Curling Fragrant Incense (Agarbatti) Smoke Wisp Texture
 */
export function createIncenseSmokeTexture() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, size, size);

  const puffs = [
    [128, 128, 92, 0.42],
    [104, 110, 64, 0.28],
    [152, 138, 62, 0.26],
    [126, 92, 52, 0.24],
    [130, 158, 56, 0.22],
  ];
  puffs.forEach(([px, py, rad, alpha]) => {
    const g = ctx.createRadialGradient(px, py, 2, px, py, rad);
    g.addColorStop(0.0, `rgba(236, 232, 228, ${alpha})`);
    g.addColorStop(0.5, `rgba(210, 206, 204, ${(alpha * 0.45).toFixed(3)})`);
    g.addColorStop(1.0, "rgba(200, 200, 204, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(px, py, rad, 0, Math.PI * 2);
    ctx.fill();
  });

  return finalizeCanvasTexture(canvas);
}

/**
 * Luxury Matte-Charcoal & Champagne-Gold "ACCOMMODATION — Shri Sant Gajanan Maharaj Visava"
 * Architectural Feature Wall Texture (2880 x 1180, exact 2.44:1 match to Room 3 left wall center panel).
 * Includes sweeping plum/cream corner ribbons, rounded gold highlight badges with crisp bed & dining icons,
 * About Visava champagne pill, Boys Hall & Girls Hall buttons, vertical divider & Accommodation Head contacts.
 */
export function createAccommodationWallTexture() {
  const w = 2880;
  const h = 1180;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const tex = finalizeCanvasTexture(canvas);

  const drawDiamond = (cx, cy, r, fill = "#e2c499") => {
    ctx.save();
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx + r * 1.15, cy);
    ctx.lineTo(cx, cy + r);
    ctx.lineTo(cx - r * 1.15, cy);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  const drawOrnamentalRule = (cx, cy, halfLen, diamondR = 9) => {
    ctx.save();
    const g = ctx.createLinearGradient(cx - halfLen, cy, cx + halfLen, cy);
    g.addColorStop(0.0, "rgba(226, 196, 153, 0)");
    g.addColorStop(0.18, "rgba(226, 196, 153, 0.72)");
    g.addColorStop(0.5, "rgba(244, 218, 178, 0.95)");
    g.addColorStop(0.82, "rgba(226, 196, 153, 0.72)");
    g.addColorStop(1.0, "rgba(226, 196, 153, 0)");
    ctx.strokeStyle = g;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cx - halfLen, cy);
    ctx.lineTo(cx + halfLen, cy);
    ctx.stroke();
    if (diamondR > 0) drawDiamond(cx, cy, diamondR, "#ebd0a6");
    ctx.restore();
  };

  const drawBedIcon = (cx, cy, scale = 1.0, color = "#efe3d0") => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Left vertical headboard post
    ctx.beginPath();
    ctx.roundRect(-42, -26, 9, 54, 4);
    ctx.fill();

    // Right vertical footboard leg
    ctx.beginPath();
    ctx.roundRect(36, 4, 9, 24, 3);
    ctx.fill();

    // Main horizontal bed base rail
    ctx.beginPath();
    ctx.roundRect(-40, 6, 84, 12, 4);
    ctx.fill();

    // Rounded sleeper head / pillow circle
    ctx.beginPath();
    ctx.arc(-20, -10, 8.5, 0, Math.PI * 2);
    ctx.fill();

    // Soft arched blanket / mattress body
    ctx.beginPath();
    ctx.roundRect(-7, -15, 50, 17, [10, 10, 2, 2]);
    ctx.fill();

    ctx.restore();
  };

  const drawCutleryIcon = (cx, cy, scale = 1.0, color = "#efe3d0") => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.lineCap = "round";

    // Fork (left)
    ctx.lineWidth = 4.2;
    [-22, -14, -6].forEach((tx) => {
      ctx.beginPath();
      ctx.moveTo(tx, -30);
      ctx.lineTo(tx, -6);
      ctx.stroke();
    });
    ctx.beginPath();
    ctx.moveTo(-22, -6);
    ctx.quadraticCurveTo(-14, 4, -6, -6);
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(-17.5, 0, 7, 34, 3.5);
    ctx.fill();

    // Spoon (right)
    ctx.beginPath();
    ctx.ellipse(17, -14, 11.5, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(13.5, 0, 7, 34, 3.5);
    ctx.fill();

    ctx.restore();
  };

  const drawPhoneIcon = (cx, cy, size = 24, color = "#eadbc6") => {
    ctx.save();
    ctx.translate(cx, cy);
    const s = size / 24;
    ctx.scale(s, s);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-9, -11);
    ctx.lineTo(-4, -11);
    ctx.quadraticCurveTo(-2, -11, -1, -8);
    ctx.lineTo(0, -4);
    ctx.quadraticCurveTo(0, -2, -2, -1);
    ctx.lineTo(-4, 1);
    ctx.quadraticCurveTo(-1, 5, 3, 7);
    ctx.lineTo(5, 5);
    ctx.quadraticCurveTo(7, 4, 9, 5);
    ctx.lineTo(12, 7);
    ctx.quadraticCurveTo(13, 8, 12, 11);
    ctx.lineTo(9, 13);
    ctx.quadraticCurveTo(2, 14, -6, 6);
    ctx.quadraticCurveTo(-13, -1, -12, -9);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  const drawMailIcon = (cx, cy, size = 26, color = "#eadbc6") => {
    ctx.save();
    ctx.translate(cx, cy);
    const s = size / 26;
    ctx.scale(s, s);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(-14, -9.5, 28, 19, 3);
    ctx.fill();
    // Crisp dark envelope V-flap cutout
    ctx.strokeStyle = "#221d1b";
    ctx.lineWidth = 2.6;
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(-12.5, -8);
    ctx.lineTo(0, 1.8);
    ctx.lineTo(12.5, -8);
    ctx.stroke();
    ctx.restore();
  };

  const paint = () => {
    // 1. Matte Warm-Charcoal Architectural Plaster Wall Base
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0.0, "#24201e");
    bg.addColorStop(0.32, "#2b2522");
    bg.addColorStop(0.68, "#25201d");
    bg.addColorStop(1.0, "#1d1917");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle overhead warm gallery spotlight pools along top ceiling edge
    [0.14, 0.38, 0.62, 0.88].forEach((px) => {
      const sp = ctx.createRadialGradient(w * px, h * 0.02, 12, w * px, h * 0.14, w * 0.2);
      sp.addColorStop(0.0, "rgba(255, 224, 174, 0.24)");
      sp.addColorStop(0.45, "rgba(218, 168, 108, 0.08)");
      sp.addColorStop(1.0, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = sp;
      ctx.fillRect(0, 0, w, h * 0.55);
    });

    // Soft warm amber vertical cove glow along extreme left & right panel edges
    const leftGlow = ctx.createLinearGradient(0, 0, w * 0.075, 0);
    leftGlow.addColorStop(0.0, "rgba(255, 212, 146, 0.34)");
    leftGlow.addColorStop(0.45, "rgba(218, 152, 80, 0.09)");
    leftGlow.addColorStop(1.0, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = leftGlow;
    ctx.fillRect(0, 0, w * 0.08, h);

    const rightGlow = ctx.createLinearGradient(w, 0, w * 0.925, 0);
    rightGlow.addColorStop(0.0, "rgba(255, 212, 146, 0.34)");
    rightGlow.addColorStop(0.45, "rgba(218, 152, 80, 0.09)");
    rightGlow.addColorStop(1.0, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = rightGlow;
    ctx.fillRect(w * 0.92, 0, w * 0.08, h);

    // Ultra-fine Venetian matte plaster micro-texture
    for (let i = 0; i < 6400; i++) {
      const gx = (i * 419 + Math.floor(i / 23) * 17) % w;
      const gy = (i * 277 + Math.floor(i / 19) * 31) % h;
      ctx.fillStyle = i % 2 === 0 ? "rgba(255, 238, 214, 0.018)" : "rgba(0, 0, 0, 0.036)";
      ctx.fillRect(gx, gy, 3, 3);
    }

    // 2. Signature Flowing Organic Corner Sweeps (Champagne Cream & Muted Plum Ribbons)
    ctx.save();
    // TOP-LEFT SWEEP
    const tlCream = ctx.createLinearGradient(0, 0, w * 0.14, h * 0.36);
    tlCream.addColorStop(0.0, "#e5d7c6");
    tlCream.addColorStop(1.0, "#c8b49d");
    ctx.fillStyle = tlCream;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w * 0.105, 0);
    ctx.quadraticCurveTo(w * 0.032, h * 0.15, 0, h * 0.33);
    ctx.closePath();
    ctx.fill();

    const tlPlum = ctx.createLinearGradient(0, h * 0.04, w * 0.16, h * 0.44);
    tlPlum.addColorStop(0.0, "#5e3e50");
    tlPlum.addColorStop(0.55, "#745266");
    tlPlum.addColorStop(1.0, "#4c3140");
    ctx.fillStyle = tlPlum;
    ctx.beginPath();
    ctx.moveTo(w * 0.105, 0);
    ctx.lineTo(w * 0.155, 0);
    ctx.quadraticCurveTo(w * 0.056, h * 0.19, 0, h * 0.48);
    ctx.lineTo(0, h * 0.33);
    ctx.quadraticCurveTo(w * 0.032, h * 0.15, w * 0.105, 0);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(232, 204, 166, 0.72)";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(w * 0.155, 0);
    ctx.quadraticCurveTo(w * 0.056, h * 0.19, 0, h * 0.48);
    ctx.stroke();

    // BOTTOM-LEFT SWEEP
    const blPlum = ctx.createLinearGradient(0, h * 0.78, w * 0.14, h);
    blPlum.addColorStop(0.0, "#725163");
    blPlum.addColorStop(1.0, "#4a2f3e");
    ctx.fillStyle = blPlum;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.8);
    ctx.quadraticCurveTo(w * 0.068, h * 0.88, w * 0.118, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    const blCream = ctx.createLinearGradient(0, h * 0.72, w * 0.24, h);
    blCream.addColorStop(0.0, "#e5d5c1");
    blCream.addColorStop(0.55, "#d8c3aa");
    blCream.addColorStop(1.0, "#bfa68b");
    ctx.fillStyle = blCream;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.725);
    ctx.quadraticCurveTo(w * 0.095, h * 0.815, w * 0.235, h);
    ctx.lineTo(w * 0.198, h);
    ctx.quadraticCurveTo(w * 0.082, h * 0.855, 0, h * 0.785);
    ctx.closePath();
    ctx.fill();

    // BOTTOM-RIGHT SWEEP
    const brPlum = ctx.createLinearGradient(w * 0.82, h * 0.94, w, h * 0.87);
    brPlum.addColorStop(0.0, "#4c3241");
    brPlum.addColorStop(1.0, "#755466");
    ctx.fillStyle = brPlum;
    ctx.beginPath();
    ctx.moveTo(w * 0.825, h);
    ctx.quadraticCurveTo(w * 0.935, h * 0.96, w, h * 0.885);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    const brCream = ctx.createLinearGradient(w * 0.76, h, w, h * 0.86);
    brCream.addColorStop(0.0, "#bda488");
    brCream.addColorStop(0.6, "#dfd0bc");
    brCream.addColorStop(1.0, "#eadcc8");
    ctx.fillStyle = brCream;
    ctx.beginPath();
    ctx.moveTo(w * 0.77, h);
    ctx.quadraticCurveTo(w * 0.92, h * 0.968, w, h * 0.855);
    ctx.lineTo(w, h * 0.888);
    ctx.quadraticCurveTo(w * 0.925, h * 0.978, w * 0.818, h);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 3. TOP CENTER HEADING: ─────  ACCOMMODATION  ─────
    const topCx = w * 0.5;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '700 102px "Space Grotesk", "Montserrat", sans-serif';
    ctx.fillStyle = "#efe3d0";
    ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
    ctx.shadowBlur = 12;
    ctx.fillText("ACCOMMODATION", topCx, h * 0.112);
    ctx.shadowBlur = 0;

    [-1, 1].forEach((dir) => {
      const x1 = topCx + dir * 480;
      const x2 = topCx + dir * 820;
      const lg = ctx.createLinearGradient(x1, 0, x2, 0);
      lg.addColorStop(0.0, "rgba(238, 214, 178, 0.95)");
      lg.addColorStop(1.0, "rgba(238, 214, 178, 0.0)");
      ctx.strokeStyle = lg;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(x1, h * 0.112);
      ctx.lineTo(x2, h * 0.112);
      ctx.stroke();
      ctx.fillStyle = "#f0d8b2";
      ctx.beginPath();
      ctx.arc(x1, h * 0.112, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // 4. TWO HIGHLIGHT ROUNDED BADGES BELOW HEADER
    const mainCx = w * 0.448;
    const badgeW = 635;
    const badgeH = 148;
    const badgeGap = 54;
    const badgeY = h * 0.184;

    const drawHighlightBadge = (bx, iconFn, topLine, bottomLine) => {
      ctx.save();
      ctx.fillStyle = "rgba(22, 18, 16, 0.56)";
      ctx.strokeStyle = "#e0c298";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.roundRect(bx, badgeY, badgeW, badgeH, 28);
      ctx.fill();
      ctx.stroke();

      iconFn(bx + 105, badgeY + badgeH * 0.52, 1.12, "#f0e3cf");

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const textCx = bx + badgeW * 0.6;
      ctx.font = '500 33px "Space Grotesk", "Inter", sans-serif';
      ctx.fillStyle = "#eadec9";
      ctx.fillText(topLine, textCx, badgeY + badgeH * 0.35);

      ctx.font = '700 41px "Space Grotesk", "Inter", sans-serif';
      ctx.fillStyle = "#f6ecdc";
      ctx.fillText(bottomLine, textCx, badgeY + badgeH * 0.69);
      ctx.restore();
    };

    const leftBadgeX = w * 0.5 - badgeW - badgeGap / 2;
    const rightBadgeX = w * 0.5 + badgeGap / 2;
    drawHighlightBadge(leftBadgeX, drawBedIcon, "ACCOMMODATION", "COMPLETELY FREE");
    drawHighlightBadge(rightBadgeX, drawCutleryIcon, "FOOD & SNACKS", "COMPLETELY FREE");

    // 5. MAIN LEFT-CENTER CONTENT COLUMN (Aligned cleanly left of vertical divider)
    const pillW = 1220;
    const pillH = 88;
    const pillX = mainCx - pillW / 2;
    const pillY = h * 0.358;

    [-1, 1].forEach((dir) => {
      const startX = mainCx + dir * (pillW / 2 + 24);
      const endX = mainCx + dir * (pillW / 2 + 210);
      const pg = ctx.createLinearGradient(startX, 0, endX, 0);
      pg.addColorStop(0.0, "rgba(235, 207, 166, 0.92)");
      pg.addColorStop(1.0, "rgba(235, 207, 166, 0.0)");
      ctx.strokeStyle = pg;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(startX, pillY + pillH / 2);
      ctx.lineTo(endX, pillY + pillH / 2);
      ctx.stroke();
      drawDiamond(startX + dir * 24, pillY + pillH / 2, 7.5, "#ebd0a6");
    });

    const pillGrad = ctx.createLinearGradient(pillX, pillY, pillX + pillW, pillY);
    pillGrad.addColorStop(0.0, "#dec9b0");
    pillGrad.addColorStop(0.5, "#ead9c4");
    pillGrad.addColorStop(1.0, "#dcc6ab");
    ctx.fillStyle = pillGrad;
    ctx.beginPath();
    ctx.roundRect(pillX, pillY, pillW, pillH, pillH / 2);
    ctx.fill();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '700 50px "Lora", Georgia, serif';
    ctx.fillStyle = "#221712";
    ctx.fillText("About Shri Sant Gajanan Maharaj Visava", mainCx, pillY + pillH / 2 + 2);

    // Description paragraph
    ctx.font = '400 37px "Space Grotesk", "Inter", sans-serif';
    ctx.fillStyle = "#eee5d8";
    ctx.fillText(
      "Shri Sant Gajanan Maharaj Visava offers a lush green, peaceful campus equipped",
      mainCx,
      h * 0.49
    );
    ctx.fillText(
      "with state-of-the-art facilities. A serene environment for learning and innovation.",
      mainCx,
      h * 0.544
    );

    drawOrnamentalRule(mainCx, h * 0.606, 480, 9.5);

    ctx.font = 'italic 500 41px "Lora", Georgia, serif';
    ctx.fillStyle = "#f2e6d5";
    ctx.fillText("Traveling from afar? We've got you covered.", mainCx, h * 0.664);

    ctx.font = '400 36px "Space Grotesk", "Inter", sans-serif';
    ctx.fillStyle = "#e6dccd";
    ctx.fillText("Secure comfortable stays at our campus hostels.", mainCx, h * 0.718);

    // Two Large Hostel Showcase Buttons: BOYS HALL & GIRLS HALL
    const hallW = 605;
    const hallH = 148;
    const hallGap = 72;
    const hallY = h * 0.774;

    const drawHallButton = (hx, label) => {
      ctx.save();
      ctx.fillStyle = "rgba(22, 18, 16, 0.58)";
      ctx.strokeStyle = "#e0bc88";
      ctx.lineWidth = 3.0;
      ctx.beginPath();
      ctx.roundRect(hx, hallY, hallW, hallH, 30);
      ctx.fill();
      ctx.stroke();

      drawBedIcon(hx + 128, hallY + hallH * 0.52, 1.24, "#f0e3cf");

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = '700 47px "Space Grotesk", "Montserrat", sans-serif';
      ctx.fillStyle = "#f4e8d6";
      ctx.fillText(label, hx + hallW * 0.62, hallY + hallH * 0.52);
      ctx.restore();
    };

    drawHallButton(mainCx - hallW - hallGap / 2, "BOYS HALL");
    drawHallButton(mainCx + hallGap / 2, "GIRLS HALL");

    drawOrnamentalRule(mainCx, h * 0.955, 760, 14);

    // 6. VERTICAL THIN CHAMPAGNE-GOLD DIVIDER LINE
    const divX = w * 0.775;
    const vg = ctx.createLinearGradient(0, h * 0.3, 0, h * 0.92);
    vg.addColorStop(0.0, "rgba(224, 194, 152, 0.0)");
    vg.addColorStop(0.14, "rgba(224, 194, 152, 0.65)");
    vg.addColorStop(0.86, "rgba(224, 194, 152, 0.65)");
    vg.addColorStop(1.0, "rgba(224, 194, 152, 0.0)");
    ctx.strokeStyle = vg;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(divX, h * 0.3);
    ctx.lineTo(divX, h * 0.92);
    ctx.stroke();

    // 7. RIGHT COLUMN: ACCOMMODATION HEAD CONTACTS
    const rightCx = w * 0.888;
    const headPillW = 436;
    const headPillH = 74;
    const headPillX = rightCx - headPillW / 2;
    const headPillY = h * 0.312;

    const headGrad = ctx.createLinearGradient(headPillX, headPillY, headPillX + headPillW, headPillY);
    headGrad.addColorStop(0.0, "#dec9b0");
    headGrad.addColorStop(0.5, "#ebdac5");
    headGrad.addColorStop(1.0, "#dcc6ab");
    ctx.fillStyle = headGrad;
    ctx.beginPath();
    ctx.roundRect(headPillX, headPillY, headPillW, headPillH, headPillH / 2);
    ctx.fill();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '700 33px "Space Grotesk", "Montserrat", sans-serif';
    ctx.fillStyle = "#221712";
    ctx.fillText("ACCOMMODATION HEAD", rightCx, headPillY + headPillH / 2 + 1);

    const drawContactBlock = (baseY, name, phone, email) => {
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = '600 44px "Space Grotesk", "Inter", sans-serif';
      ctx.fillStyle = "#f2e6d5";
      ctx.fillText(name, rightCx, baseY);

      ctx.font = '400 29px "Space Grotesk", "Inter", sans-serif';
      ctx.fillStyle = "#e2d8cb";
      const phoneW = ctx.measureText(phone).width;
      const phoneStartX = rightCx - (phoneW + 38) / 2;
      drawPhoneIcon(phoneStartX + 10, baseY + 66, 22, "#ebd9be");
      ctx.textAlign = "left";
      ctx.fillText(phone, phoneStartX + 34, baseY + 67);

      ctx.font = '400 27px "Space Grotesk", "Inter", sans-serif';
      ctx.fillStyle = "#ded4c6";
      const emailW = ctx.measureText(email).width;
      const emailStartX = rightCx - (emailW + 38) / 2;
      drawMailIcon(emailStartX + 12, baseY + 120, 24, "#ebd9be");
      ctx.fillText(email, emailStartX + 36, baseY + 121);
    };

    drawContactBlock(h * 0.456, "Ajinkya Surange", "+91 98247 50999", "surangeajinkya@gmail.com");

    drawOrnamentalRule(rightCx, h * 0.648, 225, 7.5);

    drawContactBlock(h * 0.722, "Prarthana Kale", "+91 93247 44249", "pkale2001@gmail.com");

    tex.needsUpdate = true;
  };

  paint();
  repaintWhenFontsReady(paint);
  return tex;
}

export function createSocialWelfareTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  const tex = finalizeCanvasTexture(canvas);

  const paint = () => {
    const w = canvas.width;
    const h = canvas.height;

    // Deep starry indigo-plum space gradient (exact match to 00:53 - 00:54)
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#1c1830");
    bg.addColorStop(0.48, "#28223e");
    bg.addColorStop(1, "#1a172e");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle cosmic glow
    const neb = ctx.createRadialGradient(w * 0.52, h * 0.45, 40, w * 0.52, h * 0.45, w * 0.45);
    neb.addColorStop(0, "rgba(128, 92, 165, 0.24)");
    neb.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = neb;
    ctx.fillRect(0, 0, w, h);

    // Crisp cosmic stars
    for (let i = 0; i < 220; i++) {
      const sx = ((i * 397) % w);
      const sy = ((i * 613) % h);
      const sr = 1 + (i % 3) * 0.7;
      ctx.fillStyle = `rgba(255, 250, 255, ${0.25 + (i % 5) * 0.15})`;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Typography matching 00:54 EXACTLY
    const lx = w * 0.14;
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";

    ctx.font = '800 84px "Orbitron", "Bruno Ace SC", sans-serif';
    ctx.fillStyle = "#ffffff";
    ctx.fillText("SOCIAL WELFARE", lx, h * 0.38);

    ctx.font = '500 36px "Space Grotesk", "Inter", sans-serif';
    ctx.fillStyle = "#de756e";
    drawWrappedText(
      ctx,
      "We drive social change and technical excellence through innovation and perseverance.",
      lx,
      h * 0.53,
      640,
      54
    );
    drawWrappedText(
      ctx,
      "Every launch carries more than payload. It carries the people it is built for.",
      lx + 720,
      h * 0.53,
      640,
      54
    );

    tex.needsUpdate = true;
  };

  paint();
  repaintWhenFontsReady(paint);
  return tex;
}

// ============================================================================
// ROOM 4 & 5 TEXTURES — CYBER GRID FLOOR, HOLOGRAPHIC WINGS & REGISTER PANEL
// ============================================================================

export function createCyberFloorTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#d5dfe7";
  ctx.fillRect(0, 0, 1024, 1024);

  const tiles = 8;
  const step = 1024 / tiles;
  for (let r = 0; r < tiles; r++) {
    for (let c = 0; c < tiles; c++) {
      ctx.fillStyle = (r + c) % 2 === 0 ? "#dae4ec" : "#cfd9e2";
      ctx.fillRect(c * step + 2, r * step + 2, step - 4, step - 4);
    }
  }

  ctx.strokeStyle = "rgba(95, 130, 158, 0.25)";
  ctx.lineWidth = 2;
  for (let i = 0; i <= tiles; i++) {
    const p = i * step;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, 1024);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(1024, p);
    ctx.stroke();
  }

  return finalizeCanvasTexture(canvas, 5, 5);
}

/**
 * Translucent Glowing Cyan Glass Wing Panel with crisp white line-art
 * NEURAL NETWORK (left) and HUMANOID ROBOT (right) matching 00:59 - 01:10
 */
export function createHologramWingTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  const tex = finalizeCanvasTexture(canvas);

  const paint = () => {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Translucent luminous cyan glass backing
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "rgba(76, 212, 255, 0.78)");
    bg.addColorStop(0.5, "rgba(42, 185, 240, 0.62)");
    bg.addColorStop(1, "rgba(76, 212, 255, 0.78)");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle holographic grid overlay
    ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
    ctx.lineWidth = 1.5;
    for (let x = 0; x < w; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Crisp bright border frame
    ctx.strokeStyle = "rgba(210, 248, 255, 0.85)";
    ctx.lineWidth = 6;
    ctx.strokeRect(10, 10, w - 20, h - 20);

    // ---------------- LEFT WING: NEURAL NETWORK DIAGRAM ----------------
    const lx = w * 0.115;
    const ly = h * 0.44;
    ctx.strokeStyle = "#ffffff";
    ctx.fillStyle = "#ffffff";
    ctx.lineWidth = 4;

    const netNodes = [
      [lx - 80, ly - 95],
      [lx - 95, ly],
      [lx - 80, ly + 95],
      [lx, ly - 130],
      [lx - 15, ly - 45],
      [lx + 15, ly + 45],
      [lx, ly + 130],
      [lx + 80, ly - 80],
      [lx + 92, ly + 10],
      [lx + 78, ly + 95],
    ];
    // Connections
    ctx.strokeStyle = "rgba(255, 255, 255, 0.78)";
    ctx.lineWidth = 3;
    for (let i = 0; i < netNodes.length; i++) {
      for (let j = i + 1; j < netNodes.length; j++) {
        const d = Math.hypot(netNodes[i][0] - netNodes[j][0], netNodes[i][1] - netNodes[j][1]);
        if (d < 155) {
          ctx.beginPath();
          ctx.moveTo(netNodes[i][0], netNodes[i][1]);
          ctx.lineTo(netNodes[j][0], netNodes[j][1]);
          ctx.stroke();
        }
      }
    }
    // Nodes
    netNodes.forEach(([nx, ny]) => {
      ctx.beginPath();
      ctx.arc(nx, ny, 14, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(56, 200, 250, 0.9)";
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 4;
      ctx.stroke();
    });

    ctx.textAlign = "center";
    ctx.font = '700 26px "JetBrains Mono", monospace';
    ctx.fillStyle = "#ffffff";
    ctx.fillText("NEURAL NETWORK", lx, ly + 215);

    // ---------------- RIGHT WING: HUMANOID ROBOT LINE ART ----------------
    const rx = w * 0.885;
    const ry = h * 0.44;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 5;

    // Antenna
    ctx.beginPath();
    ctx.moveTo(rx, ry - 140);
    ctx.lineTo(rx, ry - 185);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(rx, ry - 196, 11, 0, Math.PI * 2);
    ctx.stroke();

    // Rounded Robot Head
    ctx.beginPath();
    ctx.roundRect(rx - 78, ry - 140, 156, 118, 28);
    ctx.stroke();

    // Robot Eyes
    ctx.beginPath();
    ctx.arc(rx - 30, ry - 86, 16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(rx + 30, ry - 86, 16, 0, Math.PI * 2);
    ctx.stroke();

    // Smile / visor line
    ctx.beginPath();
    ctx.moveTo(rx - 26, ry - 48);
    ctx.lineTo(rx + 26, ry - 48);
    ctx.stroke();

    // Ears
    ctx.strokeRect(rx - 96, ry - 102, 18, 42);
    ctx.strokeRect(rx + 78, ry - 102, 18, 42);

    // Neck & Torso
    ctx.strokeRect(rx - 24, ry - 22, 48, 24);
    ctx.beginPath();
    ctx.roundRect(rx - 90, ry + 2, 180, 145, 22);
    ctx.stroke();

    // Chest core dial
    ctx.beginPath();
    ctx.roundRect(rx - 44, ry + 36, 88, 62, 10);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(rx - 14, ry + 67, 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(rx + 18, ry + 67, 10, 0, Math.PI * 2);
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.font = '700 26px "JetBrains Mono", monospace';
    ctx.fillStyle = "#ffffff";
    ctx.fillText("HUMANOID ROBOT", rx, ry + 215);

    tex.needsUpdate = true;
  };

  paint();
  repaintWhenFontsReady(paint);
  return tex;
}

/**
 * Center Dark Navy-Blue "REGISTER NOW" Screen Panel matching 00:58 - 01:10
 */
export function createRegisterPanelTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1152;
  const ctx = canvas.getContext("2d");
  const tex = finalizeCanvasTexture(canvas);

  const paint = () => {
    const w = canvas.width;
    const h = canvas.height;

    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#0b243b");
    bg.addColorStop(0.5, "#0d2b47");
    bg.addColorStop(1, "#081c30");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle cyan ambient dots / stars inside panel
    for (let i = 0; i < 110; i++) {
      const sx = (i * 443) % w;
      const sy = (i * 271) % h;
      ctx.fillStyle = `rgba(180, 235, 255, ${0.15 + (i % 4) * 0.14})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 1.5 + (i % 3) * 0.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Fine outer border
    ctx.strokeStyle = "rgba(120, 225, 255, 0.35)";
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, w - 16, h - 16);

    const lx = w * 0.14;
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";

    ctx.font = '800 94px "Orbitron", "Bruno Ace SC", sans-serif';
    ctx.fillStyle = "#ffffff";
    ctx.fillText("REGISTER NOW", lx, h * 0.39);

    ctx.font = '400 38px "Space Grotesk", "Inter", sans-serif';
    ctx.fillStyle = "rgba(224, 240, 252, 0.92)";
    drawWrappedText(
      ctx,
      "Techkriti'27 at IIT Kanpur: four days of summits, competitions, hackathons and nights to remember.",
      lx,
      h * 0.54,
      640,
      58
    );
    drawWrappedText(
      ctx,
      "Tap this panel to register. The next idea is yours.",
      lx + 740,
      h * 0.54,
      620,
      58
    );

    tex.needsUpdate = true;
  };

  paint();
  repaintWhenFontsReady(paint);
  return tex;
}

/**
 * Room 3 Calacatta Marble Gallery Wall Heading ("GALLERY")
 * Warm espresso-gold typography with champagne-gold ornamental flanking rules
 */
export function createGalleryWallTitleTexture() {
  const w = 1400;
  const h = 180;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const tex = finalizeCanvasTexture(canvas);

  const paint = () => {
    ctx.clearRect(0, 0, w, h);

    // Soft warm parchment-cream pill backdrop behind heading for crisp legibility over marble veins
    const pillGrad = ctx.createRadialGradient(w / 2, h / 2, 30, w / 2, h / 2, 460);
    pillGrad.addColorStop(0.0, "rgba(255, 248, 236, 0.78)");
    pillGrad.addColorStop(0.65, "rgba(248, 236, 214, 0.42)");
    pillGrad.addColorStop(1.0, "rgba(248, 236, 214, 0)");
    ctx.fillStyle = pillGrad;
    ctx.fillRect(0, 0, w, h);

    // Champagne-gold ornamental flanking rules & diamonds
    const cy = h * 0.52;
    const drawRule = (x0, x1) => {
      const g = ctx.createLinearGradient(x0, cy, x1, cy);
      g.addColorStop(0, "rgba(186, 134, 62, 0)");
      g.addColorStop(0.5, "rgba(202, 148, 72, 0.92)");
      g.addColorStop(1, "rgba(186, 134, 62, 0)");
      ctx.strokeStyle = g;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x0, cy);
      ctx.lineTo(x1, cy);
      ctx.stroke();
    };
    drawRule(120, 445);
    drawRule(955, 1280);

    [445, 955].forEach((dx) => {
      ctx.fillStyle = "#c99242";
      ctx.beginPath();
      ctx.moveTo(dx, cy - 8);
      ctx.lineTo(dx + 9, cy);
      ctx.lineTo(dx, cy + 8);
      ctx.lineTo(dx - 9, cy);
      ctx.closePath();
      ctx.fill();
    });

    // Uppercase GALLERY title matching Room 3 sanctuary luxury palette
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '800 72px "Cinzel", "Orbitron", Georgia, serif';
    ctx.shadowColor = "rgba(255, 250, 240, 0.85)";
    ctx.shadowBlur = 16;
    ctx.fillStyle = "#26170b";
    ctx.fillText("G A L L E R Y", w / 2, cy + 2);
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "rgba(210, 158, 82, 0.55)";
    ctx.lineWidth = 1.6;
    ctx.strokeText("G A L L E R Y", w / 2, cy + 2);

    tex.needsUpdate = true;
  };

  paint();
  repaintWhenFontsReady(paint);
  return tex;
}

/**
 * Room 3 Gallery Wall Scrolling Marquee Row Texture
 * Transparent background so Calacatta veined marble shows seamlessly behind photo cards
 */
export function createGalleryMarqueeRowTexture(imageUrls = []) {
  const w = 2560;
  const h = 200;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(0.44, 1);

  const count = Math.max(1, imageUrls.length);
  const slotW = w / count;
  const padX = 8;
  const padY = 14;
  const cardW = slotW - padX * 2;
  const cardH = h - padY * 2;
  const radius = 12;

  const drawChrome = () => {
    ctx.strokeStyle = "rgba(196, 156, 98, 0.34)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.lineTo(w, 2);
    ctx.moveTo(0, h - 2);
    ctx.lineTo(w, h - 2);
    ctx.stroke();
  };

  drawChrome();

  // Initial warm translucent placeholders while images decode
  for (let i = 0; i < count; i++) {
    const x = i * slotW + padX;
    const y = padY;
    ctx.save();
    ctx.fillStyle = "rgba(246, 236, 218, 0.42)";
    ctx.beginPath();
    ctx.roundRect(x, y, cardW, cardH, radius);
    ctx.fill();
    ctx.strokeStyle = "rgba(226, 196, 153, 0.85)";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
  }
  tex.needsUpdate = true;

  imageUrls.forEach((src, i) => {
    if (!src) return;
    loadImageCached(src, (img) => {
      const x = i * slotW + padX;
      const y = padY;
      ctx.save();
      ctx.clearRect(x - 4, y - 4, cardW + 8, cardH + 8);
      ctx.shadowColor = "rgba(38, 22, 10, 0.28)";
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 4;
      ctx.fillStyle = "#1a120b";
      ctx.beginPath();
      ctx.roundRect(x, y, cardW, cardH, radius);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;

      ctx.beginPath();
      ctx.roundRect(x, y, cardW, cardH, radius);
      ctx.clip();

      // object-fit: cover crop
      const imgAspect = (img.naturalWidth || img.width || 16) / (img.naturalHeight || img.height || 9);
      const cardAspect = cardW / cardH;
      let sx = 0;
      let sy = 0;
      let sw = img.naturalWidth || img.width;
      let sh = img.naturalHeight || img.height;
      if (imgAspect > cardAspect) {
        sw = sh * cardAspect;
        sx = ((img.naturalWidth || img.width) - sw) * 0.5;
      } else {
        sh = sw / cardAspect;
        sy = ((img.naturalHeight || img.height) - sh) * 0.5;
      }
      ctx.drawImage(img, sx, sy, sw, sh, x, y, cardW, cardH);
      ctx.restore();

      // Crisp champagne-gold card border
      ctx.save();
      ctx.strokeStyle = "rgba(226, 196, 153, 0.9)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(x, y, cardW, cardH, radius);
      ctx.stroke();
      ctx.restore();

      drawChrome();
      tex.needsUpdate = true;
    });
  });

  return tex;
}

/**
 * Room 3 Gallery Wall Center 16:9 Featured Video Fallback Frame
 * Displayed in 3D before/after the live YouTube iframe overlay locks onto the frame
 */
export function createGalleryVideoPlaceholderTexture(thumbnailSrc) {
  const w = 1280;
  const h = 720;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const tex = finalizeCanvasTexture(canvas);

  const paintOverlay = () => {
    // Subtle dark vignette + champagne-gold inner frame + play badge
    const scrim = ctx.createRadialGradient(w / 2, h / 2, 120, w / 2, h / 2, w * 0.7);
    scrim.addColorStop(0, "rgba(20, 13, 8, 0.25)");
    scrim.addColorStop(1, "rgba(12, 8, 5, 0.65)");
    ctx.fillStyle = scrim;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(230, 194, 132, 0.85)";
    ctx.lineWidth = 6;
    ctx.strokeRect(10, 10, w - 20, h - 20);

    // Centered circular champagne-gold play badge
    const cx = w / 2;
    const cy = h / 2 - 12;
    ctx.save();
    ctx.fillStyle = "rgba(22, 14, 8, 0.82)";
    ctx.strokeStyle = "#ebd0a6";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, 56, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#f4dab2";
    ctx.beginPath();
    ctx.moveTo(cx - 16, cy - 22);
    ctx.lineTo(cx + 26, cy);
    ctx.lineTo(cx - 16, cy + 22);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '700 24px "Orbitron", "Space Grotesk", sans-serif';
    ctx.fillStyle = "#f6e7ce";
    ctx.fillText("FEATURE VIDEO", cx, cy + 88);

    tex.needsUpdate = true;
  };

  ctx.fillStyle = "#140e09";
  ctx.fillRect(0, 0, w, h);
  paintOverlay();

  if (thumbnailSrc) {
    loadImageCached(thumbnailSrc, (img) => {
      const iw = img.naturalWidth || img.width;
      const ih = img.naturalHeight || img.height;
      const imgAspect = iw / ih;
      const targetAspect = w / h;
      let sx = 0;
      let sy = 0;
      let sw = iw;
      let sh = ih;
      if (imgAspect > targetAspect) {
        sw = ih * targetAspect;
        sx = (iw - sw) * 0.5;
      } else {
        sh = iw / targetAspect;
        sy = (ih - sh) * 0.5;
      }
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
      paintOverlay();
    });
  }

  return tex;
}

/**
 * Room 4 Matte Brown Architectural Flooring (Seamless Diffuse + Tactile Matte Bump Map)
 * Large-format honed warm matte brown stone/porcelain slabs harmonizing with Room 4's
 * walnut-brown & cream POP ceiling, smoked-walnut boards, and warm sandstone plaster walls.
 */
export function createRoom4MatteBrownFloorMaps() {
  const size = 1024;
  const cells = 2; // 2x2 large-format architectural slabs per tile
  const cellSize = size / cells;

  // 1. Matte Brown Diffuse Canvas
  const diffCanvas = document.createElement("canvas");
  diffCanvas.width = size;
  diffCanvas.height = size;
  const ctx = diffCanvas.getContext("2d");

  // Deep matte espresso-brown grout base
  ctx.fillStyle = "#2b1a10";
  ctx.fillRect(0, 0, size, size);

  // 2. Tactile Matte Bump Canvas
  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext("2d");
  bCtx.fillStyle = "#343434";
  bCtx.fillRect(0, 0, size, size);

  // Tightly harmonized rich matte cocoa-walnut brown slab tones (subtle natural variation, zero checkerboard)
  const slabTones = [
    ["#61422c", "#583b27"],
    ["#674730", "#5d3f2a"],
    ["#5b3d28", "#64442e"],
    ["#63432d", "#593c28"],
  ];

  const halfGrout = 1.5;

  for (let row = 0; row < cells; row++) {
    for (let col = 0; col < cells; col++) {
      const idx = row * cells + col;
      const sx = col * cellSize;
      const sy = row * cellSize;
      const rx = sx + halfGrout;
      const ry = sy + halfGrout;
      const rw = cellSize - halfGrout * 2;
      const rh = cellSize - halfGrout * 2;

      const [cStart, cEnd] = slabTones[idx];
      const grad = ctx.createLinearGradient(rx, ry, rx + rw, ry + rh);
      grad.addColorStop(0.0, cStart);
      grad.addColorStop(1.0, cEnd);

      ctx.save();
      ctx.beginPath();
      ctx.rect(rx, ry, rw, rh);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.clip();

      // Soft organic honed-stone matte tonal clouding inside each slab
      for (let i = 0; i < 14; i++) {
        const seed = idx * 31 + i;
        const cx = rx + ((seed * 173 + 61) % rw);
        const cy = ry + ((seed * 257 + 89) % rh);
        const rad = 75 + (seed % 5) * 34;
        const g = ctx.createRadialGradient(cx, cy, 8, cx, cy, rad);
        const lighter = i % 2 === 0;
        g.addColorStop(0, lighter ? "rgba(130, 92, 62, 0.085)" : "rgba(42, 24, 13, 0.095)");
        g.addColorStop(1, "rgba(92, 62, 40, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
      }

      // Ultra-subtle mineral dry-brush veining for authentic honed architectural brown stone
      for (let v = 0; v < 5; v++) {
        const vSeed = idx * 17 + v * 13;
        ctx.strokeStyle = v % 2 === 0 ? "rgba(44, 26, 15, 0.07)" : "rgba(138, 98, 68, 0.055)";
        ctx.lineWidth = 1.2 + (v % 3) * 0.7;
        ctx.beginPath();
        let vx = rx + ((vSeed * 97) % rw);
        let vy = ry + ((vSeed * 149) % rh);
        let ang = 0.4 + (v % 4) * 0.65;
        ctx.moveTo(vx, vy);
        for (let s = 0; s < 14; s++) {
          ang += Math.sin(s * 0.5 + vSeed) * 0.28;
          vx += Math.cos(ang) * 24;
          vy += Math.sin(ang) * 24;
          ctx.lineTo(vx, vy);
        }
        ctx.stroke();
      }

      // Crisp micro-bevel edge framing each matte slab
      ctx.strokeStyle = "rgba(138, 98, 68, 0.14)";
      ctx.lineWidth = 1.2;
      ctx.strokeRect(rx + 0.8, ry + 0.8, rw - 1.6, rh - 1.6);
      ctx.restore();

      // Matching slab face on bump map
      const baseBump = 180 + (idx % 2) * 6;
      bCtx.fillStyle = `rgb(${baseBump},${baseBump},${baseBump})`;
      bCtx.fillRect(rx, ry, rw, rh);
    }
  }

  // Fine tactile matte mineral micro-grain across entire tile (gives authentic velvety non-glossy texture)
  for (let i = 0; i < 11000; i++) {
    const px = (i * 7919 + (i % 13) * 37) % size;
    const py = (i * 3571 + Math.floor(i / 17) * 29) % size;
    const isLight = i % 2 === 0;
    ctx.fillStyle = isLight ? "rgba(148, 108, 76, 0.055)" : "rgba(32, 18, 9, 0.065)";
    ctx.fillRect(px, py, 2, 2);

    bCtx.fillStyle = isLight ? "rgba(218, 218, 218, 0.16)" : "rgba(128, 128, 128, 0.16)";
    bCtx.fillRect(px, py, 2, 2);
  }

  // Re-crisp matte grout hairlines on top so micro-grain never speckles across seams
  ctx.fillStyle = "rgba(38, 23, 14, 0.82)";
  ctx.fillRect(0, 0, size, halfGrout);
  ctx.fillRect(0, size - halfGrout, size, halfGrout);
  ctx.fillRect(0, 0, halfGrout, size);
  ctx.fillRect(size - halfGrout, 0, halfGrout, size);
  ctx.fillRect(0, cellSize - halfGrout, size, halfGrout * 2);
  ctx.fillRect(cellSize - halfGrout, 0, halfGrout * 2, size);

  bCtx.fillStyle = "#343434";
  bCtx.fillRect(0, 0, size, halfGrout);
  bCtx.fillRect(0, size - halfGrout, size, halfGrout);
  bCtx.fillRect(0, 0, halfGrout, size);
  bCtx.fillRect(size - halfGrout, 0, halfGrout, size);
  bCtx.fillRect(0, cellSize - halfGrout, size, halfGrout * 2);
  bCtx.fillRect(cellSize - halfGrout, 0, halfGrout * 2, size);

  const repeatX = 5;
  const repeatY = 5;
  const map = finalizeCanvasTexture(diffCanvas, repeatX, repeatY);

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(repeatX, repeatY);
  bumpMap.anisotropy = 4;
  bumpMap.needsUpdate = true;

  return { map, bumpMap };
}

/**
 * Room 4 Polished Warm Cream-Taupe Veined Marble Floor Glaze (kept for backwards compatibility)
 */
export function createCyberMarbleFloorTexture() {
  return createRoom4MatteBrownFloorMaps().map;
}

/**
 * Room 4 Textured Warm Sandstone-Taupe Plaster Back Wall Texture
 * Tactile warm beige-stone plaster bathed in soft warm downlight cones & faint amber cove bounce
 */
export function createCyberBackWallTexture() {
  const w = 2048;
  const h = 564;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  // Warm sandstone-taupe architectural plaster base
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0.0, "#c8baa6");
  bg.addColorStop(0.30, "#b0a08b");
  bg.addColorStop(0.72, "#978672");
  bg.addColorStop(1.0, "#7c6b59");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle organic sandstone plaster mottling & fine tactile stone grain
  for (let i = 0; i < 65; i++) {
    const cx = (i * 227) % w;
    const cy = (i * 131) % h;
    const rad = 90 + (i % 6) * 55;
    const g = ctx.createRadialGradient(cx, cy, 8, cx, cy, rad);
    const warm = i % 2 === 0;
    g.addColorStop(0, warm ? "rgba(235, 222, 204, 0.12)" : "rgba(74, 58, 44, 0.10)");
    g.addColorStop(1, "rgba(170, 155, 136, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
  }

  // Fine mineral sandstone speckle micro-grain (signature plaster texture from reference!)
  for (let i = 0; i < 7500; i++) {
    const sx = ((i * 7919) % w);
    const sy = ((i * 3571) % h);
    ctx.fillStyle = i % 2 === 0 ? "rgba(255, 248, 236, 0.09)" : "rgba(52, 38, 26, 0.085)";
    ctx.fillRect(sx, sy, 2, 2);
  }

  // Soft warm-ivory recessed ceiling downlight scallops along top edge
  [0.105, 0.275, 0.425, 0.575, 0.725, 0.895].forEach((fx) => {
    const lx = w * fx;
    const warmCone = ctx.createRadialGradient(lx, 0, 10, lx, 110, 310);
    warmCone.addColorStop(0.0, "rgba(255, 248, 232, 0.62)");
    warmCone.addColorStop(0.28, "rgba(255, 236, 204, 0.28)");
    warmCone.addColorStop(0.62, "rgba(225, 198, 162, 0.08)");
    warmCone.addColorStop(1.0, "rgba(190, 165, 136, 0)");
    ctx.fillStyle = warmCone;
    ctx.fillRect(lx - 330, 0, 660, 400);
  });

  // Very faint warm-amber ambient bounce behind the stepped center walnut chamber
  const centerWarmSpill = ctx.createRadialGradient(w * 0.5, h * 0.52, w * 0.18, w * 0.5, h * 0.52, w * 0.34);
  centerWarmSpill.addColorStop(0.0, "rgba(235, 182, 112, 0.16)");
  centerWarmSpill.addColorStop(0.65, "rgba(215, 162, 96, 0.06)");
  centerWarmSpill.addColorStop(1.0, "rgba(215, 162, 96, 0)");
  ctx.fillStyle = centerWarmSpill;
  ctx.fillRect(w * 0.15, 0, w * 0.7, h);

  // Subtle architectural ceiling-edge contact AO shadow
  const topAO = ctx.createLinearGradient(0, 0, 0, 24);
  topAO.addColorStop(0, "rgba(32, 22, 14, 0.30)");
  topAO.addColorStop(1, "rgba(32, 22, 14, 0)");
  ctx.fillStyle = topAO;
  ctx.fillRect(0, 0, w, 24);

  return finalizeCanvasTexture(canvas);
}

/**
 * Rich Horizontal Smoked-Walnut Architectural Wood Grain Texture
 * Used for 3D beveled dark-walnut wing armor plates & fluted vertical wood slat columns
 */
export function createGunmetalTexture() {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  const g = ctx.createLinearGradient(0, 0, 0, size);
  g.addColorStop(0.0, "#3d2516");
  g.addColorStop(0.35, "#2c190e");
  g.addColorStop(0.70, "#211209");
  g.addColorStop(1.0, "#362013");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  // Organic horizontal walnut wood grain striations & satin sheen fibers
  for (let i = 0; i < 220; i++) {
    const y = (i * 2.4) % size;
    const isLight = i % 3 === 0;
    ctx.strokeStyle = isLight
      ? `rgba(116, 76, 46, ${0.14 + (i % 4) * 0.05})`
      : `rgba(16, 8, 4, ${0.22 + (i % 5) * 0.06})`;
    ctx.lineWidth = 1.0 + (i % 3) * 0.8;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= size; x += 32) {
      const wave = Math.sin(x * 0.015 + i * 0.45) * 3.5 + Math.cos(x * 0.008 + i * 0.2) * 2.2;
      ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }

  return finalizeCanvasTexture(canvas, 2, 2);
}

/**
 * Room 4 High-Standard Light & Dark Brown Coffered Timber Ceiling Specification
 * Harmonized to Room 4's matte cocoa-brown stone floor, sandstone/cream plaster walls,
 * vertical fluted espresso-walnut slat columns, and smoked-walnut display boards.
 */
export const ROOM4_CEILING_SPEC = {
  roomMinX: 69.0,
  roomMaxX: 80.6,
  roomMinZ: -43.05,
  roomMaxZ: -24.15,
  centerZ: -33.6,

  // Outer Light-Brown architectural perimeter soffit opening (0.90m X-border, 1.15m Z-border)
  // Houses both Left Core Team & Right Campus Map wall spotlights flush at y = 5.05
  cofferHalfW: 8.30,
  cofferHalfD: 4.90,

  // Inner 3x2 Dark-Walnut & Light-Brown Coffered Canopy (leaves 1.15m dark slatted gallery channel around all 4 sides)
  canopyHalfW: 7.15,
  canopyHalfD: 3.75,

  // Architectural ceiling elevations (zero z-fighting, clear tiered depth)
  yBase: 5.20,
  yCofferDeck: 5.194,
  ySlatCenter: 5.158,
  yBayRecess: 5.148,
  yBayPanel: 5.106,
  yBeamBottom: 5.055,
  yOuterSoffit: 5.05,
};

/**
 * Helper: Paint seamless fine architectural timber wood grain + bump height onto a canvas
 */
function paintArchitecturalTimberCanvas(diffCtx, bumpCtx, w, h, palette) {
  const grad = diffCtx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0.0, palette.top);
  grad.addColorStop(0.45, palette.mid);
  grad.addColorStop(1.0, palette.bot);
  diffCtx.fillStyle = grad;
  diffCtx.fillRect(0, 0, w, h);

  if (bumpCtx) {
    bumpCtx.fillStyle = "#888888";
    bumpCtx.fillRect(0, 0, w, h);
  }

  // Organic lengthwise architectural wood-veneer fibers (periodic in X for seamless tiling)
  const fiberCount = palette.fiberCount || 110;
  for (let i = 0; i < fiberCount; i++) {
    const y0 = (i / fiberCount) * h;
    const isLight = i % 3 === 0;
    const amp = 1.4 + ((i * 17) % 5) * 0.65;
    const phase = ((i * 31) % 100) * 0.0628;
    const freq = i % 4 === 0 ? 1 : 2;

    diffCtx.strokeStyle = isLight ? palette.lightFiber : palette.darkFiber;
    diffCtx.lineWidth = isLight ? 1.1 + (i % 2) * 0.6 : 1.5 + (i % 3) * 0.7;
    diffCtx.beginPath();
    for (let x = 0; x <= w; x += 16) {
      const t = (x / w) * Math.PI * 2;
      const y = y0 + Math.sin(t * freq + phase) * amp + Math.cos(t * 2 - phase) * (amp * 0.3);
      if (x === 0) diffCtx.moveTo(x, y);
      else diffCtx.lineTo(x, y);
    }
    diffCtx.stroke();

    if (bumpCtx) {
      bumpCtx.strokeStyle = isLight ? "rgba(164, 164, 164, 0.24)" : "rgba(68, 68, 68, 0.30)";
      bumpCtx.lineWidth = isLight ? 1.0 : 1.5;
      bumpCtx.beginPath();
      for (let x = 0; x <= w; x += 24) {
        const t = (x / w) * Math.PI * 2;
        const y = y0 + Math.sin(t * freq + phase) * amp;
        if (x === 0) bumpCtx.moveTo(x, y);
        else bumpCtx.lineTo(x, y);
      }
      bumpCtx.stroke();
    }
  }

  // Fine natural wood pores & satin matte micro-grain
  const poreCount = palette.poreCount || 720;
  for (let i = 0; i < poreCount; i++) {
    const px = (i * 197 + (i % 11) * 37) % w;
    const py = (i * 353 + Math.floor(i / 13) * 23) % h;
    const len = 8 + (i % 20);
    diffCtx.fillStyle = palette.pore;
    diffCtx.fillRect(px, py, len, 1.15);
    if (bumpCtx) {
      bumpCtx.fillStyle = "rgba(48, 48, 48, 0.42)";
      bumpCtx.fillRect(px, py, len, 1.15);
    }
  }
}

/**
 * Room 4 Ceiling Dedicated Light Caramel-Oak & Dark Espresso-Walnut PBR Wood Maps
 * Returns seamless { lightWoodMap, lightWoodBump, darkWoodMap, darkWoodBump }
 */
export function createRoom4CeilingWoodMaps() {
  const size = 512;

  const lightDiffCanvas = document.createElement("canvas");
  lightDiffCanvas.width = size;
  lightDiffCanvas.height = size;
  const lightBumpCanvas = document.createElement("canvas");
  lightBumpCanvas.width = size;
  lightBumpCanvas.height = size;

  paintArchitecturalTimberCanvas(
    lightDiffCanvas.getContext("2d"),
    lightBumpCanvas.getContext("2d"),
    size,
    size,
    {
      top: "#c49c73",
      mid: "#b38a61",
      bot: "#a57c54",
      lightFiber: "rgba(232, 200, 162, 0.16)",
      darkFiber: "rgba(86, 52, 26, 0.20)",
      pore: "rgba(72, 42, 18, 0.24)",
      fiberCount: 96,
      poreCount: 680,
    }
  );

  const darkDiffCanvas = document.createElement("canvas");
  darkDiffCanvas.width = size;
  darkDiffCanvas.height = size;
  const darkBumpCanvas = document.createElement("canvas");
  darkBumpCanvas.width = size;
  darkBumpCanvas.height = size;

  paintArchitecturalTimberCanvas(
    darkDiffCanvas.getContext("2d"),
    darkBumpCanvas.getContext("2d"),
    size,
    size,
    {
      top: "#442a1a",
      mid: "#341e11",
      bot: "#28160c",
      lightFiber: "rgba(118, 78, 48, 0.16)",
      darkFiber: "rgba(16, 7, 3, 0.34)",
      pore: "rgba(12, 5, 2, 0.42)",
      fiberCount: 108,
      poreCount: 740,
    }
  );

  const lightWoodMap = finalizeCanvasTexture(lightDiffCanvas, 2, 2);
  const lightWoodBump = new THREE.CanvasTexture(lightBumpCanvas);
  lightWoodBump.wrapS = THREE.RepeatWrapping;
  lightWoodBump.wrapT = THREE.RepeatWrapping;
  lightWoodBump.repeat.set(2, 2);
  lightWoodBump.anisotropy = 4;
  lightWoodBump.needsUpdate = true;

  const darkWoodMap = finalizeCanvasTexture(darkDiffCanvas, 2, 2);
  const darkWoodBump = new THREE.CanvasTexture(darkBumpCanvas);
  darkWoodBump.wrapS = THREE.RepeatWrapping;
  darkWoodBump.wrapT = THREE.RepeatWrapping;
  darkWoodBump.repeat.set(2, 2);
  darkWoodBump.anisotropy = 4;
  darkWoodBump.needsUpdate = true;

  return { lightWoodMap, lightWoodBump, darkWoodMap, darkWoodBump };
}

/**
 * Room 4 Deep Dark Espresso-Walnut Structural Ceiling Deck Texture (2048 x 1024)
 * Matte architectural dark-brown wood deck with subtle panel seams and zero glare.
 */
export function createCyberCeilingUpperBaseTexture() {
  const w = 2048;
  const h = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  paintArchitecturalTimberCanvas(ctx, null, w, h, {
    top: "#331e11",
    mid: "#28160c",
    bot: "#2f1b0f",
    lightFiber: "rgba(102, 66, 38, 0.12)",
    darkFiber: "rgba(14, 6, 2, 0.28)",
    pore: "rgba(10, 4, 2, 0.34)",
    fiberCount: 160,
    poreCount: 1400,
  });

  // Subtle dark-walnut architectural acoustic panel seam grid
  ctx.save();
  ctx.strokeStyle = "rgba(12, 5, 2, 0.32)";
  ctx.lineWidth = 2;
  for (let x = 256; x < w; x += 256) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 256; y < h; y += 256) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.restore();

  return finalizeCanvasTexture(canvas);
}

/**
 * Room 4 Outer Dropped Light Caramel-Oak Brown Perimeter Soffit Texture (2048 x 1024)
 * High-standard warm light-brown architectural wood veneer with crisp dark-walnut double-pinline inlay.
 */
export function createCyberCeilingOuterFrameTexture() {
  const w = 2048;
  const h = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  paintArchitecturalTimberCanvas(ctx, null, w, h, {
    top: "#c19972",
    mid: "#b38a62",
    bot: "#a67d56",
    lightFiber: "rgba(232, 202, 166, 0.14)",
    darkFiber: "rgba(78, 46, 22, 0.18)",
    pore: "rgba(68, 38, 18, 0.20)",
    fiberCount: 170,
    poreCount: 1600,
  });

  // Subtle architectural wall-junction perimeter ambient occlusion shadow
  ctx.save();
  ctx.strokeStyle = "rgba(38, 21, 10, 0.28)";
  ctx.lineWidth = 24;
  ctx.strokeRect(12, 12, w - 24, h - 24);
  ctx.restore();

  // Crisp Dark Espresso-Walnut double-groove architectural inlay framing the light-brown soffit
  ctx.save();
  const ox = w * 0.024;
  const oy = h * 0.036;
  ctx.strokeStyle = "rgba(44, 24, 12, 0.54)";
  ctx.lineWidth = 4;
  ctx.strokeRect(ox, oy, w - ox * 2, h - oy * 2);

  const ix = w * 0.032;
  const iy = h * 0.048;
  ctx.strokeStyle = "rgba(58, 34, 18, 0.34)";
  ctx.lineWidth = 2;
  ctx.strokeRect(ix, iy, w - ix * 2, h - iy * 2);
  ctx.restore();

  // Soft recessed AO shadow lip around the inner coffer cutout boundary (cofferHalfW=8.30/9.45, cofferHalfD=4.90/5.80)
  ctx.save();
  const cutX = w * ((1 - 8.30 / 9.45) * 0.5);
  const cutY = h * ((1 - 4.90 / 5.80) * 0.5);
  ctx.strokeStyle = "rgba(38, 20, 9, 0.38)";
  ctx.lineWidth = 14;
  ctx.strokeRect(cutX - 6, cutY - 6, w - (cutX - 6) * 2, h - (cutY - 6) * 2);
  ctx.restore();

  return finalizeCanvasTexture(canvas);
}

/**
 * Compatibility export for Room 4 coffered light-brown bay veneer
 */
export function createCyberCeilingMiddleTrayTexture() {
  return createCyberCeilingCenterIslandTexture();
}

/**
 * Room 4 Coffered Light Honey-Caramel Brown Bay Panel Texture (1024 x 512)
 * Bookmatched quarter-sawn light-brown architectural timber panel with mitered dark-walnut double trim
 * and understated matte antique-bronze hairline (zero artificial glow!).
 */
export function createCyberCeilingCenterIslandTexture() {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  paintArchitecturalTimberCanvas(ctx, null, w, h, {
    top: "#c79f78",
    mid: "#b99068",
    bot: "#ab825b",
    lightFiber: "rgba(238, 208, 174, 0.15)",
    darkFiber: "rgba(82, 49, 24, 0.18)",
    pore: "rgba(68, 38, 18, 0.20)",
    fiberCount: 110,
    poreCount: 900,
  });

  // Subtle natural center-weighted warm tonal depth (soft recessed coffer AO at edges, zero bright hotspot)
  const aoVig = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.16, w * 0.5, h * 0.5, w * 0.62);
  aoVig.addColorStop(0.0, "rgba(238, 210, 178, 0.08)");
  aoVig.addColorStop(0.68, "rgba(92, 58, 32, 0.03)");
  aoVig.addColorStop(1.0, "rgba(36, 19, 8, 0.24)");
  ctx.fillStyle = aoVig;
  ctx.fillRect(0, 0, w, h);

  // Subtle luxury bookmatched horizontal veneer centerline join
  ctx.fillStyle = "rgba(56, 32, 16, 0.18)";
  ctx.fillRect(36, h * 0.5 - 0.75, w - 72, 1.5);

  // Crisp mitered dark espresso-walnut architectural double molding inset
  ctx.save();
  ctx.strokeStyle = "rgba(42, 23, 11, 0.62)";
  ctx.lineWidth = 6;
  ctx.strokeRect(20, 20, w - 40, h - 40);

  // Subtle warm bevel catch-light along inner lip of the dark groove
  ctx.strokeStyle = "rgba(232, 198, 160, 0.26)";
  ctx.lineWidth = 2;
  ctx.strokeRect(25, 25, w - 50, h - 50);

  // Fine matte antique-bronze architectural inner hairline (understated, non-glowing)
  ctx.strokeStyle = "rgba(138, 106, 68, 0.44)";
  ctx.lineWidth = 2.5;
  ctx.strokeRect(38, 38, w - 76, h - 76);

  // Subtle 45-degree miter corner join marks linking outer and inner grooves
  ctx.strokeStyle = "rgba(44, 24, 12, 0.46)";
  ctx.lineWidth = 2.2;
  [
    [20, 20, 38, 38],
    [w - 20, 20, w - 38, 38],
    [20, h - 20, 38, h - 38],
    [w - 20, h - 20, w - 38, h - 38],
  ].forEach(([x1, y1, x2, y2]) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  });
  ctx.restore();

  return finalizeCanvasTexture(canvas);
}

/**
 * Room 4 Deep Dark Smoked-Walnut Recessed Gallery Channel Texture (1024 x 512)
 * Rich matte dark espresso-walnut timber paneling with crisp natural AO edge depth (NO glowing border!).
 */
export function createCyberCeilingDarkRecessTexture() {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  paintArchitecturalTimberCanvas(ctx, null, w, h, {
    top: "#3a2314",
    mid: "#2b180d",
    bot: "#341e11",
    lightFiber: "rgba(116, 76, 46, 0.14)",
    darkFiber: "rgba(14, 6, 2, 0.30)",
    pore: "rgba(10, 4, 2, 0.38)",
    fiberCount: 140,
    poreCount: 1000,
  });

  // Subtle recessed architectural ambient-occlusion edge darkening (replaces bright amber glow!)
  ctx.save();
  ctx.strokeStyle = "rgba(12, 5, 2, 0.46)";
  ctx.lineWidth = 28;
  ctx.strokeRect(10, 10, w - 20, h - 20);
  ctx.restore();

  return finalizeCanvasTexture(canvas);
}

/**
 * Ultra-Subtle Warm Shadow-Line Diffuser Texture (kept for export compatibility; minimal low-glare alpha)
 */
export function createCeilingCobaltGlowStripTexture() {
  const w = 64;
  const h = 128;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0.0, "rgba(196, 152, 104, 0)");
  g.addColorStop(0.35, "rgba(206, 164, 118, 0.08)");
  g.addColorStop(0.50, "rgba(228, 194, 152, 0.18)");
  g.addColorStop(0.65, "rgba(206, 164, 118, 0.08)");
  g.addColorStop(1.0, "rgba(196, 152, 104, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  return finalizeCanvasTexture(canvas);
}

/**
 * Room 4 Warm Light & Dark Brown Architectural Ceiling Fallback Texture
 */
export function createCyberCeilingTexture() {
  const w = 1024;
  const h = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  const g = ctx.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0.0, "#341e11");
  g.addColorStop(0.35, "#7d583a");
  g.addColorStop(0.75, "#b38a62");
  g.addColorStop(1.0, "#c19972");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  return finalizeCanvasTexture(canvas);
}

/**
 * Center 3D Stepped Chamfered Display Chamber Backdrop (2048 x 954)
 * Handcrafted Horizontal Dark Smoked-Walnut Wood Grain + Warm Ivory Section Dividers
 */
export function createCenterChamberBackdropTexture() {
  const w = 2048;
  const h = 954;
  const SCALE = 1;
  const canvas = document.createElement("canvas");
  canvas.width = w * SCALE;
  canvas.height = h * SCALE;
  const ctx = canvas.getContext("2d");
  const tex = finalizeCanvasTexture(canvas);

  const paint = () => {
    ctx.clearRect(0, 0, w * SCALE, h * SCALE);
    ctx.save();
    ctx.scale(SCALE, SCALE);

    // Rich dark espresso-walnut wood base with soft warm overhead studio lighting depth
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.32, 80, w * 0.5, h * 0.52, w * 0.68);
    bg.addColorStop(0.0, "#472c1a");
    bg.addColorStop(0.45, "#321d10");
    bg.addColorStop(0.85, "#22130a");
    bg.addColorStop(1.0, "#190e07");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Rich organic horizontal walnut wood grain planks & fibers
    ctx.save();
    for (let i = 0; i < 340; i++) {
      const y = (i / 340) * h;
      const isHighlight = i % 3 === 0;
      ctx.strokeStyle = isHighlight
        ? `rgba(128, 86, 52, ${0.12 + (i % 4) * 0.04})`
        : `rgba(14, 7, 3, ${0.22 + (i % 5) * 0.05})`;
      ctx.lineWidth = 1.2 + (i % 4) * 0.9;
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x <= w; x += 64) {
        const wave =
          Math.sin(x * 0.0045 + i * 0.35) * 5.5 +
          Math.cos(x * 0.011 + i * 0.18) * 2.5;
        ctx.lineTo(x, y + wave);
      }
      ctx.stroke();
    }

    const topSheen = ctx.createLinearGradient(0, 0, 0, h * 0.36);
    topSheen.addColorStop(0, "rgba(255, 228, 185, 0.12)");
    topSheen.addColorStop(1, "rgba(255, 228, 185, 0)");
    ctx.fillStyle = topSheen;
    ctx.fillRect(0, 0, w, h * 0.36);

    const edgeVig = ctx.createLinearGradient(0, 0, w, 0);
    edgeVig.addColorStop(0.0, "rgba(12, 6, 2, 0.35)");
    edgeVig.addColorStop(0.06, "rgba(12, 6, 2, 0)");
    edgeVig.addColorStop(0.94, "rgba(12, 6, 2, 0)");
    edgeVig.addColorStop(1.0, "rgba(12, 6, 2, 0.35)");
    ctx.fillStyle = edgeVig;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();

    const drawSectionDivider = (label, cy) => {
      ctx.save();
      ctx.font = '700 31px "Space Grotesk", "Inter", sans-serif';
      const spaced = label.split("").join(" ");
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const textW = ctx.measureText(spaced).width;
      const cx = w / 2;
      const margin = 76;

      const lg = ctx.createLinearGradient(margin, cy, cx - textW / 2 - 28, cy);
      lg.addColorStop(0, "rgba(218, 186, 146, 0.08)");
      lg.addColorStop(0.25, "rgba(222, 192, 154, 0.42)");
      lg.addColorStop(1, "rgba(244, 224, 196, 0.78)");
      ctx.strokeStyle = lg;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(margin, cy);
      ctx.lineTo(cx - textW / 2 - 28, cy);
      ctx.stroke();

      const rg = ctx.createLinearGradient(cx + textW / 2 + 28, cy, w - margin, cy);
      rg.addColorStop(0, "rgba(244, 224, 196, 0.78)");
      rg.addColorStop(0.75, "rgba(222, 192, 154, 0.42)");
      rg.addColorStop(1, "rgba(218, 186, 146, 0.08)");
      ctx.strokeStyle = rg;
      ctx.beginPath();
      ctx.moveTo(cx + textW / 2 + 28, cy);
      ctx.lineTo(w - margin, cy);
      ctx.stroke();

      ctx.shadowColor = "rgba(16, 8, 3, 0.85)";
      ctx.shadowBlur = 6;
      ctx.fillStyle = "#fff8ef";
      ctx.fillText(spaced, cx, cy + 1);
      ctx.restore();
    };

    // Exact alignment with 3D card rows inside y=0.36..4.78: world y=3.33 -> 313px, y=1.80 -> 643px
    drawSectionDivider("HEADS OF DEPARTMENTS", 313);
    drawSectionDivider("FACULTY ADVISORS", 643);

    ctx.restore();
    tex.needsUpdate = true;
  };

  paint();
  repaintWhenFontsReady(paint);
  return tex;
}

/**
 * Sleek Warm Smoked-Espresso Glass Card Bezel Overlay for individual 3D Staff Plaques
 * Muted champagne-bronze hairline rim + delicate top-edge glass sheen
 */
export function createStaffCardGlassTexture(isTop = false) {
  const w = 512;
  const h = 580;
  const SCALE = 1;
  const canvas = document.createElement("canvas");
  canvas.width = w * SCALE;
  canvas.height = h * SCALE;
  const ctx = canvas.getContext("2d");
  ctx.scale(SCALE, SCALE);

  const r = 28;
  const drawRR = (x, y, rw, rh, rad) => {
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + rw - rad, y);
    ctx.quadraticCurveTo(x + rw, y, x + rw, y + rad);
    ctx.lineTo(x + rw, y + rh - rad);
    ctx.quadraticCurveTo(x + rw, y + rh, x + rw - rad, y + rh);
    ctx.lineTo(x + rad, y + rh);
    ctx.quadraticCurveTo(x, y + rh, x, y + rh - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  };

  drawRR(4, 4, w - 8, h - 8, r);
  const bodyGrad = ctx.createLinearGradient(0, 0, 0, h);
  bodyGrad.addColorStop(0, isTop ? "rgba(44, 28, 18, 0.92)" : "rgba(36, 23, 15, 0.90)");
  bodyGrad.addColorStop(0.5, "rgba(24, 15, 9, 0.94)");
  bodyGrad.addColorStop(1, "rgba(16, 10, 6, 0.96)");
  ctx.fillStyle = bodyGrad;
  ctx.fill();

  ctx.save();
  drawRR(6, 6, w - 12, h - 12, r - 2);
  ctx.clip();
  const sheen = ctx.createLinearGradient(0, 0, w * 0.65, h * 0.45);
  sheen.addColorStop(0, "rgba(255, 234, 206, 0.12)");
  sheen.addColorStop(0.45, "rgba(235, 204, 166, 0.03)");
  sheen.addColorStop(1, "rgba(235, 204, 166, 0)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, w, h * 0.55);
  ctx.restore();

  drawRR(5, 5, w - 10, h - 10, r);
  const borderGrad = ctx.createLinearGradient(0, 0, 0, h);
  borderGrad.addColorStop(0, isTop ? "rgba(232, 204, 168, 0.62)" : "rgba(212, 184, 150, 0.50)");
  borderGrad.addColorStop(0.5, "rgba(150, 122, 92, 0.34)");
  borderGrad.addColorStop(1, "rgba(186, 156, 122, 0.44)");
  ctx.strokeStyle = borderGrad;
  ctx.lineWidth = isTop ? 4.2 : 3.6;
  ctx.stroke();

  return finalizeCanvasTexture(canvas);
}

/**
 * Left Wing Floating 3D Brushed Champagne-Silver & Bronze "NAVONMESH '27" Emblem
 * Matches the reference's sculptural warm brushed metallic letters, silver orbital star swoosh & clean shadow
 */
export function createNavonmesh3DEmblemTexture() {
  const w = 1600;
  const h = 700;
  const SCALE = 1;
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w * SCALE);
  canvas.height = Math.round(h * SCALE);
  const ctx = canvas.getContext("2d");
  const tex = finalizeCanvasTexture(canvas);

  const paint = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.scale(SCALE, SCALE);

    // 1. Sleek brushed silver-champagne swooping arc rising to a warm gleaming 4-point star
    ctx.save();
    ctx.shadowColor = "rgba(42, 26, 14, 0.55)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 8;

    const arcGrad = ctx.createLinearGradient(280, 295, 1245, 120);
    arcGrad.addColorStop(0.0, "rgba(110, 96, 82, 0.15)");
    arcGrad.addColorStop(0.28, "#7e7266");
    arcGrad.addColorStop(0.68, "#d4cbc0");
    arcGrad.addColorStop(1.0, "#fff8eb");
    ctx.strokeStyle = arcGrad;
    ctx.lineWidth = 22;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(275, 298);
    ctx.bezierCurveTo(485, 162, 855, 124, 1235, 148);
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.strokeStyle = "rgba(255, 250, 240, 0.85)";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(360, 258);
    ctx.bezierCurveTo(540, 158, 865, 124, 1214, 148);
    ctx.stroke();

    const sx = 1254;
    const sy = 146;
    const starGlow = ctx.createRadialGradient(sx, sy, 4, sx, sy, 118);
    starGlow.addColorStop(0.0, "rgba(255, 252, 242, 1)");
    starGlow.addColorStop(0.28, "rgba(255, 224, 168, 0.65)");
    starGlow.addColorStop(1.0, "rgba(225, 170, 95, 0)");
    ctx.fillStyle = starGlow;
    ctx.beginPath();
    ctx.arc(sx, sy, 118, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#fffaf0";
    ctx.beginPath();
    const spikes = 4;
    const outerR = 84;
    const innerR = 13;
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = (i * Math.PI) / spikes - Math.PI / 2;
      const px = sx + Math.cos(a) * r;
      const py = sy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 2. Sculpted 3D Brushed Champagne-Silver & Warm Bronze "NAVONMESH '27" Wordmark
    ctx.save();
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = '800 132px "Space Grotesk", "Orbitron", "Arial Black", sans-serif';

    const mainText = "NAVONMESH ";
    const yearText = "'27";
    const mainW = ctx.measureText(mainText).width;
    const yearW = ctx.measureText(yearText).width;
    const totalW = mainW + yearW;
    const maxAllowedW = 1440;
    const scaleX = totalW > maxAllowedW ? maxAllowedW / totalW : 1;

    ctx.translate(w / 2 + 10, 378);
    ctx.scale(scaleX, 1);
    const startX = -totalW / 2;

    ctx.shadowColor = "rgba(32, 20, 11, 0.68)";
    ctx.shadowBlur = 22;
    ctx.shadowOffsetX = 6;
    ctx.shadowOffsetY = 14;
    ctx.fillStyle = "rgba(42, 28, 18, 0.85)";
    ctx.fillText(mainText, startX, 0);
    ctx.fillText(yearText, startX + mainW, 0);

    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
    for (let d = 11; d >= 1; d--) {
      ctx.fillStyle = d > 5 ? "#2e2016" : "#5a4636";
      ctx.fillText(mainText, startX + d * 0.65, d * 1.15);
      ctx.fillStyle = d > 5 ? "#382414" : "#705336";
      ctx.fillText(yearText, startX + mainW + d * 0.65, d * 1.15);
    }

    const mainGrad = ctx.createLinearGradient(0, -72, 0, 72);
    mainGrad.addColorStop(0.0, "#5a3a22");
    mainGrad.addColorStop(0.32, "#4a2e1a");
    mainGrad.addColorStop(0.54, "#3e2415");
    mainGrad.addColorStop(0.82, "#4a2e1a");
    mainGrad.addColorStop(1.0, "#2e1a0e");
    ctx.fillStyle = mainGrad;
    ctx.fillText(mainText, startX, 0);

    const yearGrad = ctx.createLinearGradient(0, -72, 0, 72);
    yearGrad.addColorStop(0.0, "#5a3a22");
    yearGrad.addColorStop(0.35, "#4a2e1a");
    yearGrad.addColorStop(0.62, "#3e2415");
    yearGrad.addColorStop(1.0, "#2e1a0e");
    ctx.fillStyle = yearGrad;
    ctx.fillText(yearText, startX + mainW, 0);

    ctx.strokeStyle = "rgba(60, 36, 20, 0.9)";
    ctx.lineWidth = 2.0;
    ctx.strokeText(mainText, startX, 0);
    ctx.strokeStyle = "rgba(60, 36, 20, 0.9)";
    ctx.strokeText(yearText, startX + mainW, 0);
    ctx.restore();

    // 3. Clean warm architectural tagline: "INNOVATE • TRANSFORM • RISE"
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '700 40px "Space Grotesk", "Inter", sans-serif';
    ctx.shadowColor = "rgba(34, 20, 10, 0.85)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 4;
    ctx.fillStyle = "#f2e9dc";
    ctx.fillText("INNOVATE  •  TRANSFORM  •  RISE", w / 2 + 12, 514);
    ctx.restore();

    ctx.restore();
    tex.needsUpdate = true;
  };

  paint();
  repaintWhenFontsReady(paint);
  return tex;
}

/**
 * High-DPI Portrait Texture for Faculty, HODs & Core Team Plaques
 * Applies aspect-matched top-biased framing + gentle 3x3 unsharp clarity pass
 * so smaller portraits remain crisp and HD when the camera zooms close.
 */
export function createStaffPhotoTexture(imageSrc, boxAspect = 1.18) {
  const safeAspect = Math.max(0.5, boxAspect);
  const cw = 384;
  const ch = Math.max(256, Math.round(cw / safeAspect));
  const canvas = document.createElement("canvas");
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#1c120b";
  ctx.fillRect(0, 0, cw, ch);

  const tex = finalizeCanvasTexture(canvas);

  if (!imageSrc) return tex;

  loadImageCached(imageSrc, (img) => {
    const iw = img.naturalWidth || img.width || cw;
    const ih = img.naturalHeight || img.height || ch;
    const imgAspect = iw / ih;

    let sx = 0;
    let sy = 0;
    let sw = iw;
    let sh = ih;
    if (imgAspect > safeAspect) {
      sw = ih * safeAspect;
      sx = (iw - sw) * 0.5;
    } else {
      sh = iw / safeAspect;
      sy = (ih - sh) * 0.16;
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);
    tex.needsUpdate = true;
  });

  return tex;
}

/**
 * Dedicated High-DPI Nameplate Canvas Texture for each individual 3D Staff Card
 * Matches the 3D nameplate plane aspect ratio so typography renders with zero horizontal squish.
 */
export function createStaffNameplateTexture(
  name,
  role,
  isTop = false,
  planeAspect = 3.76
) {
  const w = 1024;
  const h = Math.max(210, Math.round(w / Math.max(2.0, Math.min(6.0, planeAspect))));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const tex = finalizeCanvasTexture(canvas);

  const fontFamily =
    '"Space Grotesk", "Inter", "Noto Serif Devanagari", "Nirmala UI", sans-serif';

  const fitFontSize = (text, weight, startPx, minPx, maxW) => {
    let px = startPx;
    while (px > minPx) {
      ctx.font = `${weight} ${px}px ${fontFamily}`;
      if (ctx.measureText(text).width <= maxW) break;
      px -= 2;
    }
    return `${weight} ${px}px ${fontFamily}`;
  };

  const paint = () => {
    ctx.clearRect(0, 0, w, h);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.shadowColor = "rgba(8, 4, 2, 0.90)";
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 2;

    const nameStart = Math.round(h * (isTop ? 0.31 : 0.29));
    ctx.font = fitFontSize(name, 700, nameStart, 36, w - 40);
    ctx.fillStyle = "#ffffff";
    ctx.fillText(name, w / 2, h * 0.35, w - 28);

    const roleStart = Math.round(h * (isTop ? 0.21 : 0.195));
    ctx.font = fitFontSize(role, 600, roleStart, 28, w - 34);
    ctx.fillStyle = isTop ? "#f0dcc2" : "#dfd0bc";
    ctx.fillText(role, w / 2, h * 0.72, w - 24);

    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;

    tex.needsUpdate = true;
  };

  paint();
  repaintWhenFontsReady(paint);
  return tex;
}

/**
 * Room 4 Left Side Wall Warm Cream-Beige Architectural Plaster Backing (1536 x 688)
 * Matches the Core Team reference: smooth warm beige plaster, 3 dramatic warm spotlight cones,
 * and subtle architectural contact shadow behind the raised chamfered walnut board.
 */
export function createCoreTeamBackWallTexture() {
  const w = 1536;
  const h = 688;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  // Warm matte cream-beige architectural plaster base
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0.0, "#dcd0be");
  bg.addColorStop(0.35, "#d2c3ae");
  bg.addColorStop(0.78, "#c7b69f");
  bg.addColorStop(1.0, "#baa78e");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Fine tactile warm plaster micro-grain
  for (let i = 0; i < 4200; i++) {
    const sx = (i * 7919) % w;
    const sy = (i * 3571) % h;
    ctx.fillStyle = i % 2 === 0 ? "rgba(255, 250, 240, 0.06)" : "rgba(72, 54, 38, 0.05)";
    ctx.fillRect(sx, sy, 2, 2);
  }

  // 3 clean warm-gold ceiling spotlight cones beneath the 3 black cylindrical fixtures
  [0.21, 0.50, 0.79].forEach((fx) => {
    const lx = w * fx;
    const warmCone = ctx.createRadialGradient(lx, 18, 8, lx, 155, 310);
    warmCone.addColorStop(0.0, "rgba(255, 248, 226, 0.92)");
    warmCone.addColorStop(0.22, "rgba(255, 234, 192, 0.55)");
    warmCone.addColorStop(0.54, "rgba(235, 204, 162, 0.18)");
    warmCone.addColorStop(1.0, "rgba(210, 182, 148, 0)");
    ctx.fillStyle = warmCone;
    ctx.fillRect(lx - 330, 0, 660, 440);
  });

  // Soft natural drop shadow behind the raised chamfered walnut wood display board
  ctx.save();
  ctx.shadowColor = "rgba(38, 22, 10, 0.45)";
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 10;
  ctx.fillStyle = "rgba(44, 26, 14, 0.35)";
  ctx.fillRect(w * 0.075, h * 0.06, w * 0.85, h * 0.885);
  ctx.restore();

  // Subtle top ceiling contact shadow
  const topAO = ctx.createLinearGradient(0, 0, 0, 22);
  topAO.addColorStop(0, "rgba(56, 40, 26, 0.24)");
  topAO.addColorStop(1, "rgba(56, 40, 26, 0)");
  ctx.fillStyle = topAO;
  ctx.fillRect(0, 0, w, 22);

  return finalizeCanvasTexture(canvas);
}

/**
 * Room 4 Left Side Wall 3D Chamfered Smoked-Walnut Core Team Board Backdrop (2048 x 954)
 * Handcrafted horizontal dark walnut wood grain with warm cream "CORE TEAM" crown title
 * and centered "EXECUTIVE COUNCIL" sub-header unifying all 17 members.
 */
export function createCoreTeamChamberBackdropTexture() {
  const w = 2048;
  const h = 954;
  const SCALE = 1;
  const canvas = document.createElement("canvas");
  canvas.width = w * SCALE;
  canvas.height = h * SCALE;
  const ctx = canvas.getContext("2d");
  const tex = finalizeCanvasTexture(canvas);

  const paint = () => {
    ctx.clearRect(0, 0, w * SCALE, h * SCALE);
    ctx.save();
    ctx.scale(SCALE, SCALE);

    // Rich dark smoked-walnut wood base with soft warm overhead studio lighting depth
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.26, 90, w * 0.5, h * 0.52, w * 0.68);
    bg.addColorStop(0.0, "#4d311e");
    bg.addColorStop(0.45, "#3a2314");
    bg.addColorStop(0.85, "#2b190d");
    bg.addColorStop(1.0, "#211209");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Organic horizontal walnut wood grain planks & fibers
    ctx.save();
    for (let i = 0; i < 340; i++) {
      const y = (i / 340) * h;
      const isHighlight = i % 3 === 0;
      ctx.strokeStyle = isHighlight
        ? `rgba(132, 90, 56, ${0.12 + (i % 4) * 0.04})`
        : `rgba(16, 8, 4, ${0.20 + (i % 5) * 0.05})`;
      ctx.lineWidth = 1.2 + (i % 4) * 0.85;
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x <= w; x += 64) {
        const wave =
          Math.sin(x * 0.0045 + i * 0.35) * 5.0 +
          Math.cos(x * 0.011 + i * 0.18) * 2.2;
        ctx.lineTo(x, y + wave);
      }
      ctx.stroke();
    }

    // Soft warm glow grazing top of walnut board under the 3 overhead black spotlights
    [0.18, 0.50, 0.82].forEach((fx) => {
      const lx = w * fx;
      const spotWash = ctx.createRadialGradient(lx, 0, 12, lx, 80, 320);
      spotWash.addColorStop(0.0, "rgba(255, 224, 175, 0.16)");
      spotWash.addColorStop(0.55, "rgba(240, 200, 145, 0.05)");
      spotWash.addColorStop(1.0, "rgba(240, 200, 145, 0)");
      ctx.fillStyle = spotWash;
      ctx.fillRect(lx - 340, 0, 680, 320);
    });

    // Subtle edge vignette for tactile depth
    const edgeVig = ctx.createLinearGradient(0, 0, w, 0);
    edgeVig.addColorStop(0.0, "rgba(14, 7, 3, 0.32)");
    edgeVig.addColorStop(0.05, "rgba(14, 7, 3, 0)");
    edgeVig.addColorStop(0.95, "rgba(14, 7, 3, 0)");
    edgeVig.addColorStop(1.0, "rgba(14, 7, 3, 0.32)");
    ctx.fillStyle = edgeVig;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();

    // Clean warm-cream wide-tracked section divider with delicate tapered rules
    const drawSectionDivider = (label, cy, fontSize = 28, margin = 120) => {
      ctx.save();
      ctx.font = `700 ${fontSize}px "Space Grotesk", "Inter", sans-serif`;
      const spaced = label.split("").join(" ");
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const textW = ctx.measureText(spaced).width;
      const cx = w / 2;

      const lg = ctx.createLinearGradient(margin, cy, cx - textW / 2 - 30, cy);
      lg.addColorStop(0, "rgba(225, 198, 165, 0.08)");
      lg.addColorStop(0.25, "rgba(232, 208, 178, 0.50)");
      lg.addColorStop(1, "rgba(246, 232, 212, 0.84)");
      ctx.strokeStyle = lg;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(margin, cy);
      ctx.lineTo(cx - textW / 2 - 30, cy);
      ctx.stroke();

      const rg = ctx.createLinearGradient(cx + textW / 2 + 30, cy, w - margin, cy);
      rg.addColorStop(0, "rgba(246, 232, 212, 0.84)");
      rg.addColorStop(0.75, "rgba(232, 208, 178, 0.50)");
      rg.addColorStop(1, "rgba(225, 198, 165, 0.08)");
      ctx.strokeStyle = rg;
      ctx.beginPath();
      ctx.moveTo(cx + textW / 2 + 30, cy);
      ctx.lineTo(w - margin, cy);
      ctx.stroke();

      ctx.shadowColor = "rgba(16, 8, 3, 0.82)";
      ctx.shadowBlur = 6;
      ctx.fillStyle = "#fff8ef";
      ctx.fillText(spaced, cx, cy + 1);
      ctx.restore();
    };

    // Top Crown Header ("EXECUTIVE COUNCIL") at world y = 4.63 -> py = 56
    drawSectionDivider("EXECUTIVE COUNCIL", 56, 38, 140);

    ctx.restore();
    tex.needsUpdate = true;
  };

  paint();
  repaintWhenFontsReady(paint);
  return tex;
}

/**
 * Faint Warm Champagne-Amber Cove Halo Texture for 3D LED Wall Channels (AdditiveBlending)
 * Intentionally soft & understated so the warm light strip stays faint and never too bright
 */
export function createNeonGlowStripTexture() {
  const w = 64;
  const h = 128;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0.0, "rgba(222, 162, 86, 0)");
  g.addColorStop(0.24, "rgba(226, 170, 96, 0.10)");
  g.addColorStop(0.40, "rgba(240, 196, 134, 0.28)");
  g.addColorStop(0.48, "rgba(255, 228, 184, 0.52)");
  g.addColorStop(0.50, "rgba(255, 242, 216, 0.66)");
  g.addColorStop(0.52, "rgba(255, 228, 184, 0.52)");
  g.addColorStop(0.60, "rgba(240, 196, 134, 0.28)");
  g.addColorStop(0.76, "rgba(226, 170, 96, 0.10)");
  g.addColorStop(1.0, "rgba(222, 162, 86, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  return finalizeCanvasTexture(canvas);
}

/**
 * Soft Warm Studio Ceiling Downlight Parabolic Wall-Wash Cone Texture (AdditiveBlending)
 */
export function createCoolWallWashTexture() {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, size, size);
  const g = ctx.createRadialGradient(size / 2, 18, 6, size / 2, size * 0.40, size * 0.50);
  g.addColorStop(0.0, "rgba(255, 248, 232, 0.68)");
  g.addColorStop(0.26, "rgba(255, 236, 204, 0.30)");
  g.addColorStop(0.58, "rgba(232, 200, 158, 0.08)");
  g.addColorStop(1.0, "rgba(210, 176, 134, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  return finalizeCanvasTexture(canvas);
}

/**
 * Room 4 Right Side Wall 3D Chamfered Smoked-Walnut Campus Map Board Backdrop (2048 x 954)
 * Exact architectural twin of the Left Core Team walnut board: handcrafted horizontal smoked-walnut
 * wood grain, subtle overhead spotlight washes, warm cream "SSGMCE CAMPUS MAP" crown title, and column headers.
 */
export function createCampusMapChamberBackdropTexture() {
  const w = 2048;
  const h = 954;
  const SCALE = 1;
  const canvas = document.createElement("canvas");
  canvas.width = w * SCALE;
  canvas.height = h * SCALE;
  const ctx = canvas.getContext("2d");
  const tex = finalizeCanvasTexture(canvas);

  const paint = () => {
    ctx.clearRect(0, 0, w * SCALE, h * SCALE);
    ctx.save();
    ctx.scale(SCALE, SCALE);

    // Rich dark smoked-walnut wood base matching Left Wall Core Team board
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.26, 90, w * 0.5, h * 0.52, w * 0.68);
    bg.addColorStop(0.0, "#4d311e");
    bg.addColorStop(0.45, "#3a2314");
    bg.addColorStop(0.85, "#2b190d");
    bg.addColorStop(1.0, "#211209");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Organic horizontal walnut wood grain planks & fibers
    ctx.save();
    for (let i = 0; i < 340; i++) {
      const y = (i / 340) * h;
      const isHighlight = i % 3 === 0;
      ctx.strokeStyle = isHighlight
        ? `rgba(132, 90, 56, ${0.12 + (i % 4) * 0.04})`
        : `rgba(16, 8, 4, ${0.20 + (i % 5) * 0.05})`;
      ctx.lineWidth = 1.2 + (i % 4) * 0.85;
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x <= w; x += 64) {
        const wave =
          Math.sin(x * 0.0045 + i * 0.35) * 5.0 +
          Math.cos(x * 0.011 + i * 0.18) * 2.2;
        ctx.lineTo(x, y + wave);
      }
      ctx.stroke();
    }

    // Soft warm glow grazing top of walnut board under the 3 overhead black spotlights
    [0.18, 0.50, 0.82].forEach((fx) => {
      const lx = w * fx;
      const spotWash = ctx.createRadialGradient(lx, 0, 12, lx, 80, 320);
      spotWash.addColorStop(0.0, "rgba(255, 224, 175, 0.16)");
      spotWash.addColorStop(0.55, "rgba(240, 200, 145, 0.05)");
      spotWash.addColorStop(1.0, "rgba(240, 200, 145, 0)");
      ctx.fillStyle = spotWash;
      ctx.fillRect(lx - 340, 0, 680, 320);
    });

    // Subtle edge vignette for tactile wood depth
    const edgeVig = ctx.createLinearGradient(0, 0, w, 0);
    edgeVig.addColorStop(0.0, "rgba(14, 7, 3, 0.32)");
    edgeVig.addColorStop(0.05, "rgba(14, 7, 3, 0)");
    edgeVig.addColorStop(0.95, "rgba(14, 7, 3, 0)");
    edgeVig.addColorStop(1.0, "rgba(14, 7, 3, 0.32)");
    ctx.fillStyle = edgeVig;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();

    // Top Crown Title ("SSGMCE CAMPUS MAP") at world y = 4.68 -> py = 46
    ctx.save();
    ctx.font = '700 38px "Space Grotesk", "Inter", sans-serif';
    const titleSpaced = "SSGMCE CAMPUS MAP".split("").join(" ");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const titleW = ctx.measureText(titleSpaced).width;
    const cx = w / 2;
    const cy = 46;
    const margin = 150;

    const lg = ctx.createLinearGradient(margin, cy, cx - titleW / 2 - 28, cy);
    lg.addColorStop(0, "rgba(225, 198, 165, 0.08)");
    lg.addColorStop(0.25, "rgba(232, 208, 178, 0.50)");
    lg.addColorStop(1, "rgba(246, 232, 212, 0.84)");
    ctx.strokeStyle = lg;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(margin, cy);
    ctx.lineTo(cx - titleW / 2 - 28, cy);
    ctx.stroke();

    const rg = ctx.createLinearGradient(cx + titleW / 2 + 28, cy, w - margin, cy);
    rg.addColorStop(0, "rgba(246, 232, 212, 0.84)");
    rg.addColorStop(0.75, "rgba(232, 208, 178, 0.50)");
    rg.addColorStop(1, "rgba(225, 198, 165, 0.08)");
    ctx.strokeStyle = rg;
    ctx.beginPath();
    ctx.moveTo(cx + titleW / 2 + 28, cy);
    ctx.lineTo(w - margin, cy);
    ctx.stroke();

    ctx.shadowColor = "rgba(16, 8, 3, 0.82)";
    ctx.shadowBlur = 6;
    ctx.fillStyle = "#fff8ef";
    ctx.fillText(titleSpaced, cx, cy + 1);
    ctx.restore();

    // Subtle column captions aligned to Left Venue Selector (-3.48 -> px 306) & Right Blueprint (+1.42 -> px 1317)
    ctx.save();
    ctx.font = '700 21px "Space Grotesk", "Inter", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(16, 8, 3, 0.78)";
    ctx.shadowBlur = 6;
    ctx.fillStyle = "#f5e4ca";
    ctx.fillText("EXPLORE VENUES  •  CLICK TO LOCATE", 306, 102);
    ctx.fillText("INTERACTIVE CAMPUS DIRECTORY  •  SSGMCE SHEGAON", 1317, 102);

    // Delicate vertical champagne hairline separating Left Selector Console & Right Map Display
    const divX = 600;
    const dg = ctx.createLinearGradient(divX, 128, divX, 892);
    dg.addColorStop(0, "rgba(232, 202, 162, 0)");
    dg.addColorStop(0.18, "rgba(232, 202, 162, 0.34)");
    dg.addColorStop(0.82, "rgba(232, 202, 162, 0.34)");
    dg.addColorStop(1, "rgba(232, 202, 162, 0)");
    ctx.strokeStyle = dg;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(divX, 128);
    ctx.lineTo(divX, 892);
    ctx.stroke();

    // Bottom subtle interaction cue under left console
    ctx.font = '600 18px "JetBrains Mono", "Space Grotesk", monospace';
    ctx.fillStyle = "rgba(246, 228, 200, 0.90)";
    ctx.fillText("CLICK AGAIN TO SHOW ALL VENUES", 306, 920);
    ctx.restore();

    ctx.restore();
    tex.needsUpdate = true;
  };

  paint();
  repaintWhenFontsReady(paint);
  return tex;
}

/**
 * High-DPI Smoked Espresso-Bronze 3D Interactive Venue Button Texture (640 x 124)
 * Matches Room 4's warm walnut & champagne-gold plaque design language
 */
export function createCampusVenueButtonTexture(venue, isActive = false) {
  const w = 640;
  const h = 124;
  const SCALE = 1;
  const canvas = document.createElement("canvas");
  canvas.width = w * SCALE;
  canvas.height = h * SCALE;
  const ctx = canvas.getContext("2d");
  const tex = finalizeCanvasTexture(canvas);

  const drawRR = (x, y, rw, rh, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + rw - r, y);
    ctx.quadraticCurveTo(x + rw, y, x + rw, y + r);
    ctx.lineTo(x + rw, y + rh - r);
    ctx.quadraticCurveTo(x + rw, y + rh, x + rw - r, y + rh);
    ctx.lineTo(x + r, y + rh);
    ctx.quadraticCurveTo(x, y + rh, x, y + rh - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  };

  const paint = () => {
    ctx.clearRect(0, 0, w * SCALE, h * SCALE);
    ctx.save();
    ctx.scale(SCALE, SCALE);

    // Smoked dark espresso-bronze glass body (warms & glows champagne-gold when active)
    drawRR(4, 4, w - 8, h - 8, 18);
    const bodyGrad = ctx.createLinearGradient(0, 0, w, h);
    if (isActive) {
      bodyGrad.addColorStop(0.0, "rgba(82, 54, 28, 0.96)");
      bodyGrad.addColorStop(0.55, "rgba(48, 30, 16, 0.97)");
      bodyGrad.addColorStop(1.0, "rgba(30, 18, 9, 0.98)");
    } else {
      bodyGrad.addColorStop(0.0, "rgba(42, 26, 16, 0.94)");
      bodyGrad.addColorStop(0.55, "rgba(25, 15, 9, 0.96)");
      bodyGrad.addColorStop(1.0, "rgba(16, 10, 6, 0.97)");
    }
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    // Subtle top warm-glass sheen
    ctx.save();
    drawRR(6, 6, w - 12, h - 12, 16);
    ctx.clip();
    const sheen = ctx.createLinearGradient(0, 0, 0, h * 0.55);
    sheen.addColorStop(0.0, isActive ? "rgba(255, 234, 196, 0.22)" : "rgba(255, 232, 200, 0.10)");
    sheen.addColorStop(1.0, "rgba(255, 232, 200, 0)");
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h * 0.55);

    // Left vertical venue color accent bar
    ctx.fillStyle = venue.color;
    ctx.shadowColor = venue.color;
    ctx.shadowBlur = isActive ? 18 : 8;
    ctx.fillRect(6, 14, isActive ? 11 : 7, h - 28);
    ctx.restore();

    // Crisp champagne-bronze / active accent outer hairline border
    drawRR(5, 5, w - 10, h - 10, 18);
    ctx.strokeStyle = isActive ? venue.color : "rgba(222, 192, 154, 0.48)";
    ctx.lineWidth = isActive ? 4.0 : 2.4;
    ctx.stroke();

    // Index badge circle/pill on left (01..06)
    ctx.save();
    drawRR(28, 36, 52, 52, 12);
    ctx.fillStyle = isActive ? venue.color : "rgba(235, 206, 166, 0.12)";
    ctx.fill();
    ctx.strokeStyle = isActive ? "#fff5e4" : "rgba(232, 202, 162, 0.42)";
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.font = '700 22px "JetBrains Mono", "Space Grotesk", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = isActive ? "#1c1006" : venue.color;
    ctx.fillText(venue.code, 54, 63);
    ctx.restore();

    // Venue Title & Building Landmark Subtitle
    ctx.save();
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = '700 29px "Space Grotesk", "Inter", sans-serif';
    ctx.fillStyle = isActive ? "#ffffff" : "#fbf4e8";
    ctx.fillText(venue.name, 98, 45, 430);

    ctx.font = '600 21px "Space Grotesk", "Inter", sans-serif';
    ctx.fillStyle = isActive ? "#ffe4b8" : "#dfcab0";
    ctx.fillText(venue.subtitle, 98, 84, 430);
    ctx.restore();

    // Right status indicator ("ACTIVE" badge when active, or subtle brass arrow chevron)
    ctx.save();
    if (isActive) {
      drawRR(528, 42, 92, 40, 20);
      ctx.fillStyle = "rgba(245, 193, 86, 0.20)";
      ctx.fill();
      ctx.strokeStyle = venue.color;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.font = '700 16px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#fff4dc";
      ctx.fillText("ACTIVE", 574, 63);
    } else {
      ctx.strokeStyle = "rgba(232, 204, 168, 0.62)";
      ctx.lineWidth = 3.2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(584, 49);
      ctx.lineTo(598, 62);
      ctx.lineTo(584, 75);
      ctx.stroke();
    }
    ctx.restore();

    ctx.restore();
    tex.needsUpdate = true;
  };

  paint();
  repaintWhenFontsReady(paint);
  return tex;
}

/**
 * Interactive Illuminated SSGMCE Campus Blueprint Display Controller (2048 x 1184)
 * Styled specifically for Room 4's warm smoked-walnut, cream-sandstone & champagne-gold gallery.
 * Returns { texture, setActiveVenue(venueId) } where venueId is "all" or a ROOM4_CAMPUS_VENUES id.
 */
export function createCampusMapScreenController() {
  const { canvasW: w, canvasH: h, bpX, bpY, bpW, bpH, entrance, mainRoadV } =
    ROOM4_CAMPUS_MAP_LAYOUT;
  const SCALE = 1;
  const canvas = document.createElement("canvas");
  canvas.width = w * SCALE;
  canvas.height = h * SCALE;
  const ctx = canvas.getContext("2d");
  const tex = finalizeCanvasTexture(canvas);

  let activeVenueId = "all";
  let tintedBlueprint = null;

  const toCanvasXY = (u, v) => [bpX + u * bpW, bpY + v * bpH];

  const drawRR = (x, y, rw, rh, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + rw - r, y);
    ctx.quadraticCurveTo(x + rw, y, x + rw, y + r);
    ctx.lineTo(x + rw, y + rh - r);
    ctx.quadraticCurveTo(x + rw, y + rh, x + rw - r, y + rh);
    ctx.lineTo(x + r, y + rh);
    ctx.quadraticCurveTo(x, y + rh, x, y + rh - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  };

  const paint = () => {
    ctx.clearRect(0, 0, w * SCALE, h * SCALE);
    ctx.save();
    ctx.scale(SCALE, SCALE);

    // 1. Deep Espresso-Obsidian Museum Architectural Map Plate
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.46, 80, w * 0.5, h * 0.5, w * 0.65);
    bg.addColorStop(0.0, "#23160e");
    bg.addColorStop(0.55, "#160e09");
    bg.addColorStop(1.0, "#0d0805");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle architectural drafting grid in muted champagne-gold
    ctx.save();
    ctx.strokeStyle = "rgba(232, 198, 148, 0.055)";
    ctx.lineWidth = 1;
    const gridStep = 64;
    for (let gx = 0; gx <= w; gx += gridStep) {
      ctx.beginPath();
      ctx.moveTo(gx, 66);
      ctx.lineTo(gx, 1088);
      ctx.stroke();
    }
    for (let gy = 66; gy <= 1088; gy += gridStep) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(w, gy);
      ctx.stroke();
    }
    ctx.restore();

    // 2. Top Luxury Architectural Header Bar
    ctx.fillStyle = "rgba(38, 24, 15, 0.94)";
    ctx.fillRect(0, 0, w, 66);
    ctx.strokeStyle = "rgba(232, 200, 156, 0.36)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 66);
    ctx.lineTo(w, 66);
    ctx.stroke();

    const activeVenue = ROOM4_CAMPUS_VENUES.find((v) => v.id === activeVenueId) || null;

    ctx.save();
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.font = '700 26px "Space Grotesk", "Inter", sans-serif';
    ctx.fillStyle = "#fff8ec";
    ctx.fillText("SSGMCE SHEGAON  •  ARCHITECTURAL CAMPUS BLUEPRINT", 34, 34);

    // Status pill on top right
    const statusText = activeVenue ? `LOCATING: ${activeVenue.name}` : "ALL 6 CAMPUS ZONES";
    const statusColor = activeVenue ? activeVenue.color : "#e6c38c";
    ctx.font = '700 21px "JetBrains Mono", "Space Grotesk", monospace';
    const sw = ctx.measureText(statusText).width + 54;
    const sx = w - sw - 28;
    drawRR(sx, 13, sw, 40, 20);
    ctx.fillStyle = "rgba(245, 206, 138, 0.14)";
    ctx.fill();
    ctx.strokeStyle = statusColor;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = statusColor;
    ctx.beginPath();
    ctx.arc(sx + 22, 33, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#fff8ec";
    ctx.fillText(statusText, sx + 38, 34);
    ctx.restore();

    // 3. Draw Crisp Luminous Warm-Ivory Campus Blueprint (campus_map_v2.png)
    if (tintedBlueprint) {
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.shadowColor = "rgba(245, 204, 134, 0.30)";
      ctx.shadowBlur = 4;
      ctx.globalAlpha = activeVenue ? 0.24 : 0.32;
      ctx.drawImage(tintedBlueprint, bpX, bpY, bpW, bpH);
      ctx.restore();

      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.shadowBlur = 0;
      ctx.globalAlpha = activeVenue ? 0.90 : 1.0;
      ctx.drawImage(tintedBlueprint, bpX, bpY, bpW, bpH);
      ctx.restore();
    }

    // 4. Refined Architectural Brass Compass Rose "N" in top-left open space
    ctx.save();
    const compX = 165;
    const compY = 192;
    const compR = 52;
    ctx.strokeStyle = "rgba(236, 205, 160, 0.72)";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(compX, compY, compR, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "rgba(236, 205, 160, 0.28)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(compX, compY, compR - 10, 0, Math.PI * 2);
    ctx.stroke();

    // Pointing arrow toward East-North matching original SSGMCE campus compass orientation
    ctx.fillStyle = "#e8a94c";
    ctx.beginPath();
    ctx.moveTo(compX + 32, compY);
    ctx.lineTo(compX - 10, compY - 14);
    ctx.lineTo(compX - 2, compY);
    ctx.lineTo(compX - 10, compY + 14);
    ctx.closePath();
    ctx.fill();

    ctx.font = '700 48px "Lora", Georgia, serif';
    ctx.fillStyle = "#f4e6d0";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("N", compX + compR + 18, compY + 3);
    ctx.restore();

    // Subtle brass corner viewfinder brackets inside the map frame
    ctx.save();
    ctx.strokeStyle = "rgba(232, 196, 144, 0.45)";
    ctx.lineWidth = 3;
    const bLen = 28;
    const corners = [
      [24, 88, 1, 1],
      [w - 24, 88, -1, 1],
      [24, 1066, 1, -1],
      [w - 24, 1066, -1, -1],
    ];
    corners.forEach(([cx0, cy0, dx, dy]) => {
      ctx.beginPath();
      ctx.moveTo(cx0 + dx * bLen, cy0);
      ctx.lineTo(cx0, cy0);
      ctx.lineTo(cx0, cy0 + dy * bLen);
      ctx.stroke();
    });
    ctx.restore();

    // 5. Glowing Route Path from Main Entrance when a specific venue is locked
    if (activeVenue) {
      const [ex, ey] = toCanvasXY(entrance.u, entrance.v);
      const roadY = bpY + mainRoadV * bpH;

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      activeVenue.markers.forEach((m) => {
        const [mx, my] = toCanvasXY(m.u, m.v);
        // Soft luminous outer warm-gold glow along route
        ctx.strokeStyle = activeVenue.color;
        ctx.shadowColor = activeVenue.color;
        ctx.shadowBlur = 18;
        ctx.globalAlpha = 0.42;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(ex, ey);
        ctx.lineTo(mx, roadY);
        ctx.lineTo(mx, my);
        ctx.stroke();

        // Crisp dashed interior directional beam
        ctx.globalAlpha = 0.96;
        ctx.shadowBlur = 8;
        ctx.setLineDash([16, 12]);
        ctx.lineWidth = 4.5;
        ctx.strokeStyle = "#fff5df";
        ctx.beginPath();
        ctx.moveTo(ex, ey);
        ctx.lineTo(mx, roadY);
        ctx.lineTo(mx, my);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // Main Entrance origin beacon & compact badge
      ctx.shadowColor = "#f5d08a";
      ctx.shadowBlur = 14;
      ctx.fillStyle = "#fff5df";
      ctx.beginPath();
      ctx.arc(ex, ey, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#e6a84c";
      ctx.lineWidth = 3.5;
      ctx.stroke();

      ctx.shadowBlur = 0;
      drawRR(ex - 102, ey + 20, 172, 34, 8);
      ctx.fillStyle = "rgba(26, 15, 8, 0.94)";
      ctx.fill();
      ctx.strokeStyle = "rgba(240, 200, 138, 0.75)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.font = '700 16px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#ffefd2";
      ctx.fillText("MAIN ENTRANCE", ex - 16, ey + 38);
      ctx.restore();
    }

    // 6. Draw Campus Venue Pins & Non-Overlapping Luxury Callout Badges
    const drawPinBadge = (px, py, label, sublabel, color, offset, isFocused) => {
      const [ox, oy] = offset;
      const bx = px + ox;
      const by = py + oy;

      ctx.save();
      // Subtle stem connecting pin to badge
      ctx.strokeStyle = color;
      ctx.lineWidth = isFocused ? 3 : 2;
      ctx.globalAlpha = isFocused ? 0.92 : 0.72;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(bx, by);
      ctx.stroke();
      ctx.globalAlpha = 1;

      ctx.font = isFocused
        ? '700 25px "Space Grotesk", "Inter", sans-serif'
        : '700 21px "Space Grotesk", "Inter", sans-serif';
      const titleW = ctx.measureText(label).width;
      ctx.font = '600 18px "Space Grotesk", "Inter", sans-serif';
      const subW = sublabel ? ctx.measureText(sublabel).width : 0;

      const padX = isFocused ? 22 : 16;
      const pillW = Math.max(titleW, subW) + padX * 2;
      const pillH = sublabel ? 66 : 38;
      const rx = Math.max(24, Math.min(w - pillW - 24, bx - pillW / 2));
      const ry = Math.max(76, Math.min(1076 - pillH, by - pillH / 2));

      ctx.shadowColor = "rgba(8, 4, 2, 0.85)";
      ctx.shadowBlur = 14;
      drawRR(rx, ry, pillW, pillH, 10);
      ctx.fillStyle = isFocused ? "rgba(24, 14, 7, 0.97)" : "rgba(18, 10, 6, 0.95)";
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = color;
      ctx.lineWidth = isFocused ? 3.2 : 2.2;
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      if (sublabel) {
        ctx.font = '700 25px "Space Grotesk", "Inter", sans-serif';
        ctx.fillStyle = "#fffaf0";
        ctx.fillText(label, rx + pillW / 2, ry + 23);
        ctx.font = '600 18px "Space Grotesk", "Inter", sans-serif';
        ctx.fillStyle = color;
        ctx.fillText(sublabel, rx + pillW / 2, ry + 48);
      } else {
        ctx.font = '700 21px "Space Grotesk", "Inter", sans-serif';
        ctx.fillStyle = "#fff8ec";
        ctx.fillText(label, rx + pillW / 2, ry + pillH / 2 + 1);
      }
      ctx.restore();
    };

    ROOM4_CAMPUS_VENUES.forEach((venue) => {
      const isFocused = activeVenue && activeVenue.id === venue.id;
      const isDimmed = activeVenue && !isFocused;

      venue.markers.forEach((m) => {
        const [mx, my] = toCanvasXY(m.u, m.v);

        ctx.save();
        if (isDimmed) {
          // Subtle understated dot for non-selected venues
          ctx.fillStyle = venue.color;
          ctx.globalAlpha = 0.35;
          ctx.beginPath();
          ctx.arc(mx, my, 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          return;
        }

        // Glowing halo behind pin
        const haloR = isFocused ? 46 : 26;
        const halo = ctx.createRadialGradient(mx, my, 4, mx, my, haloR);
        halo.addColorStop(0.0, venue.color);
        halo.addColorStop(0.45, `${venue.color}66`);
        halo.addColorStop(1.0, `${venue.color}00`);
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(mx, my, haloR, 0, Math.PI * 2);
        ctx.fill();

        // Concentric target ring when focused
        if (isFocused) {
          ctx.strokeStyle = venue.color;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(mx, my, 24, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Crisp illuminated beacon pin core
        ctx.fillStyle = venue.color;
        ctx.beginPath();
        ctx.arc(mx, my, isFocused ? 13 : 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#fff9ef";
        ctx.stroke();
        ctx.restore();

        // Callout labels
        if (isFocused) {
          drawPinBadge(
            mx,
            my,
            m.label.toUpperCase(),
            venue.name,
            venue.color,
            m.focusOffset,
            true
          );
        } else if (m.overviewOffset) {
          drawPinBadge(
            mx,
            my,
            venue.shortLabel,
            null,
            venue.color,
            m.overviewOffset,
            false
          );
        }
      });
    });

    // 7. Bottom Live Telemetry Info Strip
    ctx.fillStyle = "rgba(34, 21, 13, 0.96)";
    ctx.fillRect(0, 1088, w, h - 1088);
    ctx.strokeStyle = "rgba(232, 200, 156, 0.36)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 1088);
    ctx.lineTo(w, 1088);
    ctx.stroke();

    ctx.save();
    const dotColor = activeVenue ? activeVenue.color : "#e6c38c";
    ctx.fillStyle = dotColor;
    ctx.shadowColor = dotColor;
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(46, 1136, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = '700 25px "Space Grotesk", "Inter", sans-serif';
    ctx.fillStyle = "#ffffff";
    const footerText = activeVenue
      ? activeVenue.detail
      : "CAMPUS OVERVIEW  •  HACKATHON, MESS & CANTEEN, PROJECT COMPETITION & REST ROOMS MARKED";
    ctx.fillText(footerText, 72, 1137, w - 104);
    ctx.restore();

    ctx.restore();
    tex.needsUpdate = true;
  };

  const processBlueprint = (img) => {
    const natW = img.naturalWidth || img.width || 1024;
    const natH = img.naturalHeight || img.height || 580;
    const ow = Math.min(1600, natW);
    const oh = Math.round((ow / natW) * natH);
    const off = document.createElement("canvas");
    off.width = ow;
    off.height = oh;
    const octx = off.getContext("2d", { willReadFrequently: true });
    octx.imageSmoothingEnabled = true;
    octx.imageSmoothingQuality = "high";
    octx.drawImage(img, 0, 0, ow, oh);

    try {
      // Fast 256-entry LUT instead of per-pixel Math.pow across millions of pixels
      const alphaLut = new Uint8Array(256);
      for (let a = 15; a < 256; a++) {
        const t = Math.min(1, (a - 14) / 158);
        const aNorm = 0.35 * (t * t * (3 - 2 * t)) + 0.65 * Math.pow(t, 0.8);
        alphaLut[a] = Math.round(aNorm * 255);
      }
      const id = octx.getImageData(0, 0, ow, oh);
      const d = id.data;
      const len = d.length;
      for (let p = 0; p < len; p += 4) {
        const a = d[p + 3];
        if (a <= 14) {
          d[p + 3] = 0;
          continue;
        }
        d[p] = 255;
        d[p + 1] = 246;
        d[p + 2] = 232;
        d[p + 3] = alphaLut[a];
      }
      octx.putImageData(id, 0, 0);
    } catch {
      octx.globalCompositeOperation = "source-in";
      octx.fillStyle = "#fff6e8";
      octx.fillRect(0, 0, ow, oh);
    }

    tintedBlueprint = off;
    paint();
  };

  const cachedBp = getCachedImage(campusMapBlueprintImg);
  if (cachedBp && cachedBp.complete && cachedBp.naturalWidth > 0) {
    processBlueprint(cachedBp);
  } else {
    paint();
    loadImageCached(campusMapBlueprintImg, processBlueprint);
  }

  repaintWhenFontsReady(paint);

  return {
    texture: tex,
    setActiveVenue(venueId) {
      activeVenueId = venueId || "all";
      paint();
    },
  };
}
