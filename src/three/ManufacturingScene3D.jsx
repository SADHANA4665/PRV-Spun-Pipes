import React, { Suspense, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { DetailedRCCPipe } from './components/ProductModels3D';
import { RealisticWorker } from './components/RealisticWorkers';
import { MANUFACTURING_STEPS } from '../data/siteData';
import {
    getCorrugatedShedMaterial,
    getFactoryFloorMaterial,
    getSafetyGearMaterials,
    getSteelPlateMaterial,
} from './materials';
import { assetUrl } from '../utils/assetUrl';
import { AssetErrorBoundary } from '../components/AssetErrorBoundary';

/**
 * Helical steel reinforcement cage assembly
 */
function SteelRebarCage({ radius = 0.72, length = 3.2, steelMat }) {
    const rods = 14;
    return (
        <group>
            {Array.from({ length: rods }).map((_, i) => {
                const a = (i / rods) * Math.PI * 2;
                return (
                    <mesh
                        key={i}
                        position={[Math.cos(a) * radius, Math.sin(a) * radius, 0]}
                        rotation={[Math.PI / 2, 0, 0]}
                        material={steelMat}
                        castShadow
                    >
                        <cylinderGeometry args={[0.022, 0.022, length, 6]} />
                    </mesh>
                );
            })}
            {Array.from({ length: 10 }).map((_, i) => (
                <mesh key={i} position={[0, 0, -length / 2 + 0.16 + i * (length / 10)]} material={steelMat}>
                    <torusGeometry args={[radius, 0.018, 6, 28]} />
                </mesh>
            ))}
        </group>
    );
}

/**
 * 7-Station Factory Floor: Raw Materials -> Mixing -> Steel Cage -> Spinning -> Curing -> Demoulding -> Inspection
 */
function ManufacturingFloor({ activeStep, isMobile, reducedMotion }) {
    const mixerDrumRef = useRef();
    const cageRef = useRef();
    const spinPipeRef = useRef();
    const hoistRef = useRef();
    const scanRingRef = useRef();
    const steamRefs = useRef([]);

    const floorMat = useMemo(() => getFactoryFloorMaterial([16, 8]), []);
    const shedMat = useMemo(() => getCorrugatedShedMaterial([10, 4], '#3c4a58'), []);
    const steelMat = useMemo(() => getSteelPlateMaterial([2, 2], '#6c7985'), []);
    const darkSteel = useMemo(() => getSteelPlateMaterial([1, 1], '#2f3740'), []);
    const mats = useMemo(() => getSafetyGearMaterials(), []);

    const sandMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#c4ae86', roughness: 0.98 }), []);
    const aggMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#7b828a', roughness: 0.96 }), []);
    const steamMat = useMemo(
        () =>
            new THREE.MeshStandardMaterial({
                color: '#e3edf5',
                transparent: true,
                opacity: 0.35,
                depthWrite: false,
            }),
        []
    );

    useFrame((state, delta) => {
        if (reducedMotion) return;
        const t = state.clock.elapsedTime;
        const dt = Math.min(delta, 0.05);

        if (mixerDrumRef.current) mixerDrumRef.current.rotation.z += dt * 1.4;
        if (cageRef.current) cageRef.current.rotation.z += dt * 0.85;
        if (spinPipeRef.current) spinPipeRef.current.rotation.z += dt * 4.5;
        if (hoistRef.current) hoistRef.current.position.y = 3.25 + Math.sin(t * 0.9) * 0.35;
        if (scanRingRef.current) scanRingRef.current.position.z = Math.sin(t * 1.3) * 1.35;

        steamRefs.current.forEach((m, idx) => {
            if (!m) return;
            m.position.y += dt * 0.75;
            if (m.position.y > 4.2) m.position.y = 1.2 + (idx % 3) * 0.3;
        });
    });

    return (
        <group>
            {/* Factory Floor & Rear Industrial Bay Wall */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} material={floorMat} receiveShadow>
                <planeGeometry args={[64, 28]} />
            </mesh>
            <mesh position={[0, 6.5, -8.5]} material={shedMat} receiveShadow>
                <boxGeometry args={[64, 13, 0.5]} />
            </mesh>
            {/* Yellow safety walkway line */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 3.6]} material={mats.yellowHelmet}>
                <planeGeometry args={[52, 0.18]} />
            </mesh>

            {/* STATION 1 (x = -18): Raw Material Hoppers & Aggregate Piles */}
            <group position={[-18, 0, 0]}>
                <mesh position={[-1.4, 1.0, -1.2]} material={sandMat} castShadow>
                    <coneGeometry args={[1.6, 2.0, 18]} />
                </mesh>
                <mesh position={[1.3, 1.15, -1.0]} material={aggMat} castShadow>
                    <coneGeometry args={[1.7, 2.3, 18]} />
                </mesh>
                {/* Batching hopper */}
                <mesh position={[0, 3.2, 0.6]} material={mats.royalBluePaint} castShadow>
                    <boxGeometry args={[2.8, 1.8, 2.2]} />
                </mesh>
                <mesh position={[0, 1.5, 0.6]} material={steelMat}>
                    <boxGeometry args={[2.4, 1.8, 1.8]} />
                </mesh>
            </group>

            {/* STATION 2 (x = -12): Industrial Concrete Mixer */}
            <group position={[-12, 0, 0]}>
                <mesh position={[-1.3, 1.35, 0]} material={darkSteel} castShadow>
                    <boxGeometry args={[0.35, 2.7, 1.8]} />
                </mesh>
                <mesh position={[1.3, 1.35, 0]} material={darkSteel} castShadow>
                    <boxGeometry args={[0.35, 2.7, 1.8]} />
                </mesh>
                <group ref={mixerDrumRef} position={[0, 2.2, 0]} rotation={[0.45, 0, 0]}>
                    <mesh material={mats.royalBluePaint} castShadow>
                        <cylinderGeometry args={[1.15, 1.45, 2.6, 24]} />
                    </mesh>
                    <mesh position={[0, 0, 0]} material={mats.orangeVest}>
                        <torusGeometry args={[1.35, 0.08, 8, 24]} />
                    </mesh>
                </group>
            </group>

            {/* STATION 3 (x = -6): Reinforcement Steel Cage Winding */}
            <group position={[-6, 0, 0]}>
                <mesh position={[0, 0.55, 0]} material={darkSteel} castShadow>
                    <boxGeometry args={[2.2, 1.1, 3.6]} />
                </mesh>
                <group ref={cageRef} position={[0, 1.85, 0]}>
                    <SteelRebarCage radius={0.72} length={3.2} steelMat={steelMat} />
                </group>
            </group>

            {/* STATION 4 (x = 0): Centrifugal Pipe Spinning & Moulding Machine */}
            <group position={[0, 0, 0]}>
                <mesh position={[0, 0.45, 0]} material={darkSteel} castShadow>
                    <boxGeometry args={[2.8, 0.9, 4.0]} />
                </mesh>
                {/* Twin steel drive roller shafts */}
                {[-0.85, 0.85].map((x) => (
                    <mesh key={x} position={[x, 0.98, 0]} rotation={[Math.PI / 2, 0, 0]} material={steelMat}>
                        <cylinderGeometry args={[0.16, 0.16, 3.8, 14]} />
                    </mesh>
                ))}
                {/* Rotating outer steel mould & inner spun concrete pipe */}
                <group ref={spinPipeRef} position={[0, 1.82, 0]}>
                    <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.navyPaint} castShadow>
                        <cylinderGeometry args={[0.92, 0.92, 3.4, 28, 1, true]} />
                    </mesh>
                    {[-1.2, 0, 1.2].map((z) => (
                        <mesh key={z} position={[0, 0, z]} material={mats.gantryYellow}>
                            <torusGeometry args={[0.95, 0.06, 8, 28]} />
                        </mesh>
                    ))}
                    <DetailedRCCPipe radius={0.82} length={3.5} wall={0.16} axis="z" type="normal" />
                </group>
                {/* Control console beside machine */}
                <mesh position={[2.0, 1.0, 1.1]} material={mats.royalBluePaint} castShadow>
                    <boxGeometry args={[0.7, 1.4, 0.6]} />
                </mesh>
            </group>

            {/* STATION 5 (x = 6): Controlled Steam Curing Bay */}
            <group position={[6, 0, 0]}>
                <DetailedRCCPipe radius={0.62} length={3.3} wall={0.13} axis="z" type="spigot" position={[-0.75, 0.72, 0]} />
                <DetailedRCCPipe radius={0.62} length={3.3} wall={0.13} axis="z" type="spigot" position={[0.75, 0.72, 0]} />
                <DetailedRCCPipe radius={0.62} length={3.3} wall={0.13} axis="z" type="spigot" position={[0, 1.82, 0]} />
                {!isMobile &&
                    Array.from({ length: 8 }).map((_, i) => (
                        <mesh
                            key={i}
                            ref={(el) => {
                                steamRefs.current[i] = el;
                            }}
                            position={[-1.0 + (i % 4) * 0.65, 1.4 + (i % 3) * 0.5, -1.0 + Math.floor(i / 4) * 1.8]}
                            material={steamMat}
                        >
                            <sphereGeometry args={[0.38, 10, 8]} />
                        </mesh>
                    ))}
            </group>

            {/* STATION 6 (x = 12): Overhead Hoist Demoulding */}
            <group position={[12, 0, 0]}>
                {[-1.7, 1.7].map((x) => (
                    <mesh key={x} position={[x, 2.5, 0]} material={mats.gantryYellow} castShadow>
                        <boxGeometry args={[0.25, 5.0, 0.25]} />
                    </mesh>
                ))}
                <mesh position={[0, 5.0, 0]} material={mats.gantryYellow} castShadow>
                    <boxGeometry args={[4.0, 0.35, 0.35]} />
                </mesh>
                <group ref={hoistRef} position={[0, 3.25, 0]}>
                    <mesh position={[0, 0.95, 0]} material={steelMat}>
                        <cylinderGeometry args={[0.04, 0.04, 1.9, 8]} />
                    </mesh>
                    <mesh position={[0, 0.05, 0]} material={mats.orangeVest}>
                        <boxGeometry args={[2.0, 0.16, 0.25]} />
                    </mesh>
                    <DetailedRCCPipe radius={0.78} length={3.3} wall={0.16} axis="z" type="spigot" position={[0, -0.95, 0]} />
                </group>
            </group>

            {/* STATION 7 (x = 18): Quality Inspection Station */}
            <group position={[18, 0, 0]}>
                <DetailedRCCPipe radius={0.85} length={3.4} wall={0.18} axis="z" type="spigot" position={[0, 0.95, 0]} />
                <mesh ref={scanRingRef} position={[0, 0.95, 0]} material={mats.orangeVest}>
                    <torusGeometry args={[1.05, 0.032, 8, 36]} />
                </mesh>
            </group>

            {/* PPE-equipped Engineers & Operators across stations */}
            <AssetErrorBoundary>
                <Suspense fallback={null}>
                    <RealisticWorker position={[-13.8, 0, 2.1]} rotationY={0.4} mode="inspect" helmetColor="yellow" vestColor="#F07828" />
                    <RealisticWorker position={[-4.2, 0, 2.2]} rotationY={-0.6} mode="guide" helmetColor="yellow" vestColor="#E8B64B" phase={0.7} />
                    <RealisticWorker position={[2.2, 0, 2.0]} rotationY={-0.9} mode="inspect" helmetColor="white" vestColor="#F07828" phase={1.3} />
                    <RealisticWorker position={[14.2, 0, 2.1]} rotationY={-0.7} mode="guide" helmetColor="yellow" vestColor="#F07828" phase={2.1} />
                    <RealisticWorker position={[19.8, 0, 1.8]} rotationY={-1.1} mode="inspect" helmetColor="white" vestColor="#E8B64B" phase={0.3} />
                </Suspense>
            </AssetErrorBoundary>

            {/* Active station highlight floor marker */}
            <mesh
                rotation={[-Math.PI / 2, 0, 0]}
                position={[MANUFACTURING_STEPS[activeStep].cameraTarget[0], 0.02, 0]}
            >
                <ringGeometry args={[2.3, 2.55, 36]} />
                <meshBasicMaterial color="#F07828" transparent opacity={0.85} />
            </mesh>
        </group>
    );
}

function ManufacturingCameraRig({ activeStep, reducedMotion }) {
    const { camera } = useThree();
    const lookTarget = useRef(new THREE.Vector3(-18, 2.2, 0));
    const desiredPos = useMemo(() => new THREE.Vector3(), []);
    const desiredLook = useMemo(() => new THREE.Vector3(), []);

    useFrame((_, delta) => {
        const step = MANUFACTURING_STEPS[activeStep] || MANUFACTURING_STEPS[0];
        desiredPos.set(...step.cameraPos);
        desiredLook.set(...step.cameraTarget);
        const k = reducedMotion ? 1 : 1 - Math.exp(-4.5 * Math.min(delta, 0.05));
        camera.position.lerp(desiredPos, k);
        lookTarget.current.lerp(desiredLook, k);
        camera.lookAt(lookTarget.current);
    });

    return null;
}

export function ManufacturingScene3D({ activeStep, isMobile, reducedMotion, inView = true }) {
    return (
        <AssetErrorBoundary>
        <Canvas
            shadows
            frameloop={inView ? 'always' : 'demand'}
            dpr={isMobile ? [1, 1.25] : [1, 1.6]}
            camera={{ position: [-16, 4.2, 8], fov: isMobile ? 54 : 44, near: 0.2, far: 120 }}
            gl={{ antialias: !isMobile, toneMapping: THREE.ACESFilmicToneMapping }}
            style={{ pointerEvents: 'none' }}
        >
            <color attach="background" args={['#171C22']} />
            <fog attach="fog" args={['#171C22', 20, 56]} />
            <AssetErrorBoundary>
                <Suspense fallback={null}>
                    <Environment files={assetUrl('assets/hdr/studio_light.hdr')} environmentIntensity={0.75} />
                </Suspense>
            </AssetErrorBoundary>

            <ambientLight intensity={0.4} />
            <directionalLight
                position={[12, 16, 12]}
                intensity={1.9}
                color="#fff0dc"
                castShadow
                shadow-mapSize={isMobile ? [1024, 1024] : [2048, 2048]}
            />
            <pointLight position={[-6, 4, 3]} intensity={14} distance={18} color="#ffb347" />
            <pointLight position={[18, 4, 3]} intensity={14} distance={18} color="#7fc4ff" />

            <ManufacturingFloor activeStep={activeStep} isMobile={isMobile} reducedMotion={reducedMotion} />
            <ManufacturingCameraRig activeStep={activeStep} reducedMotion={reducedMotion} />
        </Canvas>
        </AssetErrorBoundary>
    );
}
