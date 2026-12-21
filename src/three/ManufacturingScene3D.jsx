import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import { DetailedRCCPipe } from './components/ProductModels3D';
import { ProceduralEnvironment } from './components/ProceduralEnvironment';
import {
    getConcreteMaterial,
    getGravelMaterial,
    getSoilMaterial,
    getSteelPlateMaterial,
    getTimberMaterial,
} from './materials';
import { AssetErrorBoundary } from '../components/AssetErrorBoundary';

const STEP_CAMERAS = [
    [2.7, 2.0, 3.6],  // 01 Raw material aggregate & batching
    [2.9, 1.5, 3.7],  // 02 Concrete mixing drum & batch paddles
    [2.5, 1.2, 3.9],  // 03 Helical steel reinforcement cage
    [2.8, 1.3, 3.8],  // 04 Centrifugal spinning mould
    [3.0, 1.4, 3.7],  // 05 Controlled hydration curing
    [2.9, 1.5, 3.9],  // 06 Split-mould demoulding
    [2.6, 1.25, 3.8], // 07 Quality inspection & calibration
];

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

function StepRawMaterials({ gravelMat, soilMat, steelMat, concreteMat }) {
    return (
        <group>
            {/* Graded coarse stone aggregate cone & sand bed */}
            <mesh position={[-0.7, -0.42, 0.1]} material={gravelMat} castShadow receiveShadow>
                <coneGeometry args={[0.92, 0.78, 32]} />
            </mesh>
            <mesh position={[0.68, -0.48, -0.25]} material={soilMat} castShadow receiveShadow>
                <coneGeometry args={[0.78, 0.65, 28]} />
            </mesh>
            {/* Steel batching weigh-hopper & core sample cylinder */}
            <mesh position={[0.1, 0.48, 0.15]} material={steelMat} castShadow>
                <cylinderGeometry args={[0.68, 0.24, 0.72, 24]} />
            </mesh>
            <mesh position={[0.1, -0.58, 0.62]} material={concreteMat} castShadow>
                <cylinderGeometry args={[0.24, 0.24, 0.46, 28]} />
            </mesh>
            <mesh position={[0, -0.82, 0]} rotation={[-Math.PI / 2, 0, 0]} material={steelMat} receiveShadow>
                <cylinderGeometry args={[1.65, 1.72, 0.08, 48]} />
            </mesh>
        </group>
    );
}

function StepConcreteMixer({ steelMat, concreteMat, accentMat, reducedMotion }) {
    const drumRef = useRef();
    useFrame((_, delta) => {
        if (!drumRef.current || reducedMotion) return;
        drumRef.current.rotation.x += Math.min(delta, 0.05) * 0.9;
    });

    return (
        <group>
            {/* Heavy structural chassis */}
            <mesh position={[0, -0.78, 0]} material={steelMat} castShadow receiveShadow>
                <boxGeometry args={[2.5, 0.18, 1.5]} />
            </mesh>
            {/* Rotating horizontal twin-ring concrete mixing drum */}
            <group ref={drumRef} rotation={[0, 0, Math.PI / 2]}>
                <mesh material={steelMat} castShadow>
                    <cylinderGeometry args={[0.78, 0.78, 2.0, 36, 1, true]} />
                </mesh>
                <mesh position={[0, 0, 0]} material={concreteMat}>
                    <cylinderGeometry args={[0.68, 0.68, 1.85, 32]} />
                </mesh>
                {[-0.6, 0, 0.6].map((y) => (
                    <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} material={accentMat}>
                        <torusGeometry args={[0.8, 0.032, 10, 36]} />
                    </mesh>
                ))}
            </group>
        </group>
    );
}

function StepSpinningMould({ steelMat, accentMat, reducedMotion }) {
    const spinRef = useRef();
    useFrame((_, delta) => {
        if (!spinRef.current || reducedMotion) return;
        spinRef.current.rotation.x += Math.min(delta, 0.05) * 1.85;
    });

    return (
        <group>
            {/* Centrifugal roller bed */}
            {[-0.78, 0.78].map((x) => (
                <mesh key={x} position={[x, -0.84, 0]} rotation={[Math.PI / 2, 0, 0]} material={steelMat} castShadow>
                    <cylinderGeometry args={[0.14, 0.14, 1.85, 20]} />
                </mesh>
            ))}
            <group ref={spinRef}>
                <DetailedRCCPipe
                    radius={0.78}
                    length={2.9}
                    wall={0.16}
                    axis="x"
                    type="normal"
                    tint="#aeb5bc"
                    boreTint="#808890"
                    repeat={[3, 2]}
                />
                {/* Outer split-steel centrifugal mould jacket with orange clamp flanges */}
                <mesh rotation={[0, 0, Math.PI / 2]} material={steelMat} castShadow>
                    <cylinderGeometry args={[0.84, 0.84, 2.55, 40, 1, true]} />
                </mesh>
                {[-0.95, 0, 0.95].map((x) => (
                    <mesh key={x} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={accentMat} castShadow>
                        <torusGeometry args={[0.87, 0.04, 12, 40]} />
                    </mesh>
                ))}
            </group>
        </group>
    );
}

function StepCuring({ timberMat, reducedMotion }) {
    const mistRef = useRef();
    const { geo, mat } = useMemo(() => {
        const count = 75;
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (((Math.sin(i * 19.1) + 1) * 0.5) - 0.5) * 3.2;
            pos[i * 3 + 1] = (((Math.sin(i * 73.7) + 1) * 0.5) - 0.25) * 1.9;
            pos[i * 3 + 2] = (((Math.sin(i * 41.3) + 1) * 0.5) - 0.5) * 2.0;
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        const m = new THREE.PointsMaterial({
            size: 0.08,
            color: '#e6f2fa',
            transparent: true,
            opacity: 0.36,
            depthWrite: false,
        });
        return { geo: g, mat: m };
    }, []);

    useEffect(() => () => {
        geo.dispose();
        mat.dispose();
    }, [geo, mat]);

    useFrame((state) => {
        if (!mistRef.current || reducedMotion) return;
        mistRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.9) * 0.14;
        mistRef.current.rotation.y = state.clock.elapsedTime * 0.12;
    });

    return (
        <group>
            {/* Timber curing cradle sleepers */}
            {[-0.85, 0.85].map((x) => (
                <mesh key={x} position={[x, -0.82, 0]} material={timberMat} castShadow receiveShadow>
                    <boxGeometry args={[0.24, 0.16, 1.85]} />
                </mesh>
            ))}
            <DetailedRCCPipe
                radius={0.82}
                length={2.95}
                wall={0.17}
                axis="x"
                type="spigot"
                tint="#9da6ae"
                boreTint="#767f88"
                repeat={[3, 2]}
            />
            <points ref={mistRef} geometry={geo} material={mat} />
        </group>
    );
}

function StepDemoulding({ steelMat }) {
    return (
        <group>
            <DetailedRCCPipe
                radius={0.82}
                length={2.95}
                wall={0.17}
                axis="x"
                type="spigot"
                tint="#c2c8ce"
                boreTint="#8e969e"
                repeat={[3, 2]}
            />
            {/* Retracted upper/lower steel mould shells */}
            <mesh position={[0, 0.42, 0.52]} rotation={[0, 0, Math.PI / 2]} material={steelMat} castShadow>
                <cylinderGeometry args={[0.88, 0.88, 2.5, 32, 1, true, 0, Math.PI]} />
            </mesh>
            <mesh position={[0, -0.35, -0.52]} rotation={[0, 0, Math.PI / 2]} material={steelMat} castShadow>
                <cylinderGeometry args={[0.88, 0.88, 2.5, 32, 1, true, Math.PI, Math.PI]} />
            </mesh>
        </group>
    );
}

function StepInspection({ accentMat, timberMat, reducedMotion }) {
    const ringRef = useRef();
    useFrame((state) => {
        if (!ringRef.current || reducedMotion) return;
        ringRef.current.position.x = Math.sin(state.clock.elapsedTime * 1.1) * 1.15;
    });

    return (
        <group>
            {[-0.95, 0.95].map((x) => (
                <mesh key={x} position={[x, -0.85, 0]} material={timberMat} castShadow receiveShadow>
                    <boxGeometry args={[0.24, 0.16, 1.85]} />
                </mesh>
            ))}
            <DetailedRCCPipe
                radius={0.84}
                length={3.0}
                wall={0.18}
                axis="x"
                type="spigot"
                cutAngle={Math.PI * 1.6}
                tint="#c4cad0"
                boreTint="#8e969e"
                repeat={[3, 2]}
            />
            {/* Dimensional laser inspection gauge ring */}
            <mesh ref={ringRef} rotation={[0, Math.PI / 2, 0]} material={accentMat}>
                <torusGeometry args={[0.96, 0.022, 12, 56]} />
            </mesh>
        </group>
    );
}

function CameraChoreography({ activeStep, reducedMotion }) {
    const { camera } = useThree();
    const targetVec = useMemo(() => new THREE.Vector3(...STEP_CAMERAS[0]), []);

    useEffect(() => {
        const coords = STEP_CAMERAS[activeStep] || STEP_CAMERAS[0];
        targetVec.set(...coords);
        if (reducedMotion) {
            camera.position.copy(targetVec);
            camera.lookAt(0, 0, 0);
        }
    }, [activeStep, camera, reducedMotion, targetVec]);

    useFrame((_, delta) => {
        if (reducedMotion) return;
        const k = 1 - Math.exp(-3.5 * Math.min(delta, 0.05));
        camera.position.lerp(targetVec, k);
        camera.lookAt(0, 0, 0);
    });

    return null;
}

function ManufacturingStage({ activeStep, reducedMotion }) {
    const groupRef = useRef();
    const steelMat = useMemo(() => getSteelPlateMaterial([2, 2], '#8e9aa6'), []);
    const gravelMat = useMemo(() => getGravelMaterial([3, 2], '#b6bcc2'), []);
    const soilMat = useMemo(() => getSoilMaterial([3, 2], '#b9a389'), []);
    const concreteMat = useMemo(() => getConcreteMaterial({ repeat: [2, 2], tint: '#b8bfc6' }), []);
    const timberMat = useMemo(() => getTimberMaterial([2, 1], '#b38e67'), []);
    const accentMat = useMemo(
        () =>
            new THREE.MeshStandardMaterial({
                color: '#E87524',
                roughness: 0.35,
                metalness: 0.35,
                emissive: '#3d1904',
                emissiveIntensity: 0.3,
            }),
        []
    );

    useEffect(() => () => {
        accentMat.dispose();
    }, [accentMat]);

    useFrame((state, delta) => {
        if (!groupRef.current || reducedMotion) return;
        const speed = activeStep === 3 ? 0.38 : 0.22;
        groupRef.current.rotation.y += Math.min(delta, 0.05) * speed;
        groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.0) * 0.025;
    });

    return (
        <group ref={groupRef} rotation={[0.12, -0.45, 0]}>
            {activeStep === 0 && (
                <StepRawMaterials
                    gravelMat={gravelMat}
                    soilMat={soilMat}
                    steelMat={steelMat}
                    concreteMat={concreteMat}
                />
            )}
            {activeStep === 1 && (
                <StepConcreteMixer
                    steelMat={steelMat}
                    concreteMat={concreteMat}
                    accentMat={accentMat}
                    reducedMotion={reducedMotion}
                />
            )}
            {activeStep === 2 && (
                <group>
                    <DetailedRCCPipe
                        radius={0.88}
                        length={3.0}
                        wall={0.18}
                        axis="x"
                        type="spigot"
                        cutAngle={Math.PI * 1.3}
                        tint="#b9c0c6"
                        boreTint="#8e969e"
                        repeat={[3, 2]}
                    />
                    <HelicalRebarAssembly radius={0.78} length={2.65} steelMat={steelMat} />
                </group>
            )}
            {activeStep === 3 && (
                <StepSpinningMould
                    steelMat={steelMat}
                    accentMat={accentMat}
                    reducedMotion={reducedMotion}
                />
            )}
            {activeStep === 4 && <StepCuring timberMat={timberMat} reducedMotion={reducedMotion} />}
            {activeStep === 5 && <StepDemoulding steelMat={steelMat} />}
            {activeStep === 6 && (
                <StepInspection
                    accentMat={accentMat}
                    timberMat={timberMat}
                    reducedMotion={reducedMotion}
                />
            )}
        </group>
    );
}

/**
 * Step-Synchronized Studio 3D Engineering Stage for Manufacturing Process (01..07)
 */
export function ManufacturingScene3D({ activeStep, isMobile, reducedMotion, inView = true }) {
    return (
        <AssetErrorBoundary>
            <Canvas
                shadows
                frameloop={inView ? 'always' : 'demand'}
                dpr={isMobile ? [1, 1.25] : [1, 1.65]}
                camera={{ position: STEP_CAMERAS[0], fov: 36, near: 0.1, far: 50 }}
                gl={{
                    antialias: !isMobile,
                    alpha: true,
                    toneMapping: THREE.ACESFilmicToneMapping,
                    toneMappingExposure: 1.18,
                    outputColorSpace: THREE.SRGBColorSpace,
                }}
            >
                <ambientLight intensity={0.7} />
                <hemisphereLight args={['#eef6ff', '#5e656c', 0.9]} />
                <directionalLight position={[5, 7, 5]} intensity={2.2} color="#fff6e8" castShadow />
                <directionalLight position={[-4, 3, -4]} intensity={0.95} color="#b2d8f8" />
                <ProceduralEnvironment preset="studio" intensity={1.0} />

                <CameraChoreography activeStep={activeStep} reducedMotion={reducedMotion} />
                <ManufacturingStage activeStep={activeStep} reducedMotion={reducedMotion} />
                <ContactShadows frames={1} position={[0, -0.95, 0]} opacity={0.48} scale={7} blur={2.4} />
                <OrbitControls enableZoom={false} enablePan={false} enableDamping dampingFactor={0.08} />
            </Canvas>
        </AssetErrorBoundary>
    );
}
