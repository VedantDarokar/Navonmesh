import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive Three.js 3D Obsidian & Copper-Gold Vault Background
 * Matches the Navonmesh '27 3D Museum aesthetic (Techkriti3DRoom.jsx):
 * - Deep obsidian atmosphere (#040406) with warm amber/gold rim lighting
 * - Architectural portal pillars with vertical copper-gold cove light strips
 * - Floating holographic gyroscope rings & faceted obsidian core
 * - Perspective grid floor & drifting golden embers
 * - Smooth mouse-driven 3D camera parallax
 */
const Portal3DBackground = ({ variant = 'login' }) => {
    const mountRef = useRef(null);

    useEffect(() => {
        const container = mountRef.current;
        if (!container) return;

        const width = container.clientWidth || window.innerWidth;
        const height = container.clientHeight || window.innerHeight;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x040406);
        scene.fog = new THREE.FogExp2(0x040406, variant === 'dashboard' ? 0.052 : 0.042);

        const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
        camera.position.set(0, 0.4, variant === 'dashboard' ? 11.5 : 9.5);

        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({
                antialias: true,
                alpha: false,
                powerPreference: 'high-performance',
            });
        } catch (err) {
            console.warn('WebGL unavailable for Portal3DBackground:', err);
            return;
        }

        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        container.appendChild(renderer.domElement);

        // Lighting — Warm Copper-Gold + Subtle Cyber Cobalt Rim (matching Room 1 & Room 4)
        const ambientLight = new THREE.AmbientLight(0x201812, 1.4);
        scene.add(ambientLight);

        const warmKeyLight = new THREE.PointLight(0xf3be72, 26, 28, 1.5);
        warmKeyLight.position.set(0, 2.5, 4.5);
        scene.add(warmKeyLight);

        const amberLeftLight = new THREE.PointLight(0xd48e40, 18, 22, 1.6);
        amberLeftLight.position.set(-7, 1.5, 1);
        scene.add(amberLeftLight);

        const cobaltRimLight = new THREE.PointLight(0x3b82f6, 12, 24, 1.6);
        cobaltRimLight.position.set(7.5, -1.5, -3);
        scene.add(cobaltRimLight);

        const disposables = [];
        const track = (obj) => {
            disposables.push(obj);
            return obj;
        };

        // 1. Perspective Floor Plane + Glowing Gold Grid
        const floorGeo = track(new THREE.PlaneGeometry(60, 60));
        const floorMat = track(
            new THREE.MeshStandardMaterial({
                color: 0x07060a,
                roughness: 0.28,
                metalness: 0.82,
            })
        );
        const floor = new THREE.Mesh(floorGeo, floorMat);
        floor.rotation.x = -Math.PI / 2;
        floor.position.y = -3.8;
        scene.add(floor);

        const gridHelper = new THREE.GridHelper(54, 42, 0xd48e40, 0x261a0e);
        gridHelper.position.y = -3.78;
        gridHelper.material.transparent = true;
        gridHelper.material.opacity = variant === 'dashboard' ? 0.24 : 0.34;
        scene.add(gridHelper);

        // Ceiling subtle dark vault grid
        const ceilingGrid = new THREE.GridHelper(54, 28, 0x7c4d1e, 0x16100a);
        ceilingGrid.position.y = 5.6;
        ceilingGrid.material.transparent = true;
        ceilingGrid.material.opacity = 0.16;
        scene.add(ceilingGrid);

        // 2. Architectural Obsidian Pillars with Vertical Amber Cove Strips
        const pillarGroup = new THREE.Group();
        const pillarGeo = track(new THREE.BoxGeometry(0.55, 9.6, 0.55));
        const pillarMat = track(
            new THREE.MeshStandardMaterial({
                color: 0x0d0b0f,
                roughness: 0.4,
                metalness: 0.75,
            })
        );
        const stripGeo = track(new THREE.BoxGeometry(0.06, 8.8, 0.06));
        const stripMat = track(
            new THREE.MeshBasicMaterial({
                color: 0xf3be72,
                transparent: true,
                opacity: 0.75,
            })
        );

        const pillarZPositions = [-1, -5.5, -10, -14.5];
        pillarZPositions.forEach((zPos, i) => {
            const xSpread = 6.8 + i * 0.45;
            [-1, 1].forEach((side) => {
                const pillar = new THREE.Mesh(pillarGeo, pillarMat);
                pillar.position.set(side * xSpread, 0.9, zPos);
                pillarGroup.add(pillar);

                const strip = new THREE.Mesh(stripGeo, stripMat);
                strip.position.set(side * (xSpread - 0.3), 0.9, zPos + 0.26);
                pillarGroup.add(strip);
            });

            // Overhead Subtle Arch Beam
            const beamGeo = track(new THREE.BoxGeometry(xSpread * 2 + 0.6, 0.22, 0.35));
            const beam = new THREE.Mesh(beamGeo, pillarMat);
            beam.position.set(0, 5.5, zPos);
            pillarGroup.add(beam);
        });
        scene.add(pillarGroup);

        // 3. Central 3D Holographic Gyroscope Vault Assembly
        const gyroGroup = new THREE.Group();
        gyroGroup.position.set(
            variant === 'login' ? 0 : 0,
            variant === 'login' ? 0.15 : 0.5,
            variant === 'login' ? -2.2 : -4.2
        );

        const outerRingGeo = track(new THREE.TorusGeometry(3.4, 0.028, 16, 120));
        const goldRingMat = track(
            new THREE.MeshStandardMaterial({
                color: 0xf3be72,
                emissive: 0x8a5118,
                emissiveIntensity: 0.65,
                metalness: 0.92,
                roughness: 0.2,
            })
        );
        const outerRing = new THREE.Mesh(outerRingGeo, goldRingMat);
        gyroGroup.add(outerRing);

        const midRingGeo = track(new THREE.TorusGeometry(2.65, 0.02, 16, 100));
        const midRingMat = track(
            new THREE.MeshStandardMaterial({
                color: 0xffd79a,
                emissive: 0x5c3610,
                emissiveIntensity: 0.5,
                metalness: 0.88,
                roughness: 0.25,
                transparent: true,
                opacity: 0.8,
            })
        );
        const midRing = new THREE.Mesh(midRingGeo, midRingMat);
        midRing.rotation.x = Math.PI / 3;
        gyroGroup.add(midRing);

        const innerRingGeo = track(new THREE.TorusGeometry(1.95, 0.014, 12, 80));
        const cobaltRingMat = track(
            new THREE.MeshBasicMaterial({
                color: 0x60a5fa,
                transparent: true,
                opacity: 0.42,
            })
        );
        const innerRing = new THREE.Mesh(innerRingGeo, cobaltRingMat);
        innerRing.rotation.y = Math.PI / 4;
        gyroGroup.add(innerRing);

        // Faceted Obsidian Core + Golden Wireframe Cage
        const coreGeo = track(new THREE.IcosahedronGeometry(1.15, 0));
        const coreMat = track(
            new THREE.MeshStandardMaterial({
                color: 0x100e14,
                metalness: 0.95,
                roughness: 0.15,
                emissive: 0x261508,
                emissiveIntensity: 0.4,
            })
        );
        const coreMesh = new THREE.Mesh(coreGeo, coreMat);
        gyroGroup.add(coreMesh);

        const wireGeo = track(new THREE.EdgesGeometry(coreGeo));
        const wireMat = track(
            new THREE.LineBasicMaterial({
                color: 0xf5c068,
                transparent: true,
                opacity: 0.72,
            })
        );
        const coreWire = new THREE.LineSegments(wireGeo, wireMat);
        coreWire.scale.setScalar(1.03);
        gyroGroup.add(coreWire);

        // Orbiting Golden Nodes on Outer Ring
        const nodeGeo = track(new THREE.OctahedronGeometry(0.085, 0));
        const nodeMat = track(new THREE.MeshBasicMaterial({ color: 0xffe4b0 }));
        for (let n = 0; n < 6; n++) {
            const angle = (n / 6) * Math.PI * 2;
            const node = new THREE.Mesh(nodeGeo, nodeMat);
            node.position.set(Math.cos(angle) * 3.4, Math.sin(angle) * 3.4, 0);
            outerRing.add(node);
        }

        scene.add(gyroGroup);

        // 4. Floating Golden Ember Dust Particles
        const particleCanvas = document.createElement('canvas');
        particleCanvas.width = 64;
        particleCanvas.height = 64;
        const pCtx = particleCanvas.getContext('2d');
        const grad = pCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
        grad.addColorStop(0, 'rgba(255, 226, 170, 1)');
        grad.addColorStop(0.35, 'rgba(232, 166, 86, 0.55)');
        grad.addColorStop(1, 'rgba(232, 166, 86, 0)');
        pCtx.fillStyle = grad;
        pCtx.fillRect(0, 0, 64, 64);

        const particleTex = track(new THREE.CanvasTexture(particleCanvas));
        const particleCount = variant === 'dashboard' ? 200 : 280;
        const positions = new Float32Array(particleCount * 3);
        const speeds = new Float32Array(particleCount);

        for (let i = 0; i < particleCount; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 24;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 20 - 3;
            speeds[i] = 0.15 + Math.random() * 0.35;
        }

        const particleGeo = track(new THREE.BufferGeometry());
        particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const particleMat = track(
            new THREE.PointsMaterial({
                size: 0.16,
                map: particleTex,
                transparent: true,
                opacity: 0.85,
                depthWrite: false,
                blending: THREE.AdditiveBlending,
            })
        );
        const particles = new THREE.Points(particleGeo, particleMat);
        scene.add(particles);

        // Mouse Parallax Tracking
        const targetMouse = { x: 0, y: 0 };
        const smoothMouse = { x: 0, y: 0 };

        const handlePointerMove = (e) => {
            targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
            targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
        };

        window.addEventListener('pointermove', handlePointerMove, { passive: true });

        const handleResize = () => {
            if (!container) return;
            const w = container.clientWidth || window.innerWidth;
            const h = container.clientHeight || window.innerHeight;
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
        };
        window.addEventListener('resize', handleResize);

        // Animation Loop
        const clock = new THREE.Clock();
        let animFrameId = 0;

        const animate = () => {
            animFrameId = requestAnimationFrame(animate);
            if (document.hidden) {
                clock.getDelta();
                return;
            }
            const dt = Math.min(clock.getDelta(), 0.05);
            const t = clock.getElapsedTime();

            const mouseAlpha = 1 - Math.exp(-4.5 * dt);
            smoothMouse.x += (targetMouse.x - smoothMouse.x) * mouseAlpha;
            smoothMouse.y += (targetMouse.y - smoothMouse.y) * mouseAlpha;

            // Camera subtle 3D parallax
            const baseZ = variant === 'dashboard' ? 11.5 : 9.5;
            camera.position.x = smoothMouse.x * 1.15;
            camera.position.y = 0.4 + smoothMouse.y * 0.65;
            camera.position.z = baseZ + Math.sin(t * 0.35) * 0.25;
            camera.lookAt(0, 0.1, -2.5);

            // Rotate gyroscope rings & core
            outerRing.rotation.z = t * 0.16;
            outerRing.rotation.x = Math.sin(t * 0.25) * 0.22;

            midRing.rotation.y = -t * 0.28;
            midRing.rotation.x = Math.PI / 3 + Math.cos(t * 0.3) * 0.18;

            innerRing.rotation.x = t * 0.42;
            innerRing.rotation.z = -t * 0.22;

            coreMesh.rotation.y = t * 0.3;
            coreMesh.rotation.x = t * 0.18;
            coreWire.rotation.copy(coreMesh.rotation);
            gyroGroup.position.y = (variant === 'login' ? 0.15 : 0.5) + Math.sin(t * 0.9) * 0.16;

            // Warm key light gentle breathing
            warmKeyLight.intensity = 24 + Math.sin(t * 1.4) * 3.5;

            // Drift golden embers upward
            const posAttr = particleGeo.attributes.position;
            for (let i = 0; i < particleCount; i++) {
                let y = posAttr.getY(i) + speeds[i] * dt;
                if (y > 6) y = -4;
                posAttr.setY(i, y);
            }
            posAttr.needsUpdate = true;
            particles.rotation.y = t * 0.025;

            renderer.render(scene, camera);
        };

        animate();

        return () => {
            cancelAnimationFrame(animFrameId);
            window.removeEventListener('pointermove', handlePointerMove);
            window.removeEventListener('resize', handleResize);
            disposables.forEach((d) => {
                if (d && typeof d.dispose === 'function') d.dispose();
            });
            gridHelper.geometry?.dispose?.();
            gridHelper.material?.dispose?.();
            ceilingGrid.geometry?.dispose?.();
            ceilingGrid.material?.dispose?.();
            renderer.dispose();
            if (renderer.domElement && renderer.domElement.parentNode === container) {
                container.removeChild(renderer.domElement);
            }
        };
    }, [variant]);

    return (
        <div
            ref={mountRef}
            className="portal-3d-webgl-bg"
            aria-hidden="true"
            style={{
                position: 'fixed',
                inset: 0,
                width: '100vw',
                height: '100vh',
                zIndex: 0,
                pointerEvents: 'none',
                overflow: 'hidden',
            }}
        />
    );
};

export default Portal3DBackground;
