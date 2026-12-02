import React, { useEffect, useLayoutEffect, useRef, useState, useCallback, useMemo } from "react";
import * as THREE from "three";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { useNavigate, useLocation, useNavigationType } from "react-router-dom";
import TechTreeCanvas from "./TechTreeCanvas";
import {
  ROOM2_EVENTS,
  getActiveRoom2Event,
  findCrossedRoom2Stop,
  findNearbyRoom2Stop,
  peekRoomReturnProgress,
  saveRoomReturnTarget,
  clearRoomReturnTarget,
} from "../utils/roomNavigation";
import {
  createMuralTexture,
  createParquetFloorMaps,
  createFlutedWoodWallTexture,
  createWalnutFrameMaps,
  createWoodWainscotingHeaderTexture,
  createChapter1IntroTexture,
  createObsidianMarbleFloorTexture,
  createRoom2GalleryWallTexture,
  createBulbGlowTexture,
  createWarmSpotlightBeamTexture,
  createWarmWallPoolTexture,
  createChapter2IntroTexture,
  createPosterLabelTexture,
  createCreamMarbleFloorTexture,
  createLuxuryCrimsonCarpetTexture,
  createTaupePlasterVaultTexture,
  createSconceUpDownGlowTexture,
  createPortalHackathonPanelTexture,
  createStoneFloorTexture,
  createTravertineWallTexture,
  createShrineBackdropTexture,
  createDivineBlessingsTopHeaderTexture,
  createGajananHeaderTexture,
  createVerticalCoveWashTexture,
  createCalacattaMarbleTexture,
  createSanctuaryMarbleWallTexture,
  createSanctuaryMarbleFloorTexture,
  createChromaKeyedHaarTextures,
  createDivaFlameTexture,
  createIncenseSmokeTexture,
  createAccommodationWallTexture,
  createGalleryWallTitleTexture,
  createGalleryMarqueeRowTexture,
  createGalleryVideoPlaceholderTexture,
  createCyberFloorTexture,
  createHologramWingTexture,
  createRegisterPanelTexture,
} from "../utils/roomTextures";
import divineBlessingsImg from "../assets/divine_blessings.png";
import navonmeshLogoImg from "../assets/navonmesh_official_logo.png";
import ssgmceLogoImg from "../assets/SSGMCE-Colour-Logomark-01 2.png";
import "../Styles/techkriti_3d_room.css";

// Room 3 Right-Wall Gallery: All 25 festival photos sorted numerically (same set as last year's Gallery)
const ROOM3_GALLERY_MODULES = import.meta.glob("../assets/gallery/gallery_inovo_*.jpg", {
    eager: true,
    import: "default",
});
const ROOM3_GALLERY_URLS = Object.entries(ROOM3_GALLERY_MODULES)
    .sort(([a], [b]) => {
        const na = parseInt(a.match(/(\d+)\.jpg$/i)?.[1] || "0", 10);
        const nb = parseInt(b.match(/(\d+)\.jpg$/i)?.[1] || "0", 10);
        return na - nb;
    })
    .map(([, url]) => url);

// Extension-agnostic eager asset loader so swapping any mural/poster between .png/.jpg/.webp works seamlessly
const TECHKRITI_ASSETS = import.meta.glob("../assets/techkriti/*.{png,jpg,jpeg,webp}", {
    eager: true,
    import: "default",
});

function resolveTechkritiAsset(baseName) {
    for (const ext of ["png", "jpg", "jpeg", "webp"]) {
        const match = TECHKRITI_ASSETS[`../assets/techkriti/${baseName}.${ext}`];
        if (match) return match;
    }
    return null;
}

const muralOriginImg = resolveTechkritiAsset("mural_origin");
const muralGravityImg = resolveTechkritiAsset("mural_gravity");
const muralIdeasImg = resolveTechkritiAsset("mural_ideas");
const muralSpaceImg = resolveTechkritiAsset("mural_space");
const muralNetworkImg = resolveTechkritiAsset("mural_network");
const muralNextImg = resolveTechkritiAsset("mural_next");

// Room 2 Wall 1 — 5 Flagship Events
const eventSrijanImg = resolveTechkritiAsset("event_srijan");
const eventAnkurImg = resolveTechkritiAsset("event_ankur");
const eventUdbhavImg = resolveTechkritiAsset("event_udbhav");
const eventVayuvegaImg = resolveTechkritiAsset("event_vayuvega");
const eventPitchingImg = resolveTechkritiAsset("event_pitching");

// Room 2 Wall 2 — 4 Hands-On Workshops
const workshopAimlImg = resolveTechkritiAsset("workshop_aiml");
const workshopSolidworksImg = resolveTechkritiAsset("workshop_solidworks");
const workshopAutocadImg = resolveTechkritiAsset("workshop_autocad");
const workshopFullstackImg = resolveTechkritiAsset("workshop_fullstack");

// Portal 2 Luxury Entrance — Hackathon Sidewall Lightbox Photo
const portalHackathonPhotoImg = resolveTechkritiAsset("portal_hackathon_photo");

// Room 3 Sanctuary — Photorealistic Studio Pink Rose Haar Garland
const shrinePinkRoseHaarImg = resolveTechkritiAsset("shrine_pink_rose_haar");

// ============================================================================
// EXACT 6 FAQ ITEMS FROM refrence_video_01.mp4 (01:11 - 01:14)
// ============================================================================
const FAQ_ITEMS = [
    {
        num: "01",
        question: "What is Techkriti?",
        answer:
            "Techkriti is the annual technical and entrepreneurial festival of IIT Kanpur, bringing together students, startups, and industry leaders through competitions, hackathons, workshops, exhibitions, entrepreneurship events, and tech-focused talks.",
    },
    {
        num: "02",
        question: "Who is eligible to interface with Techkriti '27?",
        answer:
            "Undergraduate, postgraduate, and doctoral students from recognized colleges and universities across India and abroad, as well as startup founders and high-school innovators for eligible tracks, can participate in Techkriti '27.",
    },
    {
        num: "03",
        question: "What are the official dates of Techkriti '27?",
        answer:
            "Techkriti '27 spans four unforgettable days at the IIT Kanpur campus in March 2027, featuring flagship summits, national competitions, overnight hackathons, and pro-nights.",
    },
    {
        num: "04",
        question: "Can I participate in multiple events?",
        answer:
            "Yes. Participants are welcome to register for and compete across multiple competitions, hackathons, workshops, and summits provided their individual event schedules do not overlap.",
    },
    {
        num: "05",
        question: "What is the Festival Pass fee and what does it include?",
        answer:
            "The Festival Pass grants access to campus exhibitions, flagship summits, keynote talks, cultural nights, and general competitions. Specialized workshops and campus accommodation are registered separately.",
    },
    {
        num: "06",
        question: "What is the payment process?",
        answer:
            "Sign in on the Techkriti '27 portal, choose your pass and desired events, and complete registration securely online via UPI, debit/credit card, or net banking to receive instant confirmation.",
    },
];

// ============================================================================
// PIECEWISE CAMERA KEYFRAMES — EXACT MATCH TO refrence_video_01.mp4 (00:00 -> 01:10)
// ============================================================================
const CAMERA_KEYFRAMES = [
    // 00:00 - 00:07: Room 1 Entry Partition ("CHAPTER 1 / BORN AT IIT KANPUR")
    // Carefully calibrated so "RN AT / ANPUR" peeks cleanly in the right 23.5% strip at p=0.00
    { p: 0.0, pos: [2.4, 2.05, 7.6], look: [2.4, 2.15, 1.8] },
    { p: 0.085, pos: [2.4, 2.05, 7.5], look: [2.6, 2.15, 1.8] },
    // 00:08 - 00:11: Curve left past partition pillar into Room 1 gallery
    { p: 0.125, pos: [-0.4, 2.05, 0.8], look: [-7.0, 2.15, -6.8] },
    // 00:12 - 00:16: Full-frame on Left Wall ("EVERY REVOLUTION HAS AN ORIGIN") at optimal 6.0m distance
    { p: 0.155, pos: [-3.9, 2.1, -6.8], look: [-9.92, 2.25, -6.8] },
    { p: 0.18, pos: [-3.9, 2.1, -6.8], look: [-9.92, 2.25, -6.8] },
    // 00:17 - 00:18: Pan right onto Back Wall ("CHAPTER 01 / THE AGE OF GRAVITY") at optimal 6.1m distance
    { p: 0.215, pos: [-2.5, 2.05, -7.8], look: [-2.5, 2.2, -13.94] },
    // 00:18 - 00:19: Pan across rotating gears toward Portal 1 (Twisted Wood Tunnel)
    { p: 0.24, pos: [5.4, 2.05, -8.8], look: [7.2, 2.35, -13.76] },
    { p: 0.26, pos: [7.6, 2.05, -10.5], look: [16.5, 2.05, -10.5] },
    // 00:20 - 00:23: Fly straight through Twisted Wooden Spiral Portal into Room 2
    { p: 0.305, pos: [21.6, 2.05, -10.5], look: [36.0, 2.05, -10.5] },
    // 00:25 - 00:28: Look right at Room 2 Intro Wall ("CHAPTER 2 / ASIA'S LARGEST STAGE")
    { p: 0.34, pos: [24.6, 2.05, -10.8], look: [24.9, 2.18, -5.04] },
    { p: 0.36, pos: [24.6, 2.05, -10.8], look: [24.9, 2.18, -5.04] },
    // 00:30 - 00:37: Glide along Wall 1 — 5 Events (SRIJAN, ANKUR, UDBHAV, VAYU-VEGA, PITCHING)
    { p: 0.385, pos: [26.0, 2.05, -9.8], look: [26.0, 2.18, -15.85] },
    { p: 0.41, pos: [30.6, 2.05, -9.8], look: [30.6, 2.18, -15.85] },
    { p: 0.435, pos: [35.2, 2.05, -9.8], look: [35.2, 2.18, -15.85] },
    { p: 0.46, pos: [39.8, 2.05, -9.8], look: [39.8, 2.18, -15.85] },
    { p: 0.485, pos: [44.4, 2.05, -9.8], look: [44.4, 2.18, -15.85] },
    // 00:38 - 00:42: Turn toward Far Wall ("CHAPTER 02 / THE AGE OF IDEAS") at optimal 5.7m distance
    { p: 0.515, pos: [46.2, 2.05, -10.5], look: [51.94, 2.15, -10.5] },
    { p: 0.535, pos: [46.2, 2.05, -10.5], look: [51.94, 2.15, -10.5] },
    // 00:43 - 00:48: Turn right & glide along Wall 2 — 4 Workshops (AI_ML, SOLIDWORKS, AUTOCAD, FULLSTACK)
    { p: 0.562, pos: [46.6, 2.05, -11.2], look: [46.6, 2.18, -5.15] },
    { p: 0.588, pos: [42.0, 2.05, -11.2], look: [42.0, 2.18, -5.15] },
    { p: 0.614, pos: [37.4, 2.05, -11.2], look: [37.4, 2.18, -5.15] },
    { p: 0.64, pos: [32.8, 2.05, -11.2], look: [32.8, 2.18, -5.15] },
    // 00:49: Sweep back down center aisle & align dead-center with Luxury Backlit Arched Entrance
    { p: 0.665, pos: [46.5, 2.05, -10.5], look: [51.9, 2.05, -10.5] },
    { p: 0.678, pos: [49.0, 2.05, -11.8], look: [49.0, 2.05, -24.0] },
    { p: 0.688, pos: [49.0, 2.02, -15.35], look: [49.0, 2.08, -34.0] },
    // 00:50 - 00:52: Glide down Luxury Backlit Arched Corridor & Illuminated Marble Staircase into Room 3
    { p: 0.712, pos: [49.0, 2.18, -26.8], look: [49.0, 2.22, -45.3] },
    { p: 0.728, pos: [49.0, 2.08, -32.2], look: [49.0, 2.2, -45.3] },
    // 00:52 - 00:54: Panoramic Framing of Room 3 Luxury Marble Sanctuary Hall ("|| श्री संत गजानन महाराज, शेगाव ||")
    { p: 0.75, pos: [49.0, 2.12, -38.1], look: [49.0, 2.24, -45.38] },
    // 00:55: Pan left to Room 3 Luxury Accommodation Feature Wall ("ACCOMMODATION — Shri Sant Gajanan Maharaj Visava")
    { p: 0.766, pos: [47.1, 2.12, -38.25], look: [39.55, 2.24, -38.25] },
    { p: 0.778, pos: [47.1, 2.12, -38.25], look: [39.55, 2.24, -38.25] },
    // 00:56: Smooth clockwise turn across Sanctuary toward Room 3 Right-Wall Gallery (prevents lookAt singularity)
    { p: 0.794, pos: [49.4, 2.12, -39.4], look: [49.4, 2.24, -46.8] },
    // 00:57 - 00:58: Frame Room 3 Calacatta Marble Gallery Wall (3 Marquee Rows + Centered Featured Video)
    { p: 0.808, pos: [52.2, 2.18, -40.55], look: [58.5, 2.24, -40.55] },
    { p: 0.824, pos: [52.2, 2.18, -40.55], look: [58.5, 2.24, -40.55] },
    // 00:59: Glide right to the right-side Twisted Spiral Portal 3 Entrance (z = -33.6) and fly through
    { p: 0.838, pos: [54.6, 2.08, -33.6], look: [68.0, 2.08, -33.6] },
    { p: 0.858, pos: [70.2, 2.05, -33.6], look: [80.6, 2.45, -33.6] },
    // 01:00: Room 4/5 Entry — Framing Floating Holographic "REGISTER NOW"
    { p: 0.872, pos: [72.6, 2.1, -33.6], look: [80.6, 2.45, -33.6] },
    // 01:01 - 01:02: Pan left to "CHAPTER 04 / THE NETWORK AGE"
    { p: 0.896, pos: [76.5, 2.1, -36.5], look: [78.2, 2.3, -43.05] },
    // 01:03 - 01:05: Swing across Hologram toward Right Wall
    { p: 0.914, pos: [73.2, 2.1, -33.6], look: [80.6, 2.45, -33.6] },
    // 01:06 - 01:08: Pan right to "CHAPTER 05 / THE NEXT AGE"
    { p: 0.934, pos: [76.5, 2.1, -30.7], look: [78.2, 2.3, -24.15] },
    // 01:09 - 01:10: Final Symmetrical Center Framing on "REGISTER NOW" + Both Side Walls
    { p: 0.954, pos: [71.4, 2.15, -33.6], look: [80.6, 2.45, -33.6] },
    { p: 1.0, pos: [71.4, 2.15, -33.6], look: [80.6, 2.45, -33.6] },
];

function sampleCameraPath(progress) {
    const clamped = Math.min(Math.max(progress, 0), 1);
    let i = 0;
    while (i < CAMERA_KEYFRAMES.length - 2 && CAMERA_KEYFRAMES[i + 1].p < clamped) {
        i++;
    }
    const k0 = CAMERA_KEYFRAMES[i];
    const k1 = CAMERA_KEYFRAMES[i + 1];
    const span = Math.max(0.0001, k1.p - k0.p);
    const rawT = Math.min(Math.max((clamped - k0.p) / span, 0), 1);
    // Smoothstep easing between waypoints for museum-steady cinema feel
    const t = rawT * rawT * (3 - 2 * rawT);

    return {
        pos: [
            k0.pos[0] + (k1.pos[0] - k0.pos[0]) * t,
            k0.pos[1] + (k1.pos[1] - k0.pos[1]) * t,
            k0.pos[2] + (k1.pos[2] - k0.pos[2]) * t,
        ],
        look: [
            k0.look[0] + (k1.look[0] - k0.look[0]) * t,
            k0.look[1] + (k1.look[1] - k0.look[1]) * t,
            k0.look[2] + (k1.look[2] - k0.look[2]) * t,
        ],
    };
}

/**
 * Helper: Build a real 3D toothed brass mechanical gear using THREE.Shape + ExtrudeGeometry
 */
function createGearMesh(radius, teeth, depth, material) {
    const shape = new THREE.Shape();
    const innerR = radius * 0.84;
    const outerR = radius;
    const step = (Math.PI * 2) / teeth;

    for (let i = 0; i < teeth; i++) {
        const a0 = i * step;
        const a1 = a0 + step * 0.18;
        const a2 = a0 + step * 0.34;
        const a3 = a0 + step * 0.66;
        const a4 = a0 + step * 0.82;

        if (i === 0) shape.moveTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
        else shape.lineTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);

        shape.lineTo(Math.cos(a1) * innerR, Math.sin(a1) * innerR);
        shape.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
        shape.lineTo(Math.cos(a3) * outerR, Math.sin(a3) * outerR);
        shape.lineTo(Math.cos(a4) * innerR, Math.sin(a4) * innerR);
    }
    shape.closePath();

    // Cut 6 decorative wedge spokes around central hub
    const spokeCount = 6;
    const hubR = radius * 0.28;
    const rimR = radius * 0.68;
    for (let s = 0; s < spokeCount; s++) {
        const sa0 = (s * Math.PI * 2) / spokeCount + 0.16;
        const sa1 = ((s + 1) * Math.PI * 2) / spokeCount - 0.16;
        const hole = new THREE.Path();
        hole.moveTo(Math.cos(sa0) * hubR, Math.sin(sa0) * hubR);
        hole.absarc(0, 0, rimR, sa0, sa1, false);
        hole.absarc(0, 0, hubR, sa1, sa0, true);
        hole.closePath();
        shape.holes.push(hole);
    }

    // Center axle hole
    const centerHole = new THREE.Path();
    centerHole.absarc(0, 0, radius * 0.11, 0, Math.PI * 2, true);
    shape.holes.push(centerHole);

    const geom = new THREE.ExtrudeGeometry(shape, {
        depth,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.018,
        bevelSegments: 2,
    });
    geom.center();
    return new THREE.Mesh(geom, material);
}

/**
 * Helper: Build a Twisted Helical Spiral Architectural Tunnel (Portal 1 & Portal 3)
 * Matches 00:19 - 00:23 (warm wood) and 00:56 - 00:57 (cool slate-mauve) EXACTLY
 */
function buildTwistedSpiralPortal({
    startX,
    endX,
    centerY,
    centerZ,
    ringCount = 16,
    outerSize = 6.2,
    innerSize = 3.75,
    twistPerRing = 0.135,
    baseHex = 0xa98562,
    darkHex = 0x7a5c40,
    edgeHex = 0x422d1a,
}) {
    const group = new THREE.Group();
    const totalLen = endX - startX;
    const spacing = totalLen / ringCount;

    // Base square-with-inner-square cutout shape (rotates progressively around X!)
    const ringShape = new THREE.Shape();
    const ho = outerSize / 2;
    ringShape.moveTo(-ho, -ho);
    ringShape.lineTo(ho, -ho);
    ringShape.lineTo(ho, ho);
    ringShape.lineTo(-ho, ho);
    ringShape.closePath();

    const hi = innerSize / 2;
    const cutout = new THREE.Path();
    cutout.moveTo(-hi, -hi);
    cutout.lineTo(-hi, hi);
    cutout.lineTo(hi, hi);
    cutout.lineTo(hi, -hi);
    cutout.closePath();
    ringShape.holes.push(cutout);

    const extrudeGeom = new THREE.ExtrudeGeometry(ringShape, {
        depth: spacing * 0.88,
        bevelEnabled: false,
    });
    extrudeGeom.center();

    const edgesGeom = new THREE.EdgesGeometry(extrudeGeom);
    const edgeMat = new THREE.LineBasicMaterial({
        color: edgeHex,
        transparent: true,
        opacity: 0.42,
    });

    const c1 = new THREE.Color(baseHex);
    const c2 = new THREE.Color(darkHex);

    for (let i = 0; i < ringCount; i++) {
        const frac = i / Math.max(1, ringCount - 1);
        const col = c1.clone().lerp(c2, Math.sin(frac * Math.PI) * 0.35 + (i % 2) * 0.08);
        const mat = new THREE.MeshStandardMaterial({
            color: col,
            roughness: 0.72,
            metalness: 0.08,
        });
        const ring = new THREE.Mesh(extrudeGeom, mat);
        ring.rotation.y = Math.PI / 2; // Orient opening along X axis
        ring.rotation.x = i * twistPerRing;
        ring.position.set(startX + (i + 0.5) * spacing, centerY, centerZ);
        group.add(ring);

        const edgeLines = new THREE.LineSegments(edgesGeom, edgeMat);
        edgeLines.rotation.copy(ring.rotation);
        edgeLines.position.copy(ring.position);
        group.add(edgeLines);
    }

    return group;
}

/**
 * Helper: Build a Sculptural Matte-Charcoal Arch Rib with Continuous Warm-Gold
 * Backlit LED Cove Tubes along both Front & Rear Inner Edges (Portal 2 Luxury Entrance)
 */
function createLuxuryLedArchMesh({
    outerW,
    outerH,
    innerW,
    springY,
    depth,
    archMat,
    ledCoreMat,
    ledHaloMat,
}) {
    const hw = outerW / 2;
    const ihw = innerW / 2;

    const shape = new THREE.Shape();
    shape.moveTo(-hw, 0);
    shape.lineTo(hw, 0);
    shape.lineTo(hw, outerH);
    shape.lineTo(-hw, outerH);
    shape.closePath();

    const archHole = new THREE.Path();
    archHole.moveTo(-ihw, 0);
    archHole.lineTo(-ihw, springY);
    archHole.absarc(0, springY, ihw, Math.PI, 0, true);
    archHole.lineTo(ihw, 0);
    archHole.closePath();
    shape.holes.push(archHole);

    const geom = new THREE.ExtrudeGeometry(shape, {
        depth,
        bevelEnabled: false,
        curveSegments: 36,
    });
    geom.translate(0, 0, -depth / 2);

    const group = new THREE.Group();
    const mesh = new THREE.Mesh(geom, archMat);
    group.add(mesh);

    // Smooth continuous inner arch CurvePath (left vertical jamb -> semicircular arch -> right jamb)
    const archPath = new THREE.CurvePath();
    archPath.add(
        new THREE.LineCurve3(new THREE.Vector3(-ihw, 0.02, 0), new THREE.Vector3(-ihw, springY, 0))
    );
    const arcPts = [];
    const segs = 32;
    for (let i = 0; i <= segs; i++) {
        const theta = Math.PI - (i / segs) * Math.PI;
        arcPts.push(
            new THREE.Vector3(Math.cos(theta) * ihw, springY + Math.sin(theta) * ihw, 0)
        );
    }
    for (let i = 0; i < segs; i++) {
        archPath.add(new THREE.LineCurve3(arcPts[i], arcPts[i + 1]));
    }
    archPath.add(
        new THREE.LineCurve3(new THREE.Vector3(ihw, springY, 0), new THREE.Vector3(ihw, 0.02, 0))
    );

    // Front & Rear crisp glowing warm-gold LED cove tubes + soft additive golden halo wash
    const coreGeom = new THREE.TubeGeometry(archPath, 72, 0.022, 8, false);
    const haloGeom = new THREE.TubeGeometry(archPath, 60, 0.088, 8, false);

    const frontLed = new THREE.Mesh(coreGeom, ledCoreMat);
    frontLed.position.z = depth / 2 + 0.008;
    group.add(frontLed);

    const frontHalo = new THREE.Mesh(haloGeom, ledHaloMat);
    frontHalo.position.z = depth / 2 + 0.012;
    group.add(frontHalo);

    const backLed = new THREE.Mesh(coreGeom, ledCoreMat);
    backLed.position.z = -depth / 2 - 0.012;
    group.add(backLed);

    const backHalo = new THREE.Mesh(haloGeom, ledHaloMat);
    backHalo.position.z = -depth / 2 - 0.018;
    group.add(backHalo);

    return group;
}

/**
 * Helper: Build a single 45°-mitered, chamfer-beveled 3D wooden picture frame tier.
 * Uses 4 extruded trapezoidal rails so wood grain flows horizontally along top/bottom
 * rails and vertically along left/right stiles, with clean mitered seams at all 4 corners.
 */
function createMiteredWoodFrameTier({
    innerHalfW,
    innerHalfH,
    outerHalfW,
    outerHalfH,
    depth,
    bevelThickness,
    bevelSize,
    bevelSegments = 2,
    matH,
    matV,
}) {
    const group = new THREE.Group();
    const iw = innerHalfW;
    const ih = innerHalfH;
    const ow = outerHalfW;
    const oh = outerHalfH;
    // Pull 45° miter edges inward so beveled faces meet cleanly along the 45° diagonal with zero Z-fighting
    const d = (bevelSize + 0.001) * Math.SQRT2;

    const extrudeOpts = {
        depth,
        bevelEnabled: true,
        bevelThickness,
        bevelSize,
        bevelSegments,
    };

    const buildRail = (pts, material) => {
        const shape = new THREE.Shape();
        shape.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i++) {
            shape.lineTo(pts[i][0], pts[i][1]);
        }
        shape.closePath();
        const geom = new THREE.ExtrudeGeometry(shape, extrudeOpts);
        return new THREE.Mesh(geom, material);
    };

    // Top horizontal rail (CCW)
    group.add(
        buildRail(
            [
                [-iw + d, ih],
                [iw - d, ih],
                [ow - d, oh],
                [-ow + d, oh],
            ],
            matH
        )
    );

    // Bottom horizontal rail (CCW)
    group.add(
        buildRail(
            [
                [-ow + d, -oh],
                [ow - d, -oh],
                [iw - d, -ih],
                [-iw + d, -ih],
            ],
            matH
        )
    );

    // Left vertical stile (CCW)
    group.add(
        buildRail(
            [
                [-ow, -oh + d],
                [-iw, -ih + d],
                [-iw, ih - d],
                [-ow, oh - d],
            ],
            matV
        )
    );

    // Right vertical stile (CCW)
    group.add(
        buildRail(
            [
                [iw, -ih + d],
                [ow, -oh + d],
                [ow, oh - d],
                [iw, ih - d],
            ],
            matV
        )
    );

    return group;
}

/**
 * Helper: Build a Luxury Architectural Room 2 Gallery Exhibit
 * Ultra-thin brushed champagne-gold bezel, full-bleed fine-art poster,
 * subtle recessed matte-black molding bay, sleek track spotlight canister,
 * warm parabolic wall-wash scallop (strictly ON only when focused!), and clean 2-line title.
 */
function createSummitDisplay({
    title,
    subtitle = "",
    texture,
    x,
    z,
    facingZ, // +1 for Wall 1 (Left Wall facing +Z), -1 for Wall 2 (Right Wall facing -Z)
    beamTex,
    poolTex,
}) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    if (facingZ < 0) {
        group.rotation.y = Math.PI;
    }

    const frameW = 2.22;
    const frameH = 2.94;
    const bezel = 0.036;
    const artW = frameW - bezel * 2;
    const artH = frameH - bezel * 2;
    const centerY = 2.34;

    // Subtle recessed matte-black architectural wall molding bay framing the exhibit
    const bayW = frameW + 0.64;
    const bayH = frameH + 0.72;
    const bayBarT = 0.035;
    const bayBarD = 0.028;
    const bayMat = new THREE.MeshStandardMaterial({
        color: 0x161413,
        roughness: 0.68,
        metalness: 0.16,
    });
    const bayTop = new THREE.Mesh(new THREE.BoxGeometry(bayW, bayBarT, bayBarD), bayMat);
    bayTop.position.set(0, centerY + bayH / 2, 0.014);
    group.add(bayTop);
    const bayBot = new THREE.Mesh(new THREE.BoxGeometry(bayW, bayBarT, bayBarD), bayMat);
    bayBot.position.set(0, centerY - bayH / 2, 0.014);
    group.add(bayBot);
    const bayLeft = new THREE.Mesh(new THREE.BoxGeometry(bayBarT, bayH, bayBarD), bayMat);
    bayLeft.position.set(-bayW / 2, centerY, 0.014);
    group.add(bayLeft);
    const bayRight = new THREE.Mesh(new THREE.BoxGeometry(bayBarT, bayH, bayBarD), bayMat);
    bayRight.position.set(bayW / 2, centerY, 0.014);
    group.add(bayRight);

    // Soft Warm Golden Wall Glow Pool behind the frame (strictly ON ONLY when focused!)
    const wallPoolMat = new THREE.MeshBasicMaterial({
        map: poolTex,
        transparent: true,
        opacity: 0.0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
    });
    const wallPool = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.4), wallPoolMat);
    wallPool.position.set(0, 2.52, 0.012);
    group.add(wallPool);

    // Parabolic Architectural Ceiling Track Wall-Wash Scallop (strictly ON ONLY when focused!)
    const beamMat = new THREE.MeshBasicMaterial({
        map: beamTex,
        transparent: true,
        opacity: 0.0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
    });
    // Primary flush wall scallop washing down from the ceiling track directly onto the top gold bezel
    const beamWall = new THREE.Mesh(new THREE.PlaneGeometry(3.85, 3.65), beamMat);
    beamWall.position.set(0, 2.98, 0.018);
    group.add(beamWall);

    // Subtle angled atmospheric air veil descending from the spotlight lens toward the canvas
    const beamAir = new THREE.Mesh(new THREE.PlaneGeometry(2.65, 3.45), beamMat);
    beamAir.position.set(0, 3.12, 0.3);
    beamAir.rotation.x = -0.14;
    group.add(beamAir);

    // Slim matte-black shadow backing behind the gold frame
    const backingMesh = new THREE.Mesh(
        new THREE.BoxGeometry(frameW - 0.01, frameH - 0.01, 0.025),
        new THREE.MeshBasicMaterial({ color: 0x050505 })
    );
    backingMesh.position.set(0, centerY, 0.018);
    group.add(backingMesh);

    // Ultra-Thin Brushed Champagne-Gold Metallic Outer Bezel (no thick white mat, no orange brackets!)
    const goldFrameMat = new THREE.MeshStandardMaterial({
        color: 0x9e7d52,
        emissive: 0x5c3e1b,
        emissiveIntensity: 0.08,
        roughness: 0.28,
        metalness: 0.84,
    });
    const frameDepth = 0.048;
    const frameZ = 0.036;

    const topRail = new THREE.Mesh(new THREE.BoxGeometry(frameW, bezel, frameDepth), goldFrameMat);
    topRail.position.set(0, centerY + frameH / 2 - bezel / 2, frameZ);
    group.add(topRail);

    const botRail = new THREE.Mesh(new THREE.BoxGeometry(frameW, bezel, frameDepth), goldFrameMat);
    botRail.position.set(0, centerY - frameH / 2 + bezel / 2, frameZ);
    group.add(botRail);

    const leftRail = new THREE.Mesh(
        new THREE.BoxGeometry(bezel, frameH - bezel * 2, frameDepth),
        goldFrameMat
    );
    leftRail.position.set(-frameW / 2 + bezel / 2, centerY, frameZ);
    group.add(leftRail);

    const rightRail = new THREE.Mesh(
        new THREE.BoxGeometry(bezel, frameH - bezel * 2, frameDepth),
        goldFrameMat
    );
    rightRail.position.set(frameW / 2 - bezel / 2, centerY, frameZ);
    group.add(rightRail);

    // Full-Bleed Fine-Art Poster Artwork filling the champagne-gold frame edge-to-edge
    const artMat = new THREE.MeshBasicMaterial({
        map: texture,
        color: new THREE.Color(0x9a938b),
    });
    const artMesh = new THREE.Mesh(new THREE.PlaneGeometry(artW, artH), artMat);
    artMesh.position.set(0, centerY, 0.056);
    group.add(artMesh);

    // Sleek Matte-Black Ceiling Track Spotlight Head + Articulated Mount Stem
    const trackHeadMat = new THREE.MeshStandardMaterial({
        color: 0x121213,
        roughness: 0.34,
        metalness: 0.78,
    });
    const fixtureStem = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.14, 10), trackHeadMat);
    fixtureStem.position.set(0, 4.66, 0.56);
    group.add(fixtureStem);

    const fixtureHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.088, 0.24, 16), trackHeadMat);
    fixtureHousing.position.set(0, 4.55, 0.56);
    fixtureHousing.rotation.x = 0.42;
    group.add(fixtureHousing);

    const fixtureLensMat = new THREE.MeshBasicMaterial({ color: 0x261d14 });
    const fixtureLens = new THREE.Mesh(new THREE.CircleGeometry(0.068, 16), fixtureLensMat);
    fixtureLens.position.set(0, 4.44, 0.51);
    fixtureLens.rotation.x = Math.PI / 2 + 0.42;
    group.add(fixtureLens);

    // Clean 2-line luxury gallery title + subtle gold subtitle centered beneath the frame
    const labelTex = createPosterLabelTexture(title, subtitle);
    const labelMat = new THREE.MeshBasicMaterial({
        map: labelTex,
        transparent: true,
        opacity: 0.56,
    });
    const labelMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 0.7125), labelMat);
    labelMesh.position.set(0, 0.51, 0.055);
    group.add(labelMesh);

    return {
        group,
        goldFrameMat,
        artMat,
        beamMat,
        wallPoolMat,
        fixtureLensMat,
        labelMat,
        worldX: x,
        worldZ: z,
        facingZ,
        focusVal: 0,
    };
}

/**
 * Helper: Build a slender, regal 3D Cascading-Crystal & Open Gold-Crown Jhumar
 * matching the flanking chandeliers in the Room 3 reference image:
 * - Flared champagne-gold ceiling canopy with warm-lit socket neck
 * - Open-frame gold crown gallery with 20 upright finial posts & stepped hoops
 * - 4 concentric cascading waterfall tiers of faceted clear & warm-amber crystal prisms + spear finial
 */
function buildLuxuryJhumar(bulbGlowTex) {
    const jhumar = new THREE.Group();

    const goldMat = new THREE.MeshStandardMaterial({
        color: 0xeec46e,
        emissive: 0x6b450f,
        emissiveIntensity: 0.42,
        roughness: 0.16,
        metalness: 0.92,
    });

    const brightGoldMat = new THREE.MeshStandardMaterial({
        color: 0xf6d58b,
        emissive: 0x7c5216,
        emissiveIntensity: 0.48,
        roughness: 0.14,
        metalness: 0.94,
    });

    const crystalClearMat = new THREE.MeshStandardMaterial({
        color: 0xfffaf0,
        emissive: 0xffd58a,
        emissiveIntensity: 0.48,
        roughness: 0.05,
        metalness: 0.24,
        transparent: true,
        opacity: 0.88,
        flatShading: true,
    });

    const crystalAmberMat = new THREE.MeshStandardMaterial({
        color: 0xffecd0,
        emissive: 0xffbe5e,
        emissiveIntensity: 0.62,
        roughness: 0.06,
        metalness: 0.3,
        transparent: true,
        opacity: 0.9,
        flatShading: true,
    });

    const bulbCoreMat = new THREE.MeshBasicMaterial({ color: 0xfff5d8 });

    // 1. Flush-Mount Gold Ceiling Canopy & Warm-Lit Short Neck (y = 0 to -0.175)
    const canopyProfile = [
        new THREE.Vector2(0.11, 0.0),
        new THREE.Vector2(0.104, -0.012),
        new THREE.Vector2(0.072, -0.032),
        new THREE.Vector2(0.044, -0.048),
        new THREE.Vector2(0.0, -0.048),
    ];
    const canopy = new THREE.Mesh(new THREE.LatheGeometry(canopyProfile, 24), goldMat);
    jhumar.add(canopy);

    const neckCore = new THREE.Mesh(
        new THREE.CylinderGeometry(0.026, 0.026, 0.095, 14),
        bulbCoreMat
    );
    neckCore.position.y = -0.095;
    jhumar.add(neckCore);

    const neckRibGeo = new THREE.CylinderGeometry(0.0045, 0.0045, 0.098, 8);
    for (let r = 0; r < 6; r++) {
        const ra = (r / 6) * Math.PI * 2;
        const rib = new THREE.Mesh(neckRibGeo, goldMat);
        rib.position.set(Math.cos(ra) * 0.036, -0.095, Math.sin(ra) * 0.036);
        jhumar.add(rib);
    }

    const neckGlowMat = new THREE.MeshBasicMaterial({
        map: bulbGlowTex,
        color: 0xffd584,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
    });
    const neckGlowGeo = new THREE.PlaneGeometry(0.24, 0.24);
    [0, Math.PI / 2].forEach((rotY) => {
        const neckGlow = new THREE.Mesh(neckGlowGeo, neckGlowMat);
        neckGlow.position.y = -0.095;
        neckGlow.rotation.y = rotY;
        jhumar.add(neckGlow);
    });

    const hubCollar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.038, 0.046, 0.032, 16),
        goldMat
    );
    hubCollar.position.y = -0.155;
    jhumar.add(hubCollar);

    // 2. Sculpted Open-Frame Gold Crown Gallery & Support Hoops (y = -0.165 to -0.64)
    const crownR = 0.315;
    const upAxis = new THREE.Vector3(0, 1, 0);
    const strutStart = new THREE.Vector3(0, -0.16, 0);
    for (let s = 0; s < 6; s++) {
        const sa = (s / 6) * Math.PI * 2;
        const strutEnd = new THREE.Vector3(Math.cos(sa) * crownR, -0.225, Math.sin(sa) * crownR);
        const dir = new THREE.Vector3().subVectors(strutEnd, strutStart);
        const len = dir.length();
        const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0055, len, 8), goldMat);
        strut.position.copy(strutStart).addScaledVector(dir, 0.5);
        strut.quaternion.setFromUnitVectors(upAxis, dir.normalize());
        jhumar.add(strut);
    }

    [
        { r: crownR, y: -0.225, tube: 0.0085 },
        { r: crownR, y: -0.295, tube: 0.0085 },
        { r: 0.218, y: -0.35, tube: 0.007 },
        { r: 0.135, y: -0.49, tube: 0.0065 },
        { r: 0.068, y: -0.64, tube: 0.006 },
    ].forEach(({ r, y, tube }) => {
        const hoop = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 8, 48), goldMat);
        hoop.rotation.x = Math.PI / 2;
        hoop.position.y = y;
        jhumar.add(hoop);
    });

    const postGeo = new THREE.CylinderGeometry(0.005, 0.005, 0.135, 8);
    const finialBeadGeo = new THREE.SphereGeometry(0.009, 8, 8);
    const postCount = 20;
    for (let i = 0; i < postCount; i++) {
        const a = (i / postCount) * Math.PI * 2;
        const px = Math.cos(a) * crownR;
        const pz = Math.sin(a) * crownR;

        const post = new THREE.Mesh(postGeo, goldMat);
        post.position.set(px, -0.238, pz);
        jhumar.add(post);

        const bead = new THREE.Mesh(finialBeadGeo, brightGoldMat);
        bead.position.set(px, -0.168, pz);
        jhumar.add(bead);
    }

    // 3. Inner Warm Tungsten Bulbs & Crossed Interior Glow Halo
    const outerBulbGeo = new THREE.SphereGeometry(0.028, 10, 10);
    for (let b = 0; b < 6; b++) {
        const ba = (b / 6) * Math.PI * 2;
        const bulb = new THREE.Mesh(outerBulbGeo, bulbCoreMat);
        bulb.position.set(Math.cos(ba) * 0.145, -0.31, Math.sin(ba) * 0.145);
        jhumar.add(bulb);
    }

    const centerBulb = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 10), bulbCoreMat);
    centerBulb.position.set(0, -0.44, 0);
    jhumar.add(centerBulb);

    const innerGlowMat = new THREE.MeshBasicMaterial({
        map: bulbGlowTex,
        color: 0xffd27c,
        transparent: true,
        opacity: 0.36,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
    });
    const innerGlowGeo = new THREE.PlaneGeometry(0.68, 0.9);
    [0, Math.PI / 2].forEach((rotY) => {
        const innerGlow = new THREE.Mesh(innerGlowGeo, innerGlowMat);
        innerGlow.position.set(0, -0.48, 0);
        innerGlow.rotation.y = rotY;
        jhumar.add(innerGlow);
    });

    // 4. Four Concentric Cascading Tiers of Faceted Elongated Crystal Prisms + Central Spear Finial
    const hangerBeadGeo = new THREE.SphereGeometry(0.008, 6, 6);
    const tiers = [
        { radius: 0.295, count: 20, topY: -0.235, heights: [0.28, 0.34], w: 0.0135 },
        { radius: 0.215, count: 16, topY: -0.355, heights: [0.31, 0.36], w: 0.0135 },
        { radius: 0.135, count: 12, topY: -0.495, heights: [0.33, 0.37], w: 0.013 },
        { radius: 0.068, count: 6, topY: -0.645, heights: [0.33, 0.35], w: 0.0125 },
    ];

    tiers.forEach((tier, tIdx) => {
        const prismGeos = tier.heights.map(
            (h) => new THREE.CylinderGeometry(tier.w, tier.w * 0.92, h, 6)
        );
        for (let i = 0; i < tier.count; i++) {
            const a = ((i + tIdx * 0.5) / tier.count) * Math.PI * 2;
            const cx = Math.cos(a) * tier.radius;
            const cz = Math.sin(a) * tier.radius;
            const variant = i % 2;
            const h = tier.heights[variant];

            const hanger = new THREE.Mesh(hangerBeadGeo, brightGoldMat);
            hanger.position.set(cx, tier.topY, cz);
            jhumar.add(hanger);

            const prism = new THREE.Mesh(
                prismGeos[variant],
                variant === 0 ? crystalClearMat : crystalAmberMat
            );
            prism.position.set(cx, tier.topY - h / 2, cz);
            prism.rotation.y = a;
            jhumar.add(prism);
        }
    });

    // Center Bottom Crystal Spear Finial (lowest point: y = -1.1045)
    const centerSpearBead = new THREE.Mesh(hangerBeadGeo, brightGoldMat);
    centerSpearBead.position.set(0, -0.755, 0);
    jhumar.add(centerSpearBead);

    const centerShaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.014, 0.012, 0.3, 6),
        crystalClearMat
    );
    centerShaft.position.set(0, -0.91, 0);
    jhumar.add(centerShaft);

    const centerTip = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.045, 6), crystalClearMat);
    centerTip.rotation.x = Math.PI;
    centerTip.position.set(0, -1.082, 0);
    jhumar.add(centerTip);

    return jhumar;
}

/**
 * Helper: Build a luxury fluted ceramic & brushed-gold Showcase Planter Pot
 * with lush multi-layered 3D botanical foliage flanking both sides of the Room 3 marble altar table.
 */
function buildShowcasePlanterPot(seed = 0) {
    const group = new THREE.Group();

    const goldMat = new THREE.MeshStandardMaterial({
        color: 0xdcb368,
        emissive: 0x452b08,
        emissiveIntensity: 0.28,
        roughness: 0.22,
        metalness: 0.88,
    });

    const potCeramicMat = new THREE.MeshStandardMaterial({
        color: 0xeae1d3,
        emissive: 0x261f16,
        emissiveIntensity: 0.22,
        roughness: 0.38,
        metalness: 0.06,
    });

    const potFluteMat = new THREE.MeshStandardMaterial({
        color: 0xd9cebc,
        emissive: 0x1e1810,
        emissiveIntensity: 0.18,
        roughness: 0.44,
        metalness: 0.06,
    });

    const soilMat = new THREE.MeshStandardMaterial({
        color: 0x1c130c,
        roughness: 0.94,
    });

    const stemMat = new THREE.MeshStandardMaterial({
        color: 0x355427,
        roughness: 0.65,
    });

    const leafMats = [
        new THREE.MeshStandardMaterial({
            color: 0x1e4d27,
            emissive: 0x091a0c,
            emissiveIntensity: 0.22,
            roughness: 0.4,
            metalness: 0.05,
            side: THREE.DoubleSide,
        }),
        new THREE.MeshStandardMaterial({
            color: 0x2f6831,
            emissive: 0x0c220d,
            emissiveIntensity: 0.24,
            roughness: 0.36,
            metalness: 0.05,
            side: THREE.DoubleSide,
        }),
        new THREE.MeshStandardMaterial({
            color: 0x447f3a,
            emissive: 0x122b0f,
            emissiveIntensity: 0.24,
            roughness: 0.34,
            metalness: 0.05,
            side: THREE.DoubleSide,
        }),
    ];

    // 1. Brushed Champagne-Gold Stepped Plinth Foot (y = 0 to 0.055)
    const footProfile = [
        new THREE.Vector2(0.0, 0.0),
        new THREE.Vector2(0.145, 0.0),
        new THREE.Vector2(0.145, 0.022),
        new THREE.Vector2(0.132, 0.036),
        new THREE.Vector2(0.138, 0.055),
        new THREE.Vector2(0.0, 0.055),
    ];
    group.add(new THREE.Mesh(new THREE.LatheGeometry(footProfile, 28), goldMat));

    // 2. Sculpted Tapered Ivory-Ceramic Showcase Urn Body (y = 0.055 to 0.41)
    const potProfile = [
        new THREE.Vector2(0.136, 0.055),
        new THREE.Vector2(0.158, 0.14),
        new THREE.Vector2(0.188, 0.25),
        new THREE.Vector2(0.21, 0.36),
        new THREE.Vector2(0.214, 0.398),
        new THREE.Vector2(0.205, 0.41),
        new THREE.Vector2(0.184, 0.41),
        new THREE.Vector2(0.18, 0.375),
        new THREE.Vector2(0.0, 0.375),
    ];
    group.add(new THREE.Mesh(new THREE.LatheGeometry(potProfile, 32), potCeramicMat));

    // Sleek brushed-gold accent collar ring below the rim
    const rimCollar = new THREE.Mesh(new THREE.TorusGeometry(0.211, 0.007, 8, 36), goldMat);
    rimCollar.rotation.x = Math.PI / 2;
    rimCollar.position.y = 0.372;
    group.add(rimCollar);

    // 20 Architectural Vertical Flutes wrapping the ceramic planter body
    const fluteGeo = new THREE.CylinderGeometry(0.011, 0.008, 0.295, 8);
    const fluteCount = 20;
    for (let f = 0; f < fluteCount; f++) {
        const a = (f / fluteCount) * Math.PI * 2;
        const flute = new THREE.Mesh(fluteGeo, potFluteMat);
        flute.position.set(Math.cos(a) * 0.172, 0.215, Math.sin(a) * 0.172);
        flute.rotation.y = -a;
        flute.rotation.z = -0.22;
        flute.rotation.order = "YXZ";
        group.add(flute);
    }

    // Dark rich soil bed + subtle decorative river pebbles inside rim
    const soil = new THREE.Mesh(new THREE.CircleGeometry(0.182, 24), soilMat);
    soil.rotation.x = -Math.PI / 2;
    soil.position.y = 0.382;
    group.add(soil);

    const pebbleGeo = new THREE.SphereGeometry(0.022, 8, 6);
    const pebbleMat = new THREE.MeshStandardMaterial({ color: 0x3b3530, roughness: 0.55 });
    for (let p = 0; p < 7; p++) {
        const pa = (p / 7) * Math.PI * 2 + seed * 0.6;
        const pr = 0.08 + (p % 2) * 0.045;
        const peb = new THREE.Mesh(pebbleGeo, pebbleMat);
        peb.scale.set(1.2, 0.52, 0.9);
        peb.position.set(Math.cos(pa) * pr, 0.388, Math.sin(pa) * pr);
        peb.rotation.y = pa;
        group.add(peb);
    }

    // 3. Sculpted 3D Curved Broad Botanical Leaf Geometry (arched & cupped)
    const leafGeo = new THREE.PlaneGeometry(0.145, 0.32, 4, 8);
    leafGeo.translate(0, 0.16, 0); // pivot at petiole base
    const lPos = leafGeo.attributes.position;
    for (let i = 0; i < lPos.count; i++) {
        const lx = lPos.getX(i);
        const ly = lPos.getY(i);
        const t = ly / 0.32; // 0 at stem base -> 1 at tip
        // Taper into graceful elliptical botanical blade silhouette
        const widthProfile = Math.sin(Math.pow(t, 0.72) * Math.PI) * 1.12;
        const scaledX = lx * widthProfile;
        // Gentle forward arch + subtle crosswise V-cupping along midrib
        const archZ = Math.sin(t * Math.PI * 0.68) * 0.045 - t * t * 0.055;
        const cupZ = Math.abs(scaledX) * 0.22;
        lPos.setX(i, scaledX);
        lPos.setZ(i, archZ + cupZ);
    }
    leafGeo.computeVertexNormals();

    // 4. Lush Multi-Tiered Stems & 16 Spiraled Foliage Leaves
    const leafConfigs = [
        // Lower gracefully arching outer ring (6 broader leaves)
        { yaw: 0.2, tilt: 0.88, len: 1.05, y: 0.46, r: 0.055, mat: 0 },
        { yaw: 1.25, tilt: 0.84, len: 1.08, y: 0.47, r: 0.058, mat: 1 },
        { yaw: 2.3, tilt: 0.9, len: 1.02, y: 0.45, r: 0.055, mat: 0 },
        { yaw: 3.35, tilt: 0.85, len: 1.06, y: 0.47, r: 0.058, mat: 1 },
        { yaw: 4.4, tilt: 0.89, len: 1.04, y: 0.46, r: 0.055, mat: 0 },
        { yaw: 5.45, tilt: 0.82, len: 1.08, y: 0.48, r: 0.058, mat: 1 },
        // Middle lush upright canopy (6 leaves)
        { yaw: 0.72, tilt: 0.56, len: 1.14, y: 0.54, r: 0.04, mat: 1 },
        { yaw: 1.76, tilt: 0.52, len: 1.18, y: 0.56, r: 0.038, mat: 2 },
        { yaw: 2.82, tilt: 0.58, len: 1.12, y: 0.54, r: 0.042, mat: 1 },
        { yaw: 3.86, tilt: 0.54, len: 1.16, y: 0.56, r: 0.038, mat: 2 },
        { yaw: 4.92, tilt: 0.57, len: 1.14, y: 0.55, r: 0.04, mat: 1 },
        { yaw: 5.95, tilt: 0.51, len: 1.17, y: 0.57, r: 0.038, mat: 2 },
        // Upper fresh crown shoots (4 taller inner leaves)
        { yaw: 0.35, tilt: 0.28, len: 1.1, y: 0.63, r: 0.02, mat: 2 },
        { yaw: 1.92, tilt: 0.25, len: 1.15, y: 0.65, r: 0.018, mat: 2 },
        { yaw: 3.48, tilt: 0.3, len: 1.08, y: 0.64, r: 0.02, mat: 1 },
        { yaw: 5.05, tilt: 0.26, len: 1.12, y: 0.66, r: 0.018, mat: 2 },
    ];

    leafConfigs.forEach((cfg, idx) => {
        const yaw = cfg.yaw + seed * 0.85;
        const stemTopX = Math.cos(yaw) * cfg.r;
        const stemTopZ = Math.sin(yaw) * cfg.r;

        const stemCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(stemTopX * 0.25, 0.38, stemTopZ * 0.25),
            new THREE.Vector3(stemTopX * 0.72, (0.38 + cfg.y) * 0.52, stemTopZ * 0.72),
            new THREE.Vector3(stemTopX, cfg.y, stemTopZ),
        ]);
        const stemMesh = new THREE.Mesh(
            new THREE.TubeGeometry(stemCurve, 6, 0.0075, 6, false),
            stemMat
        );
        group.add(stemMesh);

        const leaf = new THREE.Mesh(leafGeo, leafMats[cfg.mat]);
        leaf.position.set(stemTopX, cfg.y, stemTopZ);
        leaf.rotation.order = "YXZ";
        leaf.rotation.y = -yaw + Math.PI / 2;
        leaf.rotation.x = cfg.tilt;
        leaf.rotation.z = ((idx % 3) - 1) * 0.06;
        leaf.scale.set(cfg.len * 0.96, cfg.len, cfg.len);
        group.add(leaf);
    });

    return group;
}

// Room 2 per-event scroll-stop barrier tuning constants
const ROOM2_WHEEL_ZONE_MIN = 0.33;
const ROOM2_WHEEL_ZONE_MAX = 0.67;
const MIN_STOP_LOCK_MS = 380;
const WHEEL_GESTURE_IDLE_MS = 160;
const SCROLLBAR_IDLE_MS = 220;
const RELEASE_CLEAR_DIST = 0.004;

// ============================================================================
// MAIN COMPONENT: EXACT 1:1 RECREATION OF refrence_video_01.mp4
// ============================================================================
const Techkriti3DRoom = ({ onRegisterClick }) => {
    const mountRef = useRef(null);
    const scrollTrackRef = useRef(null);
    const galleryVideoOverlayRef = useRef(null);
    const navigate = useNavigate();
    const location = useLocation();
    const navigationType = useNavigationType();

    const restoredProgress = useMemo(
        () => peekRoomReturnProgress(location.state, navigationType),
        [location.state, navigationType]
    );
    const initialProgress = restoredProgress ?? 0;

    const [progress, setProgress] = useState(initialProgress);
    const [lastRoom2Event, setLastRoom2Event] = useState(() => getActiveRoom2Event(initialProgress));
    const [openFaqIndex, setOpenFaqIndex] = useState(0); // "01 What is Techkriti?" expanded by default

    const stateRef = useRef({
        targetProgress: initialProgress,
        currentProgress: initialProgress,
        mouseX: 0,
        mouseY: 0,
        smoothMouseX: 0,
        smoothMouseY: 0,
        registerPanelMesh: null,
        accommodationWallMesh: null,
        summitDisplays: [],
        shrineSpotTargets: [],
    });

    const scrollStopRef = useRef({
        currentScrollP: initialProgress,
        lockedStop: null,
        lockDir: 0,
        lockedAt: 0,
        lastWheelAt: 0,
        lastAbsDelta: 0,
        gestureEnded: false,
        releasedStop: findNearbyRoom2Stop(initialProgress),
        lastNativeScrollAt: 0,
        programmaticTarget: null,
        programmaticUntil: 0,
        expectedScrollY: null,
        ignoreScrollUntil: 0,
        touchActive: false,
        lastTouchY: 0,
        touchInteractive: false,
    });

    const handleRegister = useCallback(() => {
        const p = stateRef.current.currentProgress;
        const returnP = p < 0.1 ? 0.0 : p >= 0.855 && p <= 0.96 ? p : 0.954;
        const returnLbl = p < 0.1 ? "HERO · ENTRY" : "REGISTER · ROOM 4";
        saveRoomReturnTarget(returnP, returnLbl);
        if (onRegisterClick) {
            onRegisterClick();
        } else {
            navigate("/register", {
                state: { from3DRoom: true, returnProgress: returnP, returnLabel: returnLbl },
            });
        }
    }, [navigate, onRegisterClick]);

    const handleAccommodation = useCallback(
        (source = "room3") => {
            const isHero = source === "hero";
            const returnP = isHero ? 0.0 : 0.772;
            const returnLbl = isHero ? "HERO · ENTRY" : "ACCOMMODATION · ROOM 3";
            saveRoomReturnTarget(returnP, returnLbl);
            navigate("/accommodation", {
                state: { from3DRoom: true, returnProgress: returnP, returnLabel: returnLbl },
            });
        },
        [navigate]
    );

    const handleGallery = useCallback(
        (source = "room3") => {
            const isHero = source === "hero";
            const returnP = isHero ? 0.0 : 0.816;
            const returnLbl = isHero ? "HERO · ENTRY" : "GALLERY · ROOM 3";
            saveRoomReturnTarget(returnP, returnLbl);
            navigate("/gallery", {
                state: { from3DRoom: true, returnProgress: returnP, returnLabel: returnLbl },
            });
        },
        [navigate]
    );

    const handleRoom2Event = useCallback(
        (ev) => {
            if (!ev) return;
            saveRoomReturnTarget(ev.progress, ev.returnLabel);
            navigate(ev.route, {
                state: {
                    from3DRoom: true,
                    returnProgress: ev.progress,
                    returnLabel: ev.returnLabel,
                },
            });
        },
        [navigate]
    );

    const handleRoom2EventRef = useRef(handleRoom2Event);
    useEffect(() => {
        handleRoom2EventRef.current = handleRoom2Event;
    }, [handleRoom2Event]);

    const handleAdmin = useCallback(() => {
        const returnP = 0.75;
        const returnLbl = "SANCTUARY · ROOM 3";
        saveRoomReturnTarget(returnP, returnLbl);
        navigate("/admin", {
            state: { from3DRoom: true, returnProgress: returnP, returnLabel: returnLbl },
        });
    }, [navigate]);

    const handleAdminRef = useRef(handleAdmin);
    useEffect(() => {
        handleAdminRef.current = handleAdmin;
    }, [handleAdmin]);

    // Smooth jump helper exposed for Navbar links
    const jumpToProgress = useCallback((targetProg) => {
        if (!scrollTrackRef.current) return;
        const totalScrollable = scrollTrackRef.current.clientHeight - window.innerHeight;
        if (totalScrollable <= 0) return;
        const clampedTarget = Math.min(Math.max(targetProg, 0), 1);
        const ss = scrollStopRef.current;
        ss.lockedStop = null;
        ss.lockDir = 0;
        ss.gestureEnded = false;
        ss.releasedStop = null;
        ss.programmaticTarget = clampedTarget;
        ss.programmaticUntil = performance.now() + 2500;
        const targetY = scrollTrackRef.current.offsetTop + clampedTarget * totalScrollable;
        window.scrollTo({ top: targetY, behavior: "smooth" });
    }, []);

    useEffect(() => {
        window.__jumpTo3DProgress = jumpToProgress;
        return () => {
            delete window.__jumpTo3DProgress;
        };
    }, [jumpToProgress]);

    // Restore exact scroll offset before first paint when returning from an event/room page
    useLayoutEffect(() => {
        if (restoredProgress === null || !scrollTrackRef.current) return;
        const track = scrollTrackRef.current;
        const total = track.clientHeight - window.innerHeight;
        if (total <= 0) return;
        const targetY = Math.round(track.offsetTop + restoredProgress * total);
        const ss = scrollStopRef.current;
        ss.currentScrollP = restoredProgress;
        ss.lockedStop = null;
        ss.lockDir = 0;
        ss.programmaticTarget = null;
        ss.releasedStop = findNearbyRoom2Stop(restoredProgress);
        ss.expectedScrollY = targetY;
        ss.ignoreScrollUntil = performance.now() + 100;
        stateRef.current.targetProgress = restoredProgress;
        stateRef.current.currentProgress = restoredProgress;
        window.scrollTo({ top: targetY, behavior: "instant" });
        const rafId = requestAnimationFrame(() => {
            scrollStopRef.current.expectedScrollY = targetY;
            scrollStopRef.current.ignoreScrollUntil = performance.now() + 100;
            window.scrollTo({ top: targetY, behavior: "instant" });
        });
        return () => cancelAnimationFrame(rafId);
    }, [restoredProgress]);

    // Consume stored return target after live mount settles (StrictMode-safe)
    useEffect(() => {
        if (restoredProgress === null) return;
        const timerId = setTimeout(() => {
            clearRoomReturnTarget();
        }, 200);
        return () => clearTimeout(timerId);
    }, [restoredProgress]);

    // Scroll + Room 2 per-event stop barriers + subtle mouse look parallax listeners
    useEffect(() => {
        const getTrackMetrics = () => {
            const track = scrollTrackRef.current;
            if (!track) return null;
            const total = track.clientHeight - window.innerHeight;
            if (total <= 0) return null;
            return { track, total, offsetTop: track.offsetTop };
        };

        const getDomProgress = (metrics) => {
            const rect = metrics.track.getBoundingClientRect();
            return Math.min(Math.max(-rect.top / metrics.total, 0), 1);
        };

        const applyProgress = (nextP, syncWindow, metrics = null) => {
            const clamped = Math.min(Math.max(nextP, 0), 1);
            scrollStopRef.current.currentScrollP = clamped;
            stateRef.current.targetProgress = clamped;
            setProgress(clamped);
            const ev = getActiveRoom2Event(clamped);
            if (ev) {
                setLastRoom2Event(ev);
            }
            if (syncWindow) {
                const m = metrics || getTrackMetrics();
                if (!m) return;
                const targetY = Math.round(m.offsetTop + clamped * m.total);
                scrollStopRef.current.expectedScrollY = targetY;
                scrollStopRef.current.ignoreScrollUntil = performance.now() + 80;
                window.scrollTo({ top: targetY, behavior: "instant" });
            }
        };

        const lockAtStop = (stopP, dir, now, absDelta = 0, metrics = null) => {
            const ss = scrollStopRef.current;
            ss.lockedStop = stopP;
            ss.lockDir = dir;
            ss.lockedAt = now;
            ss.lastWheelAt = now;
            ss.lastNativeScrollAt = now;
            ss.lastAbsDelta = absDelta;
            ss.gestureEnded = false;
            ss.releasedStop = null;
            ss.programmaticTarget = null;
            applyProgress(stopP, true, metrics);
        };

        const onWheel = (e) => {
            if (e.ctrlKey || e.target?.closest?.(".tk27-faq-overlay.visible")) return;

            const deltaPx =
                e.deltaMode === 1
                    ? e.deltaY * 32
                    : e.deltaMode === 2
                        ? e.deltaY * window.innerHeight
                        : e.deltaY;
            if (Math.abs(deltaPx) < 0.5) return;

            const ss = scrollStopRef.current;
            ss.programmaticTarget = null;

            const metrics = getTrackMetrics();
            if (!metrics) return;

            const now = performance.now();
            const dir = Math.sign(deltaPx);
            const absDelta = Math.abs(deltaPx);

            if (ss.lockedStop !== null) {
                e.preventDefault();
                const gap = now - ss.lastWheelAt;
                const elapsed = now - ss.lockedAt;
                if (gap >= WHEEL_GESTURE_IDLE_MS) {
                    ss.gestureEnded = true;
                }

                const canUnlockNextGesture = ss.gestureEnded && elapsed >= MIN_STOP_LOCK_MS;
                const canUnlockTrackpadReswipe =
                    elapsed >= MIN_STOP_LOCK_MS &&
                    ss.lastAbsDelta <= 18 &&
                    absDelta >= 28 &&
                    absDelta > ss.lastAbsDelta * 2.2;
                const canUnlockReverse =
                    dir !== ss.lockDir && elapsed >= 200 && absDelta >= 8;

                if (!canUnlockNextGesture && !canUnlockTrackpadReswipe && !canUnlockReverse) {
                    if (gap < WHEEL_GESTURE_IDLE_MS) {
                        ss.lastWheelAt = now;
                    }
                    ss.lastAbsDelta = absDelta;
                    return;
                }

                ss.releasedStop = ss.lockedStop;
                ss.lockedStop = null;
                ss.gestureEnded = false;
            }

            const inRoom2 =
                ss.currentScrollP >= ROOM2_WHEEL_ZONE_MIN &&
                ss.currentScrollP <= ROOM2_WHEEL_ZONE_MAX;
            const fromP = inRoom2 ? ss.currentScrollP : getDomProgress(metrics);
            const nextP = Math.min(Math.max(fromP + deltaPx / metrics.total, 0), 1);

            const crossed = findCrossedRoom2Stop(fromP, nextP, ss.releasedStop);
            if (crossed !== null) {
                e.preventDefault();
                lockAtStop(crossed, dir, now, absDelta, metrics);
                return;
            }

            const entersRoom2 =
                (fromP >= ROOM2_WHEEL_ZONE_MIN && fromP <= ROOM2_WHEEL_ZONE_MAX) ||
                (nextP >= ROOM2_WHEEL_ZONE_MIN && nextP <= ROOM2_WHEEL_ZONE_MAX);

            if (entersRoom2) {
                e.preventDefault();
                if (
                    ss.releasedStop !== null &&
                    Math.abs(nextP - ss.releasedStop) > RELEASE_CLEAR_DIST
                ) {
                    ss.releasedStop = null;
                }
                applyProgress(nextP, true, metrics);
            } else if (
                ss.releasedStop !== null &&
                Math.abs(nextP - ss.releasedStop) > RELEASE_CLEAR_DIST
            ) {
                ss.releasedStop = null;
            }
        };

        const onTouchStart = (e) => {
            if (e.touches.length !== 1) return;
            const ss = scrollStopRef.current;
            ss.touchInteractive = Boolean(
                e.target?.closest?.(".tk27-faq-overlay.visible, .tk27-navbar")
            );
            ss.touchActive = true;
            ss.lastTouchY = e.touches[0].clientY;
            ss.programmaticTarget = null;
            if (
                !ss.touchInteractive &&
                ss.lockedStop !== null &&
                performance.now() - ss.lockedAt >= MIN_STOP_LOCK_MS
            ) {
                ss.releasedStop = ss.lockedStop;
                ss.lockedStop = null;
            }
        };

        const onTouchMove = (e) => {
            const ss = scrollStopRef.current;
            if (!ss.touchActive || ss.touchInteractive || e.touches.length !== 1) return;

            const currentY = e.touches[0].clientY;
            const deltaY = ss.lastTouchY - currentY;
            ss.lastTouchY = currentY;
            if (Math.abs(deltaY) < 1) return;

            if (ss.lockedStop !== null) {
                e.preventDefault();
                return;
            }

            const metrics = getTrackMetrics();
            if (!metrics) return;

            const inRoom2 =
                ss.currentScrollP >= ROOM2_WHEEL_ZONE_MIN &&
                ss.currentScrollP <= ROOM2_WHEEL_ZONE_MAX;
            const fromP = inRoom2 ? ss.currentScrollP : getDomProgress(metrics);
            const nextP = Math.min(
                Math.max(fromP + (deltaY * 1.35) / metrics.total, 0),
                1
            );

            const crossed = findCrossedRoom2Stop(fromP, nextP, ss.releasedStop);
            if (crossed !== null) {
                e.preventDefault();
                lockAtStop(
                    crossed,
                    Math.sign(deltaY),
                    performance.now(),
                    Math.abs(deltaY),
                    metrics
                );
                return;
            }

            const entersRoom2 =
                (fromP >= ROOM2_WHEEL_ZONE_MIN && fromP <= ROOM2_WHEEL_ZONE_MAX) ||
                (nextP >= ROOM2_WHEEL_ZONE_MIN && nextP <= ROOM2_WHEEL_ZONE_MAX);

            if (entersRoom2) {
                e.preventDefault();
                if (
                    ss.releasedStop !== null &&
                    Math.abs(nextP - ss.releasedStop) > RELEASE_CLEAR_DIST
                ) {
                    ss.releasedStop = null;
                }
                applyProgress(nextP, true, metrics);
            } else if (
                ss.releasedStop !== null &&
                Math.abs(nextP - ss.releasedStop) > RELEASE_CLEAR_DIST
            ) {
                ss.releasedStop = null;
            }
        };

        const onTouchEnd = () => {
            const ss = scrollStopRef.current;
            ss.touchActive = false;
            ss.gestureEnded = true;
        };

        const onKeyDown = (e) => {
            const tag = e.target?.tagName;
            if (
                tag === "INPUT" ||
                tag === "TEXTAREA" ||
                tag === "SELECT" ||
                tag === "BUTTON" ||
                tag === "A" ||
                e.target?.isContentEditable ||
                e.target?.closest?.(".tk27-faq-overlay.visible")
            ) {
                return;
            }

            let dir = 0;
            let stepPx = 0;
            if (e.key === "ArrowDown") {
                dir = 1;
                stepPx = 120;
            } else if (e.key === "ArrowUp") {
                dir = -1;
                stepPx = 120;
            } else if (e.key === "PageDown") {
                dir = 1;
                stepPx = window.innerHeight * 0.75;
            } else if (e.key === "PageUp") {
                dir = -1;
                stepPx = window.innerHeight * 0.75;
            } else if (e.key === " ") {
                dir = e.shiftKey ? -1 : 1;
                stepPx = window.innerHeight * 0.75;
            } else {
                return;
            }

            const metrics = getTrackMetrics();
            if (!metrics) return;

            const ss = scrollStopRef.current;
            ss.programmaticTarget = null;
            const now = performance.now();

            if (ss.lockedStop !== null) {
                if (e.repeat || now - ss.lockedAt < MIN_STOP_LOCK_MS) {
                    e.preventDefault();
                    return;
                }
                ss.releasedStop = ss.lockedStop;
                ss.lockedStop = null;
            }

            const inRoom2 =
                ss.currentScrollP >= ROOM2_WHEEL_ZONE_MIN &&
                ss.currentScrollP <= ROOM2_WHEEL_ZONE_MAX;
            const fromP = inRoom2 ? ss.currentScrollP : getDomProgress(metrics);
            const nextP = Math.min(
                Math.max(fromP + (dir * stepPx) / metrics.total, 0),
                1
            );

            const crossed = findCrossedRoom2Stop(fromP, nextP, ss.releasedStop);
            if (crossed !== null) {
                e.preventDefault();
                lockAtStop(crossed, dir, now, stepPx, metrics);
                return;
            }

            const entersRoom2 =
                (fromP >= ROOM2_WHEEL_ZONE_MIN && fromP <= ROOM2_WHEEL_ZONE_MAX) ||
                (nextP >= ROOM2_WHEEL_ZONE_MIN && nextP <= ROOM2_WHEEL_ZONE_MAX);

            if (entersRoom2) {
                e.preventDefault();
                if (
                    ss.releasedStop !== null &&
                    Math.abs(nextP - ss.releasedStop) > RELEASE_CLEAR_DIST
                ) {
                    ss.releasedStop = null;
                }
                applyProgress(nextP, true, metrics);
            }
        };

        const onScroll = () => {
            const metrics = getTrackMetrics();
            if (!metrics) return;

            const ss = scrollStopRef.current;
            const now = performance.now();
            if (
                now <= ss.ignoreScrollUntil &&
                ss.expectedScrollY !== null &&
                Math.abs(window.scrollY - ss.expectedScrollY) <= 2
            ) {
                return;
            }

            const rawP = getDomProgress(metrics);

            if (ss.programmaticTarget !== null) {
                applyProgress(rawP, false, metrics);
                if (
                    Math.abs(rawP - ss.programmaticTarget) <= 0.003 ||
                    now >= ss.programmaticUntil
                ) {
                    ss.releasedStop = findNearbyRoom2Stop(ss.programmaticTarget);
                    ss.programmaticTarget = null;
                }
                return;
            }

            if (ss.lockedStop !== null) {
                if (
                    now - ss.lockedAt >= MIN_STOP_LOCK_MS &&
                    now - ss.lastNativeScrollAt >= SCROLLBAR_IDLE_MS
                ) {
                    ss.releasedStop = ss.lockedStop;
                    ss.lockedStop = null;
                } else {
                    if (now - ss.lastNativeScrollAt < SCROLLBAR_IDLE_MS) {
                        ss.lastNativeScrollAt = now;
                    }
                    applyProgress(ss.lockedStop, true, metrics);
                    return;
                }
            }

            const crossed = findCrossedRoom2Stop(ss.currentScrollP, rawP, ss.releasedStop);
            if (crossed !== null) {
                lockAtStop(
                    crossed,
                    Math.sign(rawP - ss.currentScrollP) || 1,
                    now,
                    0,
                    metrics
                );
                return;
            }

            if (
                ss.releasedStop !== null &&
                Math.abs(rawP - ss.releasedStop) > RELEASE_CLEAR_DIST
            ) {
                ss.releasedStop = null;
            }
            applyProgress(rawP, false, metrics);
        };

        const onMouseMove = (e) => {
            stateRef.current.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
            stateRef.current.mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("wheel", onWheel, { passive: false });
        window.addEventListener("touchstart", onTouchStart, { passive: true });
        window.addEventListener("touchmove", onTouchMove, { passive: false });
        window.addEventListener("touchend", onTouchEnd, { passive: true });
        window.addEventListener("touchcancel", onTouchEnd, { passive: true });
        window.addEventListener("keydown", onKeyDown);
        window.addEventListener("mousemove", onMouseMove, { passive: true });
        onScroll();

        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("wheel", onWheel);
            window.removeEventListener("touchstart", onTouchStart);
            window.removeEventListener("touchmove", onTouchMove);
            window.removeEventListener("touchend", onTouchEnd);
            window.removeEventListener("touchcancel", onTouchEnd);
            window.removeEventListener("keydown", onKeyDown);
            window.removeEventListener("mousemove", onMouseMove);
        };
    }, []);

    // ==========================================================================
    // THREE.JS 5-ROOM ARCHITECTURAL WORLD BUILDER
    // ==========================================================================
    useEffect(() => {
        const container = mountRef.current;
        if (!container) return;

        const width = container.clientWidth || window.innerWidth;
        const height = container.clientHeight || window.innerHeight;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x05060a);

        const camera = new THREE.PerspectiveCamera(56, width / height, 0.1, 220);
        const initCam = sampleCameraPath(stateRef.current.currentProgress);
        camera.position.set(...initCam.pos);
        camera.lookAt(...initCam.look);

        const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
        renderer.setClearColor(0x05060a, 1);
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.12;
        container.appendChild(renderer.domElement);

        const texLoader = new THREE.TextureLoader();
        const loadSRGB = (src) => {
            if (!src) return null;
            const t = texLoader.load(src);
            t.colorSpace = THREE.SRGBColorSpace;
            t.anisotropy = 8;
            return t;
        };

        // Global gentle fill light + per-room atmospheric lights
        scene.add(new THREE.AmbientLight(0xfff4e8, 0.62));
        const hemiLight = new THREE.HemisphereLight(0xffeedd, 0x261a12, 0.45);
        scene.add(hemiLight);

        // ========================================================================
        // OPEN COSMOS STARFIELD (Above Room 3 & Room 4/5 + backdrop behind Hologram)
        // ========================================================================
        const starCount = 2100;
        const starPositions = new Float32Array(starCount * 3);
        for (let i = 0; i < starCount; i++) {
            if (i < 1500) {
                // Upper starry sky over Rooms 3, 4 & 5
                starPositions[i * 3] = 28 + Math.random() * 82;
                starPositions[i * 3 + 1] = 7.5 + Math.random() * 34;
                starPositions[i * 3 + 2] = -68 + Math.random() * 58;
            } else {
                // Deep-space star backdrop behind the Room 4/5 floating hologram
                starPositions[i * 3] = 89 + Math.random() * 24;
                starPositions[i * 3 + 1] = 0.6 + Math.random() * 24;
                starPositions[i * 3 + 2] = -62 + Math.random() * 48;
            }
        }
        const starGeo = new THREE.BufferGeometry();
        starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
        const starField = new THREE.Points(
            starGeo,
            new THREE.PointsMaterial({ color: 0xeaf4ff, size: 0.18, transparent: true, opacity: 0.9 })
        );
        scene.add(starField);

        // ========================================================================
        // ROOM 1: "CHAPTER 01 — THE AGE OF GRAVITY" (x: -10..10, z: -14..8)
        // ========================================================================
        const parquetMaps = createParquetFloorMaps();
        const flutedWoodTex = createFlutedWoodWallTexture();
        const chapter1IntroTex = createChapter1IntroTexture(ssgmceLogoImg);

        const r1WallMat = new THREE.MeshStandardMaterial({
            map: flutedWoodTex,
            roughness: 0.62,
            metalness: 0.08,
        });

        // Luxury Diagonal Herringbone Wood Parquet Floor with Luminous Golden Grid & Nodes
        const r1Floor = new THREE.Mesh(
            new THREE.PlaneGeometry(20, 22),
            new THREE.MeshStandardMaterial({
                map: parquetMaps.map,
                bumpMap: parquetMaps.bumpMap,
                bumpScale: 0.018,
                emissive: new THREE.Color(0xffb547),
                emissiveMap: parquetMaps.emissiveMap,
                emissiveIntensity: 0.68,
                roughness: 0.34,
                metalness: 0.12,
            })
        );
        r1Floor.rotation.x = -Math.PI / 2;
        r1Floor.position.set(0, 0, -3);
        scene.add(r1Floor);

        // Pure Jet-Black Ceiling (unlit so overhead lights never cast brownish glare spots)
        const r1Ceil = new THREE.Mesh(
            new THREE.PlaneGeometry(20, 22),
            new THREE.MeshBasicMaterial({ color: 0x000000 })
        );
        r1Ceil.rotation.x = Math.PI / 2;
        r1Ceil.position.set(0, 4.8, -3);
        scene.add(r1Ceil);

        // Room 1 Perimeter Wood Walls
        const r1LeftWall = new THREE.Mesh(new THREE.PlaneGeometry(22, 4.8), r1WallMat);
        r1LeftWall.rotation.y = Math.PI / 2;
        r1LeftWall.position.set(-10, 2.4, -3);
        scene.add(r1LeftWall);

        const r1FrontWall = new THREE.Mesh(new THREE.PlaneGeometry(20, 4.8), r1WallMat);
        r1FrontWall.rotation.y = Math.PI;
        r1FrontWall.position.set(0, 2.4, 8);
        scene.add(r1FrontWall);

        // Right wall of Room 1 split around Portal 1 opening (z = -10.5, width 4.0m)
        const r1RightFront = new THREE.Mesh(new THREE.PlaneGeometry(16.5, 4.8), r1WallMat);
        r1RightFront.rotation.y = -Math.PI / 2;
        r1RightFront.position.set(10, 2.4, -0.25);
        scene.add(r1RightFront);

        const r1RightBack = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 4.8), r1WallMat);
        r1RightBack.rotation.y = -Math.PI / 2;
        r1RightBack.position.set(10, 2.4, -13.25);
        scene.add(r1RightBack);

        // Back-Right Wood Section (behind the two rotating gears)
        const r1BackRightWood = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 4.8), r1WallMat);
        r1BackRightWood.position.set(7.1, 2.4, -14);
        scene.add(r1BackRightWood);

        // ENTRY PARTITION WALL: "CHAPTER 1 / BORN AT IIT KANPUR" (00:00 - 00:09)
        const partitionW = 8.4;
        const partitionWall = new THREE.Mesh(
            new THREE.BoxGeometry(partitionW, 4.8, 0.35),
            [
                r1WallMat,
                r1WallMat,
                r1WallMat,
                r1WallMat,
                new THREE.MeshStandardMaterial({ map: chapter1IntroTex, roughness: 0.55 }),
                r1WallMat,
            ]
        );
        partitionWall.position.set(5.8, 2.4, 1.8);
        scene.add(partitionWall);

        // Warm Golden Accent Vertical Column on Partition Edge (00:07 - 00:09)
        const goldMat = new THREE.MeshStandardMaterial({
            color: 0xd69a4c,
            metalness: 0.78,
            roughness: 0.28,
            emissive: 0x452408,
            emissiveIntensity: 0.25,
        });
        const partitionPillar = new THREE.Mesh(new THREE.BoxGeometry(0.18, 4.8, 0.42), goldMat);
        partitionPillar.position.set(1.58, 2.4, 1.8);
        scene.add(partitionPillar);

        // LEFT WALL MURAL: "THE ORIGIN / EVERY REVOLUTION HAS AN ORIGIN" (00:10 - 00:17)
        const originMuralTex = createMuralTexture({
            imageSrc: muralOriginImg,
            eyebrow: "THE ORIGIN",
            eyebrowColor: "#e69a46",
            titleLines: ["EVERY REVOLUTION", "HAS AN ORIGIN"],
            subtitle: [
                "A tree, a man beneath it, and one apple overhead.",
                "Techkriti begins where that question does.",
            ],
            layout: "right-mid",
            scrimSide: "right",
        });

        const originW = 10.2;
        const originH = 3.78;
        const originCenterZ = -6.8;
        const originCenterY = 2.19;

        const originMuralMesh = new THREE.Mesh(
            new THREE.PlaneGeometry(originW, originH),
            new THREE.MeshBasicMaterial({ map: originMuralTex })
        );
        originMuralMesh.rotation.y = Math.PI / 2;
        originMuralMesh.position.set(-9.955, originCenterY, originCenterZ);
        scene.add(originMuralMesh);

        // Sculpted 3-Tier Architectural Brown Wood Museum Frame & Wainscoting Millwork (No Gold)
        const walnutMaps = createWalnutFrameMaps("walnut");
        const chestnutMaps = createWalnutFrameMaps("chestnut");
        const espressoMaps = createWalnutFrameMaps("espresso");
        const wainscotingTex = createWoodWainscotingHeaderTexture();

        const makeWoodMat = (maps, vertical, { roughness, metalness, bumpScale, emissiveHex, emissiveIntensity }) =>
            new THREE.MeshStandardMaterial({
                map: vertical ? maps.mapV : maps.mapH,
                bumpMap: vertical ? maps.bumpV : maps.bumpH,
                bumpScale,
                roughness,
                metalness,
                emissive: emissiveHex,
                emissiveIntensity,
            });

        const outerWalnutMatH = makeWoodMat(walnutMaps, false, {
            roughness: 0.38,
            metalness: 0.06,
            bumpScale: 0.012,
            emissiveHex: 0x1c0d05,
            emissiveIntensity: 0.24,
        });
        const outerWalnutMatV = makeWoodMat(walnutMaps, true, {
            roughness: 0.38,
            metalness: 0.06,
            bumpScale: 0.012,
            emissiveHex: 0x1c0d05,
            emissiveIntensity: 0.24,
        });

        const midChestnutMatH = makeWoodMat(chestnutMaps, false, {
            roughness: 0.34,
            metalness: 0.06,
            bumpScale: 0.009,
            emissiveHex: 0x261307,
            emissiveIntensity: 0.26,
        });
        const midChestnutMatV = makeWoodMat(chestnutMaps, true, {
            roughness: 0.34,
            metalness: 0.06,
            bumpScale: 0.009,
            emissiveHex: 0x261307,
            emissiveIntensity: 0.26,
        });

        const innerEspressoMatH = makeWoodMat(espressoMaps, false, {
            roughness: 0.52,
            metalness: 0.04,
            bumpScale: 0.006,
            emissiveHex: 0x0f0703,
            emissiveIntensity: 0.16,
        });
        const innerEspressoMatV = makeWoodMat(espressoMaps, true, {
            roughness: 0.52,
            metalness: 0.04,
            bumpScale: 0.006,
            emissiveHex: 0x0f0703,
            emissiveIntensity: 0.16,
        });

        const originFrameGroup = new THREE.Group();
        originFrameGroup.position.set(-9.995, originCenterY, originCenterZ);
        originFrameGroup.rotation.y = Math.PI / 2;

        const halfW = originW / 2;
        const halfH = originH / 2;

        // Subtle dark espresso architectural backing shadow reveal behind outer frame
        const frameShadowBack = new THREE.Mesh(
            new THREE.BoxGeometry(originW + 0.39, originH + 0.39, 0.018),
            new THREE.MeshStandardMaterial({ color: 0x140a04, roughness: 0.85, metalness: 0.02 })
        );
        frameShadowBack.position.set(0, 0, 0.009);
        originFrameGroup.add(frameShadowBack);

        // Tier 1: Bold Outer Sculpted Walnut Molding (45° mitered beveled carpentry)
        originFrameGroup.add(
            createMiteredWoodFrameTier({
                innerHalfW: halfW + 0.079,
                innerHalfH: halfH + 0.079,
                outerHalfW: halfW + 0.165,
                outerHalfH: halfH + 0.165,
                depth: 0.118,
                bevelThickness: 0.022,
                bevelSize: 0.015,
                bevelSegments: 3,
                matH: outerWalnutMatH,
                matV: outerWalnutMatV,
            })
        );

        // Tier 2: Stepped Warm Chestnut Inner Molding Trim (subtle layered brown contrast)
        originFrameGroup.add(
            createMiteredWoodFrameTier({
                innerHalfW: halfW + 0.03,
                innerHalfH: halfH + 0.03,
                outerHalfW: halfW + 0.064,
                outerHalfH: halfH + 0.064,
                depth: 0.092,
                bevelThickness: 0.014,
                bevelSize: 0.008,
                bevelSegments: 2,
                matH: midChestnutMatH,
                matV: midChestnutMatV,
            })
        );

        // Tier 3: Recessed Deep-Espresso Shadow Rabbet Liner hugging the artwork edges cleanly
        originFrameGroup.add(
            createMiteredWoodFrameTier({
                innerHalfW: halfW - 0.003,
                innerHalfH: halfH - 0.003,
                outerHalfW: halfW + 0.025,
                outerHalfH: halfH + 0.025,
                depth: 0.068,
                bevelThickness: 0.008,
                bevelSize: 0.005,
                bevelSegments: 2,
                matH: innerEspressoMatH,
                matV: innerEspressoMatV,
            })
        );

        scene.add(originFrameGroup);

        // Architectural Left-Wall Paneled Wood Wainscoting Header & Dark Walnut Baseboard
        const wainscotingFriezeMat = new THREE.MeshStandardMaterial({
            map: wainscotingTex,
            roughness: 0.44,
            metalness: 0.05,
            emissive: 0x221206,
            emissiveIntensity: 0.24,
        });
        const r1LeftFrieze = new THREE.Mesh(
            new THREE.BoxGeometry(0.05, 0.5, 21.92),
            wainscotingFriezeMat
        );
        r1LeftFrieze.position.set(-9.975, 4.55, -2.97);
        scene.add(r1LeftFrieze);

        // Sculpted walnut cornice divider rail sitting cleanly between frieze and frame top
        const r1LeftCorniceDivider = new THREE.Mesh(
            new THREE.BoxGeometry(0.095, 0.046, 21.92),
            outerWalnutMatH
        );
        r1LeftCorniceDivider.position.set(-9.952, 4.285, -2.97);
        scene.add(r1LeftCorniceDivider);

        // Subtle dark walnut ceiling crown trim
        const r1LeftCeilingCrown = new THREE.Mesh(
            new THREE.BoxGeometry(0.088, 0.048, 21.92),
            innerEspressoMatH
        );
        r1LeftCeilingCrown.position.set(-9.956, 4.776, -2.97);
        scene.add(r1LeftCeilingCrown);

        // Grounded dark walnut baseboard & stepped plinth cap along bottom of Left Wall
        const r1LeftBaseboard = new THREE.Mesh(
            new THREE.BoxGeometry(0.085, 0.1, 21.92),
            innerEspressoMatH
        );
        r1LeftBaseboard.position.set(-9.958, 0.05, -2.97);
        scene.add(r1LeftBaseboard);

        const r1LeftBaseCap = new THREE.Mesh(
            new THREE.BoxGeometry(0.105, 0.024, 21.92),
            outerWalnutMatH
        );
        r1LeftBaseCap.position.set(-9.948, 0.108, -2.97);
        scene.add(r1LeftBaseCap);

        // Dedicated warm museum gallery wall-wash lights grazing the walnut frame & paneled wood frieze
        const originWallWash1 = new THREE.PointLight(0xffd29c, 13, 12, 1.45);
        originWallWash1.position.set(-7.3, 4.35, -9.6);
        scene.add(originWallWash1);

        const originWallWash2 = new THREE.PointLight(0xffd29c, 13, 12, 1.45);
        originWallWash2.position.set(-7.3, 4.35, -4.0);
        scene.add(originWallWash2);

        // BACK WALL MURAL: "CHAPTER 01 / THE AGE OF GRAVITY" (00:10, 00:17 - 00:18)
        const gravityMuralTex = createMuralTexture({
            imageSrc: muralGravityImg,
            eyebrow: "CHAPTER 01",
            eyebrowColor: "#ef9438",
            titleLines: ["THE AGE OF GRAVITY"],
            subtitle: "It began with a falling apple — every revolution starts with a question",
            subtitleStyle: "mono",
            layout: "bottom-left",
            scrimSide: "bottom",
        });

        const gravityMural = new THREE.Mesh(
            new THREE.PlaneGeometry(14.2, 4.8),
            new THREE.MeshBasicMaterial({ map: gravityMuralTex })
        );
        gravityMural.position.set(-2.9, 2.4, -13.94);
        scene.add(gravityMural);

        // TWO INTERLOCKING 3D ROTATING BRASS GEARS on Room 1 Back-Right Wood Wall (00:18 - 00:19)
        const brassGearMat = new THREE.MeshStandardMaterial({
            color: 0xc28a46,
            metalness: 0.72,
            roughness: 0.32,
            emissive: 0x3b2006,
            emissiveIntensity: 0.2,
        });
        const bigGear = createGearMesh(1.12, 16, 0.14, brassGearMat);
        bigGear.position.set(6.2, 3.25, -13.76);
        scene.add(bigGear);

        const smallGear = createGearMesh(0.76, 11, 0.14, brassGearMat);
        smallGear.position.set(7.72, 2.08, -13.76);
        scene.add(smallGear);

        // Room 1 Warm Museum Lights
        const r1Light1 = new THREE.PointLight(0xffcb8c, 2.4, 22);
        r1Light1.position.set(4.5, 4.2, 5.2);
        scene.add(r1Light1);

        const r1Light2 = new THREE.PointLight(0xffbe76, 2.6, 24);
        r1Light2.position.set(-3.5, 4.1, -6.5);
        scene.add(r1Light2);

        const r1Light3 = new THREE.PointLight(0xffaa55, 2.2, 18);
        r1Light3.position.set(6.5, 3.8, -10.5);
        scene.add(r1Light3);

        // ========================================================================
        // PORTAL 1: TWISTED HELICAL WOODEN VORTEX TUNNEL (x: 10.0 -> 20.4, z: -10.5)
        // ========================================================================
        const portal1 = buildTwistedSpiralPortal({
            startX: 10.0,
            endX: 20.4,
            centerY: 2.2,
            centerZ: -10.5,
            ringCount: 16,
            outerSize: 6.4,
            innerSize: 3.85,
            twistPerRing: 0.135,
            baseHex: 0xb69370,
            darkHex: 0x7d5d3f,
            edgeHex: 0x452f1b,
        });
        scene.add(portal1);

        const portal1Light = new THREE.PointLight(0xffb870, 2.2, 16);
        portal1Light.position.set(15.2, 2.8, -10.5);
        scene.add(portal1Light);

        // ========================================================================
        // ROOM 2: LUXURY ARCHITECTURAL GALLERY — "CHAPTER 02 — THE AGE OF IDEAS"
        // x: 20.4..52.0, z: -16.0..-5.0
        // Wall 1 (Left, 5 Events): SRIJAN, ANKUR, UDBHAV, VAYU-VEGA, PITCHING
        // Wall 2 (Right, 4 Workshops): AI_ML, SOLIDWORKS, AUTOCAD, FULLSTACK
        // ========================================================================
        const obsidianMarbleTex = createObsidianMarbleFloorTexture();
        const r2GalleryWallTex = createRoom2GalleryWallTexture();
        const bulbGlowTex = createBulbGlowTexture();
        const warmBeamTex = createWarmSpotlightBeamTexture();
        const warmPoolTex = createWarmWallPoolTexture();
        const chapter2IntroTex = createChapter2IntroTexture(navonmeshLogoImg);

        const r2WallMat = new THREE.MeshStandardMaterial({
            map: r2GalleryWallTex,
            roughness: 0.78,
            metalness: 0.08,
        });

        const r2EndWallMat = new THREE.MeshStandardMaterial({
            color: 0x0a0909,
            roughness: 0.82,
            metalness: 0.08,
        });

        // Mirror-Polished Obsidian Marble Reflective Floor:
        // Real-time planar Reflector beneath a dark veined marble translucent glaze so
        // frames, golden LED baseboard cove strips, spotlights, and the far mural shimmer cleanly!
        const r2Reflector = new Reflector(new THREE.PlaneGeometry(31.6, 11.0), {
            clipBias: 0.003,
            textureWidth: Math.min(1024, Math.max(512, Math.floor(window.innerWidth * window.devicePixelRatio * 0.5))),
            textureHeight: Math.min(1024, Math.max(512, Math.floor(window.innerHeight * window.devicePixelRatio * 0.5))),
            color: 0x6a645d,
        });
        r2Reflector.rotation.x = -Math.PI / 2;
        r2Reflector.position.set(36.2, 0.0, -10.5);
        scene.add(r2Reflector);

        // Unlit veined obsidian marble overlay above the real-time Reflector
        // (MeshBasicMaterial prevents artificial PointLight specular glare streaks down the center of the floor!)
        const r2MarbleGlaze = new THREE.Mesh(
            new THREE.PlaneGeometry(31.6, 11.0),
            new THREE.MeshBasicMaterial({
                map: obsidianMarbleTex,
                transparent: true,
                opacity: 0.56,
                depthWrite: false,
            })
        );
        r2MarbleGlaze.rotation.x = -Math.PI / 2;
        r2MarbleGlaze.position.set(36.2, 0.008, -10.5);
        scene.add(r2MarbleGlaze);

        // Pure Jet-Black Ceiling (unlit so overhead lights never cast glare spots)
        const r2Ceil = new THREE.Mesh(
            new THREE.PlaneGeometry(31.6, 11.0),
            new THREE.MeshBasicMaterial({ color: 0x000000 })
        );
        r2Ceil.rotation.x = Math.PI / 2;
        r2Ceil.position.set(36.2, 4.8, -10.5);
        scene.add(r2Ceil);

        // Left Wall (Wall 1 — Events, z = -16.0), stopping at x = 47.0 for Portal 2 Colonnade (x: 47..51)
        const r2LeftWall = new THREE.Mesh(new THREE.PlaneGeometry(26.6, 4.8), r2WallMat);
        r2LeftWall.position.set(33.7, 2.4, -16.0);
        scene.add(r2LeftWall);

        const r2LeftEndWall = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 4.8), r2EndWallMat);
        r2LeftEndWall.position.set(51.5, 2.4, -16.0);
        scene.add(r2LeftEndWall);

        // Right Wall (Wall 2 — Intro + Workshops, z = -5.0)
        const r2RightWall = new THREE.Mesh(new THREE.PlaneGeometry(31.6, 4.8), r2WallMat);
        r2RightWall.rotation.y = Math.PI;
        r2RightWall.position.set(36.2, 2.4, -5.0);
        scene.add(r2RightWall);

        // Room 2 Entry Back Wall (around Portal 1 opening)
        const r2BackLeft = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 4.8), r2EndWallMat);
        r2BackLeft.rotation.y = Math.PI / 2;
        r2BackLeft.position.set(20.4, 2.4, -14.2);
        scene.add(r2BackLeft);

        const r2BackRight = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 4.8), r2EndWallMat);
        r2BackRight.rotation.y = Math.PI / 2;
        r2BackRight.position.set(20.4, 2.4, -6.8);
        scene.add(r2BackRight);

        // CHAPTER 2 INTRO WALL: Seamless Matte-Black "CHAPTER 2 / ASIA'S LARGEST STAGE"
        const ch2IntroMesh = new THREE.Mesh(
            new THREE.PlaneGeometry(8.4, 4.6),
            new THREE.MeshBasicMaterial({ map: chapter2IntroTex })
        );
        ch2IntroMesh.rotation.y = Math.PI;
        ch2IntroMesh.position.set(24.9, 2.38, -5.04);
        scene.add(ch2IntroMesh);

        // CONTINUOUS LUMINOUS WARM-GOLD BASEBOARD LED COVE STRIPS (Wall-Floor Junction)
        const coveSkirtMat = new THREE.MeshStandardMaterial({
            color: 0x0d0c0c,
            roughness: 0.6,
            metalness: 0.35,
        });
        const coveLedCoreMat = new THREE.MeshBasicMaterial({ color: 0xffebc2 });
        const coveFloorSpillMat = new THREE.MeshBasicMaterial({
            color: 0xe8953a,
            transparent: true,
            opacity: 0.24,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
        });
        const coveWallGrazeMat = new THREE.MeshBasicMaterial({
            color: 0xd9802c,
            transparent: true,
            opacity: 0.16,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
        });

        const addBaseboardCove = (x0, x1, zPos, zDir) => {
            const len = x1 - x0;
            const midX = (x0 + x1) / 2;

            // Slim dark recessed architectural skirting reveal above LED channel
            const skirt = new THREE.Mesh(new THREE.BoxGeometry(len, 0.08, 0.045), coveSkirtMat);
            skirt.position.set(midX, 0.09, zPos + zDir * 0.02);
            scene.add(skirt);

            // Continuous razor-crisp glowing warm-gold LED filament line
            const ledCore = new THREE.Mesh(new THREE.BoxGeometry(len, 0.026, 0.03), coveLedCoreMat);
            ledCore.position.set(midX, 0.036, zPos + zDir * 0.032);
            scene.add(ledCore);

            // Soft warm golden light wash spilling onto the obsidian marble floor
            const floorSpill = new THREE.Mesh(new THREE.PlaneGeometry(len, 0.44), coveFloorSpillMat);
            floorSpill.rotation.x = -Math.PI / 2;
            floorSpill.position.set(midX, 0.015, zPos + zDir * 0.24);
            scene.add(floorSpill);

            // Soft warm upward graze along the lower matte-black wall
            const wallGraze = new THREE.Mesh(new THREE.PlaneGeometry(len, 0.32), coveWallGrazeMat);
            if (zDir < 0) wallGraze.rotation.y = Math.PI;
            wallGraze.position.set(midX, 0.18, zPos + zDir * 0.025);
            scene.add(wallGraze);
        };

        // Wall 1 (Left Wall) LED baseboard up to Colonnade entrance
        addBaseboardCove(20.45, 46.95, -16.0, 1);
        // Wall 2 (Right Wall) LED baseboard spanning the full gallery length
        addBaseboardCove(20.45, 51.9, -5.0, -1);

        // SLEEK MATTE-BLACK CEILING TRACK LIGHTING RAILS ALONG BOTH WALLS + CENTERLINE PIN-SPOTS
        const trackRailMat = new THREE.MeshStandardMaterial({
            color: 0x0f0f10,
            roughness: 0.36,
            metalness: 0.78,
        });
        const leftTrackRail = new THREE.Mesh(new THREE.BoxGeometry(26.2, 0.055, 0.07), trackRailMat);
        leftTrackRail.position.set(33.7, 4.73, -15.36);
        scene.add(leftTrackRail);

        const rightTrackRail = new THREE.Mesh(new THREE.BoxGeometry(31.0, 0.055, 0.07), trackRailMat);
        rightTrackRail.position.set(36.2, 4.73, -5.64);
        scene.add(rightTrackRail);

        // 2 Dedicated Track Accent Heads illuminating the "CHAPTER 2 / ASIA'S LARGEST STAGE" intro wall
        [22.6, 26.8].forEach((tx) => {
            const headGroup = new THREE.Group();
            headGroup.position.set(tx, 0, -5.08);
            headGroup.rotation.y = Math.PI;
            const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.14, 10), trackRailMat);
            stem.position.set(0, 4.66, 0.56);
            headGroup.add(stem);
            const can = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.088, 0.24, 16), trackRailMat);
            can.position.set(0, 4.55, 0.56);
            can.rotation.x = 0.42;
            headGroup.add(can);
            const lens = new THREE.Mesh(
                new THREE.CircleGeometry(0.068, 16),
                new THREE.MeshBasicMaterial({ color: 0xffd79e })
            );
            lens.position.set(0, 4.44, 0.51);
            lens.rotation.x = Math.PI / 2 + 0.42;
            headGroup.add(lens);
            scene.add(headGroup);
        });

        // 7 Warm Recessed Centerline Ceiling Pin-Spot Downlights (exact luxury gallery signature!)
        // Grouped so they remain visible on the jet-black ceiling without casting centerline dots on the floor
        const r2PinSpotsGroup = new THREE.Group();
        const pinBezelMat = new THREE.MeshStandardMaterial({
            color: 0x161618,
            roughness: 0.4,
            metalness: 0.7,
        });
        const pinCoreMat = new THREE.MeshBasicMaterial({ color: 0xffe6ba });
        const pinHaloMat = new THREE.MeshBasicMaterial({
            map: bulbGlowTex,
            transparent: true,
            opacity: 0.48,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide,
        });
        [24, 28, 32, 36, 40, 44, 48].forEach((px) => {
            const bezelRing = new THREE.Mesh(new THREE.RingGeometry(0.052, 0.082, 18), pinBezelMat);
            bezelRing.rotation.x = Math.PI / 2;
            bezelRing.position.set(px, 4.785, -10.5);
            r2PinSpotsGroup.add(bezelRing);

            const core = new THREE.Mesh(new THREE.CircleGeometry(0.052, 16), pinCoreMat);
            core.rotation.x = Math.PI / 2;
            core.position.set(px, 4.78, -10.5);
            r2PinSpotsGroup.add(core);

            const halo = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.46), pinHaloMat);
            halo.rotation.x = Math.PI / 2;
            halo.position.set(px, 4.765, -10.5);
            r2PinSpotsGroup.add(halo);
        });
        scene.add(r2PinSpotsGroup);

        // Exclude centerline ceiling pin-spots from the floor mirror reflection pass
        // while keeping posters, golden baseboard cove strips, and far mural reflections crisp!
        const origReflectorBeforeRender = r2Reflector.onBeforeRender;
        r2Reflector.onBeforeRender = function (...args) {
            r2PinSpotsGroup.visible = false;
            origReflectorBeforeRender.apply(this, args);
            r2PinSpotsGroup.visible = true;
        };

        // WALL 1 (LEFT WALL) — 5 FLAGSHIP EVENTS
        const wall1Events = [
            { title: "SRIJAN", subtitle: "(24 HR HACKATHON)", tex: loadSRGB(eventSrijanImg), x: 26.0 },
            { title: "ANKUR", subtitle: "(PROJECT COMPETITION)", tex: loadSRGB(eventAnkurImg), x: 30.6 },
            { title: "UDBHAV", subtitle: "(STUDENT CONFERENCE)", tex: loadSRGB(eventUdbhavImg), x: 35.2 },
            { title: "VAYUVEGA", subtitle: "(DRONE COMPETITION)", tex: loadSRGB(eventVayuvegaImg), x: 39.8 },
            {
                title: "PITCHING",
                subtitle: "(ONLY FOR SSGMCE STUDENTS)",
                tex: loadSRGB(eventPitchingImg),
                x: 44.4,
            },
        ];

        // WALL 2 (RIGHT WALL) — 4 HANDS-ON WORKSHOPS
        const wall2Workshops = [
            { title: "AI_ML", subtitle: "WORKSHOP", tex: loadSRGB(workshopAimlImg), x: 46.6 },
            { title: "SOLIDWORKS", subtitle: "WORKSHOP", tex: loadSRGB(workshopSolidworksImg), x: 42.0 },
            { title: "AUTOCAD", subtitle: "WORKSHOP", tex: loadSRGB(workshopAutocadImg), x: 37.4 },
            { title: "FULLSTACK DEVELOPMENT", subtitle: "WORKSHOP", tex: loadSRGB(workshopFullstackImg), x: 32.8 },
        ];

        const summitDisplays = [];
        wall1Events.forEach((ev) => {
            const disp = createSummitDisplay({
                title: ev.title,
                subtitle: ev.subtitle,
                texture: ev.tex,
                x: ev.x,
                z: -15.94,
                facingZ: 1,
                beamTex: warmBeamTex,
                poolTex: warmPoolTex,
            });
            scene.add(disp.group);
            summitDisplays.push(disp);
        });

        wall2Workshops.forEach((ws) => {
            const disp = createSummitDisplay({
                title: ws.title,
                subtitle: ws.subtitle,
                texture: ws.tex,
                x: ws.x,
                z: -5.06,
                facingZ: -1,
                beamTex: warmBeamTex,
                poolTex: warmPoolTex,
            });
            scene.add(disp.group);
            summitDisplays.push(disp);
        });
        stateRef.current.summitDisplays = summitDisplays;

        // SINGLE DYNAMIC WARM MUSEUM SPOTLIGHT — Illuminates ONLY the 1 currently focused exhibit!
        const focusSpotLight = new THREE.SpotLight(0xffc87a, 0, 14, Math.PI * 0.25, 0.85, 1.2);
        const focusSpotTarget = new THREE.Object3D();
        scene.add(focusSpotLight);
        scene.add(focusSpotTarget);
        focusSpotLight.target = focusSpotTarget;

        // FAR CENTER WALL MURAL: "CHAPTER 02 / THE AGE OF IDEAS" (00:38 - 00:43)
        const ideasMuralTex = createMuralTexture({
            imageSrc: muralIdeasImg,
            eyebrow: "CHAPTER 02",
            eyebrowColor: "#ff8c38",
            titleLines: ["THE AGE OF IDEAS"],
            subtitle: "Five flagship events and four hands-on workshops — where ideas come alive",
            subtitleStyle: "mono",
            layout: "bottom-left",
            scrimSide: "bottom",
        });

        const ideasMural = new THREE.Mesh(
            new THREE.PlaneGeometry(11.0, 4.8),
            new THREE.MeshBasicMaterial({ map: ideasMuralTex })
        );
        ideasMural.rotation.y = -Math.PI / 2;
        ideasMural.position.set(51.94, 2.4, -10.5);
        scene.add(ideasMural);

        // Subtle Warm Gallery Ambient Lights along Room 2 (keeps obsidian walls moody so focused spotlight shines)
        [26, 35, 44].forEach((lx) => {
            const pl = new THREE.PointLight(0xffae5c, 1.8, 18, 1.5);
            pl.position.set(lx, 3.8, -10.5);
            scene.add(pl);
        });

        // ========================================================================
        // PORTAL 2: LUXURY BACKLIT CHARCOAL ARCHES, HACKATHON LIGHTBOXES,
        // UP/DOWN SCONCES, POLISHED CREAM MARBLE FLOOR, ILLUMINATED STAIRS & CRIMSON CARPET
        // Entrance from Room 2 -> Room 3 (x: 47.0..51.0, center x = 49.0, z: -16.0 -> -31.0)
        // ========================================================================
        const stoneFloorTex = createStoneFloorTexture();
        const travertineTex = createTravertineWallTexture();
        const creamMarbleTex = createCreamMarbleFloorTexture();
        const crimsonCarpetTex = createLuxuryCrimsonCarpetTexture();
        const taupeVaultTex = createTaupePlasterVaultTexture();
        const sconceGlowTex = createSconceUpDownGlowTexture();
        const portalHackathonTex = createPortalHackathonPanelTexture(portalHackathonPhotoImg);

        // Room 3 travertine material (preserved for Room 3)
        const travertineMat = new THREE.MeshStandardMaterial({
            map: travertineTex,
            roughness: 0.72,
            metalness: 0.04,
        });

        // Portal 2 Luxury Architectural Materials
        const p2CharcoalMat = new THREE.MeshStandardMaterial({
            color: 0x1c1a18,
            roughness: 0.74,
            metalness: 0.14,
        });
        const p2TaupeVaultMat = new THREE.MeshStandardMaterial({
            map: taupeVaultTex,
            roughness: 0.68,
            metalness: 0.05,
            side: THREE.DoubleSide,
        });
        const p2LedCoreMat = new THREE.MeshBasicMaterial({ color: 0xfff1c8 });
        const p2LedHaloMat = new THREE.MeshBasicMaterial({
            color: 0xffa438,
            transparent: true,
            opacity: 0.25,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
        });

        // 1. Mirror-Polished Cream/Champagne Marble Floor (Real-time Reflector + Unlit Marble Glaze)
        const portal2Reflector = new Reflector(new THREE.PlaneGeometry(4.4, 15.2), {
            clipBias: 0.003,
            textureWidth: Math.min(1024, Math.max(512, Math.floor(window.innerWidth * window.devicePixelRatio * 0.5))),
            textureHeight: Math.min(1024, Math.max(512, Math.floor(window.innerHeight * window.devicePixelRatio * 0.5))),
            color: 0xbba892,
        });
        portal2Reflector.rotation.x = -Math.PI / 2;
        portal2Reflector.position.set(49.0, 0.0, -23.5);
        scene.add(portal2Reflector);

        const p2MarbleGlaze = new THREE.Mesh(
            new THREE.PlaneGeometry(4.4, 15.2),
            new THREE.MeshBasicMaterial({
                map: creamMarbleTex,
                transparent: true,
                opacity: 0.58,
                depthWrite: false,
            })
        );
        p2MarbleGlaze.rotation.x = -Math.PI / 2;
        p2MarbleGlaze.position.set(49.0, 0.006, -23.5);
        scene.add(p2MarbleGlaze);

        // 2. Smooth Curved Warm-Taupe Barrel Vault Shell & Recessed Plaster Sidewalls
        const p2LeftWall = new THREE.Mesh(new THREE.PlaneGeometry(15.2, 2.8), p2TaupeVaultMat);
        p2LeftWall.rotation.y = Math.PI / 2;
        p2LeftWall.position.set(46.88, 1.4, -23.5);
        scene.add(p2LeftWall);

        const p2RightWall = new THREE.Mesh(new THREE.PlaneGeometry(15.2, 2.8), p2TaupeVaultMat);
        p2RightWall.rotation.y = -Math.PI / 2;
        p2RightWall.position.set(51.12, 1.4, -23.5);
        scene.add(p2RightWall);

        // True Semicircular Arched Barrel Vault curving overhead from x=46.88 over y=4.74 apex to x=51.12
        const p2BarrelVault = new THREE.Mesh(
            new THREE.CylinderGeometry(2.12, 2.12, 15.2, 44, 1, true, Math.PI / 2, Math.PI),
            p2TaupeVaultMat
        );
        p2BarrelVault.rotation.x = Math.PI / 2;
        p2BarrelVault.position.set(49.0, 2.62, -23.5);
        scene.add(p2BarrelVault);

        // Light-tight matte cap above the barrel vault
        const p2TopCap = new THREE.Mesh(
            new THREE.PlaneGeometry(4.4, 15.2),
            new THREE.MeshBasicMaterial({ color: 0x090808 })
        );
        p2TopCap.rotation.x = Math.PI / 2;
        p2TopCap.position.set(49.0, 4.86, -23.5);
        scene.add(p2TopCap);

        // 3. 6 Sculptural Matte-Charcoal Backlit Arch Ribs with Continuous Golden LED Cove Lighting
        const p2ArchZ = [-16.25, -19.05, -21.85, -24.65, -27.45, -30.25];
        p2ArchZ.forEach((az) => {
            const arch = createLuxuryLedArchMesh({
                outerW: 4.36,
                outerH: 4.88,
                innerW: 3.24,
                springY: 2.62,
                depth: 0.34,
                archMat: p2CharcoalMat,
                ledCoreMat: p2LedCoreMat,
                ledHaloMat: p2LedHaloMat,
            });
            arch.position.set(49.0, 0, az);
            scene.add(arch);
        });

        // 4. 5 Recessed Warm Ceiling Pin-Spot Downlights centered along the curved barrel vault apex
        const p2CeilingPinsGroup = new THREE.Group();
        const p2PinHaloMat = new THREE.MeshBasicMaterial({
            map: bulbGlowTex,
            transparent: true,
            opacity: 0.54,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide,
        });
        [-17.65, -20.45, -23.25, -26.05, -28.85].forEach((pz) => {
            const ring = new THREE.Mesh(new THREE.RingGeometry(0.048, 0.078, 18), pinBezelMat);
            ring.rotation.x = Math.PI / 2;
            ring.position.set(49.0, 4.725, pz);
            p2CeilingPinsGroup.add(ring);

            const disc = new THREE.Mesh(new THREE.CircleGeometry(0.048, 16), p2LedCoreMat);
            disc.rotation.x = Math.PI / 2;
            disc.position.set(49.0, 4.72, pz);
            p2CeilingPinsGroup.add(disc);

            const glow = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.56), p2PinHaloMat);
            glow.rotation.x = Math.PI / 2;
            glow.position.set(49.0, 4.70, pz);
            p2CeilingPinsGroup.add(glow);
        });
        scene.add(p2CeilingPinsGroup);

        // Exclude ceiling pin-spots from Portal 2 floor mirror pass so marble reflections stay clean
        const origP2ReflectorBeforeRender = portal2Reflector.onBeforeRender;
        portal2Reflector.onBeforeRender = function (...args) {
            p2CeilingPinsGroup.visible = false;
            origP2ReflectorBeforeRender.apply(this, args);
            p2CeilingPinsGroup.visible = true;
        };

        // 5. Continuous Glowing Warm-Gold Sidewall Baseboard LED Cove Strips
        const p2BaseGlowMat = new THREE.MeshBasicMaterial({
            color: 0xffaa3a,
            transparent: true,
            opacity: 0.24,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
        });
        [-1, 1].forEach((side) => {
            const wallX = side < 0 ? 46.92 : 51.08;
            const inDir = -side; // +1 for left wall, -1 for right wall
            const baseLen = 9.15; // z = -16.0 to -25.15 (up to grand staircase)
            const baseMidZ = -20.57;

            const ledLine = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.028, baseLen), p2LedCoreMat);
            ledLine.position.set(wallX + inDir * 0.02, 0.03, baseMidZ);
            scene.add(ledLine);

            const floorSpill = new THREE.Mesh(new THREE.PlaneGeometry(0.42, baseLen), p2BaseGlowMat);
            floorSpill.rotation.x = -Math.PI / 2;
            floorSpill.position.set(wallX + inDir * 0.24, 0.014, baseMidZ);
            scene.add(floorSpill);
        });

        // 6. 3 Symmetrical Pairs (6 Total) of Backlit Tall Vertical "</> HACKATHON" Lightbox Panels
        // Mounted on matte-charcoal feature piers flush with the inner arch line with warm gold LED rims
        const p2LightboxMat = new THREE.MeshBasicMaterial({ map: portalHackathonTex });
        const p2PanelAuraMat = new THREE.MeshBasicMaterial({
            color: 0xffb347,
            transparent: true,
            opacity: 0.26,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
        });

        const addHackathonFeaturePier = (centerZ, side) => {
            // side = -1 (Left Wall facing +X), +1 (Right Wall facing -X)
            const inDir = -side;
            const pierGroup = new THREE.Group();
            const pierW = 1.38; // along Z
            const pierH = 3.1;
            const pierDepth = 0.44;
            const outerX = side < 0 ? 46.88 : 51.12;
            const innerFaceX = outerX + inDir * pierDepth; // 47.32 (left) / 50.68 (right)

            // Matte-charcoal architectural feature pier housing
            const pierMesh = new THREE.Mesh(
                new THREE.BoxGeometry(pierDepth, pierH, pierW),
                p2CharcoalMat
            );
            pierMesh.position.set(outerX + inDir * (pierDepth / 2), pierH / 2, centerZ);
            pierGroup.add(pierMesh);

            // Glowing golden vertical LED accent trim on both front & rear pier edges + bottom baseboard
            [-pierW / 2 - 0.008, pierW / 2 + 0.008].forEach((dz) => {
                const vLed = new THREE.Mesh(new THREE.BoxGeometry(0.024, pierH - 0.04, 0.022), p2LedCoreMat);
                vLed.position.set(innerFaceX - inDir * 0.02, pierH / 2, centerZ + dz);
                pierGroup.add(vLed);
            });
            const bLed = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.028, pierW + 0.02), p2LedCoreMat);
            bLed.position.set(innerFaceX + inDir * 0.012, 0.032, centerZ);
            pierGroup.add(bLed);

            // Tall backlit "</> HACKATHON / CODE • BUILD • INNOVATE" panel
            const panelW = 1.12;
            const panelH = 2.18;
            const panelY = 1.76;

            // Soft warm backlit aura right behind the display frame
            const aura = new THREE.Mesh(new THREE.PlaneGeometry(panelW + 0.22, panelH + 0.22), p2PanelAuraMat);
            aura.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
            aura.position.set(innerFaceX + inDir * 0.008, panelY, centerZ);
            pierGroup.add(aura);

            // Crisp thin glowing golden LED perimeter casing around the lightbox
            const rimBox = new THREE.Mesh(
                new THREE.BoxGeometry(0.045, panelH + 0.044, panelW + 0.044),
                p2LedCoreMat
            );
            rimBox.position.set(innerFaceX + inDir * 0.022, panelY, centerZ);
            pierGroup.add(rimBox);

            // Crisp glowing backlit HACKATHON acrylic face
            const faceMesh = new THREE.Mesh(new THREE.PlaneGeometry(panelW, panelH), p2LightboxMat);
            faceMesh.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
            faceMesh.position.set(innerFaceX + inDir * 0.048, panelY, centerZ);
            pierGroup.add(faceMesh);

            scene.add(pierGroup);
        };

        [-17.15, -19.95, -22.75].forEach((pz) => {
            addHackathonFeaturePier(pz, -1); // Left wall
            addHackathonFeaturePier(pz, 1);  // Right wall
        });

        // 7. Sleek Matte-Black Up/Down Cylindrical Architectural Wall Sconces in Recessed Taupe Bays
        const sconceBodyMat = new THREE.MeshStandardMaterial({
            color: 0x121213,
            roughness: 0.35,
            metalness: 0.78,
        });
        const sconceWashMat = new THREE.MeshBasicMaterial({
            map: sconceGlowTex,
            transparent: true,
            opacity: 0.86,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide,
        });

        const addUpDownSconce = (zPos, side, wallX) => {
            const inDir = -side;
            const sy = 2.08;

            // Flush feathered double-cone UP & DOWN warm golden light wash on wall
            const wash = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 2.35), sconceWashMat);
            wash.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
            wash.position.set(wallX + inDir * 0.015, sy, zPos);
            scene.add(wash);

            // Matte-black machined cylindrical sconce housing + wall mount arm
            const arm = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.08, 0.06), sconceBodyMat);
            arm.position.set(wallX + inDir * 0.045, sy, zPos);
            scene.add(arm);

            const body = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.32, 16), sconceBodyMat);
            body.position.set(wallX + inDir * 0.11, sy, zPos);
            scene.add(body);

            // Luminous warm top & bottom emitter lenses
            const topLens = new THREE.Mesh(new THREE.CircleGeometry(0.046, 14), p2LedCoreMat);
            topLens.rotation.x = -Math.PI / 2;
            topLens.position.set(wallX + inDir * 0.11, sy + 0.162, zPos);
            scene.add(topLens);

            const botLens = new THREE.Mesh(new THREE.CircleGeometry(0.046, 14), p2LedCoreMat);
            botLens.rotation.x = Math.PI / 2;
            botLens.position.set(wallX + inDir * 0.11, sy - 0.162, zPos);
            scene.add(botLens);
        };

        // Place symmetrical up/down sconces in every recessed warm-taupe wall niche
        [-18.38, -21.18, -23.98, -26.05].forEach((sz) => {
            addUpDownSconce(sz, -1, 46.90);
            addUpDownSconce(sz, 1, 51.10);
        });

        // 8. Illuminated Grand Champagne-Marble Staircase with Warm-Gold LED Under-Tread Strips
        // 6 wide ceremonial steps ascending gracefully at the far end of Portal 2 (z: -25.15 -> -30.85)
        const stairStepMat = new THREE.MeshStandardMaterial({
            color: 0xd9cbb8,
            roughness: 0.28,
            metalness: 0.08,
        });
        const stairSpillMat = new THREE.MeshBasicMaterial({
            color: 0xffb347,
            transparent: true,
            opacity: 0.34,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
        });
        const carpetMat = new THREE.MeshStandardMaterial({
            map: crimsonCarpetTex,
            roughness: 0.9,
            metalness: 0.02,
        });

        const stairCount = 6;
        const stairStartZ = -25.15;
        const stepRise = 0.075;
        const stepDepth = 0.78;
        const stairW = 4.24;
        const carpetW = 1.48;

        // Flat Royal-Crimson Velvet Carpet Runner across the polished cream marble floor (z: -15.85 -> -25.15)
        const flatCarpetLen = stairStartZ - -15.85; // -9.3 -> abs 9.3
        const flatCarpet = new THREE.Mesh(
            new THREE.PlaneGeometry(carpetW, Math.abs(flatCarpetLen)),
            carpetMat
        );
        flatCarpet.rotation.x = -Math.PI / 2;
        flatCarpet.position.set(49.0, 0.018, (-15.85 + stairStartZ) / 2);
        scene.add(flatCarpet);

        for (let k = 0; k < stairCount; k++) {
            const zFront = stairStartZ - k * stepDepth;
            const topY = (k + 1) * stepRise;
            const prevY = k * stepRise;
            const zCenter = zFront - stepDepth / 2;

            // Solid champagne-marble step block
            const stepBlock = new THREE.Mesh(
                new THREE.BoxGeometry(stairW, topY, stepDepth + 0.02),
                stairStepMat
            );
            stepBlock.position.set(49.0, topY / 2, zCenter);
            scene.add(stepBlock);

            // Razor-crisp glowing warm-gold LED cove strip tucked under the step nosing (spanning both sides of carpet)
            const stepLed = new THREE.Mesh(
                new THREE.BoxGeometry(stairW - 0.08, 0.018, 0.024),
                p2LedCoreMat
            );
            stepLed.position.set(49.0, topY - 0.02, zFront + 0.012);
            scene.add(stepLed);

            // Soft warm golden downward light spill washing the marble tread directly below
            const stepSpill = new THREE.Mesh(
                new THREE.PlaneGeometry(stairW - 0.12, 0.28),
                stairSpillMat
            );
            stepSpill.rotation.x = -Math.PI / 2;
            stepSpill.position.set(49.0, prevY + 0.012, zFront + 0.15);
            scene.add(stepSpill);

            // Draped Royal-Crimson Velvet Carpet climbing up this step's riser & across its tread
            const carpetRiser = new THREE.Mesh(
                new THREE.PlaneGeometry(carpetW, stepRise + 0.01),
                carpetMat
            );
            carpetRiser.position.set(49.0, prevY + stepRise / 2, zFront + 0.022);
            scene.add(carpetRiser);

            const carpetTread = new THREE.Mesh(
                new THREE.PlaneGeometry(carpetW, stepDepth + 0.02),
                carpetMat
            );
            carpetTread.rotation.x = -Math.PI / 2;
            carpetTread.position.set(49.0, topY + 0.01, zCenter);
            scene.add(carpetTread);
        }

        // Polished top landing platform seamlessly transitioning out of Portal 2 into Room 3
        const topLandingY = stairCount * stepRise;
        const landingZStart = stairStartZ - stairCount * stepDepth; // -29.83
        const landingDepth = 1.12;
        const topLanding = new THREE.Mesh(
            new THREE.BoxGeometry(stairW, topLandingY, landingDepth),
            stairStepMat
        );
        topLanding.position.set(49.0, topLandingY / 2, landingZStart - landingDepth / 2);
        scene.add(topLanding);

        const landingCarpet = new THREE.Mesh(
            new THREE.PlaneGeometry(carpetW, landingDepth),
            carpetMat
        );
        landingCarpet.rotation.x = -Math.PI / 2;
        landingCarpet.position.set(49.0, topLandingY + 0.01, landingZStart - landingDepth / 2);
        scene.add(landingCarpet);

        // Warm Architectural Vault Lighting illuminating the taupe barrel vaults, charcoal arches & marble stairs
        [-18.2, -23.5, -28.4].forEach((lz) => {
            const pLight = new THREE.PointLight(0xffd59e, 2.2, 16, 1.35);
            pLight.position.set(49.0, 3.65, lz);
            scene.add(pLight);
        });

        // ========================================================================
        // ROOM 3: LUXURY VEINED CALACATTA MARBLE SANCTUARY HALL & "CHAPTER 03" (00:52 - 00:56)
        // x: 39.5..58.5, z: -45.5..-31.0 (Mirror-Polished Cream Marble Floor, Bookmatched
        // Veined Calacatta Marble Wings, Recessed Warm Ceiling Pin-Spots & Baseboard LED Coves)
        // ========================================================================
        const sanctuaryMarbleLeftTex = createSanctuaryMarbleWallTexture(false);
        const sanctuaryMarbleRightTex = createSanctuaryMarbleWallTexture(true);
        const sanctuaryFloorTex = createSanctuaryMarbleFloorTexture();

        // 1. Mirror-Polished Cream Calacatta Marble Floor (Real-time Reflector + Unlit Marble Glaze)
        const r3Reflector = new Reflector(new THREE.PlaneGeometry(19.0, 14.5), {
            clipBias: 0.003,
            textureWidth: Math.min(1024, Math.max(512, Math.floor(window.innerWidth * window.devicePixelRatio * 0.5))),
            textureHeight: Math.min(1024, Math.max(512, Math.floor(window.innerHeight * window.devicePixelRatio * 0.5))),
            color: 0xcabca8,
        });
        r3Reflector.rotation.x = -Math.PI / 2;
        r3Reflector.position.set(49.0, 0.0, -38.25);
        scene.add(r3Reflector);

        const r3FloorGlazeMat = new THREE.MeshBasicMaterial({
            map: sanctuaryFloorTex,
            transparent: true,
            opacity: 0.6,
            depthWrite: false,
        });
        const r3FloorGlaze = new THREE.Mesh(
            new THREE.PlaneGeometry(19.0, 14.5),
            r3FloorGlazeMat
        );
        r3FloorGlaze.rotation.x = -Math.PI / 2;
        r3FloorGlaze.position.set(49.0, 0.006, -38.25);
        scene.add(r3FloorGlaze);

        // 2. Bookmatched Luminous Cream-Taupe Calacatta Veined Marble Back Wing Walls
        const r3MarbleWingLeftMat = new THREE.MeshStandardMaterial({
            map: sanctuaryMarbleLeftTex,
            emissive: 0x3b3024,
            emissiveIntensity: 0.42,
            roughness: 0.34,
            metalness: 0.06,
        });
        const r3MarbleWingRightMat = new THREE.MeshStandardMaterial({
            map: sanctuaryMarbleRightTex,
            emissive: 0x3b3024,
            emissiveIntensity: 0.42,
            roughness: 0.34,
            metalness: 0.06,
        });

        const r3BackWallLeft = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 4.74), r3MarbleWingLeftMat);
        r3BackWallLeft.position.set(44.25, 2.37, -45.5);
        scene.add(r3BackWallLeft);

        const r3BackWallRight = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 4.74), r3MarbleWingRightMat);
        r3BackWallRight.position.set(53.75, 2.37, -45.5);
        scene.add(r3BackWallRight);

        // Front Entry Wall around Portal 2 Entrance (Calacatta Marble)
        const r3FrontLeft = new THREE.Mesh(new THREE.PlaneGeometry(7.5, 4.74), r3MarbleWingRightMat);
        r3FrontLeft.rotation.y = Math.PI;
        r3FrontLeft.position.set(43.25, 2.37, -31.0);
        scene.add(r3FrontLeft);

        const r3FrontRight = new THREE.Mesh(new THREE.PlaneGeometry(7.5, 4.74), r3MarbleWingLeftMat);
        r3FrontRight.rotation.y = Math.PI;
        r3FrontRight.position.set(54.75, 2.37, -31.0);
        scene.add(r3FrontRight);

        // Right Wall of Room 3 split around right-side Portal 3 entrance (z = -33.6, width 4.0m: -35.6..-31.6)
        const r3RightNear = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 4.74), r3MarbleWingLeftMat);
        r3RightNear.rotation.y = -Math.PI / 2;
        r3RightNear.position.set(58.5, 2.37, -31.3);
        scene.add(r3RightNear);

        // Remaining 9.9m right-side wall (z: -45.5..-35.6) serves as Calacatta Marble background for Gallery
        const r3RightFar = new THREE.Mesh(new THREE.PlaneGeometry(9.9, 4.74), r3MarbleWingRightMat);
        r3RightFar.rotation.y = -Math.PI / 2;
        r3RightFar.position.set(58.5, 2.37, -40.55);
        scene.add(r3RightFar);

        // 3. Smooth Warm Champagne-Cream Architectural Ceiling flush atop the Sanctuary Pilasters
        const r3Ceil = new THREE.Mesh(
            new THREE.PlaneGeometry(19.0, 14.5),
            new THREE.MeshStandardMaterial({
                color: 0xe6dac9,
                emissive: 0x45392c,
                emissiveIntensity: 0.48,
                roughness: 0.68,
                metalness: 0.04,
            })
        );
        r3Ceil.rotation.x = Math.PI / 2;
        r3Ceil.position.set(49.0, 4.73, -38.25);
        scene.add(r3Ceil);

        // 3B. Twin Symmetrical Luxury 3D Jhumars (Chandeliers) flanking the Sanctuary Pilasters
        // Mounted flush to the Room 3 ceiling in front of the left & right Calacatta marble wings (x = 44.90 & 53.10)
        const shrineJhumars = [];
        const jhumarPointLights = [];
        const jhumarBloomGeo = new THREE.PlaneGeometry(1.55, 1.55);
        const jhumarBloomMat = new THREE.MeshBasicMaterial({
            map: bulbGlowTex,
            color: 0xffd288,
            transparent: true,
            opacity: 0.42,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
        });

        [-1, 1].forEach((side) => {
            const jx = 49.0 + side * 4.1;
            const jz = -44.52;

            const jhumar = buildLuxuryJhumar(bulbGlowTex);
            jhumar.position.set(jx, 4.73, jz);
            scene.add(jhumar);
            shrineJhumars.push(jhumar);

            const jhumarCeilingBloom = new THREE.Mesh(jhumarBloomGeo, jhumarBloomMat);
            jhumarCeilingBloom.rotation.x = Math.PI / 2;
            jhumarCeilingBloom.position.set(jx, 4.718, jz);
            scene.add(jhumarCeilingBloom);

            const jLight = new THREE.PointLight(0xffd28c, 2.35, 9.5, 1.45);
            jLight.position.set(jx, 4.18, jz);
            scene.add(jLight);
            jhumarPointLights.push(jLight);
        });

        // 4. Recessed Warm Ceiling Pin-Spot Downlights + Golden Parabolic Wall-Wash Scallops on Marble Wings
        const r3CeilingPinsGroup = new THREE.Group();
        const r3PinCoreMat = new THREE.MeshBasicMaterial({ color: 0xfff6dc });
        const r3PinHaloMat = new THREE.MeshBasicMaterial({
            map: bulbGlowTex,
            transparent: true,
            opacity: 0.68,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide,
        });
        const r3WingScallopMat = new THREE.MeshBasicMaterial({
            map: warmBeamTex,
            transparent: true,
            opacity: 0.18,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide,
        });
        const r3WallCrownBloomMat = new THREE.MeshBasicMaterial({
            map: bulbGlowTex,
            color: 0xf2cfa0,
            transparent: true,
            opacity: 0.14,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide,
        });

        // 6 symmetrical recessed ceiling downlights: 2 outer per marble wing + 1 centered over each fluted pilaster
        [40.75, 42.6, 45.7, 52.3, 55.4, 57.25].forEach((px) => {
            const ring = new THREE.Mesh(new THREE.RingGeometry(0.052, 0.084, 20), pinBezelMat);
            ring.rotation.x = Math.PI / 2;
            ring.position.set(px, 4.724, -44.86);
            r3CeilingPinsGroup.add(ring);

            const disc = new THREE.Mesh(new THREE.CircleGeometry(0.052, 18), r3PinCoreMat);
            disc.rotation.x = Math.PI / 2;
            disc.position.set(px, 4.72, -44.86);
            r3CeilingPinsGroup.add(disc);

            const halo = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.68), r3PinHaloMat);
            halo.rotation.x = Math.PI / 2;
            halo.position.set(px, 4.705, -44.86);
            r3CeilingPinsGroup.add(halo);
        });
        scene.add(r3CeilingPinsGroup);

        // Exclude ceiling pin-spots from Room 3 floor mirror pass so marble floor stays sleek & pristine
        const origR3ReflectorBeforeRender = r3Reflector.onBeforeRender;
        r3Reflector.onBeforeRender = function (...args) {
            r3CeilingPinsGroup.visible = false;
            origR3ReflectorBeforeRender.apply(this, args);
            r3CeilingPinsGroup.visible = true;
        };

        // Warm golden parabolic wall-wash cones cascading down the left & right veined Calacatta marble wings
        [40.75, 42.6, 44.3, 53.7, 55.4, 57.25].forEach((sx) => {
            const scallop = new THREE.Mesh(new THREE.PlaneGeometry(3.15, 3.85), r3WingScallopMat);
            scallop.position.set(sx, 2.86, -45.465);
            scene.add(scallop);

            // Soft warm ceiling-edge crown bloom directly beneath each downlight
            const topBloom = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 0.85), r3WallCrownBloomMat);
            topBloom.position.set(sx, 4.34, -45.462);
            scene.add(topBloom);
        });

        // Subtle warm golden corner vertical accent washes at far left & far right edges of marble wings
        [42.9, 55.1].forEach((wx) => {
            const wingLight = new THREE.PointLight(0xffd296, 1.25, 13.5, 1.45);
            wingLight.position.set(wx, 3.7, -43.45);
            scene.add(wingLight);
        });

        // ========================================================================
        // CENTER SANCTUARY: "By the Divine Blessings of / || श्री संत गजानन महाराज, शेगाव ||"
        // Exact architectural match to reference: Calacatta veined marble altar with floating
        // under-LED cove, backlit golden side-cove bronze wall + fluted dark pilasters,
        // real Gajanan Maharaj portrait (divine_blessings.png) + photorealistic pink rose haar,
        // left brass agarbatti pot + tall brass Samai diva, right brass puja thali with diya & kalash!
        // ========================================================================
        const shrineBackdropTex = createShrineBackdropTexture();
        const divineTopHeaderTex = createDivineBlessingsTopHeaderTexture();
        const gajananHeaderTex = createGajananHeaderTexture();
        const calacattaMarbleTex = createCalacattaMarbleTexture();
        const gajananPortraitTex = loadSRGB(divineBlessingsImg);
        const haarTextures = createChromaKeyedHaarTextures(shrinePinkRoseHaarImg);

        // 1. Luxurious White & Warm-Gold Veined Calacatta Marble Altar Plinth + Floating Golden Under-Cove LED
        const marblePlinthMat = new THREE.MeshStandardMaterial({
            map: calacattaMarbleTex,
            roughness: 0.24,
            metalness: 0.08,
        });
        const swPodium = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.62, 1.56), marblePlinthMat);
        swPodium.position.set(49.0, 0.37, -44.66);
        scene.add(swPodium);

        // Crisp beveled Calacatta marble top slab
        const podiumTopSlab = new THREE.Mesh(
            new THREE.BoxGeometry(8.56, 0.052, 1.62),
            marblePlinthMat
        );
        podiumTopSlab.position.set(49.0, 0.706, -44.66);
        scene.add(podiumTopSlab);

        // Recessed dark shadow plinth kick-base + luminous floating warm-gold under-cove LED strip!
        const podiumKick = new THREE.Mesh(
            new THREE.BoxGeometry(8.3, 0.06, 1.38),
            new THREE.MeshBasicMaterial({ color: 0x0e0a07 })
        );
        podiumKick.position.set(49.0, 0.03, -44.74);
        scene.add(podiumKick);

        const shrineLedCoreMat = new THREE.MeshBasicMaterial({ color: 0xfff2cc });
        const podiumUnderLed = new THREE.Mesh(new THREE.BoxGeometry(8.48, 0.028, 0.032), shrineLedCoreMat);
        podiumUnderLed.position.set(49.0, 0.044, -43.9);
        scene.add(podiumUnderLed);

        // Side return under-plinth LED cove bars bridging the altar base seamlessly to the marble wing baseboards
        [-1, 1].forEach((side) => {
            const sideLed = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.028, 1.56), shrineLedCoreMat);
            sideLed.position.set(49.0 + side * 4.24, 0.044, -44.68);
            scene.add(sideLed);
        });

        // Continuous glowing warm-gold floor baseboard LED cove strips across both left & right Calacatta marble wings
        const wingBaseLen = 5.28;
        const verticalCoveWashTex = createVerticalCoveWashTexture();
        const r3BaseSpillMat = new THREE.MeshBasicMaterial({
            map: verticalCoveWashTex,
            transparent: true,
            opacity: 0.46,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide,
        });

        // Smooth exponential golden floor glow radiating forward beneath the floating Calacatta marble plinth
        const podiumUnderGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 8.75), r3BaseSpillMat);
        podiumUnderGlow.rotation.x = -Math.PI / 2;
        podiumUnderGlow.rotation.z = -Math.PI / 2;
        podiumUnderGlow.position.set(49.0, 0.014, -43.46);
        scene.add(podiumUnderGlow);

        [-1, 1].forEach((side) => {
            const wingBaseMidX = side < 0 ? 42.14 : 55.86;

            // Razor-crisp continuous warm-gold baseboard LED bar flush at wall-floor junction
            const wingBaseLed = new THREE.Mesh(
                new THREE.BoxGeometry(wingBaseLen, 0.032, 0.032),
                shrineLedCoreMat
            );
            wingBaseLed.position.set(wingBaseMidX, 0.032, -45.46);
            scene.add(wingBaseLed);

            // Soft exponential golden floor spill forward across mirror-polished marble floor
            const wingFloorSpill = new THREE.Mesh(
                new THREE.PlaneGeometry(0.72, wingBaseLen),
                r3BaseSpillMat
            );
            wingFloorSpill.rotation.x = -Math.PI / 2;
            wingFloorSpill.rotation.z = -Math.PI / 2;
            wingFloorSpill.position.set(wingBaseMidX, 0.014, -45.1);
            scene.add(wingFloorSpill);

            // Soft exponential upward warm golden graze along the lower marble wall baseboard
            const wingWallGraze = new THREE.Mesh(
                new THREE.PlaneGeometry(0.54, wingBaseLen),
                r3BaseSpillMat
            );
            wingWallGraze.rotation.z = Math.PI / 2;
            wingWallGraze.position.set(wingBaseMidX, 0.28, -45.458);
            scene.add(wingWallGraze);
        });

        // Soft warm center glow on top of the veined Calacatta marble altar
        const podiumGlow = new THREE.Mesh(
            new THREE.PlaneGeometry(5.4, 1.45),
            new THREE.MeshBasicMaterial({
                map: warmPoolTex,
                transparent: true,
                opacity: 0.3,
                blending: THREE.AdditiveBlending,
                depthWrite: false,
            })
        );
        podiumGlow.rotation.x = -Math.PI / 2;
        podiumGlow.position.set(49.0, 0.736, -44.65);
        scene.add(podiumGlow);

        // 2. Center Bronze-Umber Textured Shrine Panel + Vertical Backlit Gold LED Coves + Fluted Pilasters
        const shrinePanelW = 5.64;
        const shrinePanelH = 3.98;
        const shrinePanelY = 0.73 + shrinePanelH / 2; // 2.72
        const shrinePanelZ = -45.38;

        const shrinePanelBox = new THREE.Mesh(
            new THREE.BoxGeometry(shrinePanelW, shrinePanelH, 0.14),
            new THREE.MeshStandardMaterial({
                map: shrineBackdropTex,
                emissive: 0x1e1610,
                emissiveIntensity: 0.42,
                roughness: 0.84,
                metalness: 0.06,
            })
        );
        shrinePanelBox.position.set(49.0, shrinePanelY, shrinePanelZ);
        scene.add(shrinePanelBox);

        // Continuous Dual-Sided Vertical Glowing Warm-Gold LED Cove Strips + Sculpted 3D Fluted Pilasters
        const pilasterChannelMat = new THREE.MeshStandardMaterial({
            color: 0x140e0a,
            roughness: 0.86,
            metalness: 0.08,
        });
        const flutedRibMat = new THREE.MeshStandardMaterial({
            color: 0x624a35,
            emissive: 0x281b0f,
            emissiveIntensity: 0.52,
            roughness: 0.36,
            metalness: 0.48,
        });
        const flutedInnerRimMat = new THREE.MeshStandardMaterial({
            color: 0xa67f52,
            emissive: 0x523414,
            emissiveIntensity: 0.58,
            roughness: 0.28,
            metalness: 0.68,
        });
        const sideCoveWashMat = new THREE.MeshBasicMaterial({
            map: verticalCoveWashTex,
            transparent: true,
            opacity: 0.72,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide,
        });

        [-1, 1].forEach((side) => {
            const coveX = 49.0 + side * (shrinePanelW / 2 - 0.01);
            const outerCoveX = coveX + side * 0.99;

            // INNER razor-crisp glowing vertical warm-gold LED cove bar running full height
            const vLed = new THREE.Mesh(new THREE.BoxGeometry(0.038, shrinePanelH + 0.02, 0.034), shrineLedCoreMat);
            vLed.position.set(coveX, shrinePanelY, shrinePanelZ + 0.074);
            scene.add(vLed);

            // INNER seamless exponential gradient warm cove wash fading smoothly inward onto bronze sanctuary wall
            const washW = 1.65;
            const vGlow = new THREE.Mesh(new THREE.PlaneGeometry(washW, shrinePanelH), sideCoveWashMat);
            if (side > 0) vGlow.rotation.y = Math.PI;
            vGlow.position.set(coveX - side * (washW / 2), shrinePanelY, shrinePanelZ + 0.076);
            scene.add(vGlow);

            // OUTER razor-crisp glowing vertical warm-gold LED cove bar framing the fluted pilaster outer edge!
            const vLedOuter = new THREE.Mesh(
                new THREE.BoxGeometry(0.036, shrinePanelH + 0.02, 0.034),
                shrineLedCoreMat
            );
            vLedOuter.position.set(outerCoveX, shrinePanelY, shrinePanelZ + 0.055);
            scene.add(vLedOuter);

            // OUTER seamless exponential gradient warm cove wash fading smoothly outward onto Calacatta marble wings!
            const outerWashW = 1.45;
            const vGlowOuter = new THREE.Mesh(
                new THREE.PlaneGeometry(outerWashW, shrinePanelH + 0.02),
                sideCoveWashMat
            );
            // Left marble wing (side < 0) fades -X via rotation.y = Math.PI; right wing (side > 0) fades +X by default!
            if (side < 0) vGlowOuter.rotation.y = Math.PI;
            vGlowOuter.position.set(outerCoveX + side * (outerWashW / 2), shrinePanelY, -45.455);
            scene.add(vGlowOuter);

            // Recessed dark-espresso vertical shadow backing behind the 5 sculpted bronze flutes
            const pilasterBack = new THREE.Mesh(
                new THREE.BoxGeometry(0.96, shrinePanelH + 0.04, 0.16),
                pilasterChannelMat
            );
            pilasterBack.position.set(coveX + side * 0.5, shrinePanelY, shrinePanelZ + 0.03);
            scene.add(pilasterBack);

            // 5 clearly defined 3D sculpted vertical bronze-walnut flutes with dual warm champagne catch-light strips
            for (let f = 0; f < 5; f++) {
                const rx = coveX + side * (0.14 + f * 0.175);
                const rib = new THREE.Mesh(
                    new THREE.BoxGeometry(0.095, shrinePanelH + 0.04, 0.12),
                    flutedRibMat
                );
                rib.position.set(rx, shrinePanelY, shrinePanelZ + 0.12);
                scene.add(rib);

                // Warm champagne-gold grazing highlight bevel on both inner & outer vertical flute edges
                const rimHighlightInner = new THREE.Mesh(
                    new THREE.BoxGeometry(0.018, shrinePanelH + 0.04, 0.124),
                    flutedInnerRimMat
                );
                rimHighlightInner.position.set(rx - side * 0.046, shrinePanelY, shrinePanelZ + 0.122);
                scene.add(rimHighlightInner);

                const rimHighlightOuter = new THREE.Mesh(
                    new THREE.BoxGeometry(0.016, shrinePanelH + 0.04, 0.124),
                    flutedInnerRimMat
                );
                rimHighlightOuter.position.set(rx + side * 0.046, shrinePanelY, shrinePanelZ + 0.122);
                scene.add(rimHighlightOuter);
            }

            // Dedicated subtle warm architectural accent light revealing the sculpted corner flutes cleanly!
            const pilasterLight = new THREE.PointLight(0xffcb82, 2.9, 7.8, 1.45);
            pilasterLight.position.set(coveX + side * 0.45, 2.72, shrinePanelZ + 1.15);
            scene.add(pilasterLight);
        });

        // 3. Clearly Visible Sculpted Brushed-Gunmetal Cylindrical Spotlight + Faint Warm Golden Downlight Cone
        const shrineSpotBodyMat = new THREE.MeshStandardMaterial({
            color: 0x383430,
            emissive: 0x181411,
            emissiveIntensity: 0.52,
            roughness: 0.32,
            metalness: 0.78,
        });
        const shrineSpotRimMat = new THREE.MeshStandardMaterial({
            color: 0xd8b272,
            emissive: 0x6b4514,
            emissiveIntensity: 0.55,
            roughness: 0.25,
            metalness: 0.85,
        });

        // Sleek cylindrical fixture mounted cleanly against the upper bronze sanctuary wall (y = 4.58)
        const shrineSpotHousing = new THREE.Mesh(
            new THREE.CylinderGeometry(0.088, 0.094, 0.27, 24),
            shrineSpotBodyMat
        );
        shrineSpotHousing.position.set(49.0, 4.58, shrinePanelZ + 0.22);
        scene.add(shrineSpotHousing);

        // Sculpted back wall-mount arm connecting fixture cleanly to the bronze wall
        const shrineSpotMount = new THREE.Mesh(
            new THREE.BoxGeometry(0.072, 0.068, 0.19),
            shrineSpotBodyMat
        );
        shrineSpotMount.position.set(49.0, 4.63, shrinePanelZ + 0.12);
        scene.add(shrineSpotMount);

        // Subtle brushed-brass lower bezel ring so the cylinder contour reads crisply in 3D
        const shrineSpotRing = new THREE.Mesh(
            new THREE.TorusGeometry(0.092, 0.0085, 10, 24),
            shrineSpotRimMat
        );
        shrineSpotRing.rotation.x = Math.PI / 2;
        shrineSpotRing.position.set(49.0, 4.448, shrinePanelZ + 0.22);
        scene.add(shrineSpotRing);

        // Warm tungsten glass lens glowing inside the bottom aperture
        const shrineSpotLens = new THREE.Mesh(
            new THREE.CircleGeometry(0.084, 18),
            new THREE.MeshBasicMaterial({ color: 0xfff0c6 })
        );
        shrineSpotLens.rotation.x = Math.PI / 2;
        shrineSpotLens.position.set(49.0, 4.444, shrinePanelZ + 0.22);
        scene.add(shrineSpotLens);

        // Invisible slightly larger hit target around the spotlight above Gajanan Maharaj frame -> opens Admin Dashboard
        const shrineSpotHitMesh = new THREE.Mesh(
            new THREE.CylinderGeometry(0.18, 0.18, 0.42, 16),
            new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
        );
        shrineSpotHitMesh.position.set(49.0, 4.56, shrinePanelZ + 0.22);
        scene.add(shrineSpotHitMesh);
        stateRef.current.shrineSpotTargets = [
            shrineSpotHitMesh,
            shrineSpotHousing,
            shrineSpotMount,
            shrineSpotRing,
            shrineSpotLens,
        ];

        // Soft glowing warm tungsten halo kissing the wall directly underneath the spotlight aperture
        const shrineApertureGlow = new THREE.Mesh(
            new THREE.PlaneGeometry(0.68, 0.44),
            new THREE.MeshBasicMaterial({
                map: bulbGlowTex,
                color: 0xffcf82,
                transparent: true,
                opacity: 0.38,
                blending: THREE.AdditiveBlending,
                depthWrite: false,
            })
        );
        shrineApertureGlow.position.set(49.0, 4.41, shrinePanelZ + 0.078);
        scene.add(shrineApertureGlow);

        // Faint, graceful warm golden parabolic spotlight cone fanning softly down from the fixture
        const shrineScallop = new THREE.Mesh(
            new THREE.PlaneGeometry(2.75, 1.9),
            new THREE.MeshBasicMaterial({
                map: warmBeamTex,
                transparent: true,
                opacity: 0.34,
                blending: THREE.AdditiveBlending,
                depthWrite: false,
            })
        );
        shrineScallop.position.set(49.0, 3.62, shrinePanelZ + 0.077);
        scene.add(shrineScallop);

        // Gentle lower-intensity 3D Warm Tungsten Sanctuary SpotLight
        const shrineSpotLight = new THREE.SpotLight(0xffcf84, 5.4, 14, Math.PI * 0.4, 0.88, 1.2);
        shrineSpotLight.position.set(49.0, 4.42, shrinePanelZ + 0.95);
        const shrineSpotTarget = new THREE.Object3D();
        shrineSpotTarget.position.set(49.0, 2.05, shrinePanelZ + 0.26);
        scene.add(shrineSpotLight);
        scene.add(shrineSpotTarget);
        shrineSpotLight.target = shrineSpotTarget;

        // 4. Upper Sanctuary Header ("──── With the Divine Blessings of ────") ABOVE the Framed Portrait
        const divineTopHeaderMesh = new THREE.Mesh(
            new THREE.PlaneGeometry(4.4, 0.55),
            new THREE.MeshBasicMaterial({
                map: divineTopHeaderTex,
                transparent: true,
                depthWrite: false,
            })
        );
        divineTopHeaderMesh.position.set(49.0, 4.18, shrinePanelZ + 0.092);
        scene.add(divineTopHeaderMesh);

        // 5. Real 3D Sculpted Mitered Walnut-Wood Portrait Frame + Authentic Gajanan Maharaj Portrait
        const portraitW = 1.42;
        const portraitH = 1.92; // preserves exact natural portrait ratio of divine_blessings.png!
        const portraitCenterY = 2.86;
        const portraitGroup = new THREE.Group();
        portraitGroup.position.set(49.0, portraitCenterY, shrinePanelZ + 0.09);

        // Grounding drop shadow behind the 3D wooden frame on the warm bronze wall
        const frameShadow = new THREE.Mesh(
            new THREE.PlaneGeometry(portraitW + 0.34, portraitH + 0.34),
            new THREE.MeshBasicMaterial({
                color: 0x050302,
                transparent: true,
                opacity: 0.64,
                depthWrite: false,
            })
        );
        frameShadow.position.set(0, -0.04, -0.005);
        portraitGroup.add(frameShadow);

        // Outer 45°-mitered beveled walnut-teak wood frame tier
        const outerShrineFrame = createMiteredWoodFrameTier({
            innerHalfW: portraitW / 2 + 0.024,
            innerHalfH: portraitH / 2 + 0.024,
            outerHalfW: portraitW / 2 + 0.1,
            outerHalfH: portraitH / 2 + 0.1,
            depth: 0.068,
            bevelThickness: 0.014,
            bevelSize: 0.012,
            bevelSegments: 2,
            matH: outerWalnutMatH,
            matV: outerWalnutMatV,
        });
        portraitGroup.add(outerShrineFrame);

        // Inner recessed chestnut wood step molding
        const innerShrineFrame = createMiteredWoodFrameTier({
            innerHalfW: portraitW / 2,
            innerHalfH: portraitH / 2,
            outerHalfW: portraitW / 2 + 0.026,
            outerHalfH: portraitH / 2 + 0.026,
            depth: 0.044,
            bevelThickness: 0.006,
            bevelSize: 0.006,
            bevelSegments: 2,
            matH: midChestnutMatH,
            matV: midChestnutMatV,
        });
        portraitGroup.add(innerShrineFrame);

        // Real Shri Sant Gajanan Maharaj Photograph from last year's website (divine_blessings.png)
        const portraitMesh = new THREE.Mesh(
            new THREE.PlaneGeometry(portraitW, portraitH),
            new THREE.MeshBasicMaterial({ map: gajananPortraitTex })
        );
        portraitMesh.position.set(0, 0, 0.036);
        portraitGroup.add(portraitMesh);

        // 6. TRADITIONAL ZENDU (MARIGOLD) & ROSE TEMPLE HAAR (RUFFLED ZENDU + REAL MIDDLE ROSES + CAST SHADOW!)
        // Hugs the walnut frame corners with rounded golden zendu clusters & symmetrical rose-mogra bands!
        const haarW = 2.02;
        const haarH = 2.68;
        const haarOffsetY = -0.17;

        // Soft cast shadow of the zendu-rose haar directly over the wooden frame & edges
        const haarShadowMesh = new THREE.Mesh(
            new THREE.PlaneGeometry(haarW, haarH),
            new THREE.MeshBasicMaterial({
                map: haarTextures.shadowMap,
                transparent: true,
                opacity: 0.64,
                depthWrite: false,
            })
        );
        haarShadowMesh.position.set(0.022, haarOffsetY - 0.032, 0.076);
        portraitGroup.add(haarShadowMesh);

        // Crisp lush traditional zendu (marigold) & rose temple haar draped proud over the frame
        const haarMesh = new THREE.Mesh(
            new THREE.PlaneGeometry(haarW, haarH),
            new THREE.MeshBasicMaterial({
                map: haarTextures.map,
                transparent: true,
                alphaTest: 0.06,
                depthWrite: false,
            })
        );
        haarMesh.position.set(0, haarOffsetY, 0.094);
        portraitGroup.add(haarMesh);

        scene.add(portraitGroup);

        // 6B. Crisp Antique-Gold Devanagari Title BELOW the Portrait & Hanging Rose Tassel
        const gajananFooterMesh = new THREE.Mesh(
            new THREE.PlaneGeometry(4.65, 0.62),
            new THREE.MeshBasicMaterial({
                map: gajananHeaderTex,
                transparent: true,
                depthWrite: false,
            })
        );
        gajananFooterMesh.position.set(49.0, 1.24, shrinePanelZ + 0.094);
        scene.add(gajananFooterMesh);

        // ========================================================================
        // 7. SACRED ALTAR TABLE OFFERINGS (EXACT REFERENCE ARRANGEMENT!)
        // LEFT: Brass Kalash Agarbatti Pot + Animated Smoke & Tall Standing Brass Samai Diva
        // RIGHT: Polished Brass Puja Thali with Rose Petals, Low Footed Brass Diya & Brass Kalash
        // ========================================================================
        const templeBrassMat = new THREE.MeshStandardMaterial({
            color: 0xe6b64c,
            emissive: 0x3f2604,
            emissiveIntensity: 0.28,
            roughness: 0.2,
            metalness: 0.9,
        });
        const divaFlameTex = createDivaFlameTexture();
        const incenseSmokeTex = createIncenseSmokeTexture();
        const tableTopY = 0.733;

        // Helper: create a crossed-plane animated teardrop sacred flame + glow halo
        const createSacredFlameRig = (scale = 1.0) => {
            const fGroup = new THREE.Group();
            const fMat = new THREE.MeshBasicMaterial({
                map: divaFlameTex,
                transparent: true,
                opacity: 0.98,
                blending: THREE.AdditiveBlending,
                depthWrite: false,
                side: THREE.DoubleSide,
            });
            const pA = new THREE.Mesh(new THREE.PlaneGeometry(0.105 * scale, 0.2 * scale), fMat);
            const pB = new THREE.Mesh(new THREE.PlaneGeometry(0.105 * scale, 0.2 * scale), fMat);
            pB.rotation.y = Math.PI / 2;
            fGroup.add(pA, pB);

            const hMat = new THREE.MeshBasicMaterial({
                map: bulbGlowTex,
                color: 0xffa638,
                transparent: true,
                opacity: 0.5,
                blending: THREE.AdditiveBlending,
                depthWrite: false,
                side: THREE.DoubleSide,
            });
            const halo = new THREE.Mesh(new THREE.PlaneGeometry(0.34 * scale, 0.34 * scale), hMat);
            halo.position.set(0, -0.01 * scale, 0);
            fGroup.add(halo);

            return { group: fGroup, haloMat: hMat };
        };

        // --- 7A. LEFT: ORNATE ROUND BRASS KALASH AGARBATTI POT + 3 LIT STICKS + RISING SMOKE ---
        const agarbattiGroup = new THREE.Group();
        agarbattiGroup.position.set(49.0 - 2.02, tableTopY, -44.18);

        // Bulbous traditional brass Kalash incense pot silhouette
        const brassPotProfile = [
            new THREE.Vector2(0.0, 0.0),
            new THREE.Vector2(0.088, 0.0),
            new THREE.Vector2(0.084, 0.016),
            new THREE.Vector2(0.056, 0.032),
            new THREE.Vector2(0.106, 0.072),
            new THREE.Vector2(0.116, 0.118),
            new THREE.Vector2(0.095, 0.162),
            new THREE.Vector2(0.048, 0.192),
            new THREE.Vector2(0.068, 0.222),
            new THREE.Vector2(0.054, 0.226),
            new THREE.Vector2(0.038, 0.195),
            new THREE.Vector2(0.0, 0.188),
        ];
        const agarbattiStand = new THREE.Mesh(
            new THREE.LatheGeometry(brassPotProfile, 30),
            templeBrassMat
        );
        agarbattiGroup.add(agarbattiStand);

        const stickMat = new THREE.MeshStandardMaterial({ color: 0x261e1a, roughness: 0.85 });
        const bambooMat = new THREE.MeshStandardMaterial({ color: 0xc49a5c, roughness: 0.78 });
        const emberMat = new THREE.MeshBasicMaterial({ color: 0xff5418 });
        const emberHaloMat = new THREE.MeshBasicMaterial({
            map: bulbGlowTex,
            color: 0xff6a24,
            transparent: true,
            opacity: 0.86,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide,
        });

        const incenseTipPositions = [];
        [
            { rotZ: 0.22, rotX: 0.06, len: 0.44 },
            { rotZ: 0.0, rotX: -0.05, len: 0.48 },
            { rotZ: -0.22, rotX: 0.05, len: 0.43 },
        ].forEach(({ rotZ, rotX, len }) => {
            const stickPivot = new THREE.Group();
            stickPivot.position.set(0, 0.195, 0);
            stickPivot.rotation.set(rotX, 0, rotZ);

            const bamboo = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.09, 6), bambooMat);
            bamboo.position.y = 0.045;
            stickPivot.add(bamboo);

            const incenseShaft = new THREE.Mesh(
                new THREE.CylinderGeometry(0.0048, 0.0042, len - 0.09, 8),
                stickMat
            );
            incenseShaft.position.y = 0.09 + (len - 0.09) / 2;
            stickPivot.add(incenseShaft);

            const ember = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 8), emberMat);
            ember.position.y = len;
            stickPivot.add(ember);

            const emberHalo = new THREE.Mesh(new THREE.PlaneGeometry(0.058, 0.058), emberHaloMat);
            emberHalo.position.y = len;
            stickPivot.add(emberHalo);

            agarbattiGroup.add(stickPivot);

            const localTip = new THREE.Vector3(0, len, 0);
            localTip.applyEuler(new THREE.Euler(rotX, 0, rotZ));
            localTip.y += 0.195;
            incenseTipPositions.push(localTip);
        });

        const smokeGeo = new THREE.PlaneGeometry(0.18, 0.18);
        const incenseSmokeWisps = [];
        incenseTipPositions.forEach((tip, stickIdx) => {
            for (let w = 0; w < 8; w++) {
                const sMat = new THREE.MeshBasicMaterial({
                    map: incenseSmokeTex,
                    color: 0xe6e4e8,
                    transparent: true,
                    opacity: 0.0,
                    depthWrite: false,
                    side: THREE.DoubleSide,
                });
                const wispMesh = new THREE.Mesh(smokeGeo, sMat);
                agarbattiGroup.add(wispMesh);
                incenseSmokeWisps.push({
                    mesh: wispMesh,
                    mat: sMat,
                    tip,
                    phase: w / 8 + stickIdx * 0.31,
                    driftSeed: stickIdx * 2.1 + w * 0.9,
                });
            }
        });
        scene.add(agarbattiGroup);

        // --- 7B. LEFT-INNER: TALL STANDING TRADITIONAL MAHARASHTRIAN BRASS SAMAI (DIVA LAMP) ---
        const divaGroup = new THREE.Group();
        divaGroup.position.set(49.0 - 1.54, tableTopY, -44.18);

        const samaiProfile = [
            new THREE.Vector2(0.0, 0.0),
            new THREE.Vector2(0.118, 0.0),
            new THREE.Vector2(0.114, 0.018),
            new THREE.Vector2(0.085, 0.036),
            new THREE.Vector2(0.058, 0.072),
            new THREE.Vector2(0.032, 0.115),
            new THREE.Vector2(0.04, 0.155),
            new THREE.Vector2(0.022, 0.195),
            new THREE.Vector2(0.02, 0.275),
            new THREE.Vector2(0.038, 0.31),
            new THREE.Vector2(0.022, 0.345),
            new THREE.Vector2(0.026, 0.425),
            new THREE.Vector2(0.088, 0.455),
            new THREE.Vector2(0.138, 0.488),
            new THREE.Vector2(0.146, 0.506),
            new THREE.Vector2(0.122, 0.508),
            new THREE.Vector2(0.078, 0.478),
            new THREE.Vector2(0.0, 0.472),
        ];
        divaGroup.add(new THREE.Mesh(new THREE.LatheGeometry(samaiProfile, 32), templeBrassMat));

        const samaiGhee = new THREE.Mesh(
            new THREE.CircleGeometry(0.115, 22),
            new THREE.MeshStandardMaterial({ color: 0xa85e0e, roughness: 0.14, metalness: 0.25 })
        );
        samaiGhee.rotation.x = -Math.PI / 2;
        samaiGhee.position.set(0, 0.486, 0);
        divaGroup.add(samaiGhee);

        const samaiFlameRig = createSacredFlameRig(1.0);
        const divaFlameGroup = samaiFlameRig.group;
        const divaHaloMat = samaiFlameRig.haloMat;
        divaFlameGroup.position.set(0, 0.575, 0.03);
        divaGroup.add(divaFlameGroup);

        const divaPointLight = new THREE.PointLight(0xff9c2e, 2.2, 4.8, 1.5);
        divaPointLight.position.set(0, 0.62, 0.14);
        divaGroup.add(divaPointLight);
        scene.add(divaGroup);

        // --- 7C. RIGHT: WIDE POLISHED BRASS PUJA THALI WITH ROSE PETALS, FOOTED DIYA & BRASS KALASH ---
        const thaliGroup = new THREE.Group();
        thaliGroup.position.set(49.0 + 1.66, tableTopY, -44.18);

        // Wide polished brass Puja Thali plate
        const thaliProfile = [
            new THREE.Vector2(0.0, 0.0),
            new THREE.Vector2(0.36, 0.0),
            new THREE.Vector2(0.43, 0.036),
            new THREE.Vector2(0.42, 0.044),
            new THREE.Vector2(0.35, 0.012),
            new THREE.Vector2(0.0, 0.012),
        ];
        thaliGroup.add(new THREE.Mesh(new THREE.LatheGeometry(thaliProfile, 36), templeBrassMat));

        // Low traditional footed Brass Niranjan Diya on the left side of the thali
        const niranjanProfile = [
            new THREE.Vector2(0.0, 0.0),
            new THREE.Vector2(0.068, 0.0),
            new THREE.Vector2(0.062, 0.014),
            new THREE.Vector2(0.024, 0.034),
            new THREE.Vector2(0.02, 0.088),
            new THREE.Vector2(0.084, 0.118),
            new THREE.Vector2(0.112, 0.144),
            new THREE.Vector2(0.102, 0.148),
            new THREE.Vector2(0.068, 0.122),
            new THREE.Vector2(0.0, 0.116),
        ];
        const niranjanDiya = new THREE.Mesh(new THREE.LatheGeometry(niranjanProfile, 26), templeBrassMat);
        niranjanDiya.position.set(-0.14, 0.012, 0.02);
        thaliGroup.add(niranjanDiya);

        const thaliFlameRig = createSacredFlameRig(0.92);
        const thaliFlameGroup = thaliFlameRig.group;
        const thaliHaloMat = thaliFlameRig.haloMat;
        thaliFlameGroup.position.set(-0.14, 0.228, 0.03);
        thaliGroup.add(thaliFlameGroup);

        const thaliPointLight = new THREE.PointLight(0xff9c2e, 2.0, 4.4, 1.5);
        thaliPointLight.position.set(-0.14, 0.28, 0.12);
        thaliGroup.add(thaliPointLight);

        // Traditional Polished Brass Kalash / Lota (sacred water pot) on the right side of the thali
        const kalashProfile = [
            new THREE.Vector2(0.0, 0.0),
            new THREE.Vector2(0.068, 0.0),
            new THREE.Vector2(0.095, 0.048),
            new THREE.Vector2(0.1, 0.104),
            new THREE.Vector2(0.082, 0.146),
            new THREE.Vector2(0.052, 0.168),
            new THREE.Vector2(0.072, 0.194),
            new THREE.Vector2(0.062, 0.198),
            new THREE.Vector2(0.044, 0.172),
            new THREE.Vector2(0.0, 0.162),
        ];
        const brassKalash = new THREE.Mesh(new THREE.LatheGeometry(kalashProfile, 28), templeBrassMat);
        brassKalash.position.set(0.16, 0.012, -0.02);
        thaliGroup.add(brassKalash);

        // Scattered fresh pink & crimson rose petals resting inside the brass thali (exact reference touch!)
        const petalColors = [0xd6245e, 0xe84b82, 0xb81648, 0xf27da6];
        const petalGeo = new THREE.SphereGeometry(0.028, 7, 6);
        for (let p = 0; p < 22; p++) {
            const ang = p * 2.39996;
            const rad = 0.03 + (p % 6) * 0.046;
            const px = Math.cos(ang) * rad;
            const pz = Math.sin(ang) * rad * 0.72 + 0.06;
            const pMat = new THREE.MeshStandardMaterial({
                color: petalColors[p % petalColors.length],
                roughness: 0.62,
            });
            const petal = new THREE.Mesh(petalGeo, pMat);
            petal.scale.set(1.25, 0.26, 0.85);
            petal.position.set(px, 0.02 + (p % 3) * 0.006, pz);
            petal.rotation.set((p % 4) * 0.14, ang, ((p + 1) % 3) * 0.15);
            thaliGroup.add(petal);
        }

        scene.add(thaliGroup);

        // --- 7C. SYMMETRICAL LUXURY FLOOR SHOWCASE PLANTER POTS FLANKING THE MARBLE ALTAR TABLE ---
        const planterContactMat = new THREE.MeshBasicMaterial({
            color: 0x16110c,
            transparent: true,
            opacity: 0.36,
            depthWrite: false,
        });
        const floorY = 0.007;
        [-1, 1].forEach((side, idx) => {
            const planter = buildShowcasePlanterPot(idx);
            const px = 49.0 + side * 4.78;
            const pz = -44.58;
            planter.scale.setScalar(1.4);
            planter.position.set(px, floorY, pz);
            scene.add(planter);

            const contactShadow = new THREE.Mesh(
                new THREE.CircleGeometry(0.34, 24),
                planterContactMat
            );
            contactShadow.rotation.x = -Math.PI / 2;
            contactShadow.position.set(px, floorY + 0.002, pz);
            scene.add(contactShadow);
        });

        // LEFT WALL: LUXURY ARCHITECTURAL "ACCOMMODATION — Shri Sant Gajanan Maharaj Visava" WALL (00:55)
        // Exact 1:1 match to reference: veined marble outer edges, left & right 3D fluted bronze pilasters
        // with central matte-black up/down glowing wall sconces, full-height inner golden LED coves,
        // 4 recessed ceiling downlights, and crisp matte-charcoal & champagne-gold Accommodation feature wall!
        const r3LeftMarbleBack = new THREE.Mesh(
            new THREE.PlaneGeometry(14.5, 4.74),
            r3MarbleWingLeftMat
        );
        r3LeftMarbleBack.rotation.y = Math.PI / 2;
        r3LeftMarbleBack.position.set(39.5, 2.37, -38.25);
        scene.add(r3LeftMarbleBack);

        const accomPanelW = 11.6;
        const accomPanelH = 4.74;
        const accomWallTex = createAccommodationWallTexture();
        const accommodationWallMesh = new THREE.Mesh(
            new THREE.PlaneGeometry(accomPanelW, accomPanelH),
            new THREE.MeshBasicMaterial({ map: accomWallTex })
        );
        accommodationWallMesh.rotation.y = Math.PI / 2;
        accommodationWallMesh.position.set(39.55, 2.37, -38.25);
        scene.add(accommodationWallMesh);
        stateRef.current.accommodationWallMesh = accommodationWallMesh;

        // 4 Symmetrical Recessed Warm Ceiling Pin-Spot Downlights crowning the Accommodation feature wall
        [-32.85, -36.45, -40.05, -43.65].forEach((pz) => {
            const ring = new THREE.Mesh(new THREE.RingGeometry(0.052, 0.084, 20), pinBezelMat);
            ring.rotation.x = Math.PI / 2;
            ring.position.set(40.25, 4.724, pz);
            r3CeilingPinsGroup.add(ring);

            const disc = new THREE.Mesh(new THREE.CircleGeometry(0.052, 18), r3PinCoreMat);
            disc.rotation.x = Math.PI / 2;
            disc.position.set(40.25, 4.72, pz);
            r3CeilingPinsGroup.add(disc);

            const halo = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.68), r3PinHaloMat);
            halo.rotation.x = Math.PI / 2;
            halo.position.set(40.25, 4.705, pz);
            r3CeilingPinsGroup.add(halo);
        });

        // Left & Right 3D Fluted Bronze Pilasters + Vertical Inner Gold LED Coves + Glowing Up/Down Sconces
        const accomSconceBodyMat = new THREE.MeshStandardMaterial({
            color: 0x161413,
            roughness: 0.42,
            metalness: 0.55,
        });
        const accomSconceGlowMat = new THREE.MeshBasicMaterial({
            map: sconceGlowTex,
            transparent: true,
            opacity: 0.88,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide,
        });

        [-1, 1].forEach((side) => {
            // side = -1 -> right edge of screen (z = -44.05..-44.99); side = +1 -> left edge (z = -32.45..-31.51)
            const innerEdgeZ = -38.25 + side * (accomPanelW / 2); // -44.05 or -32.45
            const pilasterCenterZ = innerEdgeZ + side * 0.47;

            // Full-height razor-crisp glowing warm-gold vertical LED cove along the inner pilaster edge
            const vLed = new THREE.Mesh(
                new THREE.BoxGeometry(0.034, accomPanelH, 0.036),
                shrineLedCoreMat
            );
            vLed.position.set(39.58, 2.37, innerEdgeZ);
            scene.add(vLed);

            // Smooth exponential golden cove wash radiating inward across the charcoal panel edge
            const washW = 0.85;
            const vGlow = new THREE.Mesh(new THREE.PlaneGeometry(washW, accomPanelH), sideCoveWashMat);
            // Plane rotated +90° around Y: local -X (BRIGHT) is +Z, local +X (ZERO) is -Z
            // For side = +1 (left edge, +Z): bright at +Z fading toward -Z -> rotation.y = Math.PI / 2
            // For side = -1 (right edge, -Z): bright at -Z fading toward +Z -> rotation.y = -Math.PI / 2
            vGlow.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
            vGlow.position.set(39.568, 2.37, innerEdgeZ - side * (washW / 2));
            scene.add(vGlow);

            // Recessed dark shadow backing channel behind the 5 sculpted bronze flutes
            const pilasterBack = new THREE.Mesh(
                new THREE.BoxGeometry(0.14, accomPanelH, 0.94),
                pilasterChannelMat
            );
            pilasterBack.position.set(39.57, 2.37, pilasterCenterZ);
            scene.add(pilasterBack);

            // 5 clearly sculpted 3D vertical warm-bronze fluted columns with dual champagne highlights
            for (let f = 0; f < 5; f++) {
                const fz = innerEdgeZ + side * (0.12 + f * 0.175);
                const rib = new THREE.Mesh(
                    new THREE.BoxGeometry(0.12, accomPanelH, 0.095),
                    flutedRibMat
                );
                rib.position.set(39.65, 2.37, fz);
                scene.add(rib);

                const rimA = new THREE.Mesh(
                    new THREE.BoxGeometry(0.124, accomPanelH, 0.018),
                    flutedInnerRimMat
                );
                rimA.position.set(39.652, 2.37, fz - side * 0.046);
                scene.add(rimA);

                const rimB = new THREE.Mesh(
                    new THREE.BoxGeometry(0.124, accomPanelH, 0.016),
                    flutedInnerRimMat
                );
                rimB.position.set(39.652, 2.37, fz + side * 0.046);
                scene.add(rimB);
            }

            // Centered Matte-Black Cylindrical Up/Down Architectural Wall Sconce on each fluted pilaster!
            const sconceY = 2.48;
            const sconceBody = new THREE.Mesh(
                new THREE.CylinderGeometry(0.068, 0.068, 0.28, 20),
                accomSconceBodyMat
            );
            sconceBody.position.set(39.77, sconceY, pilasterCenterZ);
            scene.add(sconceBody);

            const sconceBracket = new THREE.Mesh(
                new THREE.BoxGeometry(0.12, 0.06, 0.06),
                accomSconceBodyMat
            );
            sconceBracket.position.set(39.7, sconceY, pilasterCenterZ);
            scene.add(sconceBracket);

            // Glowing top & bottom warm tungsten lenses on the cylindrical sconce
            const sconceTopCap = new THREE.Mesh(new THREE.CircleGeometry(0.062, 16), r3PinCoreMat);
            sconceTopCap.rotation.x = -Math.PI / 2;
            sconceTopCap.position.set(39.77, sconceY + 0.142, pilasterCenterZ);
            scene.add(sconceTopCap);

            const sconceBotCap = new THREE.Mesh(new THREE.CircleGeometry(0.062, 16), r3PinCoreMat);
            sconceBotCap.rotation.x = Math.PI / 2;
            sconceBotCap.position.set(39.77, sconceY - 0.142, pilasterCenterZ);
            scene.add(sconceBotCap);

            // Warm golden double up-and-down light cones washing vertically along the bronze flutes!
            const sconceCone = new THREE.Mesh(
                new THREE.PlaneGeometry(0.88, 2.2),
                accomSconceGlowMat
            );
            sconceCone.rotation.y = Math.PI / 2;
            sconceCone.position.set(39.725, sconceY, pilasterCenterZ);
            scene.add(sconceCone);

            // Warm physical PointLight illuminating the bronze flutes & adjacent veined marble corner
            const sconceLight = new THREE.PointLight(0xffcb82, 3.2, 6.8, 1.45);
            sconceLight.position.set(40.35, sconceY, pilasterCenterZ);
            scene.add(sconceLight);
        });

        const r3Light = new THREE.PointLight(0xfff0dc, 1.75, 26);
        r3Light.position.set(49.0, 4.15, -38.2);
        scene.add(r3Light);

        // ========================================================================
        // ROOM 3 RIGHT WALL: LAST-YEAR GALLERY STRUCTURE ON CALACATTA MARBLE
        // x = 58.5, z: -45.5 .. -35.6 (Center z = -40.55)
        // ========================================================================
        const galleryTitleTex = createGalleryWallTitleTexture();
        const galleryTitleMesh = new THREE.Mesh(
            new THREE.PlaneGeometry(5.0, 0.56),
            new THREE.MeshBasicMaterial({ map: galleryTitleTex, transparent: true })
        );
        galleryTitleMesh.rotation.y = -Math.PI / 2;
        galleryTitleMesh.position.set(58.45, 4.28, -40.55);
        scene.add(galleryTitleMesh);

        // 3 horizontal scrolling marquee rows mirroring last year's Gallery.jsx
        const row1GalleryUrls = ROOM3_GALLERY_URLS.slice(0, 13);
        const row2GalleryUrls = ROOM3_GALLERY_URLS.slice(12).reverse();
        const row3ShuffledIndices = [11, 2, 24, 6, 18, 1, 13, 7, 20, 4, 16, 8, 22];
        const row3GalleryUrls = row3ShuffledIndices.map((idx) => ROOM3_GALLERY_URLS[idx]).filter(Boolean);

        const galleryRow1Tex = createGalleryMarqueeRowTexture(row1GalleryUrls);
        const galleryRow2Tex = createGalleryMarqueeRowTexture(row2GalleryUrls);
        const galleryRow3Tex = createGalleryMarqueeRowTexture(
            row3GalleryUrls.length > 0 ? row3GalleryUrls : ROOM3_GALLERY_URLS.slice(0, 13)
        );

        [
            { tex: galleryRow1Tex, y: 3.36 },
            { tex: galleryRow2Tex, y: 2.16 },
            { tex: galleryRow3Tex, y: 0.96 },
        ].forEach(({ tex, y }) => {
            const rowMesh = new THREE.Mesh(
                new THREE.PlaneGeometry(9.4, 1.04),
                new THREE.MeshBasicMaterial({ map: tex, transparent: true })
            );
            rowMesh.rotation.y = -Math.PI / 2;
            rowMesh.position.set(58.45, y, -40.55);
            scene.add(rowMesh);
        });

        // Centered 16:9 Featured Video Bezel & Placeholder Screen over Row 2 (Warm Obsidian + Champagne Gold)
        const galleryVidFrameBezel = new THREE.Mesh(
            new THREE.BoxGeometry(0.06, 2.24, 3.86),
            new THREE.MeshStandardMaterial({
                color: 0x160f09,
                roughness: 0.35,
                metalness: 0.65,
            })
        );
        galleryVidFrameBezel.position.set(58.39, 2.16, -40.55);
        scene.add(galleryVidFrameBezel);

        // Champagne-gold border rails framing the 16:9 featured video
        const galleryVidGoldMat = new THREE.MeshStandardMaterial({
            color: 0xd9b16c,
            emissive: 0x624214,
            emissiveIntensity: 0.35,
            roughness: 0.25,
            metalness: 0.85,
        });
        const galTopRail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.045, 3.9), galleryVidGoldMat);
        galTopRail.position.set(58.38, 2.16 + 1.12, -40.55);
        scene.add(galTopRail);
        const galBotRail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.045, 3.9), galleryVidGoldMat);
        galBotRail.position.set(58.38, 2.16 - 1.12, -40.55);
        scene.add(galBotRail);
        [-1, 1].forEach((side) => {
            const galSideRail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.285, 0.045), galleryVidGoldMat);
            galSideRail.position.set(58.38, 2.16, -40.55 + side * 1.93);
            scene.add(galSideRail);
        });

        const galleryVidPlaceholderTex = createGalleryVideoPlaceholderTexture(ROOM3_GALLERY_URLS[0]);
        const galleryVidScreen = new THREE.Mesh(
            new THREE.PlaneGeometry(3.68, 2.07),
            new THREE.MeshBasicMaterial({ map: galleryVidPlaceholderTex })
        );
        galleryVidScreen.rotation.y = -Math.PI / 2;
        galleryVidScreen.position.set(58.35, 2.16, -40.55);
        scene.add(galleryVidScreen);

        // 3 Recessed Warm Ceiling Pin-Spot Downlights crowning the Room 3 Gallery Wall
        [-37.2, -40.55, -43.9].forEach((pz) => {
            const ring = new THREE.Mesh(new THREE.RingGeometry(0.052, 0.084, 20), pinBezelMat);
            ring.rotation.x = Math.PI / 2;
            ring.position.set(57.8, 4.724, pz);
            r3CeilingPinsGroup.add(ring);

            const disc = new THREE.Mesh(new THREE.CircleGeometry(0.052, 18), r3PinCoreMat);
            disc.rotation.x = Math.PI / 2;
            disc.position.set(57.8, 4.72, pz);
            r3CeilingPinsGroup.add(disc);

            const halo = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.68), r3PinHaloMat);
            halo.rotation.x = Math.PI / 2;
            halo.position.set(57.8, 4.705, pz);
            r3CeilingPinsGroup.add(halo);
        });

        const r3GalleryLight = new THREE.PointLight(0xfff0dc, 1.1, 12);
        r3GalleryLight.position.set(55.4, 3.1, -40.55);
        scene.add(r3GalleryLight);

        // ========================================================================
        // PORTAL 3: COOL MAUVE-GREY TWISTED SPIRAL PORTAL ON RIGHT SIDE (00:59)
        // x: 58.5 -> 69.0, z: -33.6
        // ========================================================================
        const portal3 = buildTwistedSpiralPortal({
            startX: 58.5,
            endX: 69.0,
            centerY: 2.2,
            centerZ: -33.6,
            ringCount: 16,
            outerSize: 6.4,
            innerSize: 3.85,
            twistPerRing: -0.135,
            baseHex: 0x867e88,
            darkHex: 0x5c5761,
            edgeHex: 0x2f2b33,
        });
        scene.add(portal3);

        const portal3Light = new THREE.PointLight(0xd2eaff, 2.4, 16);
        portal3Light.position.set(64.0, 2.8, -33.6);
        scene.add(portal3Light);

        // ========================================================================
        // ROOM 4 & 5: "THE NETWORK AGE" + "REGISTER NOW" + "THE NEXT AGE" (00:58 - 01:10)
        // x: 69.0..88.0, z: -43.1..-24.1 (Aligned dead-center with right-side Portal 3 at z = -33.6!)
        // ========================================================================
        const cyberFloorTex = createCyberFloorTexture();
        const r4Floor = new THREE.Mesh(
            new THREE.PlaneGeometry(19.0, 19.0),
            new THREE.MeshStandardMaterial({ map: cyberFloorTex, roughness: 0.3, metalness: 0.1 })
        );
        r4Floor.rotation.x = -Math.PI / 2;
        r4Floor.position.set(78.5, 0, -33.6);
        scene.add(r4Floor);

        // Clean sleek white-slate entry back wall around Portal 3
        const cyberWallMat = new THREE.MeshStandardMaterial({ color: 0xbac7d2, roughness: 0.45 });
        const r4BackLeft = new THREE.Mesh(new THREE.PlaneGeometry(7.5, 5.2), cyberWallMat);
        r4BackLeft.rotation.y = Math.PI / 2;
        r4BackLeft.position.set(69.0, 2.6, -39.35);
        scene.add(r4BackLeft);

        const r4BackRight = new THREE.Mesh(new THREE.PlaneGeometry(7.5, 5.2), cyberWallMat);
        r4BackRight.rotation.y = Math.PI / 2;
        r4BackRight.position.set(69.0, 2.6, -27.85);
        scene.add(r4BackRight);

        // LEFT WALL MURAL: "CHAPTER 04 / THE NETWORK AGE" (00:59 - 01:02)
        const networkMuralTex = createMuralTexture({
            imageSrc: muralNetworkImg,
            eyebrow: "CHAPTER 04",
            eyebrowColor: "#54c8ff",
            titleLines: ["THE NETWORK AGE"],
            subtitle: "Build, break, repeat — hackathons, workshops and competitions",
            subtitleStyle: "sans",
            layout: "bottom-left",
            scrimSide: "bottom",
        });

        const networkMural = new THREE.Mesh(
            new THREE.PlaneGeometry(19.0, 5.2),
            new THREE.MeshBasicMaterial({ map: networkMuralTex })
        );
        networkMural.position.set(78.5, 2.6, -43.05);
        scene.add(networkMural);

        // RIGHT WALL MURAL: "CHAPTER 05 / THE NEXT AGE" (01:05 - 01:09)
        const nextMuralTex = createMuralTexture({
            imageSrc: muralNextImg,
            eyebrow: "CHAPTER 05",
            eyebrowColor: "#54c8ff",
            titleLines: ["THE NEXT AGE"],
            subtitle: "Asia's largest technical & entrepreneurial festival — the 33rd edition",
            subtitleStyle: "sans",
            layout: "bottom-left",
            scrimSide: "bottom",
        });

        const nextMural = new THREE.Mesh(
            new THREE.PlaneGeometry(19.0, 5.2),
            new THREE.MeshBasicMaterial({ map: nextMuralTex })
        );
        nextMural.rotation.y = Math.PI;
        nextMural.position.set(78.5, 2.6, -24.15);
        scene.add(nextMural);

        // Clean sleek cyber wall header beams
        const cyberBeamMat = new THREE.MeshStandardMaterial({ color: 0x162230, roughness: 0.7 });
        const r4LeftBeam = new THREE.Mesh(new THREE.BoxGeometry(19.2, 0.24, 0.25), cyberBeamMat);
        r4LeftBeam.position.set(78.5, 5.25, -43.05);
        scene.add(r4LeftBeam);
        const r4RightBeam = new THREE.Mesh(new THREE.BoxGeometry(19.2, 0.24, 0.25), cyberBeamMat);
        r4RightBeam.position.set(78.5, 5.25, -24.15);
        scene.add(r4RightBeam);

        // CENTER FLOATING HOLOGRAPHIC "REGISTER NOW" ASSEMBLY (00:58 - 01:10)
        const holoGroup = new THREE.Group();
        holoGroup.position.set(80.6, 2.62, -33.6);
        holoGroup.rotation.y = -Math.PI / 2; // Faces -X (toward entering camera)

        // Back Translucent Glowing Cyan Glass Wing Panel (Neural Network + Humanoid Robot)
        const wingTex = createHologramWingTexture();
        const holoWings = new THREE.Mesh(
            new THREE.PlaneGeometry(9.6, 4.15),
            new THREE.MeshBasicMaterial({
                map: wingTex,
                transparent: true,
                opacity: 0.88,
                side: THREE.DoubleSide,
            })
        );
        holoWings.position.set(0, 0, -0.22);
        holoGroup.add(holoWings);

        // Front Dark Midnight-Blue Interactive Register Screen
        const registerPanelTex = createRegisterPanelTexture();
        const registerPanel = new THREE.Mesh(
            new THREE.PlaneGeometry(6.15, 3.55),
            new THREE.MeshBasicMaterial({ map: registerPanelTex })
        );
        registerPanel.position.set(0, 0.04, 0.06);
        holoGroup.add(registerPanel);
        stateRef.current.registerPanelMesh = registerPanel;

        scene.add(holoGroup);

        // Floating Crisp White/Cyan Ambient Data Particles inside Room 4/5 (00:58 - 01:10)
        const snowCount = 240;
        const snowPos = new Float32Array(snowCount * 3);
        for (let i = 0; i < snowCount; i++) {
            snowPos[i * 3] = 69.5 + Math.random() * 18;
            snowPos[i * 3 + 1] = 0.25 + Math.random() * 5.2;
            snowPos[i * 3 + 2] = -42.6 + Math.random() * 18;
        }
        const snowGeo = new THREE.BufferGeometry();
        snowGeo.setAttribute("position", new THREE.BufferAttribute(snowPos, 3));
        const room4Snow = new THREE.Points(
            snowGeo,
            new THREE.PointsMaterial({ color: 0xe6f8ff, size: 0.09, transparent: true, opacity: 0.85 })
        );
        scene.add(room4Snow);

        const r4Light1 = new THREE.PointLight(0xd8f3ff, 2.8, 32);
        r4Light1.position.set(75.5, 4.6, -33.6);
        scene.add(r4Light1);

        const r4Light2 = new THREE.PointLight(0x6ad4ff, 2.2, 24);
        r4Light2.position.set(80.2, 3.0, -33.6);
        scene.add(r4Light2);

        // ========================================================================
        // RAYCASTER FOR CLICKING THE 3D "REGISTER NOW" HOLOGRAM PANEL
        // ========================================================================
        const raycaster = new THREE.Raycaster();
        const pointer = new THREE.Vector2();

        const handleCanvasClick = (e) => {
            const p = stateRef.current.currentProgress;
            const inRegisterZone = p >= 0.855 && p <= 0.96;
            const inAccomZone = p >= 0.758 && p <= 0.785;
            const inShrineSpotZone = p >= 0.70 && p <= 0.79;
            const inRoom2Left = p >= 0.368 && p <= 0.498;
            const inRoom2Right = p >= 0.542 && p <= 0.656;
            if (!inRegisterZone && !inAccomZone && !inShrineSpotZone && !inRoom2Left && !inRoom2Right) return;

            const rect = renderer.domElement.getBoundingClientRect();
            pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
            raycaster.setFromCamera(pointer, camera);

            if (inShrineSpotZone && stateRef.current.shrineSpotTargets.length > 0) {
                const hits = raycaster.intersectObjects(stateRef.current.shrineSpotTargets, false);
                if (hits.length > 0) {
                    handleAdminRef.current();
                    return;
                }
            }

            if ((inRoom2Left || inRoom2Right) && stateRef.current.summitDisplays.length > 0) {
                const startIdx = inRoom2Left ? 0 : 5;
                const endIdx = inRoom2Left ? 5 : 9;
                let bestIdx = -1;
                let bestDist = Infinity;
                for (let idx = startIdx; idx < endIdx; idx++) {
                    const dx = Math.abs(camera.position.x - stateRef.current.summitDisplays[idx].worldX);
                    if (dx < bestDist) {
                        bestDist = dx;
                        bestIdx = idx;
                    }
                }
                if (bestIdx >= 0 && stateRef.current.summitDisplays[bestIdx]?.artMesh) {
                    const hits = raycaster.intersectObject(stateRef.current.summitDisplays[bestIdx].artMesh);
                    if (hits.length > 0 && ROOM2_EVENTS[bestIdx]) {
                        handleRoom2EventRef.current(ROOM2_EVENTS[bestIdx]);
                        return;
                    }
                }
            }

            if (inRegisterZone && stateRef.current.registerPanelMesh) {
                const hits = raycaster.intersectObject(stateRef.current.registerPanelMesh);
                if (hits.length > 0) {
                    handleRegister();
                    return;
                }
            }
            if (inAccomZone && stateRef.current.accommodationWallMesh) {
                const hits = raycaster.intersectObject(stateRef.current.accommodationWallMesh);
                if (hits.length > 0) {
                    handleAccommodation("room3");
                }
            }
        };
        renderer.domElement.addEventListener("click", handleCanvasClick);

        // ========================================================================
        // ANIMATION LOOP (60FPS LERPED CAMERA, GEARS, PARTICLES, DYNAMIC SPOTLIGHTS)
        // ========================================================================
        let animId;
        const clock = new THREE.Clock();
        const lookTarget = new THREE.Vector3();
        const galVidTL = new THREE.Vector3(58.35, 2.16 + 1.035, -40.55 - 1.84);
        const galVidBR = new THREE.Vector3(58.35, 2.16 - 1.035, -40.55 + 1.84);
        const projTL = new THREE.Vector3();
        const projBR = new THREE.Vector3();

        const animate = () => {
            animId = requestAnimationFrame(animate);
            const dt = Math.min(clock.getDelta(), 0.05);
            const elapsed = clock.getElapsedTime();

            // Ultra-smooth inertial scroll tracking
            const s = stateRef.current;
            s.currentProgress += (s.targetProgress - s.currentProgress) * Math.min(1, dt * 6.5);
            s.smoothMouseX += (s.mouseX - s.smoothMouseX) * Math.min(1, dt * 4.5);
            s.smoothMouseY += (s.mouseY - s.smoothMouseY) * Math.min(1, dt * 4.5);

            const camSample = sampleCameraPath(s.currentProgress);
            camera.position.set(camSample.pos[0], camSample.pos[1], camSample.pos[2]);

            // Subtle delicate cursor look parallax (exact museum feel of reference video)
            const px = s.smoothMouseX * 0.42;
            const py = s.smoothMouseY * 0.24;
            lookTarget.set(camSample.look[0], camSample.look[1] + py, camSample.look[2]);

            // Apply horizontal look offset perpendicular to camera forward vector
            const fwdX = camSample.look[0] - camSample.pos[0];
            const fwdZ = camSample.look[2] - camSample.pos[2];
            const fwdLen = Math.hypot(fwdX, fwdZ) || 1;
            const rightX = -fwdZ / fwdLen;
            const rightZ = fwdX / fwdLen;
            lookTarget.x += rightX * px;
            lookTarget.z += rightZ * px;

            camera.lookAt(lookTarget);
            camera.updateMatrixWorld();

            // Scroll Room 3 Gallery Wall 3 photo marquee rows & project live video frame onto 3D canvas rect
            if (s.currentProgress >= 0.68 && s.currentProgress <= 0.87) {
                galleryRow1Tex.offset.x = (galleryRow1Tex.offset.x - dt * 0.018) % 1;
                galleryRow2Tex.offset.x = (galleryRow2Tex.offset.x + dt * 0.011) % 1;
                galleryRow3Tex.offset.x = (galleryRow3Tex.offset.x - dt * 0.016) % 1;
            }

            if (galleryVideoOverlayRef.current && s.currentProgress >= 0.802 && s.currentProgress <= 0.830) {
                projTL.copy(galVidTL).project(camera);
                projBR.copy(galVidBR).project(camera);
                if (projTL.z <= 1 && projBR.z <= 1) {
                    const vw = renderer.domElement.clientWidth || window.innerWidth;
                    const vh = renderer.domElement.clientHeight || window.innerHeight;
                    const x0 = (projTL.x * 0.5 + 0.5) * vw;
                    const y0 = (-projTL.y * 0.5 + 0.5) * vh;
                    const x1 = (projBR.x * 0.5 + 0.5) * vw;
                    const y1 = (-projBR.y * 0.5 + 0.5) * vh;
                    const left = Math.min(x0, x1);
                    const top = Math.min(y0, y1);
                    const boxW = Math.abs(x1 - x0);
                    const boxH = Math.abs(y1 - y0);
                    if (boxW >= 40 && boxH >= 40) {
                        const elStyle = galleryVideoOverlayRef.current.style;
                        elStyle.left = `${left.toFixed(1)}px`;
                        elStyle.top = `${top.toFixed(1)}px`;
                        elStyle.width = `${boxW.toFixed(1)}px`;
                        elStyle.height = `${boxH.toFixed(1)}px`;
                    }
                }
            }

            // Rotate interlocking brass gears in Room 1 in exact tooth ratio sync (16 : 11)
            bigGear.rotation.z = -elapsed * 0.24;
            smallGear.rotation.z = elapsed * 0.24 * (16 / 11);

            // Gentle levitation of the floating holographic Register Now panel
            holoGroup.position.y = 2.62 + Math.sin(elapsed * 1.4) * 0.045;

            // Graceful slow rotation & subtle living shimmer on the twin Room 3 ceiling Jhumars
            shrineJhumars.forEach((jhumar, idx) => {
                jhumar.rotation.y = elapsed * 0.32 * (idx === 0 ? 1 : -1);
            });
            jhumarPointLights.forEach((jLight, idx) => {
                jLight.intensity = 2.35 + Math.sin(elapsed * 2.4 + idx * 1.1) * 0.12;
            });

            // Living Room 3 Sanctuary Animation: Flickering Brass Samai & Thali Diya Flames + Curling Agarbatti Smoke
            const flicker =
                1.0 +
                Math.sin(elapsed * 11.5) * 0.055 +
                Math.sin(elapsed * 19.3) * 0.035 +
                Math.cos(elapsed * 7.1) * 0.025;
            divaFlameGroup.scale.set(0.95 + (flicker - 1) * 0.6, flicker, 0.95 + (flicker - 1) * 0.6);
            divaFlameGroup.rotation.z = Math.sin(elapsed * 6.4) * 0.045;
            divaPointLight.intensity = 2.2 * flicker;
            divaHaloMat.opacity = 0.42 + (flicker - 0.92) * 0.65;

            const flicker2 =
                1.0 +
                Math.sin(elapsed * 10.2 + 1.4) * 0.05 +
                Math.cos(elapsed * 17.6 + 0.8) * 0.032;
            thaliFlameGroup.scale.set(0.95 + (flicker2 - 1) * 0.6, flicker2, 0.95 + (flicker2 - 1) * 0.6);
            thaliFlameGroup.rotation.z = Math.cos(elapsed * 5.8 + 1.1) * 0.04;
            thaliPointLight.intensity = 2.0 * flicker2;
            thaliHaloMat.opacity = 0.4 + (flicker2 - 0.92) * 0.6;

            // Ethereal curling incense smoke rising gently from all 3 agarbatti ember tips
            for (let i = 0; i < incenseSmokeWisps.length; i++) {
                const w = incenseSmokeWisps[i];
                const age = (elapsed * 0.24 + w.phase) % 1.0;
                const rise = age * 0.92;
                const swayX = Math.sin(age * Math.PI * 2.8 + elapsed * 1.1 + w.driftSeed) * (0.025 + age * 0.09);
                const swayZ = Math.cos(age * Math.PI * 2.1 + elapsed * 0.9 + w.driftSeed) * (0.015 + age * 0.05);
                w.mesh.position.set(w.tip.x + swayX, w.tip.y + 0.02 + rise, w.tip.z + swayZ);
                const s = 0.36 + age * 1.65;
                w.mesh.scale.set(s, s * 1.25, 1);
                w.mesh.rotation.z = age * 1.4 + w.driftSeed;
                const fadeIn = Math.min(1, age / 0.14);
                const fadeOut = Math.pow(Math.max(0, 1 - age), 1.35);
                w.mat.opacity = fadeIn * fadeOut * 0.34;
            }

            // Enable Room 2, Portal 2 & Room 3 real-time marble floor reflections only when nearby for optimal FPS
            r2Reflector.visible = s.currentProgress >= 0.24 && s.currentProgress <= 0.72;
            portal2Reflector.visible = s.currentProgress >= 0.62 && s.currentProgress <= 0.78;
            r3Reflector.visible = s.currentProgress >= 0.69 && s.currentProgress <= 0.86;

            // Soften Room 3 floor reflection when facing Accommodation or Gallery walls so UI & wall stay crisp
            let accomReflectFade = 0;
            if (s.currentProgress > 0.754 && s.currentProgress < 0.788) {
                if (s.currentProgress < 0.764) {
                    accomReflectFade = (s.currentProgress - 0.754) / 0.01;
                } else if (s.currentProgress <= 0.778) {
                    accomReflectFade = 1;
                } else {
                    accomReflectFade = (0.788 - s.currentProgress) / 0.01;
                }
                accomReflectFade = accomReflectFade * accomReflectFade * (3 - 2 * accomReflectFade);
            }
            let galleryReflectFade = 0;
            if (s.currentProgress > 0.798 && s.currentProgress < 0.834) {
                if (s.currentProgress < 0.808) {
                    galleryReflectFade = (s.currentProgress - 0.798) / 0.01;
                } else if (s.currentProgress <= 0.824) {
                    galleryReflectFade = 1;
                } else {
                    galleryReflectFade = (0.834 - s.currentProgress) / 0.01;
                }
                galleryReflectFade = galleryReflectFade * galleryReflectFade * (3 - 2 * galleryReflectFade);
            }
            r3FloorGlazeMat.opacity = Math.max(0.6 + accomReflectFade * 0.28, 0.6 + galleryReflectFade * 0.22);

            // STRICT SINGLE-EVENT WARM AESTHETIC SPOTLIGHT:
            // Turns ON ONLY for the single event or workshop currently focused on screen!
            let activeIdx = -1;
            const inLeftGallery = s.currentProgress >= 0.368 && s.currentProgress <= 0.498;
            const inRightGallery = s.currentProgress >= 0.542 && s.currentProgress <= 0.656;

            if (inLeftGallery || inRightGallery) {
                const startIdx = inLeftGallery ? 0 : 5;
                const endIdx = inLeftGallery ? 5 : 9;
                let bestDist = Infinity;
                for (let idx = startIdx; idx < endIdx; idx++) {
                    const dx = Math.abs(camera.position.x - summitDisplays[idx].worldX);
                    if (dx < bestDist) {
                        bestDist = dx;
                        activeIdx = idx;
                    }
                }
            }

            const lerpSpeed = Math.min(1, dt * 7.5);
            summitDisplays.forEach((d, idx) => {
                const targetFocus = idx === activeIdx ? 1.0 : 0.0;
                d.focusVal += (targetFocus - d.focusVal) * lerpSpeed;
                const f = d.focusVal;

                // Warm parabolic architectural wall-wash scallop & soft ambient halo — strictly 0 when not focused!
                d.beamMat.opacity = f * 0.92;
                d.wallPoolMat.opacity = f * 0.65;

                // Warm tungsten track spotlight lens glow
                d.fixtureLensMat.color.setRGB(
                    0.14 + f * 0.86,
                    0.10 + f * 0.78,
                    0.07 + f * 0.56
                );

                // Ultra-thin brushed champagne-gold frame gleams warmly ONLY on the focused exhibit
                d.goldFrameMat.color.setRGB(
                    0.54 + f * 0.44,
                    0.42 + f * 0.40,
                    0.26 + f * 0.30
                );
                d.goldFrameMat.emissive.setRGB(0.28 + f * 0.42, 0.19 + f * 0.28, 0.08 + f * 0.14);
                d.goldFrameMat.emissiveIntensity = 0.06 + f * 0.68;

                // Full-bleed poster blooms to 100% clarity under the warm spotlight, softly dimmed otherwise
                const artTint = 0.6 + f * 0.4;
                d.artMat.color.setRGB(artTint, artTint * (0.97 + f * 0.03), artTint * (0.92 + f * 0.08));

                // Clean 2-line exhibit label rises to full crispness under spotlight
                d.labelMat.opacity = 0.5 + f * 0.5;
            });

            // Dynamically aim the real 3D warm tungsten SpotLight ONLY onto the active focused exhibit
            if (activeIdx >= 0) {
                const active = summitDisplays[activeIdx];
                const f = active.focusVal;
                focusSpotLight.position.set(
                    active.worldX,
                    4.52,
                    active.worldZ + active.facingZ * 1.15
                );
                focusSpotTarget.position.set(active.worldX, 2.24, active.worldZ);
                focusSpotTarget.updateMatrixWorld();
                focusSpotLight.intensity = f * 20.0;
            } else {
                focusSpotLight.intensity += (0 - focusSpotLight.intensity) * lerpSpeed;
            }

            // Gently float Room 4/5 white/cyan data particles
            const sArr = room4Snow.geometry.attributes.position.array;
            for (let i = 0; i < snowCount; i++) {
                sArr[i * 3 + 1] += dt * (0.12 + (i % 4) * 0.025);
                if (sArr[i * 3 + 1] > 5.4) sArr[i * 3 + 1] = 0.25;
            }
            room4Snow.geometry.attributes.position.needsUpdate = true;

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
            cancelAnimationFrame(animId);
            window.removeEventListener("resize", handleResize);
            renderer.domElement.removeEventListener("click", handleCanvasClick);
            if (r2Reflector && typeof r2Reflector.dispose === "function") {
                r2Reflector.dispose();
            }
            if (portal2Reflector && typeof portal2Reflector.dispose === "function") {
                portal2Reflector.dispose();
            }
            if (r3Reflector && typeof r3Reflector.dispose === "function") {
                r3Reflector.dispose();
            }
            if (container && renderer.domElement.parentNode === container) {
                container.removeChild(renderer.domElement);
            }
            renderer.dispose();
        };
    }, [handleRegister, handleAccommodation]);

    // ==========================================================================
    // CONTINUOUS SCROLL-DRIVEN UI STATES (EXACT MATCH TO VIDEO)
    // ==========================================================================
    // Hero Panel slides horizontally LEFT from progress 0.00 -> 0.088
    const heroSlideRatio = Math.min(Math.max(progress / 0.088, 0), 1);
    const heroTranslateX = -(heroSlideRatio * 106); // exits cleanly left

    // "SCROLL TO VISIT" indicator visible on right peeking wall initially
    const scrollHintOpacity = Math.max(0, 1 - progress / 0.04);

    // Active Room 2 event/workshop CTA pill (visible when scrolled directly to a framed exhibit)
    const activeRoom2Event = getActiveRoom2Event(progress);
    const displayedRoom2Event = activeRoom2Event || lastRoom2Event;

    // Bottom-center floating "EXPLORE & REGISTER FOR ACCOMMODATION" button visible at Room 3 Accommodation wall
    const showAccommodationBtn = progress >= 0.760 && progress <= 0.783;

    // Live centered 16:9 Featured Video overlay locked onto the Room 3 Gallery Wall frame
    const showGalleryVideo = progress >= 0.804 && progress <= 0.828;

    // Bottom-center floating "REGISTER NOW" button visible in Room 4/5 (01:02 - 01:10)
    const showRoomRegisterBtn = progress >= 0.868 && progress < 0.958;

    // FAQ full-screen black section fades in smoothly at progress >= 0.958 (01:11 - 01:14)
    const faqVisible = progress >= 0.958;

    // Bottom-left Chapter Indicator Label & Accent Color
    let chapterLabel = "THE AGE OF GRAVITY";
    let chapterTheme = "amber";
    if (progress >= 0.914) {
        chapterLabel = "THE NEXT AGE";
        chapterTheme = "cyan";
    } else if (progress >= 0.85) {
        chapterLabel = "THE NETWORK AGE";
        chapterTheme = "cyan";
    } else if (progress >= 0.67) {
        chapterLabel = "THE SPACE AGE";
        chapterTheme = "coral";
    } else if (progress >= 0.285) {
        chapterLabel = "THE AGE OF IDEAS";
        chapterTheme = "amber";
    }

    return (
        <div className="tk27-scroll-track" ref={scrollTrackRef}>
            {/* ====================================================================
          1. FULLSCREEN FIXED 3D WEBGL MUSEUM VIEWPORT (Always live behind Hero!)
          ==================================================================== */}
            <div className="tk27-webgl-stage" ref={mountRef} />

            {/* ====================================================================
          2. SLIDING HERO OVERLAY PANEL (Left ~76vw so Room 1 peeks on right!)
          Matches 00:00 - 00:06 EXACTLY
          ==================================================================== */}
            <section
                className="tk27-hero-panel"
                style={{
                    transform: `translate3d(${heroTranslateX}%, 0, 0)`,
                    pointerEvents: heroSlideRatio > 0.85 ? "none" : "auto",
                }}
            >
                <div className="tk27-hero-inner">
                    {/* Left Hero Copy + Decorative Copper PCB Traces + REGISTER NOW */}
                    <div className="tk27-hero-left">
                        <div className="tk27-hero-brand-lockup">
                            <img
                                src={navonmeshLogoImg}
                                alt="Navonmesh'27 Logo"
                                className="tk27-hero-logo"
                            />
                            <h1 className="tk27-hero-wordmark">NAVONMESH&apos;27</h1>
                        </div>
                        <p className="tk27-hero-desc">
                            The 33rd edition of Asia&apos;s largest technical and entrepreneurial
                            festival. A celebration of innovation, technology, and engineering
                            excellence.
                        </p>

                        {/* Circuit Board Micro-Trace & IC Chip Decoration + REGISTER NOW Pill */}
                        <div className="tk27-hero-cta-zone">
                            <svg
                                className="tk27-cta-pcb-svg"
                                viewBox="0 0 460 150"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true"
                            >
                                {/* Upper horizontal PCB trace leading to IC microchip */}
                                <path
                                    d="M0 58 H165 L188 35 H270"
                                    stroke="rgba(212, 146, 78, 0.34)"
                                    strokeWidth="1.2"
                                />
                                <path
                                    d="M110 58 L132 82 H242 L262 62 H276"
                                    stroke="rgba(212, 146, 78, 0.25)"
                                    strokeWidth="1.1"
                                />
                                <path
                                    d="M210 105 H285 L312 78 H345"
                                    stroke="rgba(212, 146, 78, 0.22)"
                                    strokeWidth="1.1"
                                />
                                <path
                                    d="M20 132 H155 L176 112 H240"
                                    stroke="rgba(212, 146, 78, 0.2)"
                                    strokeWidth="1"
                                />
                                {/* Solder dots */}
                                <circle cx="165" cy="58" r="2.2" fill="#d99752" fillOpacity="0.65" />
                                <circle cx="132" cy="82" r="2.2" fill="#d99752" fillOpacity="0.55" />
                                <circle cx="345" cy="78" r="2.6" stroke="#e4a964" strokeWidth="1.2" />
                                <circle cx="240" cy="112" r="2.2" fill="#d99752" fillOpacity="0.5" />

                                {/* Crisp Miniature IC Microchip (Exact detail from 00:00!) */}
                                <g transform="translate(278, 16)">
                                    <rect
                                        x="6"
                                        y="6"
                                        width="28"
                                        height="28"
                                        rx="2"
                                        stroke="rgba(232, 174, 112, 0.72)"
                                        strokeWidth="1.3"
                                        fill="rgba(18, 12, 6, 0.85)"
                                    />
                                    <rect
                                        x="13"
                                        y="13"
                                        width="14"
                                        height="14"
                                        rx="1"
                                        stroke="rgba(232, 174, 112, 0.45)"
                                        strokeWidth="1"
                                    />
                                    {/* IC Pins on all 4 sides */}
                                    {[11, 16, 21, 26, 30].map((pos, idx) => (
                                        <g key={idx}>
                                            <line x1={pos} y1="0" x2={pos} y2="6" stroke="rgba(232, 174, 112, 0.65)" strokeWidth="1.1" />
                                            <line x1={pos} y1="34" x2={pos} y2="40" stroke="rgba(232, 174, 112, 0.65)" strokeWidth="1.1" />
                                            <line x1="0" y1={pos} x2="6" y2={pos} stroke="rgba(232, 174, 112, 0.65)" strokeWidth="1.1" />
                                            <line x1="34" y1={pos} x2="40" y2={pos} stroke="rgba(232, 174, 112, 0.65)" strokeWidth="1.1" />
                                        </g>
                                    ))}
                                </g>
                            </svg>

                            <div className="tk27-hero-cta-group">
                                <button
                                    type="button"
                                    className="tk27-hero-register-btn"
                                    onClick={() => jumpToProgress(0.36)}
                                >
                                    <span className="tk27-btn-label">EXPLORE EVENTS</span>
                                    <span className="tk27-btn-arrow-circle" aria-hidden="true">
                                        →
                                    </span>
                                </button>

                                <button
                                    type="button"
                                    className="tk27-hero-register-btn tk27-hero-cta-secondary"
                                    onClick={() => handleAccommodation("hero")}
                                >
                                    <span className="tk27-btn-label">REGISTER ACCOMMODATION</span>
                                    <span className="tk27-btn-arrow-circle" aria-hidden="true">
                                        →
                                    </span>
                                </button>

                                <button
                                    type="button"
                                    className="tk27-hero-register-btn tk27-hero-cta-secondary"
                                    onClick={() => handleGallery("hero")}
                                >
                                    <span className="tk27-btn-label">EXPLORE GALLERY</span>
                                    <span className="tk27-btn-arrow-circle" aria-hidden="true">
                                        →
                                    </span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Right-Center of Hero Panel: Dense Symmetrical Golden PCB Circuit Tree */}
                    <div className="tk27-hero-tree-col">
                        <TechTreeCanvas />
                    </div>
                </div>
            </section>

            {/* ====================================================================
          3. "SCROLL TO VISIT" HINT OVER THE RIGHT PEEKING 3D WALL (00:00 - 00:05)
          ==================================================================== */}
            {scrollHintOpacity > 0.01 && (
                <div
                    className="tk27-scroll-visit-hint"
                    style={{ opacity: scrollHintOpacity }}
                    onClick={() => jumpToProgress(0.088)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === "Enter" && jumpToProgress(0.088)}
                >
                    <span>SCROLL TO VISIT</span>
                    <div className="tk27-scroll-visit-line" />
                </div>
            )}

            {/* ====================================================================
          4. BOTTOM-LEFT CHAPTER INDICATOR & THIN PROGRESS BAR (00:00 - 01:10)
          ==================================================================== */}
            <div
                className={`tk27-chapter-indicator tk27-theme-${chapterTheme} ${faqVisible ? "hidden" : ""
                    }`}
            >
                <span className="tk27-chapter-name">{chapterLabel}</span>
                <div className="tk27-chapter-bar-track">
                    <div
                        className="tk27-chapter-bar-fill"
                        style={{ width: `${Math.round(progress * 100)}%` }}
                    />
                </div>
            </div>

            {/* ====================================================================
          4A. FLOATING EVENT / WORKSHOP CTA PILL IN ROOM 2
          ==================================================================== */}
            <div
                className={`tk27-event-dock ${activeRoom2Event ? "visible" : ""}`}
            >
                {displayedRoom2Event && (
                    <button
                        type="button"
                        className="tk27-event-cta-btn"
                        onClick={() => activeRoom2Event && handleRoom2Event(activeRoom2Event)}
                        disabled={!activeRoom2Event}
                    >
                        <span className="tk27-event-cta-spark" aria-hidden="true">
                            ✦
                        </span>
                        <span key={displayedRoom2Event.id} className="tk27-event-cta-text">
                            {displayedRoom2Event.buttonLabel}
                        </span>
                        <span className="tk27-event-cta-arrow" aria-hidden="true">
                            →
                        </span>
                    </button>
                )}
            </div>

            {/* ====================================================================
          4B. FLOATING "EXPLORE & REGISTER FOR ACCOMMODATION" PILL IN ROOM 3
          ==================================================================== */}
            <div
                className={`tk27-accom-dock ${showAccommodationBtn ? "visible" : ""
                    }`}
            >
                <button
                    type="button"
                    className="tk27-accom-btn"
                    onClick={() => handleAccommodation("room3")}
                >
                    <span>EXPLORE &amp; REGISTER FOR ACCOMMODATION</span>
                    <span className="tk27-accom-arrow-circle" aria-hidden="true">
                        →
                    </span>
                </button>
            </div>

            {/* ====================================================================
          4C. LIVE FEATURED VIDEO OVERLAY LOCKED TO ROOM 3 GALLERY WALL CENTER
          ==================================================================== */}
            {showGalleryVideo && (
                <div
                    ref={galleryVideoOverlayRef}
                    className="tk27-gallery-video-overlay"
                >
                    <iframe
                        src="https://www.youtube.com/embed/7pBTM8srB-I?rel=0&enablejsapi=1&autoplay=1&mute=1"
                        title="Navonmesh Gallery Feature Video"
                        allow="autoplay; encrypted-media; fullscreen"
                        allowFullScreen
                    />
                </div>
            )}

            {/* ====================================================================
          4D. FLOATING "EXPLORE GALLERY" PILL BUTTON AT ROOM 3 GALLERY WALL
          ==================================================================== */}
            <div
                className={`tk27-accom-dock ${showGalleryVideo ? "visible" : ""
                    }`}
            >
                <button
                    type="button"
                    className="tk27-accom-btn"
                    onClick={() => handleGallery("room3")}
                >
                    <span>EXPLORE GALLERY</span>
                    <span className="tk27-accom-arrow-circle" aria-hidden="true">
                        →
                    </span>
                </button>
            </div>

            {/* ====================================================================
          5. FLOATING "REGISTER NOW" PILL BUTTON IN ROOM 4/5 (01:02 - 01:10)
          ==================================================================== */}
            <div
                className={`tk27-room-register-dock ${showRoomRegisterBtn ? "visible" : ""
                    }`}
            >
                <button
                    type="button"
                    className="tk27-dark-register-btn"
                    onClick={handleRegister}
                >
                    <span>REGISTER NOW</span>
                    <span className="tk27-dark-arrow-circle" aria-hidden="true">
                        →
                    </span>
                </button>
            </div>

            {/* ====================================================================
          6. JET-BLACK MINIMALIST FAQ SECTION (01:11 - 01:14)
          ==================================================================== */}
            <section className={`tk27-faq-overlay ${faqVisible ? "visible" : ""}`}>
                <div className="tk27-faq-container">
                    <div className="tk27-faq-list">
                        {FAQ_ITEMS.map((item, idx) => {
                            const isOpen = openFaqIndex === idx;
                            return (
                                <div
                                    key={item.num}
                                    className={`tk27-faq-item ${isOpen ? "open" : ""}`}
                                >
                                    <button
                                        type="button"
                                        className="tk27-faq-trigger"
                                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                                        aria-expanded={isOpen}
                                    >
                                        <span className="tk27-faq-num">{item.num}</span>
                                        <span className="tk27-faq-q">{item.question}</span>
                                        <span className="tk27-faq-icon" aria-hidden="true">
                                            {isOpen ? "×" : "+"}
                                        </span>
                                    </button>
                                    {isOpen && (
                                        <div className="tk27-faq-answer">
                                            <p>{item.answer}</p>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    <div className="tk27-faq-footer">
                        <button
                            type="button"
                            className="tk27-faq-register-btn"
                            onClick={handleRegister}
                        >
                            <span>REGISTER NOW</span>
                            <span className="tk27-faq-arrow-circle" aria-hidden="true">
                                →
                            </span>
                        </button>

                        <button
                            type="button"
                            className="tk27-terms-link"
                            onClick={() => jumpToProgress(0.0)}
                        >
                            TERMS &amp; CONDITIONS
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Techkriti3DRoom;