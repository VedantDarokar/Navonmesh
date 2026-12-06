/**
 * Central Asset Preloader, Decoded Image Cache & Site Load Coordinator.
 *
 * Preloads web fonts and all images before 3D texture synthesis begins so:
 *  - Canvas textures paint ONCE with final fonts & images (zero double-paints)
 *  - Three.js textures upload already-decoded bitmaps (zero mid-scroll pop-ins)
 *  - The fullscreen preloader reflects real asset + scene + GPU warmup progress
 */

const imageCache = new Map();
const inflightCache = new Map();

/**
 * Synchronously retrieve an already-loaded HTMLImageElement from the cache.
 */
export function getCachedImage(src) {
  if (!src) return null;
  const img = imageCache.get(src);
  if (img && img.complete && (img.naturalWidth > 0 || img.width > 0)) {
    return img;
  }
  return null;
}

/**
 * Load & decode a single image with timeout protection so one broken/slow
 * asset can never hang the preloader.
 */
export function preloadImage(src, timeoutMs = 8000) {
  if (!src) return Promise.resolve(null);

  const cached = getCachedImage(src);
  if (cached) return Promise.resolve(cached);

  if (inflightCache.has(src)) {
    return inflightCache.get(src);
  }

  const promise = new Promise((resolve) => {
    const img = new Image();
    let settled = false;

    const finish = (result) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      inflightCache.delete(src);
      if (result) {
        imageCache.set(src, result);
      }
      resolve(result);
    };

    const timer = setTimeout(() => {
      finish(img.complete && img.naturalWidth > 0 ? img : null);
    }, timeoutMs);

    img.crossOrigin = "anonymous";
    img.decoding = "async";

    img.onload = () => {
      if (typeof img.decode === "function") {
        img
          .decode()
          .then(() => finish(img))
          .catch(() => finish(img));
      } else {
        finish(img);
      }
    };

    img.onerror = () => finish(null);
    img.src = src;

    if (img.complete && img.naturalWidth > 0) {
      if (typeof img.decode === "function") {
        img
          .decode()
          .then(() => finish(img))
          .catch(() => finish(img));
      } else {
        finish(img);
      }
    }
  });

  inflightCache.set(src, promise);
  return promise;
}

/**
 * Preload a deduplicated list of image URLs with controlled concurrency
 * so network/decode stays fast without choking the main thread.
 */
export async function preloadImages(urls, onProgress, concurrency = 8) {
  const uniqueUrls = Array.from(new Set((urls || []).filter(Boolean)));
  const total = uniqueUrls.length;
  if (total === 0) {
    if (onProgress) onProgress(1, 1);
    return [];
  }

  let completed = 0;
  let cursor = 0;
  const results = new Array(total);

  const worker = async () => {
    while (cursor < total) {
      const idx = cursor++;
      results[idx] = await preloadImage(uniqueUrls[idx]);
      completed += 1;
      if (onProgress) {
        onProgress(completed, total);
      }
    }
  };

  const workerCount = Math.min(concurrency, total);
  await Promise.all(Array.from({ length: workerCount }, () => worker()));
  return results;
}

/**
 * Wait for document web fonts to settle (with a hard timeout cap for offline safety).
 */
export function preloadFonts(timeoutMs = 2800) {
  if (typeof document === "undefined" || !document.fonts?.ready) {
    return Promise.resolve();
  }
  if (document.fonts.status === "loaded") {
    return Promise.resolve();
  }
  return Promise.race([
    document.fonts.ready.catch(() => {}),
    new Promise((resolve) => setTimeout(resolve, timeoutMs)),
  ]);
}

/**
 * Yield to the browser for one animation frame so preloader progress UI stays 60fps.
 */
export function nextFrame() {
  return new Promise((resolve) => {
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(() => resolve());
    } else {
      setTimeout(resolve, 16);
    }
  });
}

// ============================================================================
// SITE LOAD COORDINATOR (connects Preloader UI <-> 3D Scenes & Pages)
// ============================================================================
const listeners = new Set();

const loadState = {
  progress: 0,
  status: "INITIALIZING NAVONMESH '27",
  ready: false,
  initialCompleted: false,
  mode: "auto", // "home3d" | "gallery3d" | "standard" | "auto"
};

function emitLoadState() {
  const snapshot = { ...loadState };
  listeners.forEach((fn) => {
    try {
      fn(snapshot);
    } catch {
      // Ignore subscriber errors
    }
  });
}

export function subscribeLoadState(fn) {
  listeners.add(fn);
  fn({ ...loadState });
  return () => listeners.delete(fn);
}

export function getLoadState() {
  return { ...loadState };
}

export function setLoadMode(mode) {
  loadState.mode = mode;
}

export function updateLoadProgress(progress, status) {
  const clamped = Math.min(100, Math.max(loadState.progress, Math.round(progress)));
  loadState.progress = clamped;
  if (status) {
    loadState.status = status;
  }
  emitLoadState();
}

export function markAppReady(status = "READY") {
  loadState.progress = 100;
  loadState.status = status;
  loadState.ready = true;
  emitLoadState();
}

export function markInitialPreloadCompleted() {
  loadState.initialCompleted = true;
  loadState.ready = true;
  loadState.progress = 100;
  emitLoadState();
}

export function hasCompletedInitialPreload() {
  return loadState.initialCompleted;
}

/**
 * Wait for all currently rendered <img> elements in the DOM (for non-3D entry pages).
 */
export async function waitForVisiblePageImages(timeoutMs = 3000) {
  if (typeof document === "undefined") return;
  const imgs = Array.from(document.querySelectorAll("img"));
  const pending = imgs.filter((img) => !img.complete && img.loading !== "lazy");
  if (pending.length === 0) return;

  await Promise.race([
    Promise.all(
      pending.map(
        (img) =>
          new Promise((resolve) => {
            img.addEventListener("load", resolve, { once: true });
            img.addEventListener("error", resolve, { once: true });
          })
      )
    ),
    new Promise((resolve) => setTimeout(resolve, timeoutMs)),
  ]);
}
