import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import { DetailedRCCPipe } from './components/ProductModels3D';
import { ProceduralEnvironment } from './components/ProceduralEnvironment';
import { getSteelPlateMaterial } from './materials';
import { AssetErrorBoundary } from '../components/AssetErrorBoundary';

function HelicalRebarAssembly({ radius = 0.72, length = 2.8, steelMat }) {
    const rods = 16;
    return (
        <group rotation={[0, 0, Math.PI / 2]}>
            {Array.from({ length: rods }).map((_, i) => {
                const a = (i / rods) * Math.PI * 2;
                return (
                    <mesh
                        key={i}
                        position={[Math.cos(a) * radius, 0, Math.sin(a) * radius]}
                        material={steelMat}
                        castShadow
                    >
                        <cylinderGeometry args={[0.016, 0.016, length, 8]} />
                    </mesh>
                );
            })}
            {Array.from({ length: 12 }).map((_, i) => (
                <mesh
                    key={i}
                    position={[0, -length / 2 + 0.14 + i * (length / 12), 0]}
                    rotation={[Math.PI / 2, 0, 0]}
                    material={steelMat}
                >
                    <torusGeometry args={[radius, 0.014, 8, 40]} />
                </mesh>
            ))}
        </group>
    );
}

function PipeCutawayShowcase({ activeStep, reducedMotion }) {
    const groupRef = useRef();
    const steelMat = useMemo(() => getSteelPlateMaterial([2, 2], '#8e9aa6'), []);

    useFrame((state, delta) => {
        if (!groupRef.current || reducedMotion) return;
        const speed = activeStep === 3 ? 0.65 : 0.25;
        groupRef.current.rotation.y += Math.min(delta, 0.05) * speed;
        groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.1) * 0.03;
    });

    const showCage = activeStep === 2 || activeStep === 3;
    const isCutaway = activeStep === 2 || activeStep === 4 || activeStep === 6;

    return (
        <group ref={groupRef} rotation={[0.14, -0.55, 0]}>
            <DetailedRCCPipe
                radius={0.88}
                length={3.0}
                wall={0.18}
                axis="x"
                type="spigot"
                cutAngle={isCutaway ? Math.PI * 1.45 : Math.PI * 2}
                tint="#b9c0c6"
                boreTint="#8e969e"
                repeat={[3, 2]}
            />
            {showCage && <HelicalRebarAssembly radius={0.78} length={2.6} steelMat={steelMat} />}
        </group>
    );
}

/**
 * Photorealistic Studio Inspection Stage for Manufacturing Process
 * Uses real Poly Haven brushed_concrete & metal_plate PBR maps + studio_light.hdr
 */
export function ManufacturingScene3D({ activeStep, isMobile, reducedMotion, inView = true }) {
    return (
        <AssetErrorBoundary>
            <Canvas
                shadows
                frameloop={inView ? 'always' : 'demand'}
                dpr={isMobile ? [1, 1.25] : [1, 1.65]}
                camera={{ position: [2.8, 1.35, 3.8], fov: 36, near: 0.1, far: 50 }}
                gl={{
                    antialias: !isMobile,
                    alpha: true,
                    toneMapping: THREE.ACESFilmicToneMapping,
                    toneMappingExposure: 1.15,
                    outputColorSpace: THREE.SRGBColorSpace,
                }}
            >
                <ambientLight intensity={0.65} />
                <hemisphereLight args={['#eef6ff', '#5e656c', 0.85]} />
                <directionalLight position={[5, 7, 5]} intensity={2.1} color="#fff6e8" castShadow />
                <directionalLight position={[-4, 3, -4]} intensity={0.9} color="#b2d8f8" />
                <ProceduralEnvironment preset="studio" intensity={1.0} />

                <PipeCutawayShowcase activeStep={activeStep} reducedMotion={reducedMotion} />
                <ContactShadows frames={1} position={[0, -0.95, 0]} opacity={0.48} scale={7} blur={2.4} />
                <OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={0.08} />
            </Canvas>
        </AssetErrorBoundary>
    );
}
