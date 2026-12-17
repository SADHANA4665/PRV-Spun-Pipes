import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { createPortal, useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { SkeletonUtils } from 'three-stdlib';
import { getSafetyGearMaterials } from '../materials';
import { assetUrl } from '../../utils/assetUrl';

useGLTF.preload(assetUrl('assets/models/engineer_rigged.glb'));

/**
 * Safety Hard Hat rendered inside the rigged character's head bone via R3F createPortal
 */
function SafetyHelmet({ color = 'yellow' }) {
    const mats = useMemo(() => getSafetyGearMaterials(), []);
    const shellMat = color === 'white' ? mats.whiteHelmet : mats.yellowHelmet;

    return (
        <group position={[0, 0.085, 0.015]}>
            {/* Main dome */}
            <mesh material={shellMat} castShadow position={[0, 0.02, 0]}>
                <sphereGeometry args={[0.125, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
            </mesh>
            {/* Top structural crest ridge */}
            <mesh material={shellMat} castShadow position={[0, 0.125, 0]}>
                <boxGeometry args={[0.032, 0.025, 0.19]} />
            </mesh>
            {/* Front safety brim */}
            <mesh material={shellMat} castShadow position={[0, 0.015, 0.085]} rotation={[0.16, 0, 0]}>
                <cylinderGeometry args={[0.128, 0.135, 0.012, 20, 1, false, -Math.PI * 0.42, Math.PI * 0.84]} />
            </mesh>
            {/* Rear neck rim */}
            <mesh material={shellMat} castShadow position={[0, 0.008, 0]}>
                <torusGeometry args={[0.124, 0.01, 8, 24]} />
            </mesh>
        </group>
    );
}

/**
 * High-visibility reflective safety vest rendered inside the rigged character's torso bone via R3F createPortal
 */
function SafetyVest({ vestColor = '#F07828' }) {
    const mats = useMemo(() => getSafetyGearMaterials(), []);
    const vestMat = useMemo(
        () =>
            new THREE.MeshStandardMaterial({
                color: vestColor,
                roughness: 0.62,
                metalness: 0.06,
                emissive: vestColor,
                emissiveIntensity: 0.14,
            }),
        [vestColor]
    );

    return (
        <group position={[0, 0.02, 0]}>
            {/* Main vest shell */}
            <mesh material={vestMat} castShadow>
                <cylinderGeometry args={[0.165, 0.158, 0.34, 16, 1, false]} />
            </mesh>
            {/* Reflective silver bands */}
            <mesh material={mats.reflectiveStrip} position={[0, 0.055, 0]}>
                <cylinderGeometry args={[0.169, 0.169, 0.036, 16, 1, true]} />
            </mesh>
            <mesh material={mats.reflectiveStrip} position={[0, -0.065, 0]}>
                <cylinderGeometry args={[0.163, 0.163, 0.036, 16, 1, true]} />
            </mesh>
        </group>
    );
}

/**
 * Realistic rigged 3D industrial worker / engineer built from CesiumMan GLB skeleton,
 * equipped with safety hard hat, reflective PPE vest, and natural skeletal animations.
 */
export function RealisticWorker({
    position = [0, 0, 0],
    rotationY = 0,
    scale = 1.05,
    mode = 'inspect', // 'walk' | 'inspect' | 'guide'
    patrolAxis = 'z',
    patrolDistance = 4,
    speed = 0.75,
    phase = 0,
    helmetColor = 'yellow', // 'yellow' | 'white'
    vestColor = '#F07828',
    coatTint = '#1b3b5c',
}) {
    const groupRef = useRef();
    const { scene, animations } = useGLTF(assetUrl('assets/models/engineer_rigged.glb'));

    const { clonedScene, headBone, torsoBone, rightArmBone, leftArmBone } = useMemo(() => {
        const clone = SkeletonUtils.clone(scene);
        let head = null;
        let torso = null;
        let rightArm = null;
        let leftArm = null;

        clone.traverse((obj) => {
            if (obj.isMesh) {
                obj.castShadow = true;
                obj.receiveShadow = true;
                if (obj.material) {
                    const mat = obj.material.clone();
                    mat.roughness = 0.75;
                    mat.metalness = 0.05;
                    if (coatTint) {
                        mat.color.lerp(new THREE.Color(coatTint), 0.22);
                    }
                    obj.material = mat;
                }
            }
            if (obj.isBone || obj.type === 'Bone') {
                if (obj.name.includes('neck_joint_2')) head = obj;
                if (obj.name.includes('torso_joint_3')) torso = obj;
                if (obj.name === 'Skeleton_arm_joint_R') rightArm = obj;
                if (obj.name === 'Skeleton_arm_joint_L__4_') leftArm = obj;
            }
        });

        return {
            clonedScene: clone,
            headBone: head,
            torsoBone: torso,
            rightArmBone: rightArm,
            leftArmBone: leftArm,
        };
    }, [scene, coatTint]);

    const mixer = useMemo(() => new THREE.AnimationMixer(clonedScene), [clonedScene]);

    useEffect(() => {
        if (!animations || animations.length === 0) return;
        const action = mixer.clipAction(animations[0]);
        action.play();
        if (mode === 'walk') {
            action.time = phase;
            action.paused = false;
        } else {
            action.time = 0.35;
            action.paused = true;
            mixer.update(0);
        }
        return () => {
            action.stop();
            mixer.stopAllAction();
        };
    }, [animations, mixer, mode, phase]);

    useEffect(() => {
        return () => {
            mixer.uncacheRoot(clonedScene);
        };
    }, [mixer, clonedScene]);

    const origin = useMemo(() => new THREE.Vector3(...position), [position]);

    useFrame((state, delta) => {
        const t = state.clock.elapsedTime + phase;
        const dt = Math.min(delta, 0.05);

        if (mode === 'walk') {
            mixer.update(dt * speed * 1.15);
            if (groupRef.current) {
                const cycle = Math.sin(t * speed * 0.45);
                const dir = Math.cos(t * speed * 0.45) >= 0 ? 1 : -1;
                if (patrolAxis === 'x') {
                    groupRef.current.position.x = origin.x + cycle * patrolDistance;
                    groupRef.current.rotation.y = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
                } else {
                    groupRef.current.position.z = origin.z + cycle * patrolDistance;
                    groupRef.current.rotation.y = dir > 0 ? 0 : Math.PI;
                }
            }
        } else if (mode === 'inspect') {
            if (headBone) {
                headBone.rotation.y = Math.sin(t * 0.85) * 0.25;
                headBone.rotation.x = -0.08 + Math.sin(t * 0.55) * 0.08;
            }
            if (torsoBone) {
                torsoBone.rotation.x = 0.06 + Math.sin(t * 1.1) * 0.025;
            }
            if (rightArmBone) {
                rightArmBone.rotation.z = -0.35 + Math.sin(t * 1.3) * 0.14;
                rightArmBone.rotation.x = 0.45 + Math.cos(t * 1.1) * 0.08;
            }
            if (leftArmBone) {
                leftArmBone.rotation.x = 0.55;
                leftArmBone.rotation.z = 0.22;
            }
        } else if (mode === 'guide') {
            if (headBone) {
                headBone.rotation.y = Math.sin(t * 0.7) * 0.22;
                headBone.rotation.x = -0.18 + Math.sin(t * 0.9) * 0.08;
            }
            if (rightArmBone) {
                rightArmBone.rotation.z = -1.1 + Math.sin(t * 2.4) * 0.35;
                rightArmBone.rotation.x = 0.35;
            }
            if (leftArmBone) {
                leftArmBone.rotation.z = 0.85 + Math.cos(t * 1.8) * 0.2;
            }
        }
    });

    return (
        <group ref={groupRef} position={position} rotation={[0, rotationY, 0]} scale={scale}>
            <primitive object={clonedScene} />
            {headBone && createPortal(<SafetyHelmet color={helmetColor} />, headBone)}
            {torsoBone && createPortal(<SafetyVest vestColor={vestColor} />, torsoBone)}
            {mode === 'inspect' && (
                <mesh position={[-0.24, 1.12, 0.32]} rotation={[-0.4, 0.2, 0]} castShadow>
                    <boxGeometry args={[0.22, 0.02, 0.28]} />
                    <meshStandardMaterial color="#e6ecf2" roughness={0.6} />
                </mesh>
            )}
        </group>
    );
}
