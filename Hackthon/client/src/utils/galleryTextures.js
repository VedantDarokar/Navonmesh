import * as THREE from "three";

function makeTex(canvas, repeatX = 1, repeatY = 1) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

/**
 * Warm Matte Architectural Charcoal-Graphite Curved Wall Texture (NOT pitch black!)
 * Matches the exact matte warm slate-graphite exhibition wall, subtle vertical seam reveals,
 * and luminous warm champagne-gold PCB circuit trace lines from the reference image.
 */
export function createGalleryOuterWallTexture() {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  // Warm matte architectural graphite-grey gradient (visibly warm charcoal-slate, never black!)
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0.0, "#343330");
  grad.addColorStop(0.18, "#3e3c38");
  grad.addColorStop(0.54, "#44423e");
  grad.addColorStop(0.86, "#3b3935");
  grad.addColorStop(0.95, "#4c4234");
  grad.addColorStop(1.0, "#68553a");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle vertical architectural matte wall panel joints
  const panelCount = 4;
  const pw = w / panelCount;
  for (let i = 0; i < panelCount; i++) {
    const px = i * pw;
    ctx.fillStyle = "rgba(12, 11, 10, 0.34)";
    ctx.fillRect(px, 0, 2, h);
    ctx.fillStyle = "rgba(255, 244, 224, 0.045)";
    ctx.fillRect(px + 2, 0, 1, h);
  }

  // Fine matte architectural stone/plaster grain so overhead spotlights fall softly
  for (let i = 0; i < 5200; i++) {
    const gx = (i * 197) % w;
    const gy = (i * 331 + Math.floor(i / 17) * 19) % h;
    ctx.fillStyle = i % 2 === 0 ? "rgba(255, 246, 232, 0.02)" : "rgba(0, 0, 0, 0.028)";
    ctx.fillRect(gx, gy, 2, 2);
  }

  // Luminous warm champagne-gold inlaid geometric PCB circuit traces
  const drawCircuitTrace = (pts, alpha = 0.72, width = 2.0) => {
    ctx.save();
    // Soft golden ambient halo around trace
    ctx.strokeStyle = `rgba(255, 206, 134, ${(alpha * 0.36).toFixed(2)})`;
    ctx.lineWidth = width + 5.0;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    pts.forEach(([x, y], idx) => (idx === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.stroke();

    // Razor-crisp warm champagne-gold filament core
    ctx.strokeStyle = `rgba(255, 232, 188, ${alpha})`;
    ctx.lineWidth = width;
    ctx.beginPath();
    pts.forEach(([x, y], idx) => (idx === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.stroke();
    ctx.restore();
  };

  // Dramatic upper-cornice stepped diagonal circuit trace (wraps seamlessly x=0 -> x=w)
  drawCircuitTrace(
    [
      [0, 34],
      [210, 34],
      [268, 92],
      [415, 92],
      [472, 34],
      [690, 34],
      [776, 120],
      [892, 120],
      [964, 34],
      [w, 34],
    ],
    0.72,
    1.8
  );

  // Mid-upper secondary stepped hairline branch between frames
  drawCircuitTrace(
    [
      [330, 148],
      [432, 148],
      [476, 104],
      [568, 104],
    ],
    0.42,
    1.4
  );

  // Lower stepped geometric gold circuit traces rising from the baseboard cove
  drawCircuitTrace(
    [
      [0, 466],
      [150, 466],
      [212, 404],
      [352, 404],
      [414, 466],
      [682, 466],
      [758, 390],
      [890, 390],
      [966, 466],
      [w, 466],
    ],
    0.76,
    2.0
  );

  // Secondary lower parallel echo trace (exact visual motif from bottom-right of reference image!)
  drawCircuitTrace(
    [
      [718, 492],
      [784, 426],
      [918, 426],
      [984, 492],
    ],
    0.55,
    1.4
  );

  // Subtle glowing terminal nodes on open trace endpoints
  [
    [330, 148],
    [568, 104],
    [282, 404],
    [824, 390],
  ].forEach(([nx, ny]) => {
    ctx.fillStyle = "rgba(255, 236, 196, 0.85)";
    ctx.beginPath();
    ctx.arc(nx, ny, 2.8, 0, Math.PI * 2);
    ctx.fill();
  });

  return makeTex(canvas, 8, 1);
}

/**
 * Dark Industrial Architectural Truss Ceiling Grid with Tiny Warm Pin-Spot Downlights
 * Matches the open black steel truss ceiling visible in the upper-left of the reference image.
 */
export function createGalleryCeilingTexture() {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#0b0b0d";
  ctx.fillRect(0, 0, size, size);

  // Structural dark steel ceiling truss grid bars
  ctx.strokeStyle = "rgba(255, 248, 236, 0.065)";
  ctx.lineWidth = 3;
  const step = 64;
  for (let p = 0; p <= size; p += step) {
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  // Secondary thinner cross-truss ribs
  ctx.strokeStyle = "rgba(255, 244, 224, 0.03)";
  ctx.lineWidth = 1.5;
  for (let p = 32; p < size; p += step) {
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  // Crisp tiny warm pinpoint ceiling downlights at truss intersections
  [128, 384].forEach((x) => {
    [128, 384].forEach((y) => {
      const g = ctx.createRadialGradient(x, y, 1, x, y, 16);
      g.addColorStop(0.0, "rgba(255, 244, 214, 0.92)");
      g.addColorStop(0.28, "rgba(255, 212, 140, 0.36)");
      g.addColorStop(1.0, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, 16, 0, Math.PI * 2);
      ctx.fill();
    });
  });

  return makeTex(canvas, 14, 14);
}

/**
 * Overhead radial spotlight scallop washing softly onto the warm-graphite wall above every screen.
 */
export function createGallerySpotlightTexture() {
  const w = 512;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, w, h);

  const grad = ctx.createRadialGradient(w * 0.5, h * 0.28, 10, w * 0.5, h * 0.38, w * 0.48);
  grad.addColorStop(0.0, "rgba(255, 238, 198, 0.65)");
  grad.addColorStop(0.35, "rgba(246, 206, 144, 0.26)");
  grad.addColorStop(0.7, "rgba(218, 164, 96, 0.08)");
  grad.addColorStop(1.0, "rgba(255, 255, 255, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  return makeTex(canvas);
}

/**
 * Warm tungsten wall glow pool centered right beneath each conical picture light & frame.
 */
export function createWarmGalleryPoolTexture() {
  const w = 512;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createRadialGradient(w * 0.5, h * 0.28, 14, w * 0.5, h * 0.4, w * 0.48);
  grad.addColorStop(0.0, "rgba(255, 236, 192, 0.78)");
  grad.addColorStop(0.32, "rgba(250, 204, 134, 0.42)");
  grad.addColorStop(0.68, "rgba(220, 158, 82, 0.14)");
  grad.addColorStop(1.0, "rgba(218, 150, 70, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  return makeTex(canvas);
}

/**
 * Smooth parabolic warm spotlight cone falling gently from the compact black sconce
 * directly above each widescreen exhibition frame.
 */
export function createWarmGalleryBeamTexture() {
  const w = 512;
  const h = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  for (let y = 0; y < h; y += 2) {
    const v = y / h;
    const halfSpread = 16 + Math.pow(v, 0.78) * 230;
    const topFade = Math.min(1, v / 0.035);
    const bottomFade = Math.pow(Math.max(0, 1 - v), 1.55);
    const intensity = topFade * bottomFade;
    if (intensity <= 0.002) continue;

    const grad = ctx.createLinearGradient(w / 2 - halfSpread, y, w / 2 + halfSpread, y);
    grad.addColorStop(0.0, "rgba(255, 192, 112, 0)");
    grad.addColorStop(0.24, `rgba(255, 210, 142, ${(intensity * 0.16).toFixed(4)})`);
    grad.addColorStop(0.42, `rgba(255, 232, 184, ${(intensity * 0.38).toFixed(4)})`);
    grad.addColorStop(0.5, `rgba(255, 246, 220, ${(intensity * 0.54).toFixed(4)})`);
    grad.addColorStop(0.58, `rgba(255, 232, 184, ${(intensity * 0.38).toFixed(4)})`);
    grad.addColorStop(0.76, `rgba(255, 210, 142, ${(intensity * 0.16).toFixed(4)})`);
    grad.addColorStop(1.0, "rgba(255, 192, 112, 0)");

    ctx.fillStyle = grad;
    ctx.fillRect(0, y, w, 2.5);
  }

  const apex = ctx.createRadialGradient(w / 2, 34, 4, w / 2, 44, 110);
  apex.addColorStop(0.0, "rgba(255, 248, 226, 0.88)");
  apex.addColorStop(0.38, "rgba(255, 214, 148, 0.42)");
  apex.addColorStop(1.0, "rgba(255, 178, 88, 0)");
  ctx.fillStyle = apex;
  ctx.fillRect(0, 0, w, 190);

  return makeTex(canvas);
}

/**
 * Soft architectural drop shadow behind each mounted widescreen frame.
 */
export function createGalleryDropShadowTexture() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, size, size);
  const pad = 28;
  ctx.shadowColor = "rgba(0, 0, 0, 0.65)";
  ctx.shadowBlur = 22;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = "rgba(0, 0, 0, 0.82)";
  ctx.fillRect(pad, pad, size - pad * 2, size - pad * 2);

  return makeTex(canvas);
}

/**
 * Signature warm champagne-gold perimeter LED backlight halo hugging behind EVERY frame bezel!
 */
export function createFrameRimGlowTexture() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, size, size);
  const pad = 22;
  ctx.shadowColor = "rgba(255, 216, 152, 0.96)";
  ctx.shadowBlur = 22;
  ctx.fillStyle = "rgba(255, 232, 186, 0.92)";
  ctx.fillRect(pad, pad, size - pad * 2, size - pad * 2);

  return makeTex(canvas);
}

/**
 * Satin-Polished Warm Charcoal-Grey Microcement Floor Glaze (NOT black!)
 * Layered translucently over a real-time Three.js Reflector so every glowing screen,
 * warm spotlight, and the continuous curved golden LED baseboard reflect realistically!
 */
export function createGalleryFloorRingTexture(innerR, outerR) {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  const cx = size / 2;
  const cy = size / 2;
  const maxPx = size / 2;
  const innerStop = (innerR / outerR) * 0.94;

  // Warm medium-dark polished concrete base (visibly grey-taupe, never flat black!)
  ctx.fillStyle = "#3a3733";
  ctx.fillRect(0, 0, size, size);

  const ringGrad = ctx.createRadialGradient(
    cx,
    cy,
    (innerR / outerR) * maxPx * 0.88,
    cx,
    cy,
    maxPx
  );
  ringGrad.addColorStop(0.0, "#2c2a27");
  ringGrad.addColorStop(Math.min(0.86, innerStop + 0.04), "#413d38");
  ringGrad.addColorStop(0.78, "#4c463f");
  ringGrad.addColorStop(0.89, "#605344");
  ringGrad.addColorStop(0.955, "#876e4e");
  ringGrad.addColorStop(0.988, "#bd9968");
  ringGrad.addColorStop(1.0, "#66543d");

  ctx.fillStyle = ringGrad;
  ctx.fillRect(0, 0, size, size);

  // Subtle organic troweled microcement stone clouding
  for (let i = 0; i < 42; i++) {
    const angle = (i * 2.39996) % (Math.PI * 2);
    const dist = maxPx * (0.6 + ((i * 37) % 38) / 100);
    const px = cx + Math.cos(angle) * dist;
    const py = cy + Math.sin(angle) * dist;
    const rad = 58 + (i % 5) * 28;
    const g = ctx.createRadialGradient(px, py, 4, px, py, rad);
    g.addColorStop(
      0,
      i % 2 === 0 ? "rgba(255, 240, 214, 0.09)" : "rgba(22, 20, 18, 0.14)"
    );
    g.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(px, py, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fine satin microcement mineral texture
  for (let i = 0; i < 6500; i++) {
    const gx = (i * 211) % size;
    const gy = (i * 389 + Math.floor(i / 23) * 17) % size;
    ctx.fillStyle =
      i % 2 === 0 ? "rgba(255, 236, 204, 0.028)" : "rgba(0, 0, 0, 0.036)";
    ctx.fillRect(gx, gy, 3, 2);
  }

  return makeTex(canvas);
}

/**
 * Glowing "NAVONMESH / G L I M P S E" Curved Wall Header Banner
 * Exact typography, warm champagne-gold glow, and flanking golden hairline rules
 * positioned directly above the sweeping row of screens (as in the reference image!).
 */
export function createNavonmeshHeaderTexture(
  primaryText = "NAVONMESH",
  secondaryText = "G  L  I  M  P  S  E"
) {
  const w = 1536;
  const h = 384;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const tex = makeTex(canvas);

  const paint = () => {
    ctx.clearRect(0, 0, w, h);

    // Flanking warm champagne-gold horizontal hairline rules on left & right of headline
    ctx.save();
    ctx.strokeStyle = "rgba(255, 224, 174, 0.78)";
    ctx.lineWidth = 3;
    ctx.shadowColor = "rgba(255, 200, 120, 0.55)";
    ctx.shadowBlur = 10;

    // Left stepped hairline lead-in (just like reference image!)
    ctx.beginPath();
    ctx.moveTo(48, 176);
    ctx.lineTo(138, 176);
    ctx.lineTo(164, 152);
    ctx.lineTo(318, 152);
    ctx.stroke();

    // Right horizontal hairline rule
    ctx.beginPath();
    ctx.moveTo(w - 318, 152);
    ctx.lineTo(w - 110, 152);
    ctx.stroke();
    ctx.restore();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Primary Headline ("NAVONMESH") in glowing champagne-gold
    ctx.save();
    ctx.font = '700 96px "Orbitron", "Space Grotesk", sans-serif';
    ctx.fillStyle = "#faebd2";
    ctx.shadowColor = "rgba(255, 204, 130, 0.55)";
    ctx.shadowBlur = 24;
    ctx.fillText(primaryText, w / 2, 154);
    ctx.restore();

    // Secondary Spaced Subhead ("G  L  I  M  P  S  E")
    ctx.save();
    ctx.font = '500 38px "Space Grotesk", "JetBrains Mono", sans-serif';
    ctx.fillStyle = "rgba(246, 228, 198, 0.92)";
    ctx.shadowColor = "rgba(255, 206, 136, 0.38)";
    ctx.shadowBlur = 12;
    ctx.fillText(secondaryText, w / 2, 246);
    ctx.restore();

    tex.needsUpdate = true;
  };

  paint();
  if (document.fonts?.ready) {
    document.fonts.ready.then(paint);
  }
  return tex;
}

/**
 * Flush Wall Architectural Tagline ("CODE / COLLABORATE / CREATE" + gold accent bar)
 * Positioned right beside the foreground exhibition screen exactly like the reference image.
 */
export function createWallTaglineTexture(
  lines = ["CODE", "COLLABORATE", "CREATE"]
) {
  const w = 768;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const tex = makeTex(canvas);

  const paint = () => {
    ctx.clearRect(0, 0, w, h);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.font = '500 54px "Space Grotesk", "JetBrains Mono", sans-serif';
    ctx.fillStyle = "rgba(242, 234, 220, 0.9)";
    ctx.shadowColor = "rgba(255, 220, 170, 0.22)";
    ctx.shadowBlur = 10;

    let y = 162;
    lines.forEach((line) => {
      ctx.fillText(line, 36, y);
      y += 74;
    });
    ctx.shadowBlur = 0;

    // Signature thin warm-gold horizontal underline bar below "CREATE"
    ctx.fillStyle = "rgba(245, 214, 162, 0.85)";
    ctx.fillRect(36, y - 16, 118, 4);

    tex.needsUpdate = true;
  };

  paint();
  if (document.fonts?.ready) {
    document.fonts.ready.then(paint);
  }
  return tex;
}

/**
 * Minimalist museum placard caption (kept exported for compatibility)
 */
export function createArtworkCaptionTexture(title, subtitle) {
  const w = 768;
  const h = 128;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const tex = makeTex(canvas);

  const paint = () => {
    ctx.clearRect(0, 0, w, h);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";

    ctx.font = '600 30px "Space Grotesk", "Inter", sans-serif';
    ctx.fillStyle = "#f0e8da";
    ctx.fillText(title, 8, 50);

    ctx.font = '400 22px "Inter", "Space Grotesk", sans-serif';
    ctx.fillStyle = "#b5aca0";
    ctx.fillText(subtitle, 8, 86);

    tex.needsUpdate = true;
  };

  paint();
  if (document.fonts?.ready) {
    document.fonts.ready.then(paint);
  }
  return tex;
}

/**
 * Flush architectural collection section header rendered on upper wall
 */
export function createSectionPlaqueTexture({ titleLines, countLabel }) {
  const joined = titleLines.join(" ");
  return createNavonmeshHeaderTexture(joined, countLabel);
}
