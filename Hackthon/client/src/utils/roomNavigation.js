/**
 * Shared Room 2 exhibit metadata & seamless 3D room return-state helpers.
 * Keeps Room 2 event/workshop progress ranges, button labels, routes, and
 * return-to-room restoration in sync across the 3D gallery, Navbar, ScrollToTop,
 * and MainLayout Back Arrow.
 */

export const ROOM2_EVENTS = [
  {
    id: "srijan",
    title: "SRIJAN",
    subtitle: "(24 HR HACKATHON)",
    buttonLabel: "REGISTER FOR HACKATHON",
    route: "/hackathon",
    progress: 0.385,
    minProgress: 0.373,
    maxProgress: 0.3975,
    returnLabel: "SRIJAN · ROOM 2",
  },
  {
    id: "ankur",
    title: "ANKUR",
    subtitle: "(PROJECT COMPETITION)",
    buttonLabel: "REGISTER FOR PROJECT COMPETITION",
    route: "/projectexpo",
    progress: 0.41,
    minProgress: 0.3975,
    maxProgress: 0.4225,
    returnLabel: "ANKUR · ROOM 2",
  },
  {
    id: "udbhav",
    title: "UDBHAV",
    subtitle: "(STUDENT CONFERENCE)",
    buttonLabel: "REGISTER FOR STUDENT CONFERENCE",
    route: "/conference",
    progress: 0.435,
    minProgress: 0.4225,
    maxProgress: 0.4475,
    returnLabel: "UDBHAV · ROOM 2",
  },
  {
    id: "vayuvega",
    title: "VAYUVEGA",
    subtitle: "(DRONE COMPETITION)",
    buttonLabel: "REGISTER FOR DRONE COMPETITION",
    route: "/vayuvega",
    progress: 0.46,
    minProgress: 0.4475,
    maxProgress: 0.4725,
    returnLabel: "VAYUVEGA · ROOM 2",
  },
  {
    id: "pitching",
    title: "PITCHING",
    subtitle: "(ONLY FOR SSGMCE STUDENTS)",
    buttonLabel: "REGISTER FOR PITCHING COMPETITION",
    route: "/pitching",
    progress: 0.485,
    minProgress: 0.4725,
    maxProgress: 0.498,
    isUpperInclusive: true,
    returnLabel: "PITCHING · ROOM 2",
  },
  {
    id: "aiml",
    title: "AI_ML",
    subtitle: "WORKSHOP",
    buttonLabel: "REGISTER FOR AI & ML WORKSHOP",
    route: "/pursuit",
    progress: 0.562,
    minProgress: 0.549,
    maxProgress: 0.575,
    returnLabel: "AI & ML · ROOM 2",
  },
  {
    id: "solidworks",
    title: "SOLIDWORKS",
    subtitle: "WORKSHOP",
    buttonLabel: "REGISTER FOR SOLIDWORKS WORKSHOP",
    route: "/pursuit",
    progress: 0.588,
    minProgress: 0.575,
    maxProgress: 0.601,
    returnLabel: "SOLIDWORKS · ROOM 2",
  },
  {
    id: "autocad",
    title: "AUTOCAD",
    subtitle: "WORKSHOP",
    buttonLabel: "REGISTER FOR AUTOCAD WORKSHOP",
    route: "/pursuit",
    progress: 0.614,
    minProgress: 0.601,
    maxProgress: 0.627,
    returnLabel: "AUTOCAD · ROOM 2",
  },
  {
    id: "fullstack",
    title: "FULLSTACK DEVELOPMENT",
    subtitle: "WORKSHOP",
    buttonLabel: "REGISTER FOR FULLSTACK WORKSHOP",
    route: "/pursuit",
    progress: 0.64,
    minProgress: 0.627,
    maxProgress: 0.653,
    isUpperInclusive: true,
    returnLabel: "FULLSTACK · ROOM 2",
  },
];

export const ROOM2_STOP_PROGRESSES = ROOM2_EVENTS.map((ev) => ev.progress);

export const ROUTE_RETURN_FALLBACKS = {
  "/hackathon": { progress: 0.385, label: "SRIJAN · ROOM 2" },
  "/projectexpo": { progress: 0.41, label: "ANKUR · ROOM 2" },
  "/conference": { progress: 0.435, label: "UDBHAV · ROOM 2" },
  "/vayuvega": { progress: 0.46, label: "VAYUVEGA · ROOM 2" },
  "/pitching": { progress: 0.485, label: "PITCHING · ROOM 2" },
  "/pursuit": { progress: 0.562, label: "WORKSHOPS · ROOM 2" },
  "/accommodation": { progress: 0.772, label: "ACCOMMODATION · ROOM 3" },
  "/gallery": { progress: 0.816, label: "GALLERY · ROOM 3" },
  "/register": { progress: 0.954, label: "REGISTER · ROOM 4" },
};

const STORAGE_PROGRESS_KEY = "tk27_return_progress";
const STORAGE_LABEL_KEY = "tk27_return_label";

function clampProgress(value) {
  return Math.min(Math.max(value, 0), 1);
}

export function getActiveRoom2Event(progress) {
  if (typeof progress !== "number" || !Number.isFinite(progress)) return null;
  for (let i = 0; i < ROOM2_EVENTS.length; i++) {
    const ev = ROOM2_EVENTS[i];
    const aboveMin = progress >= ev.minProgress;
    const belowMax = ev.isUpperInclusive
      ? progress <= ev.maxProgress
      : progress < ev.maxProgress;
    if (aboveMin && belowMax) {
      return ev;
    }
  }
  return null;
}

/**
 * Returns the first Room 2 exhibit stop progress crossed when moving from
 * `fromProgress` to `toProgress`, skipping `releasedStop` (the stop currently
 * being scrolled away from) so pixel-rounding jitter cannot re-lock it.
 */
export function findCrossedRoom2Stop(fromProgress, toProgress, releasedStop = null) {
  if (
    typeof fromProgress !== "number" ||
    !Number.isFinite(fromProgress) ||
    typeof toProgress !== "number" ||
    !Number.isFinite(toProgress) ||
    fromProgress === toProgress
  ) {
    return null;
  }

  const isReleased = (stop) =>
    releasedStop !== null && Math.abs(stop - releasedStop) < 1e-4;

  if (toProgress > fromProgress) {
    for (let i = 0; i < ROOM2_STOP_PROGRESSES.length; i++) {
      const s = ROOM2_STOP_PROGRESSES[i];
      if (isReleased(s)) continue;
      if (fromProgress < s && toProgress >= s - 1e-5) {
        return s;
      }
    }
  } else {
    for (let i = ROOM2_STOP_PROGRESSES.length - 1; i >= 0; i--) {
      const s = ROOM2_STOP_PROGRESSES[i];
      if (isReleased(s)) continue;
      if (fromProgress > s && toProgress <= s + 1e-5) {
        return s;
      }
    }
  }

  return null;
}

/**
 * Returns a Room 2 stop progress if `progress` lies within `tolerance` of it.
 */
export function findNearbyRoom2Stop(progress, tolerance = 0.002) {
  if (typeof progress !== "number" || !Number.isFinite(progress)) return null;
  for (let i = 0; i < ROOM2_STOP_PROGRESSES.length; i++) {
    const s = ROOM2_STOP_PROGRESSES[i];
    if (Math.abs(s - progress) <= tolerance) {
      return s;
    }
  }
  return null;
}

export function saveRoomReturnTarget(progress, label) {
  if (typeof progress !== "number" || !Number.isFinite(progress)) return;
  const clamped = clampProgress(progress);
  try {
    sessionStorage.setItem(STORAGE_PROGRESS_KEY, String(clamped));
    if (label) {
      sessionStorage.setItem(STORAGE_LABEL_KEY, label);
    } else {
      sessionStorage.removeItem(STORAGE_LABEL_KEY);
    }
  } catch {
    // Ignore storage unavailability (e.g., private mode restrictions)
  }
}

export function clearRoomReturnTarget() {
  try {
    sessionStorage.removeItem(STORAGE_PROGRESS_KEY);
    sessionStorage.removeItem(STORAGE_LABEL_KEY);
  } catch {
    // Ignore storage unavailability
  }
}

/**
 * Non-destructive read so React 19 <StrictMode> double-invocation in dev
 * reads the exact same return progress on both mount passes.
 */
export function peekRoomReturnProgress(locationState, navigationType) {
  if (
    typeof locationState?.restoreProgress === "number" &&
    Number.isFinite(locationState.restoreProgress)
  ) {
    return clampProgress(locationState.restoreProgress);
  }

  if (navigationType === "POP") {
    try {
      const raw = sessionStorage.getItem(STORAGE_PROGRESS_KEY);
      if (raw !== null) {
        const parsed = parseFloat(raw);
        if (Number.isFinite(parsed)) {
          return clampProgress(parsed);
        }
      }
    } catch {
      // Ignore storage unavailability
    }
  }

  return null;
}

export function getRoomReturnTarget(pathname, locationState) {
  if (
    typeof locationState?.returnProgress === "number" &&
    Number.isFinite(locationState.returnProgress)
  ) {
    return {
      progress: clampProgress(locationState.returnProgress),
      label: locationState.returnLabel || "3D ROOM",
    };
  }

  try {
    const raw = sessionStorage.getItem(STORAGE_PROGRESS_KEY);
    if (raw !== null) {
      const parsed = parseFloat(raw);
      if (Number.isFinite(parsed)) {
        return {
          progress: clampProgress(parsed),
          label: sessionStorage.getItem(STORAGE_LABEL_KEY) || "3D ROOM",
        };
      }
    }
  } catch {
    // Ignore storage unavailability
  }

  if (ROUTE_RETURN_FALLBACKS[pathname]) {
    return ROUTE_RETURN_FALLBACKS[pathname];
  }

  return null;
}
