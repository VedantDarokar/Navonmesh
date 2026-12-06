import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import * as THREE from "three";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import {
  createGalleryOuterWallTexture,
  createGalleryCeilingTexture,
  createGallerySpotlightTexture,
  createWarmGalleryPoolTexture,
  createWarmGalleryBeamTexture,
  createGalleryDropShadowTexture,
  createFrameRimGlowTexture,
  createGalleryFloorRingTexture,
  createNavonmeshHeaderTexture,
  createWallTaglineTexture,
} from "../utils/galleryTextures";
import {
  getCachedImage,
  preloadFonts,
  preloadImages,
  updateLoadProgress,
  markAppReady,
  hasCompletedInitialPreload,
  nextFrame,
} from "../utils/assetPreloader";
import "../Styles/gallery.css";

// Eagerly resolve all real gallery, highlights & winner photos sorted numerically
const GALLERY_MODULES = import.meta.glob("../assets/gallery/gallery_inovo_*.jpg", {
  eager: true,
  import: "default",
});
const HIGHLIGHT_MODULES = import.meta.glob("../assets/highlights/highlight_*.jpg", {
  eager: true,
  import: "default",
});
const WINNER_MODULES = import.meta.glob("../assets/winners/winner_*.jpg", {
  eager: true,
  import: "default",
});

function sortByNumericSuffix(modulesObj) {
  return Object.entries(modulesObj)
    .sort(([a], [b]) => {
      const na = parseInt(a.match(/(\d+)\.(jpg|jpeg|png|webp)$/i)?.[1] || "0", 10);
      const nb = parseInt(b.match(/(\d+)\.(jpg|jpeg|png|webp)$/i)?.[1] || "0", 10);
      return na - nb;
    })
    .map(([, url]) => url);
}

const GALLERY_URLS = sortByNumericSuffix(GALLERY_MODULES);
const HIGHLIGHT_URLS = sortByNumericSuffix(HIGHLIGHT_MODULES);
const WINNER_URLS = sortByNumericSuffix(WINNER_MODULES);

const COLLECTIONS = [
  {
    id: "origin-archive",
    eyebrow: "COLLECTION 01 · NAVONMESH GLIMPSE",
    title: "NAVONMESH GLIMPSE",
    headerPrimary: "NAVONMESH",
    headerSecondary: "G  L  I  M  P  S  E",
    urls: GALLERY_URLS.slice(0, 13),
    labelPrefix: "Navonmesh Glimpse",
  },
  {
    id: "festival-highlights",
    eyebrow: "COLLECTION 02 · FESTIVAL HIGHLIGHTS",
    title: "MOMENTS IN MOTION",
    headerPrimary: "MOMENTS",
    headerSecondary: "I  N    M  O  T  I  O  N",
    urls: HIGHLIGHT_URLS.slice(0, 15),
    labelPrefix: "Festival Highlight",
  },
  {
    id: "winning-minds",
    eyebrow: "COLLECTION 03 · CHAMPIONS & PODIUM",
    title: "WINNING MINDS",
    headerPrimary: "WINNING MINDS",
    headerSecondary: "C  H  A  M  P  I  O  N  S",
    urls: WINNER_URLS,
    labelPrefix: "Award Laureate",
  },
  {
    id: "build-and-break",
    eyebrow: "COLLECTION 04 · ARENA & WORKSHOPS",
    title: "BUILD & BREAK",
    headerPrimary: "BUILD & BREAK",
    headerSecondary: "A  R  E  N  A    &    L  A  B  S",
    urls: HIGHLIGHT_URLS.slice(15),
    labelPrefix: "Arena Chronicle",
  },
  {
    id: "campus-chronicles",
    eyebrow: "COLLECTION 05 · NIGHTS TO REMEMBER",
    title: "CAMPUS CHRONICLES",
    headerPrimary: "CHRONICLES",
    headerSecondary: "C  A  M  P  U  S    M  E  M  O  R  I  E  S",
    urls: GALLERY_URLS.slice(13),
    labelPrefix: "Campus Memory",
  },
];

// 3D Curved Exhibition Hall Dimensions (calibrated to exact reference composition)
const R_OUTER = 22.0;
const R_INNER = 12.2;
const R_CAM = 16.5;
const WALL_H = 6.35;
const STEP_ANGLE = 0.224; // ~4.93m center-to-center spacing along R_OUTER = 22m
const FRAME_W = 3.74;
const FRAME_H = 2.24;
const FRAME_CENTER_Y = 3.04;
const FIXTURE_Y = FRAME_CENTER_Y + FRAME_H / 2 + 0.24;

// Helper: cleanly apply CSS object-fit: cover UV scaling so any aspect photo fills a 16:9 screen without stretching
function applyCoverUV(texture, frameAspect) {
  const imgW = texture.image?.width || 16;
  const imgH = texture.image?.height || 9;
  const imgAspect = imgW / imgH;

  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;

  if (imgAspect > frameAspect) {
    const rx = frameAspect / imgAspect;
    texture.repeat.set(rx, 1);
    texture.offset.set((1 - rx) / 2, 0);
  } else {
    const ry = imgAspect / frameAspect;
    texture.repeat.set(1, ry);
    // Slightly upward bias so speakers/faces are framed cleanly
    texture.offset.set(0, (1 - ry) * 0.62);
  }
}

const Gallery = () => {
  const mountRef = useRef(null);
  const progressBarRef = useRef(null);
  const hoverPillRef = useRef(null);

  const [activeCollectionIdx, setActiveCollectionIdx] = useState(0);
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(null);
  const [hoveredPhotoIdx, setHoveredPhotoIdx] = useState(null);
  const [infoCollapsed, setInfoCollapsed] = useState(false);

  // Build continuous unbroken row of widescreen frames + upper curved wall banners + flush wall taglines
  const { stations, wallHeaders, wallTaglines, allPhotos, collectionStartAngles } = useMemo(() => {
    const stationList = [];
    const headerList = [];
    const taglineList = [];
    const photoList = [];
    const startAngles = [];

    // Foreground-right opening wall tagline ("CODE / COLLABORATE / CREATE") right beside Frame 0
    taglineList.push({
      trackAngle: -0.142,
      lines: ["CODE", "COLLABORATE", "CREATE"],
    });

    let cursorIdx = 0;

    COLLECTIONS.forEach((col, cIdx) => {
      const colStartAngle = cursorIdx * STEP_ANGLE;
      startAngles.push(colStartAngle);

      // Upper curved wall header positioned directly above the frames (NAVONMESH / GLIMPSE sits cleanly top-left on opening!)
      headerList.push({
        trackAngle: cIdx === 0 ? 0.76 : colStartAngle + 0.56,
        primary: col.headerPrimary,
        secondary: col.headerSecondary,
      });

      col.urls.forEach((src, idxInCol) => {
        const globalIdx = photoList.length;
        const title = `${col.labelPrefix} ${String(idxInCol + 1).padStart(2, "0")}`;
        const subtitle = `${col.title} · Frame ${String(globalIdx + 1).padStart(2, "0")}`;
        const trackAngle = cursorIdx * STEP_ANGLE;

        photoList.push({
          src,
          title,
          subtitle,
          collectionIdx: cIdx,
          collectionTitle: col.title,
        });

        stationList.push({
          type: "photo",
          collectionIdx: cIdx,
          photoIdx: globalIdx,
          src,
          title,
          subtitle,
          trackAngle,
        });

        cursorIdx += 1;
      });

      // Subtle architectural pause with flush "CODE / COLLABORATE / CREATE" wall motif between collections
      if (cIdx < COLLECTIONS.length - 1) {
        taglineList.push({
          trackAngle: cursorIdx * STEP_ANGLE - 0.04,
          lines: ["CODE", "COLLABORATE", "CREATE"],
        });
        cursorIdx += 0.65;
      }
    });

    return {
      stations: stationList,
      wallHeaders: headerList,
      wallTaglines: taglineList,
      allPhotos: photoList,
      collectionStartAngles: startAngles,
    };
  }, []);

  const minAngle = -0.48;
  const maxAngle = useMemo(() => {
    const lastAngle = stations[stations.length - 1]?.trackAngle ?? 0;
    return Math.max(minAngle, lastAngle - 0.52);
  }, [stations]);

  // Calibrated initial camera angle (-0.44 looking to +0.28):
  // Exact composition of reference image — CODE/COLLABORATE/CREATE right, 5 glowing frames sweeping left, NAVONMESH GLIMPSE top-left!
  const navRef = useRef({
    targetAngle: -0.44,
    currentAngle: -0.44,
    mouseX: 0,
    mouseY: 0,
    smoothMouseX: 0,
    smoothMouseY: 0,
    isDragging: false,
    dragStartX: 0,
    dragStartY: 0,
    dragMoved: 0,
    lastColIdx: 0,
    lightboxOpen: false,
  });

  useEffect(() => {
    navRef.current.lightboxOpen = selectedPhotoIdx !== null;
  }, [selectedPhotoIdx]);

  const jumpToCollection = useCallback(
    (colIdx) => {
      const baseAngle = collectionStartAngles[colIdx] ?? 0;
      const target = Math.min(Math.max(baseAngle - 0.44, minAngle), maxAngle);
      navRef.current.targetAngle = target;
    },
    [collectionStartAngles, maxAngle, minAngle]
  );

  const handleEnterCollection = useCallback(() => {
    const firstPhotoIdx = allPhotos.findIndex((p) => p.collectionIdx === activeCollectionIdx);
    if (firstPhotoIdx >= 0) {
      setSelectedPhotoIdx(firstPhotoIdx);
    }
  }, [activeCollectionIdx, allPhotos]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e) => {
      if (selectedPhotoIdx !== null) {
        if (e.key === "Escape") {
          setSelectedPhotoIdx(null);
        } else if (e.key === "ArrowRight") {
          setSelectedPhotoIdx((prev) => (prev + 1) % allPhotos.length);
        } else if (e.key === "ArrowLeft") {
          setSelectedPhotoIdx((prev) => (prev - 1 + allPhotos.length) % allPhotos.length);
        }
        return;
      }

      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        navRef.current.targetAngle = Math.min(maxAngle, navRef.current.targetAngle + STEP_ANGLE);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        navRef.current.targetAngle = Math.max(minAngle, navRef.current.targetAngle - STEP_ANGLE);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [allPhotos.length, maxAngle, minAngle, selectedPhotoIdx]);

  // ============================================================================
  // THREE.JS WARM MATTE-GRAPHITE CURVED EXHIBITION HALL (EXACT REFERENCE MATCH)
  // ============================================================================
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x161513);
    scene.fog = new THREE.Fog(0x181715, 34, 72);

    const camera = new THREE.PerspectiveCamera(54, width / height, 0.1, 110);
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setClearColor(0x161513, 1);
    renderer.setSize(width, height);
    let currentDpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(currentDpr);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    // Procedural architectural textures (warm matte graphite wall, satin warm-grey concrete floor, spotlights)
    const outerWallTex = createGalleryOuterWallTexture();
    const ceilingTex = createGalleryCeilingTexture();
    const spotlightTex = createGallerySpotlightTexture();
    const warmPoolTex = createWarmGalleryPoolTexture();
    const warmBeamTex = createWarmGalleryBeamTexture();
    const dropShadowTex = createGalleryDropShadowTexture();
    const rimGlowTex = createFrameRimGlowTexture();
    const floorTex = createGalleryFloorRingTexture(R_INNER, R_OUTER);

    // Warm architectural gallery studio lighting so matte-graphite wall reads rich warm-grey (NOT black!)
    scene.add(new THREE.AmbientLight(0xf6efe6, 1.48));
    scene.add(new THREE.HemisphereLight(0xfaf2e6, 0x4c453c, 0.54));

    // Gentle moving warm fill light gliding with the viewer so curved wall & black sconces stay richly sculpted
    const camFillLight = new THREE.PointLight(0xffe6c4, 2.2, 30, 1.25);
    scene.add(camFillLight);

    // Dynamic warm tungsten SpotLight accenting the foreground focused screen
    const focusSpotLight = new THREE.SpotLight(0xffd89e, 0, 16, Math.PI * 0.28, 0.88, 1.2);
    const focusSpotTarget = new THREE.Object3D();
    scene.add(focusSpotLight);
    scene.add(focusSpotTarget);
    focusSpotLight.target = focusSpotTarget;

    // 1. Sweeping Curved Warm Matte-Graphite Outer Exhibition Wall (with gold PCB circuit traces!)
    const outerWall = new THREE.Mesh(
      new THREE.CylinderGeometry(R_OUTER, R_OUTER, WALL_H, 168, 1, true),
      new THREE.MeshStandardMaterial({
        map: outerWallTex,
        roughness: 0.82,
        metalness: 0.06,
        side: THREE.BackSide,
      })
    );
    outerWall.position.y = WALL_H / 2;
    scene.add(outerWall);

    // Continuous luminous warm-gold LED floor baseboard cove strip + floor spill + upper cornice trim
    const floorCoveStrip = new THREE.Mesh(
      new THREE.CylinderGeometry(R_OUTER - 0.018, R_OUTER - 0.018, 0.064, 168, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xfff1c8, side: THREE.BackSide })
    );
    floorCoveStrip.position.y = 0.032;
    scene.add(floorCoveStrip);

    const floorCoveGlow = new THREE.Mesh(
      new THREE.RingGeometry(R_OUTER - 1.85, R_OUTER - 0.015, 168, 1),
      new THREE.MeshBasicMaterial({
        color: 0xf0af56,
        transparent: true,
        opacity: 0.24,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    floorCoveGlow.rotation.x = -Math.PI / 2;
    floorCoveGlow.position.y = 0.012;
    scene.add(floorCoveGlow);

    const outerCeilTrim = new THREE.Mesh(
      new THREE.CylinderGeometry(R_OUTER - 0.015, R_OUTER - 0.015, 0.036, 168, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xffe4b3, side: THREE.BackSide })
    );
    outerCeilTrim.position.y = WALL_H - 0.018;
    scene.add(outerCeilTrim);

    // 2. Curved Inner Architectural Partition Wall (warm dark slate, never flat black)
    const innerWall = new THREE.Mesh(
      new THREE.CylinderGeometry(R_INNER, R_INNER, WALL_H, 128, 1, true),
      new THREE.MeshBasicMaterial({ color: 0x1e1d1b, side: THREE.FrontSide })
    );
    innerWall.position.y = WALL_H / 2;
    scene.add(innerWall);

    // 3. Satin-Polished Warm-Grey Reflective Microcement Floor (Real-time Reflector + Unlit Concrete Glaze!)
    const floorReflector = new Reflector(
      new THREE.RingGeometry(R_INNER - 0.15, R_OUTER + 0.15, 160, 1),
      {
        clipBias: 0.003,
        textureWidth: Math.min(512, Math.max(256, Math.floor(width * currentDpr * 0.42))),
        textureHeight: Math.min(512, Math.max(256, Math.floor(height * currentDpr * 0.42))),
        color: 0x948b80,
      }
    );
    floorReflector.rotation.x = -Math.PI / 2;
    floorReflector.position.y = 0.0;
    scene.add(floorReflector);

    const floorMesh = new THREE.Mesh(
      new THREE.RingGeometry(R_INNER - 0.15, R_OUTER + 0.15, 160, 2),
      new THREE.MeshBasicMaterial({
        map: floorTex,
        transparent: true,
        opacity: 0.54,
        depthWrite: false,
      })
    );
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = 0.006;
    scene.add(floorMesh);

    // 4. Open Dark Architectural Truss Ceiling with Crisp Warm Pinpoint Downlights
    const ceilMesh = new THREE.Mesh(
      new THREE.RingGeometry(R_INNER - 0.15, R_OUTER + 0.15, 128, 1),
      new THREE.MeshBasicMaterial({ map: ceilingTex })
    );
    ceilMesh.rotation.x = Math.PI / 2;
    ceilMesh.position.y = WALL_H;
    scene.add(ceilMesh);

    // Shared geometries & materials for uniform sleek 16:9 widescreen screens & conical sconces
    const wallScallopGeo = new THREE.PlaneGeometry(4.4, 4.6);
    const warmPoolGeo = new THREE.PlaneGeometry(4.8, 4.4);
    const beamFrontGeo = new THREE.PlaneGeometry(3.8, 3.6);
    const wallPlateGeo = new THREE.BoxGeometry(0.14, 0.075, 0.024);
    const armStemGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.24, 10);
    const fixtureCanGeo = new THREE.CylinderGeometry(0.068, 0.115, 0.23, 20);
    const fixtureLensGeo = new THREE.SphereGeometry(0.072, 14, 12);
    const fixtureCanMat = new THREE.MeshStandardMaterial({
      color: 0x111113,
      roughness: 0.34,
      metalness: 0.72,
    });

    const shadowGeo = new THREE.PlaneGeometry(FRAME_W + 0.42, FRAME_H + 0.42);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: dropShadowTex,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    });

    const rimGlowGeo = new THREE.PlaneGeometry(FRAME_W + 0.26, FRAME_H + 0.26);
    const boardGeo = new THREE.BoxGeometry(FRAME_W + 0.08, FRAME_H + 0.08, 0.055);
    const artPlaneGeo = new THREE.PlaneGeometry(FRAME_W, FRAME_H);

    const texLoader = new THREE.TextureLoader();
    const disposableTextures = [
      outerWallTex,
      ceilingTex,
      spotlightTex,
      warmPoolTex,
      warmBeamTex,
      dropShadowTex,
      rimGlowTex,
      floorTex,
    ];
    const interactiveMeshes = [];

    // 5. Upper Curved Wall Headers ("NAVONMESH / G L I M P S E" + Collection Headers)
    const headerEntries = wallHeaders.map((hdr) => {
      const tex = createNavonmeshHeaderTexture(hdr.primary, hdr.secondary);
      disposableTextures.push(tex);
      const group = new THREE.Group();
      const wallR = R_OUTER - 0.06;
      group.position.set(wallR * Math.cos(hdr.trackAngle), 5.18, -wallR * Math.sin(hdr.trackAngle));
      group.rotation.y = hdr.trackAngle - Math.PI / 2;

      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(6.8, 1.7),
        new THREE.MeshBasicMaterial({
          map: tex,
          transparent: true,
          depthWrite: false,
        })
      );
      group.add(mesh);
      group.visible = false;
      scene.add(group);
      return { ...hdr, group };
    });

    // 6. Flush Architectural Wall Taglines ("CODE / COLLABORATE / CREATE" + gold underline bar)
    const taglineTex = createWallTaglineTexture(["CODE", "COLLABORATE", "CREATE"]);
    disposableTextures.push(taglineTex);
    const taglineMat = new THREE.MeshBasicMaterial({
      map: taglineTex,
      transparent: true,
      depthWrite: false,
    });

    const taglineEntries = wallTaglines.map((tg) => {
      const group = new THREE.Group();
      const wallR = R_OUTER - 0.06;
      group.position.set(wallR * Math.cos(tg.trackAngle), 3.06, -wallR * Math.sin(tg.trackAngle));
      group.rotation.y = tg.trackAngle - Math.PI / 2;

      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2.65, 1.78), taglineMat);
      group.add(mesh);
      group.visible = false;
      scene.add(group);
      return { ...tg, group };
    });

    // 7. Continuous Row of Sleek Widescreen Backlit Exhibition Screens + Lit Overhead Black Sconces
    const stationEntries = stations.map((st) => {
      const group = new THREE.Group();
      const wallR = R_OUTER - 0.07;
      group.position.set(
        wallR * Math.cos(st.trackAngle),
        0,
        -wallR * Math.sin(st.trackAngle)
      );
      group.rotation.y = st.trackAngle - Math.PI / 2;
      group.visible = false;

      // Overhead warm scallop — strictly OFF unless this single frame is in focus!
      const scallopMat = new THREE.MeshBasicMaterial({
        map: spotlightTex,
        transparent: true,
        opacity: 0.0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const scallopPlane = new THREE.Mesh(wallScallopGeo, scallopMat);
      scallopPlane.position.set(0, FIXTURE_Y - 1.15, 0.012);
      group.add(scallopPlane);

      // Rich warm tungsten wall pool — strictly OFF unless this single frame is in focus!
      const warmPoolMat = new THREE.MeshBasicMaterial({
        map: warmPoolTex,
        transparent: true,
        opacity: 0.0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const warmPoolPlane = new THREE.Mesh(warmPoolGeo, warmPoolMat);
      warmPoolPlane.position.set(0, FRAME_CENTER_Y + 0.55, 0.016);
      group.add(warmPoolPlane);

      // Compact matte-black conical picture spotlight mounted tightly above top-center of EVERY frame
      const fixtureGroup = new THREE.Group();
      fixtureGroup.position.set(0, FIXTURE_Y, 0);

      const wallPlate = new THREE.Mesh(wallPlateGeo, fixtureCanMat);
      wallPlate.position.set(0, 0.04, 0.012);
      fixtureGroup.add(wallPlate);

      const armStem = new THREE.Mesh(armStemGeo, fixtureCanMat);
      armStem.rotation.x = Math.PI / 2;
      armStem.position.set(0, 0.04, 0.13);
      fixtureGroup.add(armStem);

      const fixtureCan = new THREE.Mesh(fixtureCanGeo, fixtureCanMat);
      fixtureCan.position.set(0, -0.005, 0.25);
      fixtureCan.rotation.x = 0.34;
      fixtureGroup.add(fixtureCan);

      const fixtureLensMat = new THREE.MeshBasicMaterial({ color: 0x1e1b18 });
      const fixtureLens = new THREE.Mesh(fixtureLensGeo, fixtureLensMat);
      fixtureLens.position.set(0, -0.095, 0.22);
      fixtureLens.scale.set(1, 0.55, 1);
      fixtureLens.rotation.x = 0.34;
      fixtureGroup.add(fixtureLens);

      group.add(fixtureGroup);

      // Crisp warm architectural parabolic spotlight scallop — strictly OFF unless focused!
      const beamMat = new THREE.MeshBasicMaterial({
        map: warmBeamTex,
        transparent: true,
        opacity: 0.0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const beamFront = new THREE.Mesh(beamFrontGeo, beamMat);
      beamFront.position.set(0, FIXTURE_Y - 1.82, 0.12);
      beamFront.rotation.x = -0.05;
      group.add(beamFront);

      // Grounding architectural drop shadow behind frame
      const dropShadow = new THREE.Mesh(shadowGeo, shadowMat);
      dropShadow.position.set(0, FRAME_CENTER_Y - 0.04, 0.02);
      group.add(dropShadow);

      // Warm champagne-gold LED perimeter edge backlight halo (softly visible, blooms brightly on focus!)
      const rimGlowMat = new THREE.MeshBasicMaterial({
        map: rimGlowTex,
        transparent: true,
        opacity: 0.2,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const rimGlowMesh = new THREE.Mesh(rimGlowGeo, rimGlowMat);
      rimGlowMesh.position.set(0, FRAME_CENTER_Y, 0.028);
      group.add(rimGlowMesh);

      // Ultra-thin matte-black outer frame bezel
      const boardMat = new THREE.MeshBasicMaterial({ color: 0x0e0e10 });
      const canvasBoard = new THREE.Mesh(boardGeo, boardMat);
      canvasBoard.position.set(0, FRAME_CENTER_Y, 0.056);
      group.add(canvasBoard);

      // Crisp vivid widescreen artwork face
      const artMat = new THREE.MeshBasicMaterial({ color: 0xeae6e0 });
      const artMesh = new THREE.Mesh(artPlaneGeo, artMat);
      artMesh.position.set(0, FRAME_CENTER_Y, 0.09);
      artMesh.userData = { photoIdx: st.photoIdx };
      group.add(artMesh);
      interactiveMeshes.push(artMesh);

      scene.add(group);

      return {
        ...st,
        group,
        scallopMat,
        warmPoolMat,
        beamMat,
        fixtureLensMat,
        rimGlowMat,
        artMesh,
        artMat,
        loaded: false,
        loading: false,
        hoverScale: 1,
        focusVal: 0,
      };
    });

    const loadStationTexture = (entry) => {
      if (entry.loaded || entry.loading) return;
      const cached = getCachedImage(entry.src);
      if (cached) {
        const tex = new THREE.Texture(cached);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        tex.generateMipmaps = true;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        applyCoverUV(tex, FRAME_W / FRAME_H);
        tex.needsUpdate = true;
        disposableTextures.push(tex);
        entry.artMat.map = tex;
        entry.artMat.needsUpdate = true;
        entry.loaded = true;
        entry.loading = false;
        return;
      }
      entry.loading = true;
      texLoader.load(entry.src, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        applyCoverUV(tex, FRAME_W / FRAME_H);
        disposableTextures.push(tex);

        entry.artMat.map = tex;
        entry.artMat.needsUpdate = true;
        entry.loaded = true;
        entry.loading = false;
      });
    };

    // ========================================================================
    // INPUT HANDLERS: WHEEL, POINTER DRAG, HOVER RAYCAST & CLICK TO INSPECT
    // ========================================================================
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let activeHoverIdx = null;
    let lastRaycastTime = 0;

    const onWheel = (e) => {
      if (navRef.current.lightboxOpen) return;
      e.preventDefault();
      const delta = (e.deltaY || e.deltaX) * 0.00072;
      navRef.current.targetAngle = Math.min(
        maxAngle,
        Math.max(minAngle, navRef.current.targetAngle + delta)
      );
    };

    const onPointerDown = (e) => {
      if (navRef.current.lightboxOpen) return;
      navRef.current.isDragging = true;
      navRef.current.dragStartX = e.clientX;
      navRef.current.dragStartY = e.clientY;
      navRef.current.dragMoved = 0;
    };

    const onPointerMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      navRef.current.mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      navRef.current.mouseY = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (hoverPillRef.current) {
        hoverPillRef.current.style.transform = `translate3d(${e.clientX + 16}px, ${e.clientY - 14}px, 0)`;
      }

      if (navRef.current.isDragging && !navRef.current.lightboxOpen) {
        const dx = e.clientX - navRef.current.dragStartX;
        const dy = e.clientY - navRef.current.dragStartY;
        navRef.current.dragMoved += Math.hypot(dx, dy);
        navRef.current.dragStartX = e.clientX;
        navRef.current.dragStartY = e.clientY;
        navRef.current.targetAngle = Math.min(
          maxAngle,
          Math.max(minAngle, navRef.current.targetAngle - (dx + dy * 0.5) * 0.0014)
        );
        return;
      }

      const now = performance.now();
      if (now - lastRaycastTime < 36 || navRef.current.lightboxOpen) return;
      lastRaycastTime = now;

      pointerNdc.set(navRef.current.mouseX, navRef.current.mouseY);
      raycaster.setFromCamera(pointerNdc, camera);
      const visibleTargets = interactiveMeshes.filter((m) => m.parent?.visible);
      const hits = raycaster.intersectObjects(visibleTargets, false);
      const hitIdx = hits.length > 0 ? hits[0].object.userData.photoIdx : null;
      if (hitIdx !== activeHoverIdx) {
        activeHoverIdx = hitIdx;
        setHoveredPhotoIdx(hitIdx);
      }
    };

    const onPointerUp = (e) => {
      const wasClick = navRef.current.isDragging && navRef.current.dragMoved < 6;
      navRef.current.isDragging = false;
      if (!wasClick || navRef.current.lightboxOpen) return;

      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const visibleTargets = interactiveMeshes.filter((m) => m.parent?.visible);
      const hits = raycaster.intersectObjects(visibleTargets, false);
      if (hits.length > 0) {
        setSelectedPhotoIdx(hits[0].object.userData.photoIdx);
      }
    };

    const domEl = renderer.domElement;
    domEl.addEventListener("wheel", onWheel, { passive: false });
    domEl.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    // ========================================================================
    // 60FPS ANIMATION LOOP (Curved Sweeping Camera + Live Satin Floor Reflections)
    // ========================================================================
    let animId;
    let disposed = false;
    const clock = new THREE.Clock();

    // If user landed directly on /gallery, preload initial visible frames & compile shaders behind Preloader
    if (!hasCompletedInitialPreload()) {
      const initialUrls = stations.slice(0, 14).map((s) => s.src).filter(Boolean);
      (async () => {
        updateLoadProgress(15, "LOADING GALLERY TYPOGRAPHY");
        await preloadFonts(2200);
        if (disposed) return;
        updateLoadProgress(25, "LOADING EXHIBITION FRAMES");
        await preloadImages(
          initialUrls,
          (done, total) => {
            if (!disposed) {
              updateLoadProgress(25 + (done / Math.max(1, total)) * 60, `LOADING GALLERY (${done}/${total})`);
            }
          },
          6
        );
        if (disposed) return;
        stations.slice(0, 14).forEach((_, i) => loadStationTexture(stationEntries[i]));
        updateLoadProgress(92, "WARMING UP 3D GALLERY");
        try {
          renderer.compile(scene, camera);
        } catch {
          // Ignore driver-specific compile warnings
        }
        await nextFrame();
        await nextFrame();
        if (!disposed) markAppReady("ENTERING GALLERY");
      })();
    }

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (document.hidden || navRef.current.lightboxOpen) {
        clock.getDelta();
        return;
      }
      const dt = Math.min(clock.getDelta(), 0.05);
      const nav = navRef.current;

      const angleLerp = 1 - Math.exp(-8.2 * dt);
      const mouseLerp = 1 - Math.exp(-6.0 * dt);
      nav.currentAngle += (nav.targetAngle - nav.currentAngle) * angleLerp;
      nav.smoothMouseX += (nav.mouseX - nav.smoothMouseX) * mouseLerp;
      nav.smoothMouseY += (nav.mouseY - nav.smoothMouseY) * mouseLerp;

      const a = nav.currentAngle;
      const camX = R_CAM * Math.cos(a);
      const camZ = -R_CAM * Math.sin(a);
      camera.position.set(camX, 2.66 + nav.smoothMouseY * 0.07, camZ);

      // Sweeping perspective matching reference image: foreground frame right, receding curved panorama left
      const lookAngle = a + 0.72 - nav.smoothMouseX * 0.048;
      const lookRadius = 20.6;
      camera.lookAt(
        lookRadius * Math.cos(lookAngle),
        2.86 + nav.smoothMouseY * 0.14,
        -lookRadius * Math.sin(lookAngle)
      );

      // Keep soft warm gallery fill light gliding comfortably ahead of the camera
      const fillAngle = a + 0.42;
      camFillLight.position.set(17.4 * Math.cos(fillAngle), 4.5, -17.4 * Math.sin(fillAngle));

      // Toggle curved wall headers & taglines cleanly within visible arc
      for (let i = 0; i < headerEntries.length; i++) {
        const h = headerEntries[i];
        const diff = h.trackAngle - a;
        h.group.visible = diff > -0.25 && diff < 1.95;
      }
      for (let i = 0; i < taglineEntries.length; i++) {
        const t = taglineEntries[i];
        const diff = t.trackAngle - a;
        t.group.visible = diff > -0.25 && diff < 1.85;
      }

      // Dynamic station window & active collection tracking
      let nearestCollection = nav.lastColIdx;
      let bestColDist = Infinity;
      let focusedPhotoEntry = null;
      let bestPhotoDist = Infinity;

      for (let i = 0; i < stationEntries.length; i++) {
        const entry = stationEntries[i];
        const diff = entry.trackAngle - a;

        if (diff > -0.5 && diff < 2.8) {
          loadStationTexture(entry);
        }

        const isVisible = diff > -0.22 && diff < 1.92;
        entry.group.visible = isVisible;

        if (isVisible) {
          const colDist = Math.abs(diff - 0.56);
          if (colDist < bestColDist) {
            bestColDist = colDist;
            nearestCollection = entry.collectionIdx;
          }

          if (diff > 0.05 && diff < 1.35) {
            const photoDist = Math.abs(diff - 0.48);
            if (photoDist < bestPhotoDist) {
              bestPhotoDist = photoDist;
              focusedPhotoEntry = entry;
            }
          }
        }
      }

      // STRICT SINGLE-FRAME WARM SPOTLIGHT:
      // Spotlight turns ON ONLY for the single frame currently in focus; all other spotlights remain OFF!
      const focusLerp = 1 - Math.exp(-8.5 * dt);
      for (let i = 0; i < stationEntries.length; i++) {
        const entry = stationEntries[i];
        const isFocused = focusedPhotoEntry && entry.photoIdx === focusedPhotoEntry.photoIdx;
        const targetFocus = isFocused ? 1.0 : 0.0;
        entry.focusVal += (targetFocus - entry.focusVal) * focusLerp;
        const f = entry.focusVal;

        // Overhead warm spotlight beam, wall scallop & pool — strictly 0 when NOT in focus!
        entry.beamMat.opacity = f * 0.84;
        entry.warmPoolMat.opacity = f * 0.56;
        entry.scallopMat.opacity = f * 0.58;

        // Warm champagne-gold rim glow stays subtle on ambient frames and blooms warmly on the focused frame
        entry.rimGlowMat.opacity = 0.18 + f * 0.78;

        // Sconce tungsten bulb lens switches cleanly OFF (dark) on unfocused frames and glows warm on the focused frame
        entry.fixtureLensMat.color.setRGB(
          0.12 + f * 0.88,
          0.1 + f * 0.82,
          0.09 + f * 0.65
        );

        // Keep unfocused photos clearly readable on the warm-graphite wall (never black!), blooming to 100% under spotlight
        const tint = 0.76 + f * 0.24;
        entry.artMat.color.setRGB(tint, tint, tint * (0.97 + f * 0.03));

        if (entry.group.visible) {
          const targetScale = entry.photoIdx === activeHoverIdx ? 1.028 : 1.0;
          entry.hoverScale += (targetScale - entry.hoverScale) * Math.min(1, dt * 10);
          entry.group.scale.set(1, 1, entry.hoverScale);
        }
      }

      // Real 3D warm tungsten SpotLight illuminates exclusively the single focused frame
      if (focusedPhotoEntry) {
        const fa = focusedPhotoEntry.trackAngle;
        const f = focusedPhotoEntry.focusVal;
        const lightR = R_OUTER - 0.65;
        const targetR = R_OUTER - 0.07;
        focusSpotLight.position.set(
          lightR * Math.cos(fa),
          FIXTURE_Y - 0.05,
          -lightR * Math.sin(fa)
        );
        focusSpotTarget.position.set(
          targetR * Math.cos(fa),
          FRAME_CENTER_Y,
          -targetR * Math.sin(fa)
        );
        focusSpotTarget.updateMatrixWorld();
        focusSpotLight.intensity = f * 9.5;
      } else {
        focusSpotLight.intensity += (0 - focusSpotLight.intensity) * focusLerp;
      }

      if (nearestCollection !== nav.lastColIdx) {
        nav.lastColIdx = nearestCollection;
        setActiveCollectionIdx(nearestCollection);
      }

      if (progressBarRef.current) {
        const ratio = (a - minAngle) / Math.max(0.001, maxAngle - minAngle);
        progressBarRef.current.style.width = `${Math.min(100, Math.max(4, ratio * 100))}%`;
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      domEl.removeEventListener("wheel", onWheel);
      domEl.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      if (floorReflector && typeof floorReflector.dispose === "function") {
        floorReflector.dispose();
      }
      disposableTextures.forEach((t) => t.dispose());
      const seenGeos = new Set();
      const seenMats = new Set();
      scene.traverse((obj) => {
        if (obj.geometry && !seenGeos.has(obj.geometry)) {
          seenGeos.add(obj.geometry);
          obj.geometry.dispose();
        }
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => {
            if (m && !seenMats.has(m)) {
              seenMats.add(m);
              m.dispose();
            }
          });
        }
      });
      if (container && domEl.parentNode === container) {
        container.removeChild(domEl);
      }
      renderer.dispose();
    };
  }, [maxAngle, minAngle, stations, wallHeaders, wallTaglines]);

  const activeCollection = COLLECTIONS[activeCollectionIdx] || COLLECTIONS[0];
  const selectedPhoto = selectedPhotoIdx !== null ? allPhotos[selectedPhotoIdx] : null;

  return (
    <div
      className={`tk27-gallery-viewport ${hoveredPhotoIdx !== null ? "is-hovering" : ""}`}
    >
      {/* Fullscreen 3D Curved Exhibition Canvas */}
      <div className="tk27-gallery-canvas" ref={mountRef} />

      {/* Cursor-following Pill */}
      <div
        ref={hoverPillRef}
        className={`tk27-gallery-hover-pill ${
          hoveredPhotoIdx !== null && selectedPhotoIdx === null ? "visible" : ""
        }`}
      >
        VIEW FRAME
      </div>

      {/* Bottom-Left Floating Exhibition Info Card */}
      <div className={`tk27-gallery-info-card ${infoCollapsed ? "collapsed" : ""}`}>
        <div className="tk27-gallery-info-header">
          <span className="tk27-gallery-info-title">NAVONMESH GLIMPSE</span>
          <button
            type="button"
            className="tk27-gallery-info-toggle"
            onClick={() => setInfoCollapsed((prev) => !prev)}
            aria-label={infoCollapsed ? "Expand gallery guide" : "Minimize gallery guide"}
          >
            {infoCollapsed ? "+" : "×"}
          </button>
        </div>
        {!infoCollapsed && (
          <div className="tk27-gallery-info-body">
            <p>
              Walk the curved exhibition corridor of Navonmesh.
              Scroll or drag to glide; click any frame to inspect.
            </p>
            <div className="tk27-gallery-info-meta">
              <span>{allPhotos.length} CURATED FRAMES</span>
              <span>·</span>
              <span>{COLLECTIONS.length} COLLECTIONS</span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom-Center Active Collection Banner & Switcher */}
      <div className="tk27-gallery-hud-center">
        <span className="tk27-gallery-hud-eyebrow">{activeCollection.eyebrow}</span>
        <h2 className="tk27-gallery-hud-title">{activeCollection.title}</h2>
        <button
          type="button"
          className="tk27-gallery-enter-btn"
          onClick={handleEnterCollection}
        >
          <span>ENTER THE COLLECTION</span>
          <span className="tk27-gallery-enter-arrow" aria-hidden="true">
            →
          </span>
        </button>

        <div className="tk27-gallery-progress-track">
          <div className="tk27-gallery-progress-fill" ref={progressBarRef} />
        </div>

        <div className="tk27-gallery-col-dots" aria-label="Jump to collection">
          {COLLECTIONS.map((col, idx) => (
            <button
              key={col.id}
              type="button"
              className={`tk27-gallery-col-dot ${
                idx === activeCollectionIdx ? "active" : ""
              }`}
              onClick={() => jumpToCollection(idx)}
              title={col.title}
            >
              <span>{String(idx + 1).padStart(2, "0")}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom-Right Subtle Scroll Hint */}
      <div className="tk27-gallery-hint-right">
        <span>SCROLL OR DRAG</span>
        <span className="tk27-gallery-hint-keys">← / →</span>
      </div>

      {/* Fullscreen Lightbox Inspection Modal */}
      {selectedPhoto && (
        <div
          className="tk27-gallery-lightbox"
          onClick={() => setSelectedPhotoIdx(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
        >
          <button
            type="button"
            className="tk27-lightbox-close"
            onClick={() => setSelectedPhotoIdx(null)}
            aria-label="Close frame view"
          >
            ×
          </button>

          <button
            type="button"
            className="tk27-lightbox-nav prev"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedPhotoIdx((prev) => (prev - 1 + allPhotos.length) % allPhotos.length);
            }}
            aria-label="Previous frame"
          >
            ←
          </button>

          <div
            className="tk27-lightbox-stage"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={selectedPhoto.src} alt={selectedPhoto.title} />
            <div className="tk27-lightbox-caption">
              <div>
                <h3>{selectedPhoto.title}</h3>
                <p>{selectedPhoto.subtitle}</p>
              </div>
              <span className="tk27-lightbox-counter">
                {String(selectedPhotoIdx + 1).padStart(2, "0")} /{" "}
                {String(allPhotos.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          <button
            type="button"
            className="tk27-lightbox-nav next"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedPhotoIdx((prev) => (prev + 1) % allPhotos.length);
            }}
            aria-label="Next frame"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
};

export default Gallery;
