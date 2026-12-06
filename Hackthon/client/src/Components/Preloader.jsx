import React, { useEffect, useRef, useState } from "react";
import "../Styles/preloader.css";
import navonmeshLogo from "../assets/navonmesh_official_logo.png";
import {
  subscribeLoadState,
  preloadFonts,
  waitForVisiblePageImages,
  updateLoadProgress,
  markAppReady,
  markInitialPreloadCompleted,
  nextFrame,
} from "../utils/assetPreloader";

/**
 * Real Asset-Driven Luxury Preloader for Navonmesh '27.
 *
 * Waits for:
 *  - Web fonts + all exhibition images (decoded into cache)
 *  - 3D exhibition scene construction & texture synthesis
 *  - WebGL shader compilation + GPU warmup frames
 * before smoothly revealing the website so scrolling is silky smooth from frame 1.
 */
const Preloader = ({ is3DRoute = false, onLoaded }) => {
  const [displayPct, setDisplayPct] = useState(0);
  const [statusText, setStatusText] = useState("INITIALIZING NAVONMESH '27");
  const [fadeOut, setFadeOut] = useState(false);

  const targetPctRef = useRef(0);
  const currentPctRef = useRef(0);
  const readyRef = useRef(false);
  const finishedRef = useRef(false);
  const barFillRef = useRef(null);
  const onLoadedRef = useRef(onLoaded);

  useEffect(() => {
    onLoadedRef.current = onLoaded;
  }, [onLoaded]);

  // Lock page scroll while preloader is covering the viewport
  useEffect(() => {
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, []);

  // Subscribe to real asset/3D load progress
  useEffect(() => {
    const unsubscribe = subscribeLoadState((state) => {
      targetPctRef.current = Math.max(targetPctRef.current, state.progress);
      if (state.status) {
        setStatusText(state.status);
      }
      if (state.ready) {
        readyRef.current = true;
        targetPctRef.current = 100;
      }
    });

    return unsubscribe;
  }, []);

  // For standard (non-3D) direct entry routes, drive preload directly from fonts + DOM images
  useEffect(() => {
    if (is3DRoute) {
      // Safety net for 3D routes so the preloader can never get permanently stuck
      const failsafe = setTimeout(() => {
        markAppReady("READY");
      }, 15000);
      return () => clearTimeout(failsafe);
    }

    let cancelled = false;
    (async () => {
      updateLoadProgress(22, "LOADING TYPOGRAPHY");
      await preloadFonts(2500);
      if (cancelled) return;

      updateLoadProgress(65, "LOADING PAGE ELEMENTS");
      await nextFrame();
      await waitForVisiblePageImages(2800);
      if (cancelled) return;

      updateLoadProgress(92, "PREPARING SMOOTH VIEWPORT");
      await nextFrame();
      await nextFrame();
      if (cancelled) return;

      markAppReady("READY");
    })();

    const failsafe = setTimeout(() => {
      if (!cancelled) markAppReady("READY");
    }, 5500);

    return () => {
      cancelled = true;
      clearTimeout(failsafe);
    };
  }, [is3DRoute]);

  // Smooth 60fps progress interpolation & graceful exit once 100% ready
  useEffect(() => {
    let animId = 0;
    let exitTimer = null;
    let unmountTimer = null;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Gentle ambient creep up to 14% while JS/fonts kick off so user sees instant motion
      const floorTarget = readyRef.current ? 100 : Math.max(targetPctRef.current, 12);
      const speed = readyRef.current ? 11.0 : 6.5;
      const factor = 1 - Math.exp(-speed * dt);
      currentPctRef.current += (floorTarget - currentPctRef.current) * factor;

      if (readyRef.current && 100 - currentPctRef.current < 0.45) {
        currentPctRef.current = 100;
      }

      const pct = Math.min(100, Math.max(0, currentPctRef.current));
      if (barFillRef.current) {
        barFillRef.current.style.transform = `scaleX(${(pct / 100).toFixed(4)})`;
      }

      const rounded = Math.round(pct);
      setDisplayPct((prev) => (prev === rounded ? prev : rounded));

      if (readyRef.current && pct >= 99.6 && !finishedRef.current) {
        finishedRef.current = true;
        setDisplayPct(100);
        if (barFillRef.current) {
          barFillRef.current.style.transform = "scaleX(1)";
        }
        exitTimer = setTimeout(() => {
          document.documentElement.style.overflow = "";
          document.body.style.overflow = "";
          setFadeOut(true);
          unmountTimer = setTimeout(() => {
            markInitialPreloadCompleted();
            if (onLoadedRef.current) onLoadedRef.current();
          }, 560);
        }, 160);
        return;
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      if (exitTimer) clearTimeout(exitTimer);
      if (unmountTimer) clearTimeout(unmountTimer);
    };
  }, []);

  return (
    <div
      className={`tk27-preloader ${fadeOut ? "fade-out" : ""}`}
      role="status"
      aria-live="polite"
      aria-label={`Loading Navonmesh 27, ${displayPct} percent`}
    >
      <div className="tk27-preloader-vignette" aria-hidden="true" />
      <div className="tk27-preloader-glow" aria-hidden="true" />

      <div className="tk27-preloader-core">
        <div className="tk27-preloader-emblem">
          <div className="tk27-preloader-ring tk27-preloader-ring-outer" />
          <div className="tk27-preloader-ring tk27-preloader-ring-inner" />
          <div className="tk27-preloader-logo-wrap">
            <img
              src={navonmeshLogo}
              alt="Navonmesh '27"
              className="tk27-preloader-logo"
              decoding="sync"
            />
          </div>
        </div>

        <div className="tk27-preloader-brand">
          <span className="tk27-preloader-title">NAVONMESH&apos;27</span>
          <span className="tk27-preloader-sub">SSGMCE · SHEGAON · 3D EXHIBITION</span>
        </div>

        <div className="tk27-preloader-meter">
          <div className="tk27-preloader-track">
            <div ref={barFillRef} className="tk27-preloader-fill" />
          </div>
          <div className="tk27-preloader-meta">
            <span className="tk27-preloader-status">{statusText}</span>
            <span className="tk27-preloader-pct">
              {String(displayPct).padStart(2, "0")}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
