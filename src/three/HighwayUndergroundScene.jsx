import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sky } from '@react-three/drei';
import { DetailedRCCPipe } from './components/ProductModels3D';
import { ProceduralEnvironment } from './components/ProceduralEnvironment';
import { FlatbedPipeTruck, HighwayCarGLB, HighwayTruckGLB } from './components/IndustrialVehicles';
import {
    getAsphaltMaterial,
    getBarkMaterial,
    getConcreteBoreMaterial,
    getConcreteMaterial,
    getGrassMaterial,
    getGravelMaterial,
    getSafetyGearMaterials,
    getSoilMaterial,
    getSteelPlateMaterial,
} from './materials';
import { AssetErrorBoundary } from '../components/AssetErrorBoundary';

/**
 * Multi-layered roadside tree with real bark PBR trunk and natural clustered canopy
 */
function RealisticRoadsideTree({ position = [0, 0, 0], scale = 1, seed = 0 }) {
    const barkMat = useMemo(() => getBarkMaterial([1, 2]), []);
    const leafA = useMemo(() => getGrassMaterial([2, 2], '#5f7d4c'), []);
    const leafB = useMemo(() => getGrassMaterial([2, 2], '#4d6b3e'), []);
    const leafC = useMemo(() => getGrassMaterial([2, 2], '#6d8a55'), []);

    const puffs = useMemo(
        () => [
            [0, 4.1, 0, 1.35, leafA],
            [0.75, 3.65, 0.5, 1.05, leafB],
            [-0.75, 3.7, -0.45, 1.1, leafB],
            [0.45, 4.5, -0.55, 0.95, leafC],
            [-0.5, 4.35, 0.55, 0.92, leafC],
        ],
        [leafA, leafB, leafC]
    );

    return (
        <group position={position} rotation={[0, seed * 1.1, 0]} scale={scale}>
            <mesh position={[0, 1.65, 0]} material={barkMat} castShadow>
                <cylinderGeometry args={[0.15, 0.28, 3.3, 12]} />
            </mesh>
            {puffs.map(([x, y, z, r, mat], idx) => (
                <mesh key={idx} position={[x, y, z]} material={mat} castShadow receiveShadow>
                    <dodecahedronGeometry args={[r, 2]} />
                </mesh>
            ))}
        </group>
    );
}

/**
 * Subtle floating dust / moisture particles inside the concrete culvert bore
 */
function SubsurfaceAtmosphereParticles({ count = 90, reducedMotion }) {
    const ptsRef = useRef();
    const positions = useMemo(() => {
        const arr = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            arr[i * 3] = -4.2 + (Math.sin(i * 12.9898) * 0.5) * 2.4;
            arr[i * 3 + 1] = -4.5 + ((i * 7) % 10) * 0.14;
            arr[i * 3 + 2] = -24 + ((i * 19) % 48);
        }
        return arr;
    }, [count]);

    useFrame((state) => {
        if (!ptsRef.current || reducedMotion) return;
        ptsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.08;
    });

    return (
        <points ref={ptsRef}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
            </bufferGeometry>
            <pointsMaterial size={0.045} color="#fff3dc" transparent opacity={0.42} depthWrite={false} />
        </points>
    );
}

/**
 * Realistic stormwater flow along the invert of the underground RCC drainage pipes
 */
function StormwaterFlow({ reducedMotion }) {
    const streamARef = useRef();
    const streamBRef = useRef();
    const rippleMat = useMemo(
        () =>
            new THREE.MeshPhysicalMaterial({
                color: '#1b5f8c',
                roughness: 0.08,
                metalness: 0.18,
                clearcoat: 1.0,
                clearcoatRoughness: 0.05,
                reflectivity: 0.95,
                transparent: true,
                opacity: 0.88,
                envMapIntensity: 1.5,
            }),
        []
    );

    useFrame((state) => {
        if (reducedMotion) return;
        const yWave = Math.sin(state.clock.elapsedTime * 2.1) * 0.025;
        if (streamARef.current) streamARef.current.position.y = -5.12 + yWave;
        if (streamBRef.current) streamBRef.current.position.y = -5.12 - yWave;
    });

    return (
        <group>
            <mesh ref={streamARef} position={[-4.2, -5.12, -2]} material={rippleMat} receiveShadow>
                <boxGeometry args={[2.0, 0.28, 54]} />
            </mesh>
            <mesh ref={streamBRef} position={[4.2, -5.12, -2]} material={rippleMat} receiveShadow>
                <boxGeometry args={[2.0, 0.28, 54]} />
            </mesh>
        </group>
    );
}

/**
 * Precast Concrete Culvert Headwall & Wingwalls at entrance (+25) and outlet (-25)
 */
function CulvertHeadwall({ z, rotY = 0, concMat }) {
    return (
        <group position={[0, -3.55, z]} rotation={[0, rotY, 0]}>
            {/* Headwall breast plate */}
            <mesh position={[0, 0.6, 0]} material={concMat} castShadow receiveShadow>
                <boxGeometry args={[14.8, 3.6, 0.55]} />
            </mesh>
            {/* Left & Right sloped wingwalls */}
            {[-7.2, 7.2].map((x) => (
                <mesh key={x} position={[x, 0.3, 1.8]} rotation={[0, x < 0 ? -0.25 : 0.25, 0]} material={concMat} castShadow receiveShadow>
                    <boxGeometry args={[0.45, 3.1, 3.8]} />
                </mesh>
            ))}
            {/* Concrete apron slab */}
            <mesh position={[0, -2.05, 1.7]} material={concMat} receiveShadow>
                <boxGeometry args={[14.6, 0.45, 4.2]} />
            </mesh>
        </group>
    );
}

/**
 * Multi-lane Indian expressway + realistic soil & aggregate cutaway + large bore RCC drainage network
 */
function ExpresswayAndSubsurface({ scrollProgressRef, isMobile, reducedMotion }) {
    const cutawayVeilRef = useRef();

    const asphaltMat = useMemo(() => getAsphaltMaterial([2.5, 22]), []);
    const steelMat = useMemo(() => getSteelPlateMaterial([2, 1], '#93a0ad'), []);
    const concMat = useMemo(() => getConcreteMaterial({ repeat: [3, 2], tint: '#bfc6cc' }), []);
    const boreMat = useMemo(() => getConcreteBoreMaterial({ repeat: [3, 2], tint: '#969ea6' }), []);
    const soilTop = useMemo(() => getSoilMaterial([10, 2], '#9b836b'), []);
    const soilSub = useMemo(() => getSoilMaterial([10, 2], '#b39574'), []);
    const gravelMat = useMemo(() => getGravelMaterial([12, 2], '#a6acb2'), []);
    const grassMat = useMemo(() => getGrassMaterial([6, 20], '#8ca679'), []);
    const mats = useMemo(() => getSafetyGearMaterials(), []);

    // Reveal the underground cutaway smoothly during Stage 2 (0.12 -> 0.30) and close gently on surface return
    useFrame(() => {
        if (!cutawayVeilRef.current) return;
        const p = Math.min(1, Math.max(0, scrollProgressRef.current || 0));
        const open = Math.min(1, Math.max(0, (p - 0.12) / 0.18));
        const close = Math.min(1, Math.max(0, (p - 0.8) / 0.15));
        const amount = open * (1 - close);
        cutawayVeilRef.current.position.x = THREE.MathUtils.lerp(0, -18, amount);
        cutawayVeilRef.current.visible = amount < 0.96;
    });

    return (
        <group>
            {/* Expressway Asphalt Deck */}
            <mesh position={[0, -0.14, 0]} material={asphaltMat} receiveShadow>
                <boxGeometry args={[17.2, 0.28, 120]} />
            </mesh>

            {/* Concrete Jersey Center Median & Yellow Edge Lines */}
            <mesh position={[0, 0.35, 0]} material={concMat} castShadow receiveShadow>
                <boxGeometry args={[0.55, 0.72, 120]} />
            </mesh>
            <mesh position={[-0.45, 0.02, 0]} material={mats.yellowHelmet}>
                <boxGeometry args={[0.12, 0.02, 120]} />
            </mesh>
            <mesh position={[0.45, 0.02, 0]} material={mats.yellowHelmet}>
                <boxGeometry args={[0.12, 0.02, 120]} />
            </mesh>
            {Array.from({ length: 24 }).map((_, i) =>
                [-4.3, 4.3].map((lx) => (
                    <mesh key={`${i}-${lx}`} position={[lx, 0.02, -56 + i * 4.8]}>
                        <boxGeometry args={[0.16, 0.02, 2.3]} />
                        <meshStandardMaterial color="#f2f4f7" roughness={0.55} />
                    </mesh>
                ))
            )}

            {/* Galvanized Steel W-Beam Guardrails */}
            {[-8.7, 8.7].map((x) => (
                <group key={x} position={[x, 0, 0]}>
                    <mesh position={[0, 0.62, 0]} material={steelMat} castShadow>
                        <boxGeometry args={[0.12, 0.32, 120]} />
                    </mesh>
                    {Array.from({ length: 21 }).map((_, i) => (
                        <mesh key={i} position={[0, 0.4, -55 + i * 5.5]} material={steelMat} castShadow>
                            <boxGeometry args={[0.14, 0.85, 0.14]} />
                        </mesh>
                    ))}
                </group>
            ))}

            {/* Highway Streetlights */}
            {Array.from({ length: isMobile ? 5 : 9 }).map((_, i) => {
                const z = -44 + i * (isMobile ? 20 : 11);
                return (
                    <group key={i} position={[9.4, 0, z]}>
                        <mesh position={[0, 4.0, 0]} material={steelMat} castShadow>
                            <cylinderGeometry args={[0.09, 0.14, 8.0, 12]} />
                        </mesh>
                        <mesh position={[-1.15, 7.75, 0]} rotation={[0, 0, 0.14]} material={steelMat}>
                            <boxGeometry args={[2.3, 0.11, 0.11]} />
                        </mesh>
                        <mesh position={[-2.15, 7.85, 0]}>
                            <boxGeometry args={[0.52, 0.12, 0.26]} />
                            <meshStandardMaterial color="#fff8e0" emissive="#ffe5a3" emissiveIntensity={1.0} />
                        </mesh>
                    </group>
                );
            })}

            {/* Landscaped Green Embankments & Roadside Trees */}
            <mesh position={[23, -0.25, 0]} material={grassMat} receiveShadow>
                <boxGeometry args={[28, 0.4, 120]} />
            </mesh>
            <mesh position={[-23, -0.25, -42]} material={grassMat} receiveShadow>
                <boxGeometry args={[28, 0.4, 36]} />
            </mesh>
            <mesh position={[-23, -0.25, 42]} material={grassMat} receiveShadow>
                <boxGeometry args={[28, 0.4, 36]} />
            </mesh>

            {/* Sliding Cutaway Left Embankment Curtain */}
            <group ref={cutawayVeilRef}>
                <mesh position={[-23, -0.25, 0]} material={grassMat} receiveShadow>
                    <boxGeometry args={[28, 0.4, 52]} />
                </mesh>
                <mesh position={[-8.8, -1.5, 0]} material={soilTop}>
                    <boxGeometry args={[2.2, 2.5, 52]} />
                </mesh>
                <mesh position={[-8.8, -4.0, 0]} material={soilSub}>
                    <boxGeometry args={[2.2, 2.5, 52]} />
                </mesh>
            </group>

            {Array.from({ length: isMobile ? 6 : 11 }).map((_, i) => (
                <RealisticRoadsideTree
                    key={i}
                    position={[13.2 + (i % 2) * 3.8, -0.08, -46 + i * (isMobile ? 16 : 9.2)]}
                    scale={0.88 + (i % 3) * 0.18}
                    seed={i}
                />
            ))}
            {!isMobile &&
                [-40, -30, 32, 42].map((z, idx) => (
                    <RealisticRoadsideTree
                        key={`left-tree-${z}`}
                        position={[-13.5 - (idx % 2) * 2.5, -0.08, z]}
                        scale={0.95}
                        seed={idx + 5}
                    />
                ))}

            {/* Stratified Road Foundation: Aggregate Base, Compacted Sub-Base & Earth Strata */}
            <mesh position={[0, -0.75, 0]} material={gravelMat} receiveShadow>
                <boxGeometry args={[16.8, 0.9, 64]} />
            </mesh>
            <mesh position={[12.8, -1.7, 0]} material={soilTop} receiveShadow>
                <boxGeometry args={[11, 2.6, 64]} />
            </mesh>
            <mesh position={[12.8, -4.2, 0]} material={soilSub} receiveShadow>
                <boxGeometry args={[11, 2.6, 64]} />
            </mesh>
            <mesh position={[12.8, -6.5, 0]} material={gravelMat} receiveShadow>
                <boxGeometry args={[11, 2.2, 64]} />
            </mesh>

            {/* Engineered Concrete Trench Foundation Bedding Slab */}
            <mesh position={[0, -6.35, 0]} material={concMat} receiveShadow>
                <boxGeometry args={[16.2, 0.75, 62]} />
            </mesh>

            {/* Twin Large-Bore RCC Stormwater Trunk Lines (x = -4.2 is the primary camera fly-through bore) */}
            {[-4.2, 4.2].map((px) => (
                <group key={px}>
                    {/* Concrete cradle saddles */}
                    {Array.from({ length: 11 }).map((_, i) => (
                        <mesh key={i} position={[px, -5.78, -22.5 + i * 4.5]} material={concMat} receiveShadow>
                            <boxGeometry args={[3.4, 0.62, 0.52]} />
                        </mesh>
                    ))}
                    {/* Full cylindrical concrete segments (1.58m radius, 0.22m wall) */}
                    {Array.from({ length: 12 }).map((_, i) => (
                        <DetailedRCCPipe
                            key={i}
                            radius={1.58}
                            length={4.46}
                            wall={0.22}
                            axis="z"
                            type="spigot"
                            tint="#b9c0c6"
                            boreTint="#8e969e"
                            position={[px, -4.15, -24.5 + i * 4.46]}
                            repeat={[3, 2]}
                        />
                    ))}
                </group>
            ))}

            {/* Precast Concrete Inspection Drainage Chambers & Vertical Manhole Riser Shafts */}
            {[-11, 11].map((z) => (
                <group key={z} position={[0, -3.55, z]}>
                    {/* Rear concrete chamber wall + top deck + side baffle (open on -X side for cutaway visibility) */}
                    <mesh position={[1.4, 0, 0]} material={boreMat} receiveShadow>
                        <boxGeometry args={[0.45, 5.0, 3.8]} />
                    </mesh>
                    <mesh position={[0, 2.35, 0]} material={concMat} receiveShadow>
                        <boxGeometry args={[5.2, 0.45, 3.8]} />
                    </mesh>
                    {/* Vertical precast manhole access shaft rising to highway shoulder */}
                    <DetailedRCCPipe
                        radius={0.88}
                        length={2.5}
                        wall={0.14}
                        axis="y"
                        type="interlocking"
                        position={[0.4, 2.1, 0]}
                        repeat={[2, 1]}
                    />
                </group>
            ))}

            {/* Entrance & Outlet Concrete Culvert Headwalls */}
            <CulvertHeadwall z={26.2} rotY={0} concMat={concMat} />
            <CulvertHeadwall z={-26.2} rotY={Math.PI} concMat={concMat} />

            <StormwaterFlow reducedMotion={reducedMotion} />
            <SubsurfaceAtmosphereParticles count={isMobile ? 45 : 90} reducedMotion={reducedMotion} />

            {/* Moving Highway Traffic Strictly Above Grade (y >= 0.02, Indian Left-Hand Traffic) */}
            <HighwayCarGLB position={[2.2, 0.02, -20]} color="#e8edf2" direction={1} speed={16} span={54} />
            <HighwayCarGLB position={[2.2, 0.02, 16]} color="#1b5fa1" direction={1} speed={16} span={54} />
            <HighwayCarGLB position={[-2.2, 0.02, -26]} color="#b83b28" direction={-1} speed={15} span={54} />
            {!isMobile && (
                <HighwayCarGLB position={[-2.2, 0.02, 12]} color="#53606e" direction={-1} speed={15} span={54} />
            )}
            <HighwayTruckGLB position={[-5.9, 0.02, -8]} direction={-1} speed={9.2} span={54} />
            <FlatbedPipeTruck
                position={[5.9, 0.02, 10]}
                rotationY={0}
                cabColor="#1b5f9e"
                moving={!reducedMotion}
                speed={9.5}
                patrolSpan={54}
                axis="z"
                direction={1}
                pipeCount={3}
            />
        </group>
    );
}

/**
 * 7-Stage Scroll-Driven Documentary Camera:
 * Aerial Expressway -> Cutaway Descent -> Pipe Approach -> Inside Concrete Bore ->
 * Drainage Network -> Culvert Exit & Return to Highway -> Wide Brand Reveal
 */
function HighwayCameraController({ scrollProgressRef, onStageChange, reducedMotion }) {
    const { camera } = useThree();
    const lookVec = useRef(new THREE.Vector3(0, 1.2, 0));
    const lastStage = useRef(-1);

    const keyframes = useMemo(
        () => [
            // Stage 1: Aerial expressway overview
            { p: 0.0, pos: [-16, 8.5, 36], look: [0, 1.0, 2] },
            // Stage 2: Smooth descent revealing soil & aggregate cutaway
            { p: 0.17, pos: [-13.5, 2.2, 31], look: [-2.5, -2.5, 10] },
            // Stage 3: Approach the large RCC concrete pipe portal
            { p: 0.34, pos: [-6.4, -3.5, 28.5], look: [-4.2, -4.15, 12] },
            // Stage 4: Enter and glide INSIDE the cylindrical RCC concrete bore
            { p: 0.52, pos: [-4.2, -4.05, 14.0], look: [-4.2, -4.15, -14] },
            // Stage 5: Continue through underground drainage network & chambers
            { p: 0.68, pos: [-4.2, -4.05, -8.5], look: [-3.2, -4.05, -28] },
            // Stage 6: Exit far culvert outlet & rise above embankment back to highway
            { p: 0.84, pos: [-9.5, 2.8, -32], look: [0, 0.8, -10] },
            // Stage 7: Wide sunlit highway pullback & brand reveal
            { p: 1.0, pos: [-18, 9.5, -36], look: [0, 1.5, 4] },
        ],
        []
    );

    const desiredPos = useMemo(() => new THREE.Vector3(), []);
    const desiredLook = useMemo(() => new THREE.Vector3(), []);

    useFrame((_, delta) => {
        const p = Math.min(1, Math.max(0, scrollProgressRef.current || 0));
        const st = Math.min(6, Math.floor(p * 6.99));
        if (st !== lastStage.current) {
            lastStage.current = st;
            onStageChange?.(st);
        }

        let i = 0;
        while (i < keyframes.length - 2 && p > keyframes[i + 1].p) i++;
        const a = keyframes[i];
        const b = keyframes[i + 1];
        const rawT = Math.min(1, Math.max(0, (p - a.p) / Math.max(0.0001, b.p - a.p)));
        const t = rawT * rawT * (3 - 2 * rawT);

        desiredPos.set(
            THREE.MathUtils.lerp(a.pos[0], b.pos[0], t),
            THREE.MathUtils.lerp(a.pos[1], b.pos[1], t),
            THREE.MathUtils.lerp(a.pos[2], b.pos[2], t)
        );
        desiredLook.set(
            THREE.MathUtils.lerp(a.look[0], b.look[0], t),
            THREE.MathUtils.lerp(a.look[1], b.look[1], t),
            THREE.MathUtils.lerp(a.look[2], b.look[2], t)
        );

        const k = reducedMotion ? 1 : 1 - Math.exp(-5.5 * Math.min(delta, 0.05));
        camera.position.lerp(desiredPos, k);
        lookVec.current.lerp(desiredLook, k);
        camera.lookAt(lookVec.current);
    });

    return null;
}

export function HighwayUndergroundScene({
    scrollProgressRef,
    onStageChange,
    isMobile,
    reducedMotion,
    inView = true,
}) {
    useEffect(() => {
        return () => {
            // Cleanup managed by R3F unmount
        };
    }, []);

    return (
        <AssetErrorBoundary>
            <Canvas
                shadows
                frameloop={inView ? 'always' : 'demand'}
                dpr={isMobile ? [1, 1.25] : [1, 1.6]}
                camera={{ position: [-16, 8.5, 36], fov: isMobile ? 58 : 48, near: 0.2, far: 260 }}
                gl={{
                    antialias: !isMobile,
                    toneMapping: THREE.ACESFilmicToneMapping,
                    toneMappingExposure: 1.12,
                    outputColorSpace: THREE.SRGBColorSpace,
                }}
                style={{ pointerEvents: 'none' }}
            >
                <color attach="background" args={['#c8dff2']} />
                <fog attach="fog" args={['#d4e5f3', 52, 165]} />

                <Sky sunPosition={[38, 32, 22]} turbidity={3.0} rayleigh={0.85} />
                <ProceduralEnvironment preset="daylight" intensity={0.95} />

                <hemisphereLight args={['#eef6ff', '#6c7a69', 0.92]} />
                <directionalLight
                    position={[26, 36, 20]}
                    intensity={2.3}
                    color="#fff4dd"
                    castShadow
                    shadow-mapSize={isMobile ? [1024, 1024] : [2048, 2048]}
                    shadow-camera-left={-36}
                    shadow-camera-right={36}
                    shadow-camera-top={36}
                    shadow-camera-bottom={-36}
                />
                {/* Natural daylight entering entrance & exit culvert portals + interior gallery illumination */}
                <pointLight position={[-4.2, -3.5, 22]} intensity={26} distance={32} color="#fff0d4" />
                <pointLight position={[-4.2, -3.6, 6]} intensity={14} distance={26} color="#d6e9ff" />
                <pointLight position={[-4.2, -3.6, -8]} intensity={14} distance={26} color="#d6e9ff" />
                <pointLight position={[-4.2, -3.5, -22]} intensity={26} distance={32} color="#fff0d4" />

                <ExpresswayAndSubsurface
                    scrollProgressRef={scrollProgressRef}
                    isMobile={isMobile}
                    reducedMotion={reducedMotion}
                />
                <HighwayCameraController
                    scrollProgressRef={scrollProgressRef}
                    onStageChange={onStageChange}
                    reducedMotion={reducedMotion}
                />
            </Canvas>
        </AssetErrorBoundary>
    );
}
