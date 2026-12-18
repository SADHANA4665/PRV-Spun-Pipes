import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Sky } from '@react-three/drei';
import { DetailedRCCPipe } from './components/ProductModels3D';
import { RealisticWorker } from './components/RealisticWorkers';
import { ProceduralEnvironment } from './components/ProceduralEnvironment';
import {
    FlatbedPipeTruck,
    HydraulicExcavator,
    IndustrialForklift,
} from './components/IndustrialVehicles';
import {
    getAsphaltMaterial,
    getFactoryFloorMaterial,
    getCorrugatedShedMaterial,
    getSafetyGearMaterials,
    getSteelPlateMaterial,
    getTimberMaterial,
} from './materials';
import { AssetErrorBoundary } from '../components/AssetErrorBoundary';

function YardTree({ position = [0, 0, 0], scale = 1 }) {
    const trunkMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#6b4e37', roughness: 0.92 }), []);
    const leafA = useMemo(() => new THREE.MeshStandardMaterial({ color: '#47763d', roughness: 0.82 }), []);
    const leafB = useMemo(() => new THREE.MeshStandardMaterial({ color: '#5b8c4c', roughness: 0.8 }), []);

    return (
        <group position={position} scale={scale}>
            <mesh position={[0, 1.5, 0]} material={trunkMat} castShadow>
                <cylinderGeometry args={[0.16, 0.24, 3.0, 10]} />
            </mesh>
            <mesh position={[0, 3.65, 0]} material={leafA} castShadow>
                <sphereGeometry args={[1.45, 16, 12]} />
            </mesh>
            <mesh position={[0.8, 3.25, 0.45]} material={leafB} castShadow>
                <sphereGeometry args={[1.05, 14, 10]} />
            </mesh>
            <mesh position={[-0.75, 3.2, -0.4]} material={leafB} castShadow>
                <sphereGeometry args={[1.08, 14, 10]} />
            </mesh>
        </group>
    );
}

/**
 * Overhead double-girder industrial gantry crane travelling on steel rails & hoisting an RCC pipe
 */
function GantryCraneAssembly({ position = [12, 0, -13], reducedMotion }) {
    const bridgeRef = useRef();
    const trolleyRef = useRef();
    const hoistRef = useRef();
    const mats = useMemo(() => getSafetyGearMaterials(), []);
    const steelMat = useMemo(() => getSteelPlateMaterial([2, 2], '#6d7b88'), []);

    useFrame((state) => {
        if (reducedMotion) return;
        const t = state.clock.elapsedTime;
        if (bridgeRef.current) {
            bridgeRef.current.position.z = Math.sin(t * 0.22) * 5.2;
        }
        if (trolleyRef.current) {
            trolleyRef.current.position.x = Math.cos(t * 0.35) * 3.4;
        }
        if (hoistRef.current) {
            hoistRef.current.position.y = 3.8 + Math.sin(t * 0.55) * 0.55;
        }
    });

    return (
        <group position={position}>
            {[-7.5, 7.5].map((x) => (
                <group key={x}>
                    <mesh position={[x, 8.6, 0]} material={steelMat} castShadow>
                        <boxGeometry args={[0.45, 0.55, 32]} />
                    </mesh>
                    {[-13, -6.5, 0, 6.5, 13].map((z) => (
                        <mesh key={z} position={[x, 4.3, z]} material={steelMat} castShadow>
                            <boxGeometry args={[0.48, 8.6, 0.48]} />
                        </mesh>
                    ))}
                </group>
            ))}

            <group ref={bridgeRef}>
                {[-0.65, 0.65].map((z) => (
                    <mesh key={z} position={[0, 9.25, z]} material={mats.gantryYellow} castShadow>
                        <boxGeometry args={[16.2, 0.72, 0.48]} />
                    </mesh>
                ))}
                <mesh position={[0, 9.65, 0]} material={steelMat}>
                    <boxGeometry args={[15.4, 0.08, 1.8]} />
                </mesh>

                <group ref={trolleyRef} position={[0, 9.0, 0]}>
                    <mesh material={mats.navyPaint} castShadow>
                        <boxGeometry args={[1.9, 0.85, 1.75]} />
                    </mesh>

                    <group ref={hoistRef} position={[0, 3.8, 0]}>
                        {[-0.7, 0.7].map((x) => (
                            <mesh key={x} position={[x, 2.5, 0]} material={steelMat}>
                                <cylinderGeometry args={[0.032, 0.032, 5.2, 8]} />
                            </mesh>
                        ))}
                        <mesh position={[0, 0.2, 0]} material={mats.gantryYellow} castShadow>
                            <boxGeometry args={[2.2, 0.24, 0.36]} />
                        </mesh>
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
 * Concrete batching plant tower, cement silos, green landscaped perimeter & factory halls
 */
function ManufacturingFacilityArchitecture({ isMobile }) {
    const floorMat = useMemo(() => getFactoryFloorMaterial([24, 24]), []);
    const roadMat = useMemo(() => getAsphaltMaterial([2, 18]), []);
    const shedMat = useMemo(() => getCorrugatedShedMaterial([8, 4], '#6b859e'), []);
    const roofMat = useMemo(() => getCorrugatedShedMaterial([10, 5], '#d5dde5'), []);
    const steelMat = useMemo(() => getSteelPlateMaterial([2, 2], '#748290'), []);
    const siloMat = useMemo(() => getSteelPlateMaterial([2, 4], '#dde4eb'), []);
    const grassMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#588248', roughness: 0.94 }), []);
    const mats = useMemo(() => getSafetyGearMaterials(), []);
    const windowGlow = useMemo(
        () =>
            new THREE.MeshStandardMaterial({
                color: '#fff2cc',
                emissive: '#ffd573',
                emissiveIntensity: 0.75,
                roughness: 0.25,
            }),
        []
    );

    return (
        <group>
            {/* Sunlit factory concrete yard apron */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -16]} material={floorMat} receiveShadow>
                <planeGeometry args={[180, 150]} />
            </mesh>

            {/* Landscaped green perimeter lawns */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 28]} material={grassMat} receiveShadow>
                <planeGeometry args={[200, 26]} />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -60]} material={grassMat} receiveShadow>
                <planeGeometry args={[200, 34]} />
            </mesh>

            {/* Perimeter trees for natural South Indian industrial campus feel */}
            {[-46, -32, -18, 16, 30, 44].map((x, idx) => (
                <YardTree key={`f-${x}`} position={[x, 0, 19.5]} scale={0.95 + (idx % 2) * 0.2} />
            ))}
            {!isMobile &&
                [-40, -12, 12, 38].map((x, idx) => (
                    <YardTree key={`r-${x}`} position={[x, 0, -45]} scale={1.1 + (idx % 2) * 0.18} />
                ))}

            {/* Main Asphalt Industrial Access Road */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 11]} material={roadMat} receiveShadow>
                <planeGeometry args={[180, 10.5]} />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.035, 6.0]} material={mats.yellowHelmet}>
                <planeGeometry args={[160, 0.2]} />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.035, 16.0]} material={mats.yellowHelmet}>
                <planeGeometry args={[160, 0.2]} />
            </mesh>
            {Array.from({ length: 24 }).map((_, i) => (
                <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-72 + i * 6.5, 0.035, 11]}>
                    <planeGeometry args={[3.1, 0.22]} />
                    <meshStandardMaterial color="#f4f7fa" roughness={0.55} />
                </mesh>
            ))}

            {/* Main Precast Spinning Factory Hall */}
            <group position={[-18, 0, -28]}>
                <mesh position={[0, 6.5, 0]} material={shedMat} castShadow receiveShadow>
                    <boxGeometry args={[32, 13, 20]} />
                </mesh>
                <mesh position={[0, 14.5, 0]} rotation={[0, Math.PI / 4, 0]} material={roofMat} castShadow>
                    <coneGeometry args={[24, 4.5, 4]} />
                </mesh>
                {[-11, -5.5, 0, 5.5, 11].map((x) => (
                    <mesh key={x} position={[x, 8.8, 10.08]} material={windowGlow}>
                        <planeGeometry args={[3.8, 1.8]} />
                    </mesh>
                ))}
                <mesh position={[0, 3.2, 10.05]} material={steelMat}>
                    <boxGeometry args={[9.5, 6.4, 0.2]} />
                </mesh>
                <mesh position={[0, 11.8, 10.08]} material={mats.navyPaint}>
                    <boxGeometry args={[32.1, 1.6, 0.16]} />
                </mesh>
                <mesh position={[0, 10.9, 10.12]} material={mats.orangeVest}>
                    <boxGeometry args={[32.1, 0.35, 0.18]} />
                </mesh>
            </group>

            {/* Concrete Batching Plant & Dual Cement Silos */}
            <group position={[-39, 0, -16]}>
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
                <mesh position={[7.5, 5.2, 0]} material={steelMat} castShadow>
                    <boxGeometry args={[6.5, 10.4, 5.5]} />
                </mesh>
                <mesh position={[7.5, 10.8, 0]} material={mats.orangeVest} castShadow>
                    <boxGeometry args={[6.8, 1.0, 5.8]} />
                </mesh>
            </group>

            {/* Secondary Curing & Finishing Hangar */}
            <group position={[28, 0, -32]}>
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

            {/* Safety Bollards along pedestrian walkway */}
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
 * Organized concrete pipe storage yard (smooth grey RCC pipes on timber dunnage, no pipe-inside tunnel)
 */
function StackedPipeStorageYard({ isMobile }) {
    const woodMat = useMemo(() => getTimberMaterial([2, 1]), []);

    const PyramidStack = ({ position, radius = 0.72, length = 3.6, cols = 4, type = 'normal' }) => {
        const gap = radius * 2.15;
        const rows = [];
        for (let c = 0; c < cols; c++) {
            rows.push({ x: (c - (cols - 1) / 2) * gap, y: radius + 0.12 });
        }
        for (let c = 0; c < cols - 1; c++) {
            rows.push({ x: (c - (cols - 2) / 2) * gap, y: radius * 2.75 + 0.12 });
        }

        return (
            <group position={position}>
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
            {/* Foreground & Mid-Yard Pyramid RCC Pipe Stacks */}
            <PyramidStack position={[1, 0, -4.5]} radius={0.78} length={4.0} cols={4} type="spigot" />
            <PyramidStack position={[-11, 0, -5]} radius={0.76} length={3.8} cols={4} type="normal" />
            <PyramidStack position={[-11, 0, -13]} radius={0.82} length={4.0} cols={3} type="spigot" />
            {!isMobile && (
                <>
                    <PyramidStack position={[14, 0, -4.5]} radius={0.68} length={3.5} cols={4} type="interlocking" />
                    <PyramidStack position={[2, 0, -16]} radius={0.88} length={4.2} cols={3} type="normal" />
                </>
            )}

            {/* Precast Well Rings Stack */}
            <group position={[6.8, 0, -2.5]}>
                {[0, 1, 2].map((i) => (
                    <DetailedRCCPipe
                        key={i}
                        radius={0.84}
                        length={0.6}
                        wall={0.14}
                        axis="y"
                        type="interlocking"
                        position={[0, 0.3 + i * 0.62, 0]}
                        repeat={[3, 1]}
                    />
                ))}
            </group>
        </group>
    );
}

/**
 * 4-stage smooth cinematic camera choreography across the sunlit factory campus.
 * Framed cleanly so the left editorial hero text area never intersects 3D pipes or buildings.
 */
function CinematicCameraController({ scrollProgressRef, activeStageOverride, onStageChange, reducedMotion }) {
    const { camera } = useThree();
    const mouseRef = useRef({ x: 0, y: 0 });
    const lookTarget = useRef(new THREE.Vector3(-4, 3.2, -10));
    const lastStageRef = useRef(-1);

    const keyframes = useMemo(
        () => [
            // 0: Sunlit wide aerial panorama (subject framed slightly right of left text panel)
            { p: 0.0, pos: [28, 17, 30], look: [-4, 3.2, -10] },
            // 1: Low glide past stacked grey RCC spun pipes & yellow gantry crane
            { p: 0.33, pos: [17, 6.8, 15], look: [0, 2.4, -7] },
            // 2: Sweeping past batching silos, factory bay & PPE inspection engineers
            { p: 0.66, pos: [-6, 7.2, 16], look: [-13, 4.0, -14] },
            // 3: Tracking heavy flatbed RCC pipe haulers on the sunlit access highway
            { p: 1.0, pos: [6, 5.4, 24], look: [2, 2.0, 9] },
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
        const scrollP = Math.min(1, Math.max(0, scrollProgressRef.current || 0));
        const p = activeStageOverride !== null ? activeStageOverride / 3 : scrollP;

        const stageIdx = Math.min(3, Math.floor(p * 3.99));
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
        const t = rawT * rawT * (3 - 2 * rawT);

        desiredPos.set(
            THREE.MathUtils.lerp(a.pos[0], b.pos[0], t) + (reducedMotion ? 0 : mouseRef.current.x * 1.2),
            THREE.MathUtils.lerp(a.pos[1], b.pos[1], t) - (reducedMotion ? 0 : mouseRef.current.y * 0.6),
            THREE.MathUtils.lerp(a.pos[2], b.pos[2], t)
        );
        desiredLook.set(
            THREE.MathUtils.lerp(a.look[0], b.look[0], t),
            THREE.MathUtils.lerp(a.look[1], b.look[1], t),
            THREE.MathUtils.lerp(a.look[2], b.look[2], t)
        );

        const k = reducedMotion ? 1 : 1 - Math.exp(-5.0 * Math.min(delta, 0.05));
        camera.position.lerp(desiredPos, k);
        lookTarget.current.lerp(desiredLook, k);
        camera.lookAt(lookTarget.current);
    });

    return null;
}

export function HeroIndustrialWorld({
    scrollProgressRef,
    activeStageOverride = null,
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
                camera={{ position: [28, 17, 30], fov: isMobile ? 58 : 46, near: 0.2, far: 300 }}
                gl={{
                    antialias: !isMobile,
                    toneMapping: THREE.ACESFilmicToneMapping,
                    toneMappingExposure: 1.15,
                    outputColorSpace: THREE.SRGBColorSpace,
                    powerPreference: 'high-performance',
                }}
                style={{ pointerEvents: 'none' }}
            >
                <color attach="background" args={['#cde3f4']} />
                <fog attach="fog" args={['#d8e8f5', 65, 190]} />

                <Sky sunPosition={[48, 34, 24]} turbidity={3.2} rayleigh={0.85} mieCoefficient={0.004} />
                <ProceduralEnvironment preset="daylight" intensity={0.95} />

                <hemisphereLight args={['#eef6ff', '#7d8a96', 1.05]} />
                <directionalLight
                    position={[36, 42, 26]}
                    intensity={2.4}
                    color="#fff5e0"
                    castShadow
                    shadow-mapSize={[shadowSize, shadowSize]}
                    shadow-camera-left={-44}
                    shadow-camera-right={44}
                    shadow-camera-top={44}
                    shadow-camera-bottom={-44}
                    shadow-camera-near={5}
                    shadow-camera-far={135}
                    shadow-bias={-0.0004}
                />
                <directionalLight position={[-28, 22, -16]} intensity={0.75} color="#c5e1ff" />

                <ManufacturingFacilityArchitecture isMobile={isMobile} />
                <StackedPipeStorageYard isMobile={isMobile} />
                <GantryCraneAssembly position={[12, 0, -13]} reducedMotion={reducedMotion} />

                {/* Heavy industrial vehicles on sunlit plant road */}
                <FlatbedPipeTruck
                    position={[-18, 0, 8.6]}
                    rotationY={Math.PI / 2}
                    cabColor="#1b73b8"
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
                    cabColor="#173d63"
                    moving={!reducedMotion}
                    speed={3.8}
                    patrolSpan={52}
                    axis="x"
                    direction={-1}
                    phase={1.8}
                    pipeCount={2}
                />
                <HydraulicExcavator position={[21, 0, -2]} rotationY={-0.6} animate={!reducedMotion} />
                <IndustrialForklift position={[-6.5, 0, -0.8]} rotationY={0.85} carryPipe />

                {/* PPE Engineers & Operators */}
                <RealisticWorker
                    position={[4.2, 0, -2.0]}
                    rotationY={-0.7}
                    mode="inspect"
                    helmetColor="white"
                    vestColor="#F07828"
                    coatTint="#173d63"
                />
                <RealisticWorker
                    position={[5.2, 0, -10.5]}
                    rotationY={-2.0}
                    mode="inspect"
                    helmetColor="yellow"
                    vestColor="#E8B64B"
                    coatTint="#1b73b8"
                    phase={1.4}
                />
                <RealisticWorker
                    position={[-4.2, 0, 2.5]}
                    rotationY={0.4}
                    mode="guide"
                    helmetColor="yellow"
                    vestColor="#F07828"
                    coatTint="#2b455e"
                    phase={0.8}
                />
                <RealisticWorker
                    position={[9.2, 0, -6.5]}
                    mode="walk"
                    patrolAxis="z"
                    patrolDistance={4.0}
                    speed={0.82}
                    helmetColor="yellow"
                    vestColor="#F07828"
                    phase={0.5}
                />

                <ContactShadows
                    frames={1}
                    position={[0, 0.01, -4]}
                    opacity={0.3}
                    scale={64}
                    blur={2.2}
                    far={12}
                    resolution={isMobile ? 256 : 512}
                />

                <CinematicCameraController
                    scrollProgressRef={scrollProgressRef}
                    activeStageOverride={activeStageOverride}
                    onStageChange={onStageChange}
                    reducedMotion={reducedMotion}
                />
            </Canvas>
        </AssetErrorBoundary>
    );
}
