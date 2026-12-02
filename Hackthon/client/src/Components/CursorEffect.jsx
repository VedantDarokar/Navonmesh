import { useEffect, useRef } from "react";
import "../Styles/cursor.css";

const CursorEffect = () => {
  const cursorDotRef = useRef(null);
  const cursorRingRef = useRef(null);
  const trailsRef = useRef([]);
  const mousePos = useRef({ x: -200, y: -200 });
  const animFrameRef = useRef(null);
  const lastPositions = useRef([]);

  useEffect(() => {
    const dot = cursorDotRef.current;
    const ring = cursorRingRef.current;

    // Create trail elements
    const TRAIL_COUNT = 14;
    const trails = [];
    const container = document.getElementById("cursor-trail-container");

    for (let i = 0; i < TRAIL_COUNT; i++) {
      const trail = document.createElement("div");
      trail.className = "cursor-trail-dot";
      trail.style.opacity = String(1 - i / TRAIL_COUNT);
      trail.style.width = `${Math.max(2, 8 - i * 0.5)}px`;
      trail.style.height = `${Math.max(2, 8 - i * 0.5)}px`;
      container.appendChild(trail);
      trails.push(trail);
    }
    trailsRef.current = trails;

    const MAX_HISTORY = TRAIL_COUNT + 1;

    const onMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };

      // Update dot and ring immediately
      if (dot) {
        dot.style.left = `${e.clientX}px`;
        dot.style.top = `${e.clientY}px`;
      }
      if (ring) {
        ring.style.left = `${e.clientX}px`;
        ring.style.top = `${e.clientY}px`;
      }

      // Record history
      lastPositions.current.push({ x: e.clientX, y: e.clientY });
      if (lastPositions.current.length > MAX_HISTORY) {
        lastPositions.current.shift();
      }
    };

    // Animate trails using requestAnimationFrame
    const animateTrails = () => {
      const history = lastPositions.current;
      trails.forEach((trail, i) => {
        const idx = history.length - 1 - i * 1;
        if (idx >= 0) {
          const pos = history[idx];
          trail.style.left = `${pos.x}px`;
          trail.style.top = `${pos.y}px`;
          trail.style.opacity = String((1 - i / TRAIL_COUNT) * 0.7);
        }
      });
      animFrameRef.current = requestAnimationFrame(animateTrails);
    };

    // Draw the connecting line using SVG
    const svg = document.getElementById("cursor-trail-svg");

    const drawLine = () => {
      const history = lastPositions.current;
      if (history.length < 2 || !svg) return;

      // Build polyline points
      const points = history.map((p) => `${p.x},${p.y}`).join(" ");
      let polyline = svg.querySelector("polyline");
      if (!polyline) {
        polyline = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
        svg.appendChild(polyline);
      }
      polyline.setAttribute("points", points);
      polyline.setAttribute("fill", "none");
      polyline.setAttribute("stroke", "rgba(255, 215, 0, 0.55)");
      polyline.setAttribute("stroke-width", "1.5");
      polyline.setAttribute("stroke-linecap", "round");
      polyline.setAttribute("stroke-linejoin", "round");
      polyline.setAttribute(
        "style",
        "filter: drop-shadow(0 0 4px rgba(255,215,0,0.6))"
      );
    };

    const lineFrame = () => {
      drawLine();
      requestAnimationFrame(lineFrame);
    };

    document.addEventListener("mousemove", onMouseMove);
    animFrameRef.current = requestAnimationFrame(animateTrails);
    requestAnimationFrame(lineFrame);

    // Handle hover states on interactive elements
    const interactiveEls = document.querySelectorAll("a, button, [role='button'], input, textarea, select, label, .nav-links li");
    const addHover = () => {
      dot?.classList.add("cursor-hover");
      ring?.classList.add("cursor-hover");
    };
    const removeHover = () => {
      dot?.classList.remove("cursor-hover");
      ring?.classList.remove("cursor-hover");
    };
    interactiveEls.forEach((el) => {
      el.addEventListener("mouseenter", addHover);
      el.addEventListener("mouseleave", removeHover);
    });

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(animFrameRef.current);
      trails.forEach((t) => t.remove());
      interactiveEls.forEach((el) => {
        el.removeEventListener("mouseenter", addHover);
        el.removeEventListener("mouseleave", removeHover);
      });
    };
  }, []);

  return (
    <>
      {/* SVG for line trail */}
      <svg
        id="cursor-trail-svg"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          pointerEvents: "none",
          zIndex: 99998,
          overflow: "visible",
        }}
      />
      {/* Trail dots container */}
      <div
        id="cursor-trail-container"
        style={{ position: "fixed", top: 0, left: 0, width: 0, height: 0, zIndex: 99999, pointerEvents: "none" }}
      />
      {/* Main cursor dot */}
      <div ref={cursorDotRef} className="cursor-dot" />
      {/* Outer ring */}
      <div ref={cursorRingRef} className="cursor-ring" />
    </>
  );
};

export default CursorEffect;
