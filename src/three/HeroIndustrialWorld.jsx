import React, { Suspense, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, ContactShadows, Sky } from '@react-three/drei';
import { DetailedRCCPipe } from './components/ProductModels3D';
import { RealisticWorker } from './components/RealisticWorkers';
import {
    FlatbedPipeTruck,
    HydraulicExcavator,
    IndustrialForklift,
} from './components/IndustrialVehicles';
import {
    getAsphaltMaterial,
    getConcreteMaterial,
    getCorrugatedShedMaterial,
    getFactoryFloorMaterial,
    getSafetyGearMaterials,
    getSteelPlateMaterial,
} from './materials';
import { assetUrl } from '../utils/assetUrl';
import { AssetErrorBoundary } from '../components/AssetErrorBoundary';

/**
 * Overhead double-girder industrial gantry crane travelling on steel rails & hoisting an RCC pipe
 */
function GantryCraneAssembly({ position = [11, 0, -14] }) {
    const bridgeRef = useRef();
    const trolleyRef = useRef();
    const hoistRef = useRef();
    const mats = useMemo(() => getSafetyGearMaterials(), []);
    const steelMat = useMemo(() => getSteelPlateMaterial([2, 2], '#3f4b56'), []);

    useFrame((state) => {
        const t = state.clock.elapsedTime;
        if (bridgeRef.current) {
            bridgeRef.current.position.z = Math.sin(t * 0.22) * 5.5;
        }
        if (trolleyRef.current) {
            trolleyRef.current.position.x = Math.cos(t * 0.35) * 3.6;
        }
        if (hoistRef.current) {
            hoistRef.current.position.y = 3.8 + Math.sin(t * 0.55) * 0.65;
        }
    });

    return (
        <group position={position}>
            {/* Elevated steel runway rails */}
            {[-7.5, 7.5].map((x) => (
                <group key={x}>
                    <mesh position={[x, 8.6, 0]} material={steelMat} castShadow>
                        <boxGeometry args={[0.45, 0.55, 34]} />
                    </mesh>
                    {[-14, -7, 0, 7, 14].map((z) => (
                        <mesh key={z} position={[x, 4.3, z]} material={steelMat} castShadow>
                            <boxGeometry args={[0.48, 8.6, 0.48]} />
                        </mesh>
                    ))}
                </group>
            ))}

            {/* Moving gantry bridge */}
            <group ref={bridgeRef}>
                {[-0.65, 0.65].map((z) => (
                    <mesh key={z} position={[0, 9.25, z]} material={mats.gantryYellow} castShadow>
                        <boxGeometry args={[16.2, 0.72, 0.48]} />
                    </mesh>
                ))}
                {/* Operator walkway & safety rail */}
                <mesh position={[0, 9.65, 0]} material={steelMat}>
                    <boxGeometry args={[15.4, 0.08, 1.8]} />
                </mesh>

                {/* Traversing hoist trolley */}
                <group ref={trolleyRef} position={[0, 9.0, 0]}>
                    <mesh material={mats.navyPaint} castShadow>
                        <boxGeometry args={[1.9, 0.85, 1.75]} />
                    </mesh>

                    {/* Hoist cables + spreader beam + suspended RCC pipe */}
                    <group ref={hoistRef} position={[0, 3.8, 0]}>
                        {[-0.7, 0.7].map((x) => (
                            <mesh key={x} position={[x, 2.5, 0]} material={steelMat}>
                                <cylinderGeometry args={[0.032, 0.032, 5.2, 8]} />
                            </mesh>
                        ))}
                        <mesh position={[0, 0.2, 0]} material={mats.gantryYellow} castShadow>
                            <boxGeometry args={[2.2, 0.24, 0.36]} />
                        </mesh>
                        {/* Lifting slings */}
                        {[-0.9, 0.9].map((x) => (
                            <mesh key={x} position={[x, -0.45, 0]} material={mats.orangeVest}>
                                <cylinderGeometry args={[0.025, 0.025, 1.2, 6]} />
                            </mesh>
                        ))}
                        <DetailedRCCPipe
                            radius={0.78}
                            length={3.6}
                            wall={0.16}
                            axis="x"
                            type="spigot"
                            position={[0, -1.15, 0]}
                            repeat={[2, 2]}
                        />
                    </group>
                </group>
            </group>
        </group>
    );
}

/**
 * Concrete batching plant tower, cement silos, and precast factory sheds
 */
function ManufacturingFacilityArchitecture({ isMobile }) {
    const floorMat = useMemo(() => getFactoryFloorMaterial([24, 24]), []);
    const roadMat = useMemo(() => getAsphaltMaterial([2, 18]), []);
    const shedMat = useMemo(() => getCorrugatedShedMaterial([8, 4], '#53677a'), []);
    const roofMat = useMemo(() => getCorrugatedShedMaterial([10, 5], '#3b4c5e'), []);
    const steelMat = useMemo(() => getSteelPlateMaterial([2, 2], '#4b5764'), []);
    const siloMat = useMemo(() => getSteelPlateMaterial([2, 4], '#cfd7de'), []);
    const mats = useMemo(() => getSafetyGearMaterials(), []);
    const windowGlow = useMemo(
        () =>
            new THREE.MeshStandardMaterial({
                color: '#ffe3a3',
                emissive: '#ffbe55',
                emissiveIntensity: 0.9,
                roughness: 0.3,
            }),
        []
    );

    return (
        <group>
            {/* Massive factory concrete yard apron */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -16]} material={floorMat} receiveShadow>
                <planeGeometry args={[180, 150]} />
            </mesh>

            {/* Main Asphalt Industrial Access Road */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 11]} material={roadMat} receiveShadow>
                <planeGeometry args={[180, 10.5]} />
            </mesh>
            {/* Road lane markings & edge shoulders */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.035, 6.0]} material={mats.yellowHelmet}>
                <planeGeometry args={[160, 0.2]} />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.035, 16.0]} material={mats.yellowHelmet}>
                <planeGeometry args={[160, 0.2]} />
            </mesh>
            {Array.from({ length: 24 }).map((_, i) => (
                <mesh
                    key={i}
                    rotation={[-Math.PI / 2, 0, 0]}
                    position={[-72 + i * 6.5, 0.035, 11]}
                >
                    <planeGeometry args={[3.1, 0.22]} />
                    <meshStandardMaterial color="#f2f5f8" roughness={0.6} />
                </mesh>
            ))}

            {/* Main Precast Spinning Factory Hall (Left-Rear) */}
            <group position={[-22, 0, -28]}>
                <mesh position={[0, 6.5, 0]} material={shedMat} castShadow receiveShadow>
                    <boxGeometry args={[32, 13, 20]} />
                </mesh>
                {/* Pitched roof */}
                <mesh position={[0, 14.5, 0]} rotation={[0, Math.PI / 4, 0]} material={roofMat} castShadow>
                    <coneGeometry args={[24, 4.5, 4]} />
                </mesh>
                {/* Illuminated industrial bay windows */}
                {[-11, -5.5, 0, 5.5, 11].map((x) => (
                    <mesh key={x} position={[x, 8.8, 10.08]} material={windowGlow}>
                        <planeGeometry args={[3.8, 1.8]} />
                    </mesh>
                ))}
                {/* Open rolling shutter bay */}
                <mesh position={[0, 3.2, 10.05]} material={steelMat}>
                    <boxGeometry args={[9.5, 6.4, 0.2]} />
                </mesh>
                {/* PRV Navy Accent Fascia Band */}
                <mesh position={[0, 11.8, 10.08]} material={mats.navyPaint}>
                    <boxGeometry args={[32.1, 1.6, 0.16]} />
                </mesh>
                <mesh position={[0, 10.9, 10.12]} material={mats.orangeVest}>
                    <boxGeometry args={[32.1, 0.35, 0.18]} />
                </mesh>
            </group>

            {/* Concrete Batching Plant & Dual Cement Silos */}
            <group position={[-42, 0, -16]}>
                {[-2.4, 2.4].map((x) => (
                    <group key={x} position={[x, 0, 0]}>
                        <mesh position={[0, 10.5, 0]} material={siloMat} castShadow receiveShadow>
                            <cylinderGeometry args={[1.9, 1.9, 15, 24]} />
                        </mesh>
                        <mesh position={[0, 2.4, 0]} material={steelMat} castShadow>
                            <cylinderGeometry args={[1.9, 0.5, 2.8, 20]} />
                        </mesh>
                        <mesh position={[0, 18.6, 0]} material={mats.royalBluePaint} castShadow>
                            <coneGeometry args={[2.0, 1.5, 24]} />
                        </mesh>
                        {/* Silo steel support legs */}
                        {[
                            [-1.3, -1.3],
                            [1.3, -1.3],
                            [-1.3, 1.3],
                            [1.3, 1.3],
                        ].map(([lx, lz], li) => (
                            <mesh key={li} position={[lx, 2.0, lz]} material={steelMat}>
                                <boxGeometry args={[0.25, 4.0, 0.25]} />
                            </mesh>
                        ))}
                    </group>
                ))}
                {/* Batching tower frame */}
                <mesh position={[7.5, 5.2, 0]} material={steelMat} castShadow>
                    <boxGeometry args={[6.5, 10.4, 5.5]} />
                </mesh>
                <mesh position={[7.5, 10.8, 0]} material={mats.orangeVest} castShadow>
                    <boxGeometry args={[6.8, 1.0, 5.8]} />
                </mesh>
            </group>

            {/* Secondary Curing & Finishing Hangar (Right-Rear) */}
            <group position={[28, 0, -34]}>
                <mesh position={[0, 5.0, 0]} material={shedMat} castShadow receiveShadow>
                    <boxGeometry args={[24, 10, 18]} />
                </mesh>
                <mesh position={[0, 10.2, 0]} material={roofMat} castShadow>
                    <boxGeometry args={[25, 0.6, 19]} />
                </mesh>
                <mesh position={[0, 9.2, 9.06]} material={mats.royalBluePaint}>
                    <boxGeometry args={[24.1, 1.1, 0.14]} />
                </mesh>
            </group>

            {/* Safety Bollards along factory pedestrian zone */}
            {!isMobile &&
                [-18, -12, -6, 0, 6, 12, 18].map((x) => (
                    <mesh key={x} position={[x, 0.48, 5.2]} material={mats.yellowHelmet} castShadow>
                        <cylinderGeometry args={[0.1, 0.1, 0.96, 12]} />
                    </mesh>
                ))}
        </group>
    );
}

/**
 * Stacked concrete pipe storage yard with timber dunnage & chamfered RCC pipes
 */
function StackedPipeStorageYard({ isMobile, reducedMotion }) {
    const heroPipeRef = useRef();
    const woodMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#6b4d31', roughness: 0.92 }), []);
    const boreConcMat = useMemo(
        () =>
            getConcreteMaterial({
                repeat: [5, 3],
                tint: '#c9d1d8',
                roughness: 0.94,
                side: THREE.DoubleSide,
            }),
        []
    );
    const ringMat = useMemo(() => getSteelPlateMaterial([1, 1], '#5f6b75'), []);

    useFrame((state) => {
        if (!heroPipeRef.current || reducedMotion) return;
        heroPipeRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.35) * 0.018;
    });

    // Pyramid stack helper
    const PyramidStack = ({ position, radius = 0.72, length = 3.6, cols = 4, type = 'normal' }) => {
        const gap = radius * 2.15;
        const rows = [];
        // Bottom tier
        for (let c = 0; c < cols; c++) {
            rows.push({ x: (c - (cols - 1) / 2) * gap, y: radius + 0.12 });
        }
        // Second tier
        for (let c = 0; c < cols - 1; c++) {
            rows.push({ x: (c - (cols - 2) / 2) * gap, y: radius * 2.75 + 0.12 });
        }

        return (
            <group position={position}>
                {/* Timber dunnage rails */}
                {[-length * 0.32, length * 0.32].map((z) => (
                    <mesh key={z} position={[0, 0.06, z]} material={woodMat} castShadow receiveShadow>
                        <boxGeometry args={[cols * gap + 0.6, 0.12, 0.22]} />
                    </mesh>
                ))}
                {rows.map((p, i) => (
                    <DetailedRCCPipe
                        key={i}
                        radius={radius}
                        length={length}
                        wall={radius * 0.2}
                        axis="z"
                        type={type}
                        position={[p.x, p.y, 0]}
                        repeat={[2, 2]}
                    />
                ))}
            </group>
        );
    };

    return (
        <group>
            {/* Signature Monumental Hero RCC Pipe positioned at x=0, z=-12 for the Pipe-Through camera flight */}
            <group position={[0, 0, -12]}>
                <mesh position={[0, 0.14, -4.5]} material={woodMat} receiveShadow>
                    <boxGeometry args={[6.2, 0.28, 0.5]} />
                </mesh>
                <mesh position={[0, 0.14, 4.5]} material={woodMat} receiveShadow>
                    <boxGeometry args={[6.2, 0.28, 0.5]} />
                </mesh>
                <group ref={heroPipeRef} position={[0, 2.7, 0]}>
                    {/* Thick outer & inner double-sided spun concrete barrel */}
                    <DetailedRCCPipe
                        radius={2.65}
                        length={16}
                        wall={0.42}
                        axis="z"
                        type="spigot"
                        cutAngle={Math.PI * 1.999}
                        tint="#cfd6dc"
                        repeat={[4, 3]}
                        showMouldSeams
                    />
                    {/* Subtle inner bore architectural lighting & depth rings */}
                    {[-5, -1.5, 2, 5.5].map((z) => (
                        <mesh key={z} position={[0, 0, z]} material={ringMat}>
                            <torusGeometry args={[2.22, 0.032, 8, 48]} />
                        </mesh>
                    ))}
                    <pointLight position={[0, 0.4, 3]} intensity={14} distance={14} color="#ffd79a" />
                    <pointLight position={[0, 0.4, -3]} intensity={14} distance={14} color="#9ed1ff" />
                    {/* Invisible soft concrete liner fallback ensuring smooth inside bore shading */}
                    <mesh rotation={[Math.PI / 2, 0, 0]} material={boreConcMat}>
                        <cylinderGeometry args={[2.24, 2.24, 15.8, 44, 1, true]} />
                    </mesh>
                </group>
            </group>

            {/* Main stacked RCC pipe rows */}
            <PyramidStack position={[-13, 0, -5]} radius={0.76} length={3.8} cols={4} type="normal" />
            <PyramidStack position={[-13, 0, -13]} radius={0.82} length={4.0} cols={3} type="spigot" />
            {!isMobile && (
                <>
                    <PyramidStack position={[14, 0, -4]} radius={0.68} length={3.4} cols={4} type="interlocking" />
                    <PyramidStack position={[2, 0, -18]} radius={0.92} length={4.2} cols={3} type="normal" />
                </>
            )}

            {/* Precast Well Rings stack near inspection bay */}
            <group position={[5.6, 0, -2.5]}>
                {[0, 1, 2].map((i) => (
                    <DetailedRCCPipe
                        key={i}
                        radius={0.85}
                        length={0.62}
                        wall={0.14}
                        axis="y"
                        type="interlocking"
                        position={[0, 0.31 + i * 0.64, 0]}
                        repeat={[3, 1]}
                    />
                ))}
            </group>
        </group>
    );
}

/**
 * 9-stage GSAP ScrollTrigger-driven cinematic camera trajectory + mouse parallax
 */
function CinematicCameraController({ scrollProgressRef, onStageChange, reducedMotion }) {
    const { camera } = useThree();
    const mouseRef = useRef({ x: 0, y: 0 });
    const lookTarget = useRef(new THREE.Vector3(-1.5, 1.8, -4.5));
    const lastStageRef = useRef(-1);

    // 9 keyframes: Factory overview -> Road & trucks -> Enter monumental pipe -> Travel INSIDE pipe -> Exit to gantry & plant
    const keyframes = useMemo(
        () => [
            // 0: Aerial wide-angle overview of industrial facility
            { p: 0.0, pos: [24, 19, 32], look: [0, 3, -10] },
            // 1: Slowly move down towards factory entrance
            { p: 0.12, pos: [14, 8.5, 22], look: [0, 2.5, 0] },
            // 2: Travel along industrial road & heavy vehicles
            { p: 0.24, pos: [-7, 3.8, 16.5], look: [6, 2.2, 8] },
            // 3: Reveal stacked concrete pipes & align with monumental pipe mouth
            { p: 0.36, pos: [0.5, 3.2, 5.5], look: [0, 2.7, -12] },
            // 4: Approach the circular pipe opening
            { p: 0.48, pos: [0, 2.7, -1.5], look: [0, 2.7, -20] },
            // 5: Travel INSIDE the concrete pipe bore
            { p: 0.62, pos: [0, 2.7, -11.5], look: [0, 2.7, -28] },
            // 6: Exit far end past inspecting engineers
            { p: 0.76, pos: [2.8, 2.6, -22.5], look: [8, 3.2, -14] },
            // 7: Reveal overhead gantry crane & manufacturing sheds
            { p: 0.88, pos: [18, 9.2, -4], look: [8, 5.8, -18] },
            // 8: Smooth pull-up transition into Company Introduction
            { p: 1.0, pos: [0, 14, 16], look: [0, 3, -16] },
        ],
        []
    );

    React.useEffect(() => {
        const onMove = (e) => {
            mouseRef.current.x = e.clientX / window.innerWidth - 0.5;
            mouseRef.current.y = e.clientY / window.innerHeight - 0.5;
        };
        window.addEventListener('pointermove', onMove, { passive: true });
        return () => window.removeEventListener('pointermove', onMove);
    }, []);

    const desiredPos = useMemo(() => new THREE.Vector3(), []);
    const desiredLook = useMemo(() => new THREE.Vector3(), []);

    useFrame((_, delta) => {
        const p = Math.min(1, Math.max(0, scrollProgressRef.current || 0));
        const stageIdx = Math.min(8, Math.floor(p * 8.99));
        if (stageIdx !== lastStageRef.current) {
            lastStageRef.current = stageIdx;
            onStageChange?.(stageIdx);
        }

        let i = 0;
        while (i < keyframes.length - 2 && p > keyframes[i + 1].p) i++;
        const a = keyframes[i];
        const b = keyframes[i + 1];
        const span = Math.max(0.0001, b.p - a.p);
        const rawT = Math.min(1, Math.max(0, (p - a.p) / span));
        // Smooth hermite easing between keyframes
        const t = rawT * rawT * (3 - 2 * rawT);

        desiredPos.set(
            THREE.MathUtils.lerp(a.pos[0], b.pos[0], t) + (reducedMotion ? 0 : mouseRef.current.x * 1.35),
            THREE.MathUtils.lerp(a.pos[1], b.pos[1], t) - (reducedMotion ? 0 : mouseRef.current.y * 0.75),
            THREE.MathUtils.lerp(a.pos[2], b.pos[2], t)
        );
        desiredLook.set(
            THREE.MathUtils.lerp(a.look[0], b.look[0], t),
            THREE.MathUtils.lerp(a.look[1], b.look[1], t),
            THREE.MathUtils.lerp(a.look[2], b.look[2], t)
        );

        const k = reducedMotion ? 1 : 1 - Math.exp(-5.5 * Math.min(delta, 0.05));
        camera.position.lerp(desiredPos, k);
        lookTarget.current.lerp(desiredLook, k);
        camera.lookAt(lookTarget.current);
    });

    return null;
}

export function HeroIndustrialWorld({
    scrollProgressRef,
    onStageChange,
    isMobile,
    reducedMotion,
    inView = true,
}) {
    const shadowSize = isMobile ? 1024 : 2048;

    return (
        <AssetErrorBoundary>
        <Canvas
            shadows
            frameloop={inView ? 'always' : 'demand'}
            dpr={isMobile ? [1, 1.25] : [1, 1.65]}
            camera={{ position: [24, 19, 32], fov: isMobile ? 60 : 48, near: 0.2, far: 300 }}
            gl={{
                antialias: !isMobile,
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1.05,
                powerPreference: 'high-performance',
            }}
            style={{ pointerEvents: 'none' }}
        >
            <color attach="background" args={['#b7cde0']} />
            <fog attach="fog" args={['#c4d6e5', 48, 165]} />

            {/* Natural daytime sky + Poly Haven industrial HDRI reflections */}
            <Sky sunPosition={[45, 28, 22]} turbidity={4.2} rayleigh={1.1} mieCoefficient={0.005} />
            <AssetErrorBoundary>
                <Suspense fallback={null}>
                    <Environment files={assetUrl('assets/hdr/industrial_sky.hdr')} environmentIntensity={0.85} />
                </Suspense>
            </AssetErrorBoundary>

            <hemisphereLight args={['#dceeff', '#3a4652', 0.55]} />
            <directionalLight
                position={[32, 36, 24]}
                intensity={2.2}
                color="#fff4dd"
                castShadow
                shadow-mapSize={[shadowSize, shadowSize]}
                shadow-camera-left={-42}
                shadow-camera-right={42}
                shadow-camera-top={42}
                shadow-camera-bottom={-42}
                shadow-camera-near={5}
                shadow-camera-far={130}
                shadow-bias={-0.0004}
            />

            <ManufacturingFacilityArchitecture isMobile={isMobile} />
            <StackedPipeStorageYard isMobile={isMobile} reducedMotion={reducedMotion} />
            <GantryCraneAssembly position={[12, 0, -14]} />

            {/* Heavy industrial vehicles operating on Indian Left-Hand Traffic (LHT) plant road */}
            <FlatbedPipeTruck
                position={[-18, 0, 8.6]}
                rotationY={Math.PI / 2}
                cabColor="#1769AA"
                moving={!reducedMotion}
                speed={4.6}
                patrolSpan={52}
                axis="x"
                direction={1}
                pipeCount={3}
            />
            <FlatbedPipeTruck
                position={[24, 0, 13.4]}
                rotationY={-Math.PI / 2}
                cabColor="#102B46"
                moving={!reducedMotion}
                speed={3.8}
                patrolSpan={52}
                axis="x"
                direction={-1}
                phase={1.8}
                pipeCount={2}
            />
            <HydraulicExcavator position={[22, 0, -2]} rotationY={-0.6} animate={!reducedMotion} />
            <IndustrialForklift position={[-7.5, 0, -1.2]} rotationY={0.85} carryPipe />

            {/* Real rigged 3D workers & engineers wearing hard hats and reflective vests */}
            <AssetErrorBoundary>
                <Suspense fallback={null}>
                    <RealisticWorker
                    position={[3.8, 0, -2.2]}
                    rotationY={-0.7}
                    mode="inspect"
                    helmetColor="white"
                    vestColor="#F07828"
                    coatTint="#102B46"
                />
                <RealisticWorker
                    position={[4.6, 0, -19.5]}
                    rotationY={-2.2}
                    mode="inspect"
                    helmetColor="yellow"
                    vestColor="#E8B64B"
                    coatTint="#1769AA"
                    phase={1.4}
                />
                <RealisticWorker
                    position={[-4.8, 0, 2.5]}
                    rotationY={0.4}
                    mode="guide"
                    helmetColor="yellow"
                    vestColor="#F07828"
                    coatTint="#2b3d4f"
                    phase={0.8}
                />
                <RealisticWorker
                    position={[8.8, 0, -6.5]}
                    mode="walk"
                    patrolAxis="z"
                    patrolDistance={4.2}
                    speed={0.85}
                    helmetColor="yellow"
                    vestColor="#F07828"
                    phase={0.5}
                />
                {!isMobile && (
                    <RealisticWorker
                        position={[-9.5, 0, 3.8]}
                        mode="walk"
                        patrolAxis="x"
                        patrolDistance={4.5}
                        speed={0.78}
                        helmetColor="white"
                        vestColor="#E8B64B"
                        phase={2.2}
                    />
                )}
                </Suspense>
            </AssetErrorBoundary>

            <ContactShadows
                frames={1}
                position={[0, 0.01, -4]}
                opacity={0.35}
                scale={60}
                blur={2}
                far={12}
                resolution={isMobile ? 256 : 512}
            />

            <CinematicCameraController
                scrollProgressRef={scrollProgressRef}
                onStageChange={onStageChange}
                reducedMotion={reducedMotion}
            />
        </Canvas>
        </AssetErrorBoundary>
    );
}
