import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { assetUrl } from '../utils/assetUrl';
import { AssetErrorBoundary } from '../components/AssetErrorBoundary';

const TOTAL_FRAMES = 150;
const MAX_GPU_TEXTURES = 18;

function getFrameUrl(frameNum) {
    const clamped = Math.min(TOTAL_FRAMES, Math.max(1, frameNum));
    return assetUrl(`assets/ezgif-frame-${String(clamped).padStart(3, '0')}.jpg`);
}

function getStageFromProgress(p) {
    // Aligned to visual transitions across ezgif-frame-001.jpg -> ezgif-frame-150.jpg
    if (p < 0.16) return 0; // Frames 001-024: Aerial expressway & cutaway descent
    if (p < 0.34) return 1; // Frames 025-051: Trench excavation & aggregate bedding
    if (p < 0.58) return 2; // Frames 052-088: Heavy crane & PRV pipe hoisting
    if (p < 0.76) return 3; // Frames 089-114: Precision pipe jointing & alignment
    if (p < 0.90) return 4; // Frames 115-135: Interconnected underground line + highway traffic
    return 5;               // Frames 136-150: PRV Spun Pipes final reveal
}

const VERTEX_SHADER = `
    varying vec2 vUv;
    void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
`;

const FRAGMENT_SHADER = `
    uniform sampler2D uTexA;
    uniform sampler2D uTexB;
    uniform float uMix;
    uniform float uSubsurface;
    uniform float uReady;
    varying vec2 vUv;

    void main() {
        if (uReady < 0.5) {
            gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
            return;
        }
        vec3 colA = texture2D(uTexA, vUv).rgb;
        vec3 colB = texture2D(uTexB, vUv).rgb;
        vec3 color = mix(colA, colB, clamp(uMix, 0.0, 1.0));

        // Subtle cinematic edge vignette + subterranean depth contrast (never darkens center concrete)
        vec2 centered = vUv - 0.5;
        float dist = dot(centered, centered);
        float vignette = 1.0 - smoothstep(0.20, 0.65, dist) * (0.18 + uSubsurface * 0.12);
        color *= vignette;

        gl_FragColor = vec4(color, 1.0);
    }
`;

/**
 * Curved 3D projection stage + LRU-cached full-resolution GPU textures (avoids WebGL2 immutable
 * texStorage2D 1x1 lock bug) + 3D atmospheric dust motes synchronized smoothly with scroll.
 */
function Highway3DSequenceStage({ scrollProgressRef, onStageChange, isMobile, reducedMotion }) {
    const { camera, viewport } = useThree();
    const meshRef = useRef();
    const particlesRef = useRef();
    const mouseRef = useRef({ x: 0, y: 0 });
    const smoothProgressRef = useRef(0);
    const lastStageRef = useRef(-1);

    // HTMLImageElement cache + LRU Map<frameIdx, THREE.Texture> created at native 1280x720
    const imageCacheRef = useRef(new Array(TOTAL_FRAMES + 1).fill(null));
    const loadedFlagsRef = useRef(new Uint8Array(TOTAL_FRAMES + 1));
    const gpuTexCacheRef = useRef(new Map());

    // Curved 16:9 cinema surface so camera parallax produces authentic 3D depth across highway & trench
    const curvedGeo = useMemo(() => {
        const w = 16;
        const h = 9;
        const geo = new THREE.PlaneGeometry(w, h, 36, 18);
        const pos = geo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
            const x = pos.getX(i);
            const y = pos.getY(i);
            const nx = x / (w * 0.5);
            const ny = y / (h * 0.5);
            const curveZ = (nx * nx * 0.55) + (ny * ny * 0.12);
            pos.setZ(i, curveZ);
        }
        geo.computeVertexNormals();
        return geo;
    }, []);

    // Fallback dummy 1x1 texture only referenced while uReady === 0.0 (alpha=0)
    const fallbackTex = useMemo(() => {
        const data = new Uint8Array([0, 0, 0, 0]);
        const t = new THREE.DataTexture(data, 1, 1, THREE.RGBAFormat);
        t.needsUpdate = true;
        return t;
    }, []);

    const shaderMat = useMemo(
        () =>
            new THREE.ShaderMaterial({
                uniforms: {
                    uTexA: { value: fallbackTex },
                    uTexB: { value: fallbackTex },
                    uMix: { value: 0 },
                    uSubsurface: { value: 0 },
                    uReady: { value: 0 },
                },
                vertexShader: VERTEX_SHADER,
                fragmentShader: FRAGMENT_SHADER,
                transparent: true,
                toneMapped: false,
            }),
        [fallbackTex]
    );

    // Subtle 3D volumetric atmospheric dust motes floating in front of the curved stage
    const particleCount = isMobile ? 38 : 75;
    const { particleGeo, particleMat } = useMemo(() => {
        const positions = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount; i++) {
            const rx = Math.sin(i * 12.9898) * 43758.5453;
            const ry = Math.sin(i * 78.233) * 43758.5453;
            const rz = Math.sin(i * 45.164) * 43758.5453;
            positions[i * 3] = ((rx - Math.floor(rx)) - 0.5) * 18;
            positions[i * 3 + 1] = ((ry - Math.floor(ry)) - 0.5) * 10;
            positions[i * 3 + 2] = 0.8 + (rz - Math.floor(rz)) * 3.4;
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const mat = new THREE.PointsMaterial({
            size: 0.05,
            color: '#fff2dc',
            transparent: true,
            opacity: 0.22,
            depthWrite: false,
        });
        return { particleGeo: geo, particleMat: mat };
    }, [particleCount]);

    // Priority progressive preloader: Frame 1 immediately -> stride of 5 -> remaining frames
    useEffect(() => {
        let cancelled = false;

        const loadSingle = (idx) =>
            new Promise((resolve) => {
                if (cancelled || loadedFlagsRef.current[idx]) {
                    resolve();
                    return;
                }
                const img = new Image();
                img.decoding = 'async';
                img.onload = () => {
                    if (!cancelled && img.naturalWidth > 0) {
                        imageCacheRef.current[idx] = img;
                        loadedFlagsRef.current[idx] = 1;
                    }
                    resolve();
                };
                img.onerror = () => resolve();
                img.src = getFrameUrl(idx);
            });

        const runPreload = async () => {
            await loadSingle(1);
            if (cancelled) return;

            const order = [];
            for (let i = 6; i <= TOTAL_FRAMES; i += 5) order.push(i);
            for (let i = 2; i <= TOTAL_FRAMES; i++) {
                if ((i - 1) % 5 !== 0) order.push(i);
            }

            const batchSize = 6;
            for (let i = 0; i < order.length; i += batchSize) {
                if (cancelled) break;
                const batch = order.slice(i, i + batchSize);
                await Promise.all(batch.map(loadSingle));
            }
        };

        runPreload();
        return () => {
            cancelled = true;
        };
    }, []);

    // Pointer parallax listener on desktop
    useEffect(() => {
        if (isMobile || reducedMotion) return;
        const onMove = (e) => {
            mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
            mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
        };
        window.addEventListener('pointermove', onMove, { passive: true });
        return () => window.removeEventListener('pointermove', onMove);
    }, [isMobile, reducedMotion]);

    // Dispose all GPU textures & geometries cleanly on unmount
    useEffect(() => {
        const texCache = gpuTexCacheRef.current;
        return () => {
            texCache.forEach((tex) => tex.dispose());
            texCache.clear();
            curvedGeo.dispose();
            fallbackTex.dispose();
            shaderMat.dispose();
            particleGeo.dispose();
            particleMat.dispose();
        };
    }, [curvedGeo, fallbackTex, shaderMat, particleGeo, particleMat]);

    const getOrCreateFrameTexture = (frameIdx) => {
        const cache = gpuTexCacheRef.current;
        if (cache.has(frameIdx)) {
            const existing = cache.get(frameIdx);
            cache.delete(frameIdx);
            cache.set(frameIdx, existing);
            return existing;
        }
        const img = imageCacheRef.current[frameIdx];
        if (!img || !img.complete || img.naturalWidth === 0) return null;

        const tex = new THREE.Texture(img);
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.generateMipmaps = false;
        tex.colorSpace = THREE.NoColorSpace;
        tex.needsUpdate = true;

        cache.set(frameIdx, tex);
        if (cache.size > MAX_GPU_TEXTURES) {
            const oldestKey = cache.keys().next().value;
            const oldestTex = cache.get(oldestKey);
            cache.delete(oldestKey);
            oldestTex?.dispose();
        }
        return tex;
    };

    const findNearestLoaded = (target) => {
        if (loadedFlagsRef.current[target]) return target;
        for (let d = 1; d < TOTAL_FRAMES; d++) {
            const lo = target - d;
            if (lo >= 1 && loadedFlagsRef.current[lo]) return lo;
            const hi = target + d;
            if (hi <= TOTAL_FRAMES && loadedFlagsRef.current[hi]) return hi;
        }
        return -1;
    };

    useFrame((state, delta) => {
        const dt = Math.min(delta, 0.05);
        const rawP = Math.min(1, Math.max(0, scrollProgressRef.current || 0));

        const k = reducedMotion ? 1 : 1 - Math.exp(-12 * dt);
        smoothProgressRef.current = THREE.MathUtils.lerp(smoothProgressRef.current, rawP, k);
        const p = smoothProgressRef.current;

        const st = getStageFromProgress(p);
        if (st !== lastStageRef.current) {
            lastStageRef.current = st;
            onStageChange?.(st);
        }

        const exactFrame = 1 + p * (TOTAL_FRAMES - 1);
        const idxA = Math.min(TOTAL_FRAMES, Math.max(1, Math.floor(exactFrame)));
        const idxB = Math.min(TOTAL_FRAMES, idxA + 1);
        const frac = exactFrame - idxA;

        const resolvedA = findNearestLoaded(idxA);
        const resolvedB = findNearestLoaded(idxB);

        const texAObj = resolvedA > 0 ? getOrCreateFrameTexture(resolvedA) : null;
        const texBObj = resolvedB > 0 ? getOrCreateFrameTexture(resolvedB) : null;

        if (texAObj) {
            shaderMat.uniforms.uTexA.value = texAObj;
            shaderMat.uniforms.uTexB.value = texBObj || texAObj;
            shaderMat.uniforms.uMix.value = texBObj && resolvedA !== resolvedB ? frac : 0;
            shaderMat.uniforms.uReady.value = 1;
        } else {
            shaderMat.uniforms.uReady.value = 0;
        }

        const subsurface = Math.sin(Math.min(1, Math.max(0, (p - 0.1) / 0.82)) * Math.PI);
        shaderMat.uniforms.uSubsurface.value = subsurface;

        if (meshRef.current) {
            const baseCover = Math.max(viewport.width / 16, viewport.height / 9);
            const dolly =
                1.05 +
                Math.sin(p * Math.PI) * 0.055 -
                Math.max(0, (p - 0.86) / 0.14) * 0.03;
            const scale = baseCover * dolly;
            meshRef.current.scale.set(scale, scale, scale);

            const targetRotY = (reducedMotion || isMobile ? 0 : mouseRef.current.x * 0.038) + Math.sin(p * Math.PI * 2) * 0.018;
            const targetRotX = (reducedMotion || isMobile ? 0 : -mouseRef.current.y * 0.024) + (subsurface - 0.4) * 0.022;
            meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetRotY, 1 - Math.exp(-6 * dt));
            meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetRotX, 1 - Math.exp(-6 * dt));
        }

        const camX = reducedMotion || isMobile ? 0 : mouseRef.current.x * 0.25;
        const camY = reducedMotion || isMobile ? 0 : -mouseRef.current.y * 0.16;
        camera.position.x = THREE.MathUtils.lerp(camera.position.x, camX, 1 - Math.exp(-5 * dt));
        camera.position.y = THREE.MathUtils.lerp(camera.position.y, camY, 1 - Math.exp(-5 * dt));
        camera.lookAt(0, 0, 0);

        if (particlesRef.current && !reducedMotion) {
            particlesRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.08;
            particlesRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.18;
            particleMat.opacity = 0.12 + subsurface * 0.3;
        }
    });

    return (
        <>
            <mesh ref={meshRef} geometry={curvedGeo} material={shaderMat} />
            <points ref={particlesRef} geometry={particleGeo} material={particleMat} />
        </>
    );
}

export function HighwayUndergroundScene({
    scrollProgressRef,
    onStageChange,
    isMobile,
    reducedMotion,
    inView = true,
}) {
    return (
        <AssetErrorBoundary>
            {/* Instant first-frame backdrop visible while textures warm up or if WebGL yields */}
            <img
                src={getFrameUrl(1)}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <Canvas
                frameloop={inView ? 'always' : 'demand'}
                dpr={isMobile ? [1, 1.35] : [1, 1.75]}
                camera={{ position: [0, 0, 10.2], fov: isMobile ? 48 : 42, near: 0.1, far: 100 }}
                gl={{
                    antialias: !isMobile,
                    alpha: true,
                    powerPreference: 'high-performance',
                }}
                style={{ pointerEvents: 'none', position: 'relative', zIndex: 1 }}
            >
                <Highway3DSequenceStage
                    scrollProgressRef={scrollProgressRef}
                    onStageChange={onStageChange}
                    isMobile={isMobile}
                    reducedMotion={reducedMotion}
                />
            </Canvas>
        </AssetErrorBoundary>
    );
}
