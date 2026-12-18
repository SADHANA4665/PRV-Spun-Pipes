import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { getSafetyGearMaterials } from '../materials';

/**
 * Articulated industrial engineer / plant operator with safety helmet,
 * high-visibility vest with reflective strips, workwear, and clipboard.
 * Built procedurally so workers always render reliably without external GLB 404s.
 */
export function RealisticWorker({
    position = [0, 0, 0],
    rotationY = 0,
    scale = 1.0,
    mode = 'inspect', // 'walk' | 'inspect' | 'guide'
    patrolAxis = 'z',
    patrolDistance = 4,
    speed = 0.75,
    phase = 0,
    helmetColor = 'yellow', // 'yellow' | 'white'
    vestColor = '#F07828',
    coatTint = '#1d4368',
}) {
    const groupRef = useRef();
    const bodyRef = useRef();
    const leftLegRef = useRef();
    const rightLegRef = useRef();
    const leftArmRef = useRef();
    const rightArmRef = useRef();
    const headRef = useRef();

    const mats = useMemo(() => getSafetyGearMaterials(), []);
    const shellMat = helmetColor === 'white' ? mats.whiteHelmet : mats.yellowHelmet;

    const customMats = useMemo(
        () => ({
            shirt: new THREE.MeshStandardMaterial({ color: coatTint, roughness: 0.78, metalness: 0.04 }),
            trousers: new THREE.MeshStandardMaterial({ color: '#2b3948', roughness: 0.85, metalness: 0.03 }),
            skin: new THREE.MeshStandardMaterial({ color: '#c68e68', roughness: 0.72, metalness: 0.02 }),
            boots: new THREE.MeshStandardMaterial({ color: '#262b30', roughness: 0.88, metalness: 0.08 }),
            vest: new THREE.MeshStandardMaterial({
                color: vestColor,
                roughness: 0.56,
                metalness: 0.04,
                emissive: vestColor,
                emissiveIntensity: 0.1,
            }),
            clipboard: new THREE.MeshStandardMaterial({ color: '#d9dfe5', roughness: 0.5 }),
        }),
        [coatTint, vestColor]
    );

    useFrame((state) => {
        if (!groupRef.current) return;
        const t = state.clock.elapsedTime + phase;

        if (mode === 'walk') {
            const cycle = t * speed * 1.1;
            const offset = Math.sin(cycle) * patrolDistance;
            const dir = Math.cos(cycle) >= 0 ? 1 : -1;

            if (patrolAxis === 'z') {
                groupRef.current.position.z = position[2] + offset;
                groupRef.current.rotation.y = dir > 0 ? 0 : Math.PI;
            } else {
                groupRef.current.position.x = position[0] + offset;
                groupRef.current.rotation.y = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
            }

            const stride = Math.sin(t * 4.6) * 0.45;
            if (leftLegRef.current) leftLegRef.current.rotation.x = stride;
            if (rightLegRef.current) rightLegRef.current.rotation.x = -stride;
            if (leftArmRef.current) leftArmRef.current.rotation.x = -stride * 0.65;
            if (rightArmRef.current) rightArmRef.current.rotation.x = stride * 0.65;
            if (bodyRef.current) bodyRef.current.position.y = Math.abs(Math.sin(t * 4.6)) * 0.025;
        } else if (mode === 'guide') {
            groupRef.current.rotation.y = rotationY + Math.sin(t * 0.7) * 0.15;
            if (rightArmRef.current) {
                rightArmRef.current.rotation.x = -1.15 + Math.sin(t * 2.2) * 0.35;
                rightArmRef.current.rotation.z = -0.25;
            }
            if (leftArmRef.current) {
                leftArmRef.current.rotation.x = -0.35 + Math.cos(t * 1.4) * 0.15;
            }
            if (headRef.current) {
                headRef.current.rotation.y = Math.sin(t * 1.1) * 0.22;
            }
        } else {
            // 'inspect': holding clipboard and checking pipe measurements
            groupRef.current.rotation.y = rotationY + Math.sin(t * 0.5) * 0.08;
            if (leftArmRef.current) {
                leftArmRef.current.rotation.x = -0.75;
                leftArmRef.current.rotation.z = 0.2;
            }
            if (rightArmRef.current) {
                rightArmRef.current.rotation.x = -0.65 + Math.sin(t * 1.8) * 0.14;
                rightArmRef.current.rotation.z = -0.2;
            }
            if (headRef.current) {
                headRef.current.rotation.x = 0.12 + Math.sin(t * 1.1) * 0.06;
                headRef.current.rotation.y = Math.sin(t * 0.8) * 0.2;
            }
        }
    });

    return (
        <group ref={groupRef} position={position} rotation={[0, rotationY, 0]} scale={scale}>
            <group ref={bodyRef}>
                {/* Left Leg */}
                <group ref={leftLegRef} position={[-0.1, 0.84, 0]}>
                    <mesh position={[0, -0.4, 0]} material={customMats.trousers} castShadow>
                        <capsuleGeometry args={[0.085, 0.62, 6, 12]} />
                    </mesh>
                    <mesh position={[0, -0.78, 0.04]} material={customMats.boots} castShadow>
                        <boxGeometry args={[0.13, 0.1, 0.24]} />
                    </mesh>
                </group>

                {/* Right Leg */}
                <group ref={rightLegRef} position={[0.1, 0.84, 0]}>
                    <mesh position={[0, -0.4, 0]} material={customMats.trousers} castShadow>
                        <capsuleGeometry args={[0.085, 0.62, 6, 12]} />
                    </mesh>
                    <mesh position={[0, -0.78, 0.04]} material={customMats.boots} castShadow>
                        <boxGeometry args={[0.13, 0.1, 0.24]} />
                    </mesh>
                </group>

                {/* Torso + High-Visibility PPE Vest */}
                <group position={[0, 1.15, 0]}>
                    <mesh material={customMats.shirt} castShadow>
                        <capsuleGeometry args={[0.18, 0.34, 8, 16]} />
                    </mesh>
                    <mesh position={[0, -0.01, 0]} material={customMats.vest} castShadow>
                        <cylinderGeometry args={[0.185, 0.175, 0.42, 18]} />
                    </mesh>
                    {/* Reflective safety strips */}
                    <mesh position={[0, 0.08, 0]} material={mats.reflectiveStrip}>
                        <cylinderGeometry args={[0.189, 0.189, 0.036, 18, 1, true]} />
                    </mesh>
                    <mesh position={[0, -0.08, 0]} material={mats.reflectiveStrip}>
                        <cylinderGeometry args={[0.183, 0.183, 0.036, 18, 1, true]} />
                    </mesh>
                </group>

                {/* Left Arm (+ clipboard when inspecting) */}
                <group ref={leftArmRef} position={[-0.25, 1.36, 0]}>
                    <mesh position={[0, -0.24, 0]} material={customMats.shirt} castShadow>
                        <capsuleGeometry args={[0.06, 0.38, 6, 10]} />
                    </mesh>
                    <mesh position={[0, -0.49, 0]} material={customMats.skin}>
                        <sphereGeometry args={[0.055, 10, 10]} />
                    </mesh>
                    {mode === 'inspect' && (
                        <mesh position={[0.12, -0.48, 0.12]} rotation={[0.4, 0, 0]} material={customMats.clipboard} castShadow>
                            <boxGeometry args={[0.24, 0.02, 0.32]} />
                        </mesh>
                    )}
                </group>

                {/* Right Arm */}
                <group ref={rightArmRef} position={[0.25, 1.36, 0]}>
                    <mesh position={[0, -0.24, 0]} material={customMats.shirt} castShadow>
                        <capsuleGeometry args={[0.06, 0.38, 6, 10]} />
                    </mesh>
                    <mesh position={[0, -0.49, 0]} material={customMats.skin}>
                        <sphereGeometry args={[0.055, 10, 10]} />
                    </mesh>
                </group>

                {/* Head + Safety Hard Hat */}
                <group ref={headRef} position={[0, 1.56, 0]}>
                    {/* Neck */}
                    <mesh position={[0, -0.05, 0]} material={customMats.skin}>
                        <cylinderGeometry args={[0.065, 0.075, 0.1, 10]} />
                    </mesh>
                    {/* Head */}
                    <mesh position={[0, 0.08, 0]} material={customMats.skin} castShadow>
                        <sphereGeometry args={[0.12, 16, 14]} />
                    </mesh>
                    {/* Safety Helmet */}
                    <group position={[0, 0.12, 0.01]}>
                        <mesh material={shellMat} castShadow>
                            <sphereGeometry args={[0.135, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
                        </mesh>
                        <mesh position={[0, 0.11, 0]} material={shellMat} castShadow>
                            <boxGeometry args={[0.032, 0.024, 0.2]} />
                        </mesh>
                        <mesh position={[0, 0.005, 0.095]} rotation={[0.15, 0, 0]} material={shellMat} castShadow>
                            <cylinderGeometry args={[0.138, 0.146, 0.012, 18, 1, false, -Math.PI * 0.42, Math.PI * 0.84]} />
                        </mesh>
                    </group>
                </group>
            </group>
        </group>
    );
}
