import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { SkeletonUtils } from 'three-stdlib';
import { DetailedRCCPipe } from './ProductModels3D';
import { getSafetyGearMaterials, getSteelPlateMaterial } from '../materials';
import { assetUrl } from '../../utils/assetUrl';

useGLTF.preload(assetUrl('assets/models/car_sedan.glb'));
useGLTF.preload(assetUrl('assets/models/truck_base.glb'));

function TruckWheel({ position = [0, 0, 0], radius = 0.52, width = 0.34, wheelRef }) {
    const mats = useMemo(() => getSafetyGearMaterials(), []);
    const steelMat = useMemo(() => getSteelPlateMaterial([1, 1], '#9ea7b0'), []);

    return (
        <group ref={wheelRef} position={position}>
            <mesh rotation={[0, 0, Math.PI / 2]} material={mats.tireRubber} castShadow>
                <cylinderGeometry args={[radius, radius, width, 24]} />
            </mesh>
            {/* Steel rim hub */}
            <mesh rotation={[0, 0, Math.PI / 2]} material={steelMat}>
                <cylinderGeometry args={[radius * 0.54, radius * 0.54, width + 0.02, 16]} />
            </mesh>
            {/* Center axle cap */}
            <mesh rotation={[0, 0, Math.PI / 2]} material={mats.navyPaint}>
                <cylinderGeometry args={[radius * 0.2, radius * 0.2, width + 0.04, 12]} />
            </mesh>
        </group>
    );
}

/**
 * Heavy-duty flatbed concrete pipe transport truck with cab, glass, headlights,
 * rotating multi-axle wheels, timber pipe cradles, tie-down straps, and RCC pipes.
 */
export function FlatbedPipeTruck({
    position = [0, 0, 0],
    rotationY = 0,
    cabColor = '#1769AA',
    moving = false,
    speed = 4.5,
    patrolSpan = 44,
    axis = 'x',
    direction = 1,
    phase = 0,
    pipeCount = 3,
}) {
    const groupRef = useRef();
    const wheelRefs = useRef([]);
    const mats = useMemo(() => getSafetyGearMaterials(), []);
    const steelMat = useMemo(() => getSteelPlateMaterial([2, 1], '#46515c'), []);
    const cabMat = useMemo(
        () =>
            new THREE.MeshStandardMaterial({
                color: cabColor,
                roughness: 0.32,
                metalness: 0.45,
                envMapIntensity: 1.15,
            }),
        [cabColor]
    );
    const chromeMat = useMemo(
        () => new THREE.MeshStandardMaterial({ color: '#d4dce3', roughness: 0.18, metalness: 0.92 }),
        []
    );
    const headlightMat = useMemo(
        () =>
            new THREE.MeshStandardMaterial({
                color: '#fff6d6',
                emissive: '#ffdf88',
                emissiveIntensity: 1.5,
            }),
        []
    );
    const tailLightMat = useMemo(
        () =>
            new THREE.MeshStandardMaterial({
                color: '#ff2b2b',
                emissive: '#d61c1c',
                emissiveIntensity: 1.2,
            }),
        []
    );
    const woodMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#6b4d32', roughness: 0.9 }), []);
    const strapMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#F07828', roughness: 0.6 }), []);

    const wheelPositions = useMemo(
        () => [
            [-1.12, 0.52, 3.1],
            [1.12, 0.52, 3.1],
            [-1.12, 0.52, -0.8],
            [1.12, 0.52, -0.8],
            [-1.12, 0.52, -2.1],
            [1.12, 0.52, -2.1],
            [-1.12, 0.52, -3.4],
            [1.12, 0.52, -3.4],
        ],
        []
    );

    useFrame((state, delta) => {
        const dt = Math.min(delta, 0.05);
        if (!moving || !groupRef.current) return;

        const travel = dt * speed * direction;
        if (axis === 'x') {
            groupRef.current.position.x += travel;
            if (groupRef.current.position.x > patrolSpan) groupRef.current.position.x = -patrolSpan;
            if (groupRef.current.position.x < -patrolSpan) groupRef.current.position.x = patrolSpan;
        } else {
            groupRef.current.position.z += travel;
            if (groupRef.current.position.z > patrolSpan) groupRef.current.position.z = -patrolSpan;
            if (groupRef.current.position.z < -patrolSpan) groupRef.current.position.z = patrolSpan;
        }

        // Subtle suspension bounce
        groupRef.current.position.y =
            position[1] + Math.sin(state.clock.elapsedTime * 7.5 + phase) * 0.012;

        // Spin all wheels according to linear speed
        const angularDelta = (dt * speed) / 0.52;
        wheelRefs.current.forEach((w) => {
            if (w) w.rotation.x += angularDelta;
        });
    });

    return (
        <group ref={groupRef} position={position} rotation={[0, rotationY, 0]}>
            {/* Main steel ladder chassis & flatbed deck */}
            <mesh position={[0, 0.92, -0.5]} material={steelMat} castShadow receiveShadow>
                <boxGeometry args={[2.35, 0.24, 9.4]} />
            </mesh>
            <mesh position={[0, 1.12, -1.6]} material={steelMat} castShadow receiveShadow>
                <boxGeometry args={[2.55, 0.14, 6.8]} />
            </mesh>
            {/* Side safety rails & mudguards */}
            {[-1.24, 1.24].map((x) => (
                <mesh key={x} position={[x, 1.22, -1.6]} material={mats.gantryYellow} castShadow>
                    <boxGeometry args={[0.06, 0.14, 6.7]} />
                </mesh>
            ))}
            {/* Rear bumper & taillights */}
            <mesh position={[0, 0.78, -5.15]} material={steelMat} castShadow>
                <boxGeometry args={[2.45, 0.22, 0.18]} />
            </mesh>
            {[-0.95, 0.95].map((x) => (
                <mesh key={x} position={[x, 0.82, -5.25]} material={tailLightMat}>
                    <boxGeometry args={[0.36, 0.12, 0.04]} />
                </mesh>
            ))}

            {/* Heavy-duty truck cab */}
            <group position={[0, 1.05, 3.05]}>
                {/* Lower cab body */}
                <mesh position={[0, 0.68, 0]} material={cabMat} castShadow receiveShadow>
                    <boxGeometry args={[2.42, 1.32, 2.35]} />
                </mesh>
                {/* Upper cab roof & sleeper */}
                <mesh position={[0, 1.62, -0.15]} material={cabMat} castShadow receiveShadow>
                    <boxGeometry args={[2.34, 0.88, 2.0]} />
                </mesh>
                {/* Aerodynamic roof wind deflector */}
                <mesh position={[0, 2.18, -0.3]} rotation={[0.25, 0, 0]} material={cabMat} castShadow>
                    <boxGeometry args={[2.1, 0.28, 1.2]} />
                </mesh>
                {/* Front glazed windshield */}
                <mesh position={[0, 1.48, 0.87]} rotation={[-0.14, 0, 0]} material={mats.cabGlass}>
                    <boxGeometry args={[2.12, 0.74, 0.06]} />
                </mesh>
                {/* Side cab windows */}
                {[-1.18, 1.18].map((x) => (
                    <mesh key={x} position={[x, 1.48, 0.15]} material={mats.cabGlass}>
                        <boxGeometry args={[0.04, 0.62, 0.95]} />
                    </mesh>
                ))}
                {/* Side wing mirrors */}
                {[-1.34, 1.34].map((x) => (
                    <mesh key={x} position={[x, 1.42, 0.72]} material={steelMat} castShadow>
                        <boxGeometry args={[0.08, 0.42, 0.18]} />
                    </mesh>
                ))}
                {/* Chrome front radiator grille */}
                <mesh position={[0, 0.62, 1.19]} material={chromeMat}>
                    <boxGeometry args={[1.65, 0.72, 0.06]} />
                </mesh>
                {/* Front steel bumper & headlights */}
                <mesh position={[0, 0.16, 1.22]} material={steelMat} castShadow>
                    <boxGeometry args={[2.46, 0.26, 0.2]} />
                </mesh>
                {[-0.9, 0.9].map((x) => (
                    <mesh key={x} position={[x, 0.26, 1.24]} material={headlightMat}>
                        <boxGeometry args={[0.34, 0.16, 0.06]} />
                    </mesh>
                ))}
                {/* Amber cab roof beacon */}
                <mesh position={[0, 2.38, 0.25]} material={mats.gantryYellow}>
                    <cylinderGeometry args={[0.1, 0.12, 0.14, 12]} />
                </mesh>
            </group>

            {/* Timber pipe cradles on flatbed */}
            {[-3.4, -1.6, 0.2].map((z) => (
                <mesh key={z} position={[0, 1.26, z]} material={woodMat} castShadow>
                    <boxGeometry args={[2.3, 0.14, 0.22]} />
                </mesh>
            ))}

            {/* Loaded RCC Concrete Pipes secured with orange straps */}
            {pipeCount >= 2 && (
                <>
                    <DetailedRCCPipe
                        radius={0.56}
                        length={5.4}
                        wall={0.12}
                        axis="z"
                        type="spigot"
                        position={[-0.6, 1.88, -1.65]}
                        repeat={[2, 2]}
                    />
                    <DetailedRCCPipe
                        radius={0.56}
                        length={5.4}
                        wall={0.12}
                        axis="z"
                        type="spigot"
                        position={[0.6, 1.88, -1.65]}
                        repeat={[2, 2]}
                    />
                </>
            )}
            {pipeCount >= 3 && (
                <DetailedRCCPipe
                    radius={0.56}
                    length={5.4}
                    wall={0.12}
                    axis="z"
                    type="normal"
                    position={[0, 2.86, -1.65]}
                    repeat={[2, 2]}
                />
            )}

            {/* Heavy orange ratchet tie-down straps */}
            {[-3.0, -0.4].map((z) => (
                <mesh key={z} position={[0, 2.15, z]} material={strapMat}>
                    <torusGeometry args={[1.22, 0.032, 6, 28]} />
                </mesh>
            ))}

            {/* 8 Rotating Wheels */}
            {wheelPositions.map((wp, idx) => (
                <TruckWheel
                    key={idx}
                    position={wp}
                    wheelRef={(el) => {
                        wheelRefs.current[idx] = el;
                    }}
                />
            ))}
        </group>
    );
}

/**
 * Detailed Hydraulic Excavator with caterpillar tracks, glazed cab, articulated boom, hydraulic cylinders & bucket
 */
export function HydraulicExcavator({ position = [0, 0, 0], rotationY = 0, animate = true }) {
    const upperRef = useRef();
    const boomRef = useRef();
    const stickRef = useRef();
    const mats = useMemo(() => getSafetyGearMaterials(), []);
    const steelMat = useMemo(() => getSteelPlateMaterial([1, 1], '#39424b'), []);
    const chromeMat = useMemo(
        () => new THREE.MeshStandardMaterial({ color: '#dde5ec', roughness: 0.15, metalness: 0.95 }),
        []
    );

    useFrame((state) => {
        if (!animate) return;
        const t = state.clock.elapsedTime;
        if (upperRef.current) upperRef.current.rotation.y = Math.sin(t * 0.35) * 0.42;
        if (boomRef.current) boomRef.current.rotation.x = -0.42 + Math.sin(t * 0.7) * 0.18;
        if (stickRef.current) stickRef.current.rotation.x = 0.75 + Math.cos(t * 0.7) * 0.25;
    });

    return (
        <group position={position} rotation={[0, rotationY, 0]}>
            {/* Crawler track undercarriage */}
            {[-1.15, 1.15].map((x) => (
                <group key={x} position={[x, 0.42, 0]}>
                    <mesh material={mats.tireRubber} castShadow receiveShadow>
                        <boxGeometry args={[0.68, 0.72, 4.1]} />
                    </mesh>
                    <mesh position={[0, 0, 2.0]} rotation={[0, 0, Math.PI / 2]} material={steelMat}>
                        <cylinderGeometry args={[0.36, 0.36, 0.7, 16]} />
                    </mesh>
                    <mesh position={[0, 0, -2.0]} rotation={[0, 0, Math.PI / 2]} material={steelMat}>
                        <cylinderGeometry args={[0.36, 0.36, 0.7, 16]} />
                    </mesh>
                </group>
            ))}
            <mesh position={[0, 0.62, 0]} material={steelMat} castShadow>
                <boxGeometry args={[2.1, 0.35, 2.4]} />
            </mesh>

            {/* Slewing upper house */}
            <group ref={upperRef} position={[0, 0.85, 0]}>
                {/* Main engine bay & rear counterweight */}
                <mesh position={[0.15, 0.75, -0.55]} material={mats.gantryYellow} castShadow receiveShadow>
                    <boxGeometry args={[2.45, 1.25, 2.95]} />
                </mesh>
                <mesh position={[0.15, 0.72, -2.05]} material={steelMat} castShadow>
                    <boxGeometry args={[2.48, 1.15, 0.65]} />
                </mesh>
                {/* Operator glass cabin */}
                <group position={[-0.68, 1.25, 0.42]}>
                    <mesh material={mats.gantryYellow} castShadow>
                        <boxGeometry args={[1.05, 1.55, 1.48]} />
                    </mesh>
                    <mesh position={[0, 0.12, 0.75]} material={mats.cabGlass}>
                        <boxGeometry args={[0.88, 1.12, 0.04]} />
                    </mesh>
                    <mesh position={[-0.53, 0.12, 0.12]} material={mats.cabGlass}>
                        <boxGeometry args={[0.04, 1.05, 1.05]} />
                    </mesh>
                </group>

                {/* Articulated hydraulic boom */}
                <group ref={boomRef} position={[0.45, 1.0, 0.75]} rotation={[-0.45, 0, 0]}>
                    <mesh position={[0, 0.15, 1.75]} material={mats.gantryYellow} castShadow>
                        <boxGeometry args={[0.42, 0.56, 3.6]} />
                    </mesh>
                    {/* Twin hydraulic lift cylinders */}
                    {[-0.28, 0.28].map((x) => (
                        <group key={x} position={[x, -0.22, 0.9]} rotation={[0.25, 0, 0]}>
                            <mesh material={steelMat}>
                                <cylinderGeometry args={[0.08, 0.08, 1.4, 12]} />
                            </mesh>
                            <mesh position={[0, 0.85, 0]} material={chromeMat}>
                                <cylinderGeometry args={[0.045, 0.045, 1.1, 10]} />
                            </mesh>
                        </group>
                    ))}

                    {/* Dipper stick */}
                    <group ref={stickRef} position={[0, 0.15, 3.45]} rotation={[0.85, 0, 0]}>
                        <mesh position={[0, -0.95, 0]} material={mats.gantryYellow} castShadow>
                            <boxGeometry args={[0.34, 2.2, 0.44]} />
                        </mesh>
                        {/* Toothed steel bucket */}
                        <group position={[0, -2.05, 0.18]} rotation={[0.35, 0, 0]}>
                            <mesh material={steelMat} castShadow>
                                <boxGeometry args={[0.88, 0.72, 0.88]} />
                            </mesh>
                            {[-0.32, -0.1, 0.12, 0.34].map((tx) => (
                                <mesh key={tx} position={[tx, -0.32, 0.48]} rotation={[Math.PI / 2, 0, 0]} material={chromeMat}>
                                    <coneGeometry args={[0.045, 0.18, 6]} />
                                </mesh>
                            ))}
                        </group>
                    </group>
                </group>
            </group>
        </group>
    );
}

/**
 * Counterbalanced industrial forklift carrying a precast RCC pipe
 */
export function IndustrialForklift({ position = [0, 0, 0], rotationY = 0, carryPipe = true }) {
    const mats = useMemo(() => getSafetyGearMaterials(), []);
    const steelMat = useMemo(() => getSteelPlateMaterial([1, 1], '#2f3740'), []);

    return (
        <group position={position} rotation={[0, rotationY, 0]}>
            {/* Chassis & counterweight */}
            <mesh position={[0, 0.62, -0.25]} material={mats.gantryYellow} castShadow receiveShadow>
                <boxGeometry args={[1.45, 0.92, 2.55]} />
            </mesh>
            <mesh position={[0, 0.72, -1.35]} material={steelMat} castShadow>
                <boxGeometry args={[1.46, 0.96, 0.55]} />
            </mesh>
            {/* Overhead ROPS safety cage */}
            {[
                [-0.58, 1.55, 0.55],
                [0.58, 1.55, 0.55],
                [-0.58, 1.55, -0.85],
                [0.58, 1.55, -0.85],
            ].map((p, idx) => (
                <mesh key={idx} position={p} material={steelMat} castShadow>
                    <boxGeometry args={[0.07, 1.15, 0.07]} />
                </mesh>
            ))}
            <mesh position={[0, 2.15, -0.15]} material={steelMat} castShadow>
                <boxGeometry args={[1.28, 0.06, 1.55]} />
            </mesh>
            {/* Front dual mast */}
            {[-0.42, 0.42].map((x) => (
                <mesh key={x} position={[x, 1.55, 1.12]} material={steelMat} castShadow>
                    <boxGeometry args={[0.12, 2.65, 0.14]} />
                </mesh>
            ))}
            {/* Steel forks */}
            {[-0.36, 0.36].map((x) => (
                <mesh key={x} position={[x, 0.34, 1.78]} material={steelMat} castShadow>
                    <boxGeometry args={[0.12, 0.06, 1.35]} />
                </mesh>
            ))}
            {/* 4 rubber wheels */}
            <TruckWheel position={[-0.78, 0.38, 0.75]} radius={0.38} width={0.26} />
            <TruckWheel position={[0.78, 0.38, 0.75]} radius={0.38} width={0.26} />
            <TruckWheel position={[-0.74, 0.3, -1.05]} radius={0.3} width={0.22} />
            <TruckWheel position={[0.74, 0.3, -1.05]} radius={0.3} width={0.22} />
            {carryPipe && (
                <DetailedRCCPipe
                    radius={0.48}
                    length={2.5}
                    wall={0.11}
                    axis="x"
                    type="normal"
                    position={[0, 0.85, 1.82]}
                    repeat={[2, 1]}
                />
            )}
        </group>
    );
}

/**
 * Highway sedan powered by real GLB asset (/assets/models/car_sedan.glb)
 */
export function HighwayCarGLB({ position = [0, 0, 0], color = '#ffffff', direction = 1, speed = 15, span = 48 }) {
    const ref = useRef();
    const { scene } = useGLTF(assetUrl('assets/models/car_sedan.glb'));

    const { cloned, wheels } = useMemo(() => {
        const clone = SkeletonUtils.clone(scene);
        const wNodes = [];
        clone.traverse((obj) => {
            if (obj.isMesh) {
                obj.castShadow = true;
                obj.receiveShadow = true;
                if (obj.material && obj.material.name === 'body') {
                    const mat = obj.material.clone();
                    mat.color.set(color);
                    obj.material = mat;
                }
            }
            if (obj.name && obj.name.startsWith('wheel_')) {
                wNodes.push(obj);
            }
        });
        return { cloned: clone, wheels: wNodes };
    }, [scene, color]);

    useFrame((_, delta) => {
        const dt = Math.min(delta, 0.05);
        if (!ref.current) return;
        ref.current.position.z += direction * speed * dt;
        if (ref.current.position.z > span) ref.current.position.z = -span;
        if (ref.current.position.z < -span) ref.current.position.z = span;
        wheels.forEach((w) => {
            w.rotation.x -= (speed * dt) / 0.34;
        });
    });

    return (
        <group ref={ref} position={position} rotation={[0, direction > 0 ? Math.PI : 0, 0]}>
            <primitive object={cloned} scale={1.08} />
        </group>
    );
}

/**
 * Highway box truck powered by real GLB asset (/assets/models/truck_base.glb)
 */
export function HighwayTruckGLB({ position = [0, 0, 0], direction = 1, speed = 9.5, span = 48 }) {
    const ref = useRef();
    const { scene, animations } = useGLTF(assetUrl('assets/models/truck_base.glb'));

    const cloned = useMemo(() => {
        const c = SkeletonUtils.clone(scene);
        c.traverse((obj) => {
            if (obj.isMesh) {
                obj.castShadow = true;
                obj.receiveShadow = true;
            }
        });
        return c;
    }, [scene]);

    const mixer = useMemo(() => new THREE.AnimationMixer(cloned), [cloned]);

    useEffect(() => {
        if (animations && animations.length > 0) {
            const action = mixer.clipAction(animations[0]);
            action.play();
            return () => action.stop();
        }
    }, [animations, mixer]);

    useFrame((_, delta) => {
        const dt = Math.min(delta, 0.05);
        mixer.update(dt * 1.4);
        if (!ref.current) return;
        ref.current.position.z += direction * speed * dt;
        if (ref.current.position.z > span) ref.current.position.z = -span;
        if (ref.current.position.z < -span) ref.current.position.z = span;
    });

    return (
        <group ref={ref} position={position} rotation={[0, direction > 0 ? 0 : Math.PI, 0]}>
            <primitive object={cloned} scale={1.2} />
        </group>
    );
}
