import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { SkeletonUtils } from 'three-stdlib';
import { DetailedRCCPipe } from './ProductModels3D';
import { getSafetyGearMaterials, getSteelPlateMaterial, getTimberMaterial } from '../materials';
import { assetUrl } from '../../utils/assetUrl';

useGLTF.preload(assetUrl('assets/models/truck_base.glb'));

function TruckWheel({ position = [0, 0, 0], radius = 0.52, width = 0.34, wheelRef }) {
    const mats = useMemo(() => getSafetyGearMaterials(), []);
    const steelMat = useMemo(() => getSteelPlateMaterial([1, 1], '#aeb7c0'), []);

    return (
        <group ref={wheelRef} position={position}>
            <mesh rotation={[0, 0, Math.PI / 2]} material={mats.tireRubber} castShadow>
                <cylinderGeometry args={[radius, radius, width, 28]} />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 2]} material={steelMat}>
                <cylinderGeometry args={[radius * 0.54, radius * 0.54, width + 0.02, 20]} />
            </mesh>
            <mesh rotation={[0, 0, Math.PI / 2]} material={mats.navyPaint}>
                <cylinderGeometry args={[radius * 0.2, radius * 0.2, width + 0.04, 14]} />
            </mesh>
        </group>
    );
}

/**
 * Heavy-duty flatbed concrete pipe transport truck with sculpted cab, glazing,
 * rotating multi-axle wheels, timber cradles, tie-down straps, and grey RCC pipes.
 */
export function FlatbedPipeTruck({
    position = [0, 0, 0],
    rotationY = 0,
    cabColor = '#1b5f9e',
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
    const steelMat = useMemo(() => getSteelPlateMaterial([2, 1], '#66727e'), []);
    const deckMat = useMemo(() => getSteelPlateMaterial([2, 2], '#525d68'), []);
    const cabMat = useMemo(
        () =>
            new THREE.MeshPhysicalMaterial({
                color: cabColor,
                roughness: 0.22,
                metalness: 0.4,
                clearcoat: 0.85,
                clearcoatRoughness: 0.12,
                envMapIntensity: 1.25,
            }),
        [cabColor]
    );
    const chromeMat = useMemo(
        () => new THREE.MeshStandardMaterial({ color: '#dce3ea', roughness: 0.16, metalness: 0.88 }),
        []
    );
    const headlightMat = useMemo(
        () => new THREE.MeshStandardMaterial({ color: '#fff6d6', emissive: '#ffdf88', emissiveIntensity: 1.4 }),
        []
    );
    const tailLightMat = useMemo(
        () => new THREE.MeshStandardMaterial({ color: '#ff3838', emissive: '#d61c1c', emissiveIntensity: 1.1 }),
        []
    );
    const woodMat = useMemo(() => getTimberMaterial([2, 1]), []);
    const strapMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#F07828', roughness: 0.55 }), []);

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

        groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 7.5 + phase) * 0.01;
        const angularDelta = (dt * speed) / 0.52;
        wheelRefs.current.forEach((w) => {
            if (w) w.rotation.x += angularDelta;
        });
    });

    return (
        <group ref={groupRef} position={position} rotation={[0, rotationY, 0]}>
            <mesh position={[0, 0.92, -0.5]} material={steelMat} castShadow receiveShadow>
                <boxGeometry args={[2.35, 0.24, 9.4]} />
            </mesh>
            <mesh position={[0, 1.12, -1.6]} material={deckMat} castShadow receiveShadow>
                <boxGeometry args={[2.55, 0.14, 6.8]} />
            </mesh>
            {[-1.24, 1.24].map((x) => (
                <mesh key={x} position={[x, 1.22, -1.6]} material={mats.gantryYellow} castShadow>
                    <boxGeometry args={[0.06, 0.14, 6.7]} />
                </mesh>
            ))}
            <mesh position={[0, 0.78, -5.15]} material={steelMat} castShadow>
                <boxGeometry args={[2.45, 0.22, 0.18]} />
            </mesh>
            {[-0.95, 0.95].map((x) => (
                <mesh key={x} position={[x, 0.82, -5.25]} material={tailLightMat}>
                    <boxGeometry args={[0.36, 0.12, 0.04]} />
                </mesh>
            ))}

            {/* Sculpted Heavy Truck Cab */}
            <group position={[0, 1.05, 3.05]}>
                <mesh position={[0, 0.68, 0]} material={cabMat} castShadow receiveShadow>
                    <boxGeometry args={[2.42, 1.32, 2.35]} />
                </mesh>
                <mesh position={[0, 1.62, -0.15]} material={cabMat} castShadow receiveShadow>
                    <boxGeometry args={[2.34, 0.88, 2.0]} />
                </mesh>
                <mesh position={[0, 2.18, -0.3]} rotation={[0.25, 0, 0]} material={cabMat} castShadow>
                    <boxGeometry args={[2.1, 0.28, 1.2]} />
                </mesh>
                <mesh position={[0, 1.48, 0.87]} rotation={[-0.14, 0, 0]} material={mats.cabGlass}>
                    <boxGeometry args={[2.12, 0.74, 0.06]} />
                </mesh>
                {[-1.18, 1.18].map((x) => (
                    <mesh key={x} position={[x, 1.48, 0.15]} material={mats.cabGlass}>
                        <boxGeometry args={[0.04, 0.62, 0.95]} />
                    </mesh>
                ))}
                {[-1.34, 1.34].map((x) => (
                    <mesh key={x} position={[x, 1.42, 0.72]} material={steelMat} castShadow>
                        <boxGeometry args={[0.08, 0.42, 0.18]} />
                    </mesh>
                ))}
                <mesh position={[0, 0.62, 1.19]} material={chromeMat}>
                    <boxGeometry args={[1.65, 0.72, 0.06]} />
                </mesh>
                <mesh position={[0, 0.16, 1.22]} material={steelMat} castShadow>
                    <boxGeometry args={[2.46, 0.26, 0.2]} />
                </mesh>
                {[-0.9, 0.9].map((x) => (
                    <mesh key={x} position={[x, 0.26, 1.24]} material={headlightMat}>
                        <boxGeometry args={[0.34, 0.16, 0.06]} />
                    </mesh>
                ))}
            </group>

            {[-3.4, -1.6, 0.2].map((z) => (
                <mesh key={z} position={[0, 1.26, z]} material={woodMat} castShadow>
                    <boxGeometry args={[2.3, 0.14, 0.22]} />
                </mesh>
            ))}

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

            {[-3.0, -0.4].map((z) => (
                <mesh key={z} position={[0, 2.15, z]} material={strapMat}>
                    <torusGeometry args={[1.22, 0.032, 6, 28]} />
                </mesh>
            ))}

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
 * Realistic curved aerodynamic highway sedan built with smooth bevel-extruded automotive silhouette,
 * clearcoat metallic paint, tinted windshield, alloy wheels, and LED lights (not boxy blocks).
 */
export function HighwayCarGLB({ position = [0, 0, 0], color = '#d6dde5', direction = 1, speed = 15, span = 48 }) {
    const ref = useRef();
    const wheelRefs = useRef([]);
    const mats = useMemo(() => getSafetyGearMaterials(), []);

    const bodyGeo = useMemo(() => {
        // Side silhouette profile (X = length along Z after rotation, Y = height)
        const s = new THREE.Shape();
        s.moveTo(-2.15, 0.24);
        s.lineTo(2.08, 0.24);
        s.quadraticCurveTo(2.26, 0.34, 2.22, 0.56); // Front bumper & nose
        s.quadraticCurveTo(2.05, 0.72, 1.28, 0.78); // Sloping hood
        s.lineTo(0.62, 1.22); // Raked windshield
        s.quadraticCurveTo(0.0, 1.32, -0.75, 1.22); // Curved roofline
        s.lineTo(-1.48, 0.84); // Rear fastback glass
        s.lineTo(-2.08, 0.78); // Boot deck
        s.quadraticCurveTo(-2.22, 0.54, -2.15, 0.24); // Rear bumper

        const g = new THREE.ExtrudeGeometry(s, {
            depth: 1.66,
            bevelEnabled: true,
            bevelThickness: 0.12,
            bevelSize: 0.08,
            bevelSegments: 4,
            curveSegments: 16,
        });
        g.translate(0, 0, -0.83);
        g.rotateY(-Math.PI / 2);
        g.computeVertexNormals();
        return g;
    }, []);

    const cabinGeo = useMemo(() => {
        const s = new THREE.Shape();
        s.moveTo(-1.4, 0.8);
        s.lineTo(1.15, 0.78);
        s.lineTo(0.58, 1.18);
        s.quadraticCurveTo(-0.05, 1.26, -0.72, 1.18);
        s.closePath();

        const g = new THREE.ExtrudeGeometry(s, {
            depth: 1.48,
            bevelEnabled: true,
            bevelThickness: 0.04,
            bevelSize: 0.03,
            bevelSegments: 2,
        });
        g.translate(0, 0, -0.74);
        g.rotateY(-Math.PI / 2);
        g.computeVertexNormals();
        return g;
    }, []);

    useEffect(() => {
        return () => {
            bodyGeo.dispose();
            cabinGeo.dispose();
        };
    }, [bodyGeo, cabinGeo]);

    const bodyMat = useMemo(
        () =>
            new THREE.MeshPhysicalMaterial({
                color,
                roughness: 0.18,
                metalness: 0.55,
                clearcoat: 1.0,
                clearcoatRoughness: 0.08,
                envMapIntensity: 1.35,
            }),
        [color]
    );
    const grilleMat = useMemo(
        () => new THREE.MeshStandardMaterial({ color: '#1b1f24', roughness: 0.5, metalness: 0.6 }),
        []
    );
    const headlightMat = useMemo(
        () => new THREE.MeshStandardMaterial({ color: '#fff8e2', emissive: '#ffe9b0', emissiveIntensity: 1.4 }),
        []
    );
    const tailLightMat = useMemo(
        () => new THREE.MeshStandardMaterial({ color: '#ff3434', emissive: '#d61c1c', emissiveIntensity: 1.2 }),
        []
    );

    useFrame((_, delta) => {
        const dt = Math.min(delta, 0.05);
        if (!ref.current) return;
        ref.current.position.z += direction * speed * dt;
        if (ref.current.position.z > span) ref.current.position.z = -span;
        if (ref.current.position.z < -span) ref.current.position.z = span;
        const spin = (speed * dt) / 0.34;
        wheelRefs.current.forEach((w) => {
            if (w) w.rotation.x += spin;
        });
    });

    return (
        <group ref={ref} position={position} rotation={[0, direction > 0 ? 0 : Math.PI, 0]}>
            <mesh geometry={bodyGeo} material={bodyMat} castShadow receiveShadow />
            <mesh geometry={cabinGeo} material={mats.cabGlass} />
            <mesh position={[0, 0.44, 2.28]} material={grilleMat}>
                <boxGeometry args={[0.96, 0.22, 0.04]} />
            </mesh>
            {[-0.64, 0.64].map((x) => (
                <React.Fragment key={x}>
                    <mesh position={[x, 0.52, 2.25]} material={headlightMat}>
                        <boxGeometry args={[0.3, 0.11, 0.06]} />
                    </mesh>
                    <mesh position={[x, 0.58, -2.18]} material={tailLightMat}>
                        <boxGeometry args={[0.34, 0.11, 0.06]} />
                    </mesh>
                </React.Fragment>
            ))}
            {[
                [-0.86, 0.34, 1.32],
                [0.86, 0.34, 1.32],
                [-0.86, 0.34, -1.32],
                [0.86, 0.34, -1.32],
            ].map((wp, idx) => (
                <TruckWheel
                    key={idx}
                    position={wp}
                    radius={0.34}
                    width={0.22}
                    wheelRef={(el) => {
                        wheelRefs.current[idx] = el;
                    }}
                />
            ))}
        </group>
    );
}

/**
 * Commercial Highway Truck powered by real GLB asset (/assets/models/truck_base.glb)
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

export function HydraulicExcavator({ position = [0, 0, 0], rotationY = 0, animate = true }) {
    const boomRef = useRef();
    const upperRef = useRef();
    const mats = useMemo(() => getSafetyGearMaterials(), []);
    const trackMat = useMemo(() => getSteelPlateMaterial([1, 1], '#464e56'), []);
    const steelMat = useMemo(() => getSteelPlateMaterial([1, 1], '#86929e'), []);

    useFrame((state) => {
        if (!animate) return;
        const t = state.clock.elapsedTime;
        if (upperRef.current) upperRef.current.rotation.y = Math.sin(t * 0.45) * 0.25;
        if (boomRef.current) boomRef.current.rotation.x = Math.sin(t * 0.7) * 0.08;
    });

    return (
        <group position={position} rotation={[0, rotationY, 0]}>
            {[-0.95, 0.95].map((x) => (
                <mesh key={x} position={[x, 0.38, 0]} material={trackMat} castShadow receiveShadow>
                    <boxGeometry args={[0.62, 0.76, 4.1]} />
                </mesh>
            ))}
            <mesh position={[0, 0.52, 0]} material={trackMat}>
                <boxGeometry args={[1.6, 0.38, 2.5]} />
            </mesh>
            <group ref={upperRef} position={[0, 0.9, 0]}>
                <mesh position={[0, 0.65, -0.3]} material={mats.gantryYellow} castShadow receiveShadow>
                    <boxGeometry args={[2.2, 1.15, 3.1]} />
                </mesh>
                <mesh position={[0, 0.72, -1.85]} material={mats.navyPaint} castShadow>
                    <boxGeometry args={[2.25, 1.0, 0.55]} />
                </mesh>
                <mesh position={[-0.6, 1.65, 0.35]} material={mats.cabGlass} castShadow>
                    <boxGeometry args={[0.98, 1.25, 1.45]} />
                </mesh>
                <group ref={boomRef} position={[0.45, 0.9, 1.0]}>
                    <mesh position={[0, 1.25, 0.95]} rotation={[0.65, 0, 0]} material={mats.gantryYellow} castShadow>
                        <boxGeometry args={[0.38, 3.1, 0.44]} />
                    </mesh>
                    <mesh position={[0, 1.25, 2.45]} rotation={[-0.55, 0, 0]} material={mats.gantryYellow} castShadow>
                        <boxGeometry args={[0.3, 2.35, 0.34]} />
                    </mesh>
                    <mesh position={[0, 0.1, 3.05]} rotation={[0.4, 0, 0]} material={steelMat} castShadow>
                        <boxGeometry args={[0.95, 0.68, 0.85]} />
                    </mesh>
                </group>
            </group>
        </group>
    );
}

export function IndustrialForklift({ position = [0, 0, 0], rotationY = 0, carryPipe = true }) {
    const mats = useMemo(() => getSafetyGearMaterials(), []);
    const steelMat = useMemo(() => getSteelPlateMaterial([1, 1], '#6d7985'), []);

    return (
        <group position={position} rotation={[0, rotationY, 0]}>
            <mesh position={[0, 0.68, 0]} material={mats.orangeVest} castShadow receiveShadow>
                <boxGeometry args={[1.45, 0.95, 2.35]} />
            </mesh>
            <mesh position={[0, 0.72, -1.15]} material={mats.navyPaint} castShadow>
                <boxGeometry args={[1.48, 0.88, 0.52]} />
            </mesh>
            <mesh position={[0, 1.52, -0.1]} material={mats.cabGlass}>
                <boxGeometry args={[1.15, 0.95, 1.25]} />
            </mesh>
            <mesh position={[0, 2.05, -0.1]} material={steelMat} castShadow>
                <boxGeometry args={[1.25, 0.1, 1.38]} />
            </mesh>
            {[-0.42, 0.42].map((x) => (
                <mesh key={x} position={[x, 1.55, 1.22]} material={steelMat} castShadow>
                    <boxGeometry args={[0.14, 2.75, 0.16]} />
                </mesh>
            ))}
            {[-0.36, 0.36].map((x) => (
                <mesh key={x} position={[x, 0.38, 1.85]} material={steelMat} castShadow>
                    <boxGeometry args={[0.12, 0.08, 1.3]} />
                </mesh>
            ))}
            {carryPipe && (
                <DetailedRCCPipe
                    radius={0.44}
                    length={2.5}
                    wall={0.1}
                    axis="x"
                    type="normal"
                    position={[0, 0.88, 1.88]}
                />
            )}
            {[
                [-0.75, 0.38, 0.78],
                [0.75, 0.38, 0.78],
                [-0.7, 0.34, -0.82],
                [0.7, 0.34, -0.82],
            ].map((wp, idx) => (
                <TruckWheel key={idx} position={wp} radius={idx < 2 ? 0.38 : 0.34} width={0.26} />
            ))}
        </group>
    );
}
