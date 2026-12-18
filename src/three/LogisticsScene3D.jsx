import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sky } from '@react-three/drei';
import { FlatbedPipeTruck } from './components/IndustrialVehicles';
import { ProceduralEnvironment } from './components/ProceduralEnvironment';
import { getAsphaltMaterial, getSafetyGearMaterials, getSteelPlateMaterial } from './materials';
import { AssetErrorBoundary } from '../components/AssetErrorBoundary';

function RoadsideTree({ position = [0, 0, 0], scale = 1 }) {
    const trunkMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#6b4e37', roughness: 0.92 }), []);
    const leafMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#4d7d42', roughness: 0.84 }), []);
    return (
        <group position={position} scale={scale}>
            <mesh position={[0, 1.3, 0]} material={trunkMat} castShadow>
                <cylinderGeometry args={[0.14, 0.22, 2.6, 8]} />
            </mesh>
            <mesh position={[0, 3.2, 0]} material={leafMat} castShadow>
                <sphereGeometry args={[1.3, 14, 10]} />
            </mesh>
        </group>
    );
}

function LogisticsCorridor({ isMobile, reducedMotion }) {
    const asphaltMat = useMemo(() => getAsphaltMaterial([2, 24]), []);
    const steelMat = useMemo(() => getSteelPlateMaterial([1, 1], '#86929e'), []);
    const grassMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#588248', roughness: 0.95 }), []);
    const mats = useMemo(() => getSafetyGearMaterials(), []);

    return (
        <group>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} material={asphaltMat} receiveShadow>
                <planeGeometry args={[140, 14]} />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} material={grassMat} receiveShadow>
                <planeGeometry args={[140, 70]} />
            </mesh>

            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, -6.2]} material={mats.yellowHelmet}>
                <planeGeometry args={[140, 0.18]} />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 6.2]} material={mats.yellowHelmet}>
                <planeGeometry args={[140, 0.18]} />
            </mesh>
            {Array.from({ length: 22 }).map((_, i) => (
                <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-66 + i * 6.2, 0.015, 0]}>
                    <planeGeometry args={[2.8, 0.2]} />
                    <meshStandardMaterial color="#f4f6f9" roughness={0.5} />
                </mesh>
            ))}

            {[-7.1, 7.1].map((z) => (
                <mesh key={z} position={[0, 0.55, z]} material={steelMat} castShadow>
                    <boxGeometry args={[140, 0.3, 0.12]} />
                </mesh>
            ))}

            {[-38, -22, -6, 10, 26, 42].map((x, idx) => (
                <RoadsideTree key={x} position={[x, 0, -11.5]} scale={0.9 + (idx % 2) * 0.25} />
            ))}

            <FlatbedPipeTruck
                position={[-10, 0, -2.8]}
                rotationY={Math.PI / 2}
                cabColor="#1b73b8"
                moving={!reducedMotion}
                speed={7.2}
                patrolSpan={48}
                axis="x"
                direction={1}
                pipeCount={3}
            />
            <FlatbedPipeTruck
                position={[18, 0, 2.8]}
                rotationY={-Math.PI / 2}
                cabColor="#173d63"
                moving={!reducedMotion}
                speed={6.4}
                patrolSpan={48}
                axis="x"
                direction={-1}
                phase={1.5}
                pipeCount={3}
            />
            {!isMobile && (
                <FlatbedPipeTruck
                    position={[-36, 0, -2.8]}
                    rotationY={Math.PI / 2}
                    cabColor="#F07828"
                    moving={!reducedMotion}
                    speed={7.2}
                    patrolSpan={48}
                    axis="x"
                    direction={1}
                    phase={2.4}
                    pipeCount={2}
                />
            )}
        </group>
    );
}

function TrackingCamera({ reducedMotion }) {
    const { camera } = useThree();
    const target = useRef(new THREE.Vector3(0, 1.8, 0));

    useFrame((state) => {
        if (reducedMotion) return;
        const t = state.clock.elapsedTime;
        camera.position.x = Math.sin(t * 0.25) * 9.5;
        camera.position.y = 3.6 + Math.sin(t * 0.4) * 0.6;
        camera.position.z = 11.8 + Math.cos(t * 0.25) * 2.2;
        target.current.set(Math.sin(t * 0.25) * 4, 1.7, 0);
        camera.lookAt(target.current);
    });

    return null;
}

export function LogisticsScene3D({ isMobile, reducedMotion, inView = true }) {
    return (
        <AssetErrorBoundary>
            <Canvas
                shadows
                frameloop={inView ? 'always' : 'demand'}
                dpr={isMobile ? [1, 1.25] : [1, 1.6]}
                camera={{ position: [4, 3.6, 12.5], fov: isMobile ? 52 : 42, near: 0.2, far: 180 }}
                gl={{
                    antialias: !isMobile,
                    toneMapping: THREE.ACESFilmicToneMapping,
                    toneMappingExposure: 1.15,
                    outputColorSpace: THREE.SRGBColorSpace,
                }}
                style={{ pointerEvents: 'none' }}
            >
                <color attach="background" args={['#cde4f5']} />
                <fog attach="fog" args={['#d8e9f6', 38, 110]} />
                <Sky sunPosition={[30, 28, 16]} turbidity={3.2} />
                <ProceduralEnvironment preset="daylight" intensity={0.95} />
                <hemisphereLight args={['#eef6ff', '#64795c', 0.95]} />
                <directionalLight position={[18, 26, 14]} intensity={2.25} color="#fff4df" castShadow />

                <LogisticsCorridor isMobile={isMobile} reducedMotion={reducedMotion} />
                <TrackingCamera reducedMotion={reducedMotion} />
            </Canvas>
        </AssetErrorBoundary>
    );
}
