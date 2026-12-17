import React, { Suspense, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Sky } from '@react-three/drei';
import { DetailedRCCPipe } from './components/ProductModels3D';
import { FlatbedPipeTruck, HighwayCarGLB, HighwayTruckGLB } from './components/IndustrialVehicles';
import { getAsphaltMaterial, getConcreteMaterial, getSafetyGearMaterials, getSteelPlateMaterial } from './materials';
import { assetUrl } from '../utils/assetUrl';
import { AssetErrorBoundary } from '../components/AssetErrorBoundary';

function StylizedHighwayTree({ position = [0, 0, 0], scale = 1 }) {
    const trunkMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#5b422f', roughness: 0.92 }), []);
    const leafMatA = useMemo(() => new THREE.MeshStandardMaterial({ color: '#395d34', roughness: 0.85 }), []);
    const leafMatB = useMemo(() => new THREE.MeshStandardMaterial({ color: '#497340', roughness: 0.82 }), []);

    return (
        <group position={position} scale={scale}>
            <mesh position={[0, 1.5, 0]} material={trunkMat} castShadow>
                <cylinderGeometry args={[0.16, 0.26, 3.0, 8]} />
            </mesh>
            <mesh position={[0, 3.6, 0]} material={leafMatA} castShadow>
                <icosahedronGeometry args={[1.45, 1]} />
            </mesh>
            <mesh position={[0.75, 3.2, 0.4]} material={leafMatB} castShadow>
                <icosahedronGeometry args={[1.0, 1]} />
            </mesh>
            <mesh position={[-0.7, 3.1, -0.35]} material={leafMatB} castShadow>
                <icosahedronGeometry args={[1.05, 1]} />
            </mesh>
        </group>
    );
}

/**
 * Animated stormwater flow ribbon & floating flow spheres inside underground RCC pipe
 */
function StormwaterFlow({ reducedMotion }) {
    const streamRef = useRef();
    const spheresRef = useRef([]);

    const waterMat = useMemo(
        () =>
            new THREE.MeshPhysicalMaterial({
                color: '#2589d8',
                emissive: '#0c4375',
                emissiveIntensity: 0.55,
                roughness: 0.15,
                metalness: 0.1,
                transparent: true,
                opacity: 0.78,
            }),
        []
    );

    useFrame((state, delta) => {
        const dt = Math.min(delta, 0.05);
        if (reducedMotion) return;
        if (streamRef.current) {
            streamRef.current.position.y = -4.75 + Math.sin(state.clock.elapsedTime * 2.4) * 0.04;
        }
        spheresRef.current.forEach((m, idx) => {
            if (!m) return;
            m.position.z += dt * 5.2;
            if (m.position.z > 24) m.position.z = -24;
            m.position.y = -4.65 + Math.sin(state.clock.elapsedTime * 3.5 + idx) * 0.08;
        });
    });

    return (
        <group>
            {/* Flowing water level along main underground RCC trunk line */}
            <mesh ref={streamRef} position={[4.2, -4.75, 0]} material={waterMat}>
                <boxGeometry args={[1.4, 0.65, 48]} />
            </mesh>
            <mesh position={[-4.2, -4.75, 0]} material={waterMat}>
                <boxGeometry args={[1.4, 0.65, 48]} />
            </mesh>
            {Array.from({ length: 14 }).map((_, i) => (
                <mesh
                    key={i}
                    ref={(el) => {
                        spheresRef.current[i] = el;
                    }}
                    position={[i % 2 === 0 ? 4.2 : -4.2, -4.65, -22 + i * 3.4]}
                    material={waterMat}
                >
                    <sphereGeometry args={[0.16, 10, 8]} />
                </mesh>
            ))}
        </group>
    );
}

/**
 * Multi-lane expressway deck + cutaway earth strata + underground RCC drainage system
 */
function ExpresswayAndSubsurface({ scrollProgressRef, isMobile, reducedMotion }) {
    const cutawayDeckRef = useRef();
    const cutawaySoilRef = useRef();

    const asphaltMat = useMemo(() => getAsphaltMaterial([2.5, 22]), []);
    const steelMat = useMemo(() => getSteelPlateMaterial([2, 1], '#95a1ad'), []);
    const concMat = useMemo(() => getConcreteMaterial({ repeat: [3, 2], tint: '#cbd3d9' }), []);
    const mats = useMemo(() => getSafetyGearMaterials(), []);

    const grassMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#4c6643', roughness: 0.95 }), []);
    const soilTop = useMemo(() => new THREE.MeshStandardMaterial({ color: '#5b4634', roughness: 0.98 }), []);
    const soilSub = useMemo(() => new THREE.MeshStandardMaterial({ color: '#8c6e4b', roughness: 0.96 }), []);
    const soilGravel = useMemo(() => new THREE.MeshStandardMaterial({ color: '#5e656c', roughness: 0.94 }), []);
    const chamberMat = useMemo(
        () =>
            getConcreteMaterial({
                repeat: [2, 2],
                tint: '#b8c1c8',
                transparent: true,
                opacity: 0.52,
                side: THREE.DoubleSide,
            }),
        []
    );

    // Slide the foreground cutaway earth/pavement wall slightly down/open as camera descends
    useFrame(() => {
        const p = Math.min(1, Math.max(0, scrollProgressRef.current || 0));
        const cut = Math.min(1, Math.max(0, (p - 0.24) / 0.26));
        if (cutawayDeckRef.current) {
            cutawayDeckRef.current.position.x = THREE.MathUtils.lerp(0, -14, cut);
            cutawayDeckRef.current.visible = cut < 0.98;
        }
        if (cutawaySoilRef.current) {
            cutawaySoilRef.current.position.x = THREE.MathUtils.lerp(-4.5, -22, cut);
        }
    });

    return (
        <group>
            {/* Main Expressway Asphalt Deck (Right half stays intact so traffic keeps driving overhead!) */}
            <mesh position={[0, -0.14, 0]} material={asphaltMat} receiveShadow>
                <boxGeometry args={[16.5, 0.28, 96]} />
            </mesh>

            {/* Solid yellow center median & white dashed lane markings */}
            <mesh position={[-0.14, 0.02, 0]} material={mats.yellowHelmet}>
                <boxGeometry args={[0.14, 0.03, 96]} />
            </mesh>
            <mesh position={[0.14, 0.02, 0]} material={mats.yellowHelmet}>
                <boxGeometry args={[0.14, 0.03, 96]} />
            </mesh>
            {Array.from({ length: 20 }).map((_, i) =>
                [-4.1, 4.1].map((lx) => (
                    <mesh key={`${i}-${lx}`} position={[lx, 0.02, -45 + i * 4.8]}>
                        <boxGeometry args={[0.16, 0.025, 2.3]} />
                        <meshStandardMaterial color="#f5f7fa" roughness={0.5} />
                    </mesh>
                ))
            )}

            {/* Steel W-Beam Highway Crash Barriers */}
            {[-8.4, 8.4].map((x) => (
                <group key={x} position={[x, 0, 0]}>
                    <mesh position={[0, 0.62, 0]} material={steelMat} castShadow>
                        <boxGeometry args={[0.12, 0.34, 96]} />
                    </mesh>
                    {Array.from({ length: 17 }).map((_, i) => (
                        <mesh key={i} position={[0, 0.4, -44 + i * 5.5]} material={steelMat} castShadow>
                            <boxGeometry args={[0.16, 0.85, 0.16]} />
                        </mesh>
                    ))}
                </group>
            ))}

            {/* Highway Dual-Arm Streetlights */}
            {Array.from({ length: isMobile ? 5 : 8 }).map((_, i) => {
                const z = -36 + i * (isMobile ? 18 : 11);
                return (
                    <group key={i} position={[9.2, 0, z]}>
                        <mesh position={[0, 3.8, 0]} material={steelMat} castShadow>
                            <cylinderGeometry args={[0.1, 0.15, 7.6, 10]} />
                        </mesh>
                        <mesh position={[-1.1, 7.35, 0]} rotation={[0, 0, 0.15]} material={steelMat}>
                            <boxGeometry args={[2.3, 0.12, 0.12]} />
                        </mesh>
                        <mesh position={[-2.1, 7.45, 0]}>
                            <boxGeometry args={[0.55, 0.14, 0.28]} />
                            <meshStandardMaterial color="#fff8e0" emissive="#ffe5a3" emissiveIntensity={1.1} />
                        </mesh>
                    </group>
                );
            })}

            {/* Landscaped Embankment & Roadside Trees (Right Side + Foreground Cutaway Curtain) */}
            <mesh position={[21, -0.25, 0]} material={grassMat} receiveShadow>
                <boxGeometry args={[24, 0.4, 96]} />
            </mesh>
            <group ref={cutawayDeckRef}>
                <mesh position={[-21, -0.25, 0]} material={grassMat} receiveShadow>
                    <boxGeometry args={[24, 0.4, 96]} />
                </mesh>
            </group>

            {Array.from({ length: isMobile ? 6 : 10 }).map((_, i) => (
                <StylizedHighwayTree
                    key={i}
                    position={[13.5 + (i % 2) * 3.5, -0.1, -38 + i * (isMobile ? 14 : 8.5)]}
                    scale={0.9 + (i % 3) * 0.22}
                />
            ))}

            {/* Stratified Sub-Surface Soil & Aggregate Cutaway Cross-Section */}
            <group position={[0, 0, 0]}>
                {/* Back retaining soil wall behind pipes */}
                <mesh position={[12.5, -1.6, 0]} material={soilTop}>
                    <boxGeometry args={[12, 2.5, 64]} />
                </mesh>
                <mesh position={[12.5, -4.1, 0]} material={soilSub}>
                    <boxGeometry args={[12, 2.5, 64]} />
                </mesh>
                <mesh position={[12.5, -6.5, 0]} material={soilGravel}>
                    <boxGeometry args={[12, 2.3, 64]} />
                </mesh>

                {/* Sliding front cutaway soil veil */}
                <group ref={cutawaySoilRef} position={[-4.5, 0, 0]}>
                    <mesh position={[-6.5, -1.6, 0]} material={soilTop}>
                        <boxGeometry args={[8, 2.5, 64]} />
                    </mesh>
                    <mesh position={[-6.5, -4.1, 0]} material={soilSub}>
                        <boxGeometry args={[8, 2.5, 64]} />
                    </mesh>
                    <mesh position={[-6.5, -6.5, 0]} material={soilGravel}>
                        <boxGeometry args={[8, 2.3, 64]} />
                    </mesh>
                </group>

                {/* Engineered Concrete Trench Foundation Bedding Slab */}
                <mesh position={[0, -6.35, 0]} material={concMat} receiveShadow>
                    <boxGeometry args={[15, 0.7, 56]} />
                </mesh>

                {/* Twin Underground RCC Spigot-and-Socket Stormwater Drainage Lines */}
                {[-4.2, 4.2].map((px) => (
                    <group key={px}>
                        {/* Concrete cradle saddles under every pipe joint */}
                        {Array.from({ length: 10 }).map((_, i) => (
                            <mesh key={i} position={[px, -5.75, -22.5 + i * 5.0]} material={concMat}>
                                <boxGeometry args={[3.1, 0.65, 0.55]} />
                            </mesh>
                        ))}
                        {/* Segment-by-segment thick-walled RCC pipes with cutaway window on near pipe */}
                        {Array.from({ length: 10 }).map((_, i) => (
                            <DetailedRCCPipe
                                key={i}
                                radius={1.25}
                                length={4.92}
                                wall={0.22}
                                axis="z"
                                type="spigot"
                                cutAngle={px < 0 && i >= 3 && i <= 6 ? Math.PI * 1.4 : Math.PI * 2}
                                position={[px, -4.45, -22.5 + i * 5.0]}
                                rotation={px < 0 && i >= 3 && i <= 6 ? [0, 0, Math.PI * 0.3] : [0, 0, 0]}
                                repeat={[2, 2]}
                            />
                        ))}
                    </group>
                ))}

                {/* Precast Concrete Inspection Drainage Manhole Chambers */}
                {[-12, 12].map((z) => (
                    <group key={z} position={[0, -3.5, z]}>
                        <mesh material={chamberMat}>
                            <boxGeometry args={[11.6, 5.2, 3.6]} />
                        </mesh>
                        {/* Vertical access shaft rising to road shoulder */}
                        <DetailedRCCPipe
                            radius={0.9}
                            length={2.2}
                            wall={0.14}
                            axis="y"
                            type="interlocking"
                            position={[0, 2.2, 0]}
                            repeat={[2, 1]}
                        />
                    </group>
                ))}

                <StormwaterFlow reducedMotion={reducedMotion} />
            </group>

            {/* Moving Highway Traffic Above Grade — Strict Indian Left-Hand Traffic (LHT) */}
            {/* +Z traffic drives on the LEFT (+X side: x=+2.1 inner lane, x=+5.8 outer heavy lane) */}
            {/* -Z traffic drives on the LEFT (-X side: x=-2.1 inner lane, x=-5.8 outer heavy lane) */}
            <AssetErrorBoundary>
                <Suspense fallback={null}>
                    <HighwayCarGLB position={[2.1, 0.02, -16]} color="#f5f7fa" direction={1} speed={16} span={46} />
                    <HighwayCarGLB position={[2.1, 0.02, 16]} color="#1769AA" direction={1} speed={16} span={46} />
                    <HighwayCarGLB position={[-2.1, 0.02, -22]} color="#d64527" direction={-1} speed={15} span={46} />
                    {!isMobile && (
                        <HighwayCarGLB position={[-2.1, 0.02, 14]} color="#4d5966" direction={-1} speed={15} span={46} />
                    )}
                    <HighwayTruckGLB position={[-5.8, 0.02, -6]} direction={-1} speed={9.2} span={46} />
                </Suspense>
            </AssetErrorBoundary>
            <FlatbedPipeTruck
                position={[5.8, 0.02, 10]}
                rotationY={0}
                cabColor="#1769AA"
                moving={!reducedMotion}
                speed={9.5}
                patrolSpan={46}
                axis="z"
                direction={1}
                pipeCount={3}
            />
        </group>
    );
}

function HighwayCameraController({ scrollProgressRef, onStageChange, reducedMotion }) {
    const { camera } = useThree();
    const lookVec = useRef(new THREE.Vector3(0, 1.2, 0));
    const lastStage = useRef(-1);

    const keyframes = useMemo(
        () => [
            // 0: Driving view along sunny expressway
            { p: 0.0, pos: [-14, 5.2, 22], look: [0, 1.2, -4] },
            // 1: Closer glide along expressway lanes
            { p: 0.25, pos: [-12, 3.8, 8], look: [1, 0.8, -6] },
            // 2: Cutaway descent beneath road surface
            { p: 0.52, pos: [-13, -2.8, 12], look: [0, -4.3, 0] },
            // 3: Close inspection of underground RCC pipes, joints & stormwater flow
            { p: 0.78, pos: [-10.5, -4.2, -2], look: [1.5, -4.4, -4] },
            // 4: Pull out showing chamber & highway overhead
            { p: 1.0, pos: [-16, -2.2, -16], look: [0, -2.5, 0] },
        ],
        []
    );

    const desiredPos = useMemo(() => new THREE.Vector3(), []);
    const desiredLook = useMemo(() => new THREE.Vector3(), []);

    useFrame((_, delta) => {
        const p = Math.min(1, Math.max(0, scrollProgressRef.current || 0));
        const idx = Math.min(3, Math.floor(p * 3.99));
        if (idx !== lastStage.current) {
            lastStage.current = idx;
            onStageChange?.(idx);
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

        const k = reducedMotion ? 1 : 1 - Math.exp(-5.0 * Math.min(delta, 0.05));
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
    return (
        <AssetErrorBoundary>
        <Canvas
            shadows
            frameloop={inView ? 'always' : 'demand'}
            dpr={isMobile ? [1, 1.25] : [1, 1.6]}
            camera={{ position: [-14, 5.2, 22], fov: isMobile ? 58 : 46, near: 0.2, far: 250 }}
            gl={{
                antialias: !isMobile,
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1.04,
            }}
            style={{ pointerEvents: 'none' }}
        >
            <color attach="background" args={['#b8d0e4']} />
            <fog attach="fog" args={['#b8d0e4', 44, 145]} />

            <Sky sunPosition={[35, 32, 18]} turbidity={3.5} rayleigh={0.9} />
            <AssetErrorBoundary>
                <Suspense fallback={null}>
                    <Environment files={assetUrl('assets/hdr/industrial_sky.hdr')} environmentIntensity={0.85} />
                </Suspense>
            </AssetErrorBoundary>

            <ambientLight intensity={0.4} />
            <directionalLight
                position={[24, 34, 18]}
                intensity={2.0}
                color="#fff5e0"
                castShadow
                shadow-mapSize={isMobile ? [1024, 1024] : [2048, 2048]}
                shadow-camera-left={-32}
                shadow-camera-right={32}
                shadow-camera-top={32}
                shadow-camera-bottom={-32}
            />
            {/* Sub-surface gallery illumination so underground RCC pipes & joints show sharp detail */}
            <pointLight position={[-6, -3.5, 4]} intensity={22} distance={34} color="#ffd9a0" />
            <pointLight position={[-6, -3.5, -12]} intensity={22} distance={34} color="#84c5ff" />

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
