import React, { useEffect, useRef } from "react";

/**
 * TechTreeCanvas - Optimized 60FPS Golden-Copper PCB Circuit Tree
 * - Pre-renders static radial halo, copper/gold traces & base via rings onto an offscreen canvas
 * - Pre-computes segment lengths so animation loop performs zero allocations & zero Math.hypot calls
 * - Replaces costly per-pulse ctx.shadowBlur with a pre-rendered radial glow sprite
 * - Automatically pauses rAF when off-screen (activeRef.current === false) or when tab is hidden
 */
const TechTreeCanvas = ({ className = "", activeRef = null }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId = 0;
    let isRunning = false;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let width = 700;
    let height = 760;

    // Pre-rendered offscreen static layer & pulse spark sprite
    const staticCanvas = document.createElement("canvas");
    const staticCtx = staticCanvas.getContext("2d");

    const sparkSprite = document.createElement("canvas");
    sparkSprite.width = 24;
    sparkSprite.height = 24;
    const spCtx = sparkSprite.getContext("2d");
    const spGrad = spCtx.createRadialGradient(12, 12, 0.5, 12, 12, 12);
    spGrad.addColorStop(0.0, "#fffdf5");
    spGrad.addColorStop(0.28, "rgba(255, 224, 156, 0.92)");
    spGrad.addColorStop(0.62, "rgba(255, 180, 84, 0.32)");
    spGrad.addColorStop(1.0, "rgba(255, 180, 84, 0)");
    spCtx.fillStyle = spGrad;
    spCtx.fillRect(0, 0, 24, 24);

    let bgTraces = [];
    let fgTraces = [];
    let traceMeta = []; // Precomputed { pts, segs, total }
    let pulses = [];
    let embers = [];

    const createRng = (seed) => {
      let s = seed >>> 0;
      return () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
      };
    };

    const drawTraceList = (targetCtx, list, strokeStyle, lineWidth) => {
      targetCtx.strokeStyle = strokeStyle;
      targetCtx.lineWidth = lineWidth;
      targetCtx.beginPath();
      for (let t = 0; t < list.length; t++) {
        const pts = list[t];
        if (pts.length < 2) continue;
        targetCtx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) {
          targetCtx.lineTo(pts[i].x, pts[i].y);
        }
      }
      targetCtx.stroke();
    };

    const buildTree = () => {
      bgTraces = [];
      fgTraces = [];
      const vias = [];
      pulses = [];
      embers = [];

      const rng = createRng(27033);
      const cx = width * 0.5;
      const scale = Math.min(width / 660, height / 740);
      const rootY = height * 0.835;
      const trunkTopY = height * 0.57;
      const crownCenterY = height * 0.375;

      const addSymTrace = (ptsRight, layer = "fg", withTerminal = true, padRadius = 2.4) => {
        const right = ptsRight.map(([rx, ry]) => ({
          x: cx + rx * scale,
          y: ry,
        }));
        const left = ptsRight.map(([rx, ry]) => ({
          x: cx - rx * scale,
          y: ry,
        }));
        const target = layer === "bg" ? bgTraces : fgTraces;
        target.push(right);
        const hasMirror = ptsRight.some(([rx]) => Math.abs(rx) > 0.5);
        if (hasMirror) {
          target.push(left);
        }
        if (withTerminal) {
          const rLast = right[right.length - 1];
          vias.push({
            x: rLast.x,
            y: rLast.y,
            r: padRadius * scale,
            hollow: rng() > 0.35,
            layer,
          });
          if (hasMirror) {
            const lLast = left[left.length - 1];
            vias.push({
              x: lLast.x,
              y: lLast.y,
              r: padRadius * scale,
              hollow: rng() > 0.35,
              layer,
            });
          }
        }
      };

      // 1. MULTI-BUS PARALLEL TRUNK
      const trunkOffsets = [-22, -17.5, -13, -8.5, -4.2, 0, 4.2, 8.5, 13, 17.5, 22];
      trunkOffsets.forEach((ox, idx) => {
        const x = cx + ox * scale;
        const flareOut = ox * 1.45 * scale;
        const topStop = trunkTopY - (5 - Math.abs(idx - 5)) * 18 * scale;
        fgTraces.push([
          { x: cx + flareOut, y: rootY + 14 * scale },
          { x, y: rootY - 12 * scale },
          { x, y: topStop },
        ]);
      });

      for (let i = 0; i < 6; i++) {
        const ty = rootY - (26 + i * 26) * scale;
        addSymTrace(
          [
            [6, ty],
            [22, ty],
          ],
          "bg",
          false
        );
      }

      // 2. SYMMETRIC SPREADING ROOT SYSTEM
      const rootConfigs = [
        { ox: 4, len: 55, drop: 78, splits: 2 },
        { ox: 9, len: 92, drop: 86, splits: 3 },
        { ox: 14, len: 135, drop: 74, splits: 3 },
        { ox: 19, len: 175, drop: 66, splits: 4 },
        { ox: 24, len: 215, drop: 54, splits: 4 },
        { ox: 29, len: 248, drop: 38, splits: 3 },
        { ox: 33, len: 205, drop: 20, splits: 2 },
        { ox: 12, len: 68, drop: 96, splits: 2 },
        { ox: 20, len: 122, drop: 92, splits: 2 },
      ];

      rootConfigs.forEach((rc, rIdx) => {
        const pts = [[rc.ox, rootY - 10 * scale]];
        let curX = rc.ox + 12 + rIdx * 2;
        let curY = rootY + 12 * scale;
        pts.push([curX, curY]);

        const steps = 4;
        for (let s = 1; s <= steps; s++) {
          const frac = s / steps;
          const nextX = rc.ox + rc.len * frac + (rng() - 0.5) * 14;
          const nextY = rootY + rc.drop * Math.pow(frac, 0.85) * scale + (rng() - 0.5) * 10 * scale;
          const dx = nextX - curX;
          const dy = (nextY - curY) / scale;
          const diag = Math.min(Math.abs(dx), Math.abs(dy)) * 0.7;
          pts.push([curX + Math.sign(dx) * diag, curY + Math.sign(dy) * diag * scale]);
          pts.push([nextX, nextY]);

          if (s <= rc.splits) {
            const subLen = 20 + rng() * 34;
            const subDrop = 14 + rng() * 26;
            addSymTrace(
              [
                [nextX, nextY],
                [nextX + subLen * 0.45, nextY + subDrop * 0.45 * scale],
                [nextX + subLen, nextY + subDrop * scale],
              ],
              s % 2 === 0 ? "bg" : "fg",
              true,
              1.9
            );
          }
          curX = nextX;
          curY = nextY;
        }
        addSymTrace(pts, rIdx % 3 === 0 ? "bg" : "fg", true, 2.3);
      });

      // 3. ULTRA-DENSE SYMMETRICAL PCB CANOPY
      const isInsideCanopy = (rx, yPx) => {
        const dy = (yPx - crownCenterY) / (238 * scale);
        const dx = rx / (258 * scale);
        const bulge = dy < 0 ? 1.04 : 0.94;
        return (dx * dx) / (bulge * bulge) + dy * dy <= 1.0;
      };

      const limbAngles = [-88, -80, -72, -64, -56, -48, -40, -32, -24, -16, -8];
      limbAngles.forEach((deg, idx) => {
        const startX = Math.min(22, idx * 2.1);
        const startY = trunkTopY + (idx > 6 ? (idx - 6) * 14 * scale : -idx * 4 * scale);
        const rad = (deg * Math.PI) / 180;
        const maxLen = (195 + (idx % 3) * 32 + rng() * 38) * scale;

        const pts = [[startX, startY]];
        let cxR = startX;
        let cyR = startY;
        const segs = 5 + (idx % 3);

        for (let s = 1; s <= segs; s++) {
          const stepLen = maxLen / segs;
          const jitterAngle = rad + (rng() - 0.5) * 0.32;
          let nx = cxR + (Math.cos(jitterAngle) * stepLen) / scale;
          let ny = cyR + Math.sin(jitterAngle) * stepLen;

          if (!isInsideCanopy(nx * scale, ny)) {
            nx = cxR + (nx - cxR) * 0.45;
            ny = cyR + (ny - cyR) * 0.45;
          }

          const dx = nx - cxR;
          const dy = (ny - cyR) / scale;
          if (Math.abs(dx) > Math.abs(dy)) {
            const d = Math.abs(dy);
            pts.push([cxR + Math.sign(dx) * d, ny]);
            pts.push([nx, ny]);
          } else {
            const d = Math.abs(dx);
            pts.push([nx, cyR + Math.sign(dy) * d * scale]);
            pts.push([nx, ny]);
          }

          const twigs = 2 + Math.floor(rng() * 3);
          for (let t = 0; t < twigs; t++) {
            const twigDir = rng() > 0.45 ? 1 : -1;
            const twigUp = -(24 + rng() * 68) * scale;
            const twigOut = twigDir * (16 + rng() * 54);
            const midX = nx + twigOut * 0.5;
            const midY = ny + twigUp * 0.5;
            const endX = Math.max(3, nx + twigOut);
            const endY = ny + twigUp;

            if (isInsideCanopy(endX * scale, endY)) {
              const twigPts = [
                [nx, ny],
                [midX, ny],
                [endX, midY],
                [endX, endY],
              ];
              const layer = rng() > 0.48 ? "fg" : "bg";
              addSymTrace(twigPts, layer, true, 1.8 + rng() * 1.4);

              if (rng() > 0.35) {
                const mOut = (rng() > 0.5 ? 1 : -1) * (10 + rng() * 28);
                const mUp = -(12 + rng() * 34) * scale;
                const mx2 = Math.max(2, endX + mOut);
                const my2 = endY + mUp;
                if (isInsideCanopy(mx2 * scale, my2)) {
                  addSymTrace(
                    [
                      [endX, midY],
                      [mx2, midY - Math.abs(mOut) * 0.65 * scale],
                      [mx2, my2],
                    ],
                    "bg",
                    true,
                    1.5 + rng() * 0.9
                  );
                }
              }
            }
          }

          cxR = nx;
          cyR = ny;
        }

        addSymTrace(pts, idx % 2 === 0 ? "fg" : "bg", true, 2.7);
      });

      // 4. PARALLEL VERTICAL PCB BUS COLUMNS INSIDE CANOPY
      for (let col = 0; col < 18; col++) {
        const rx = 8 + col * 13.5;
        const normX = rx / 255;
        if (normX >= 0.96) continue;
        const halfH = Math.sqrt(Math.max(0.05, 1 - normX * normX)) * 225 * scale;
        const yBot = crownCenterY + halfH * (0.45 + rng() * 0.4);
        const yTop = crownCenterY - halfH * (0.55 + rng() * 0.42);
        const midY1 = yBot - (yBot - yTop) * (0.28 + rng() * 0.2);
        const midY2 = yTop + (yBot - yTop) * (0.22 + rng() * 0.18);
        const jog = (rng() > 0.5 ? 1 : -1) * (8 + rng() * 14);

        addSymTrace(
          [
            [rx, yBot],
            [rx, midY1],
            [Math.max(4, rx + jog), midY1 - Math.abs(jog) * scale],
            [Math.max(4, rx + jog), midY2],
            [rx, midY2 - Math.abs(jog) * scale],
            [rx, yTop],
          ],
          col % 2 === 0 ? "fg" : "bg",
          true,
          2.0 + rng() * 1.2
        );
      }

      // 5. CENTRAL CROWN SPIRE
      addSymTrace(
        [
          [0, trunkTopY],
          [0, crownCenterY - 230 * scale],
        ],
        "fg",
        true,
        3.1
      );

      // 6. PRECOMPUTE ALL TRACE SEGMENT LENGTHS (zero per-frame allocations / Math.hypot!)
      const allTraces = [...fgTraces, ...bgTraces];
      traceMeta = allTraces
        .map((pts) => {
          if (!pts || pts.length < 2) return null;
          const segs = new Float32Array(pts.length - 1);
          let total = 0;
          for (let s = 0; s < pts.length - 1; s++) {
            const len = Math.hypot(pts[s + 1].x - pts[s].x, pts[s + 1].y - pts[s].y);
            segs[s] = len;
            total += len;
          }
          return total >= 1 ? { pts, segs, total } : null;
        })
        .filter(Boolean);

      // 7. TRAVELING ELECTRICAL PULSES
      const pulseCount = Math.min(48, Math.max(28, Math.floor(traceMeta.length * 0.2)));
      for (let i = 0; i < pulseCount; i++) {
        pulses.push({
          traceIdx: Math.floor(rng() * traceMeta.length),
          t: rng(),
          speed: 0.0045 + rng() * 0.0085,
          tail: 18 + rng() * 28,
          bright: rng() > 0.4,
        });
      }

      // 8. AMBIENT FLOATING GOLDEN MICRO-NODES / SPARKS AROUND CANOPY
      for (let i = 0; i < 42; i++) {
        const ang = rng() * Math.PI * 2;
        const radDist = (0.35 + rng() * 0.85) * 255 * scale;
        embers.push({
          x: cx + Math.cos(ang) * radDist,
          y: crownCenterY + Math.sin(ang) * radDist * 0.92,
          r: (0.8 + rng() * 1.7) * scale,
          phase: rng() * Math.PI * 2,
        });
      }

      // 9. PRE-BAKE STATIC LAYER (Halo + All Traces + Solder Vias) ONCE!
      staticCanvas.width = canvas.width;
      staticCanvas.height = canvas.height;
      staticCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      staticCtx.clearRect(0, 0, width, height);

      const crownY = height * 0.39;
      const halo = staticCtx.createRadialGradient(
        cx,
        crownY,
        10,
        cx,
        crownY,
        Math.min(width, height) * 0.52
      );
      halo.addColorStop(0, "rgba(196, 118, 46, 0.24)");
      halo.addColorStop(0.42, "rgba(138, 72, 24, 0.11)");
      halo.addColorStop(0.75, "rgba(60, 28, 8, 0.03)");
      halo.addColorStop(1, "rgba(0, 0, 0, 0)");
      staticCtx.fillStyle = halo;
      staticCtx.fillRect(0, 0, width, height);

      staticCtx.lineCap = "round";
      staticCtx.lineJoin = "round";

      drawTraceList(staticCtx, bgTraces, "rgba(176, 114, 58, 0.26)", 1.05);
      drawTraceList(staticCtx, fgTraces, "rgba(226, 168, 104, 0.56)", 1.35);
      drawTraceList(staticCtx, fgTraces, "rgba(255, 228, 185, 0.16)", 0.65);

      for (let i = 0; i < vias.length; i++) {
        const v = vias[i];
        staticCtx.beginPath();
        staticCtx.arc(v.x, v.y, v.r, 0, Math.PI * 2);
        if (v.hollow) {
          staticCtx.fillStyle = "#090604";
          staticCtx.fill();
          staticCtx.strokeStyle =
            v.layer === "fg" ? "rgba(245, 200, 140, 0.78)" : "rgba(190, 128, 68, 0.48)";
          staticCtx.lineWidth = 1.1;
          staticCtx.stroke();
        } else {
          staticCtx.fillStyle =
            v.layer === "fg" ? "rgba(255, 224, 172, 0.82)" : "rgba(204, 140, 76, 0.52)";
          staticCtx.fill();
        }
      }
    };

    const resize = () => {
      if (!canvas.parentElement) return;
      width = canvas.parentElement.clientWidth || 700;
      height = canvas.parentElement.clientHeight || 760;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildTree();
    };

    resize();
    window.addEventListener("resize", resize);

    let time = 0;

    const render = () => {
      animId = requestAnimationFrame(render);

      // Pause drawing completely when hero panel has slid off-screen or tab is hidden!
      if (document.hidden || (activeRef && activeRef.current === false)) {
        return;
      }

      time += 0.025;
      ctx.clearRect(0, 0, width, height);

      // Blit pre-baked static PCB tree in 1 single GPU drawImage call!
      ctx.drawImage(staticCanvas, 0, 0, width, height);

      ctx.lineCap = "round";

      // Traveling Electrical Data Pulses (zero shadowBlur, zero per-frame length loops!)
      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i];
        const meta = traceMeta[p.traceIdx];
        if (!meta) continue;

        p.t += p.speed;
        if (p.t >= 1) {
          p.t = 0;
          p.traceIdx = Math.floor(Math.random() * traceMeta.length);
          continue;
        }

        const { pts, segs, total } = meta;
        const targetDist = p.t * total;
        let acc = 0;
        let hx = pts[0].x;
        let hy = pts[0].y;
        let tx = hx;
        let ty = hy;

        for (let s = 0; s < segs.length; s++) {
          const segLen = segs[s];
          if (acc + segLen >= targetDist && segLen > 0) {
            const f = (targetDist - acc) / segLen;
            hx = pts[s].x + (pts[s + 1].x - pts[s].x) * f;
            hy = pts[s].y + (pts[s + 1].y - pts[s].y) * f;
            const tailDist = Math.max(0, targetDist - p.tail);
            const tf = Math.max(0, (tailDist - acc) / segLen);
            tx = pts[s].x + (pts[s + 1].x - pts[s].x) * tf;
            ty = pts[s].y + (pts[s + 1].y - pts[s].y) * tf;
            break;
          }
          acc += segLen;
        }

        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(hx, hy);
        ctx.strokeStyle = p.bright ? "rgba(255, 212, 138, 0.85)" : "rgba(240, 178, 96, 0.65)";
        ctx.lineWidth = p.bright ? 2.0 : 1.4;
        ctx.stroke();

        const glowSz = p.bright ? 14 : 10;
        ctx.drawImage(sparkSprite, hx - glowSz * 0.5, hy - glowSz * 0.5, glowSz, glowSz);
      }

      // Soft Ambient Sparkle Specks around the Canopy
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        const alpha = 0.16 + 0.52 * (0.5 + 0.5 * Math.sin(time * 2.2 + e.phase));
        ctx.fillStyle = `rgba(255, 205, 130, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (!isRunning) {
      isRunning = true;
      render();
    }

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [activeRef]);

  return (
    <div
      className={`tech-tree-canvas-wrapper ${className}`}
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          height: "100%",
          display: "block",
        }}
      />
    </div>
  );
};

export default React.memo(TechTreeCanvas);
