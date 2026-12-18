import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, OrbitControls, PerspectiveCamera, View } from '@react-three/drei';
import { ArrowUpRight, Box, RotateCw, ZoomIn, ZoomOut } from 'lucide-react';
import { Product3DModel } from '../three/components/ProductModels3D';
import { ProceduralEnvironment } from '../three/components/ProceduralEnvironment';
import { isWebGLSupported } from '../utils/webglSupport';

const ANGLE_PRESETS = {
    angled: [2.25, 0.95, 3.05],
    front: [3.2, 0.25, 0.22],
    side: [0.06, 0.52, 3.45],
};

function CameraAngleRig({ angleKey, zoomScale }) {
    const { camera } = useThree();
    const targetVec = useRef(new THREE.Vector3());

    useEffect(() => {
        const base = ANGLE_PRESETS[angleKey] || ANGLE_PRESETS.angled;
        targetVec.current.set(base[0] * zoomScale, base[1] * zoomScale, base[2] * zoomScale);
        camera.position.copy(targetVec.current);
        camera.lookAt(0, 0, 0);
    }, [angleKey, zoomScale, camera]);

    return null;
}

function SpinningProductModel({ productId, hovered, reducedMotion }) {
    const ref = useRef();
    useFrame((state, delta) => {
        if (!ref.current || reducedMotion) return;
        ref.current.rotation.y += delta * (hovered ? 0.9 : 0.32);
        ref.current.position.y = Math.sin(state.clock.elapsedTime * 1.4) * 0.025;
    });

    return (
        <group ref={ref}>
            <Product3DModel productId={productId} />
        </group>
    );
}

export function ProductCard({ product, index, onExplore, isMobile, reducedMotion }) {
    const [hovered, setHovered] = useState(false);
    const [angleKey, setAngleKey] = useState('angled');
    const [zoomScale, setZoomScale] = useState(1);
    const stageRef = useRef(null);
    const webglReady = isWebGLSupported();

    const adjustZoom = (delta) => {
        setZoomScale((prev) => Math.min(1.3, Math.max(0.7, Number((prev + delta).toFixed(2)))));
    };

    return (
        <article
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className={`group relative flex flex-col overflow-hidden rounded-3xl border border-[#102B46]/12 bg-white shadow-[0_14px_40px_rgba(16,43,70,0.08)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#F07828]/55 hover:shadow-[0_24px_60px_rgba(16,43,70,0.16)] ${
                index === 0 ? 'lg:col-span-2' : ''
            }`}
        >
            {/* Top Interactive 3D Studio Viewport (rendered via shared section WebGL Canvas) */}
            <div className="relative h-64 w-full overflow-hidden bg-gradient-to-b from-[#edf3f9] via-[#f6f9fc] to-[#e4ebf3] sm:h-68">
                {/* Subtle studio grid */}
                <div
                    className="pointer-events-none absolute inset-0 opacity-[0.06]"
                    style={{
                        backgroundImage: 'radial-gradient(#102B46 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                    }}
                />

                {/* Tracked 3D Viewport target */}
                {webglReady ? (
                    <>
                        <div ref={stageRef} className="relative h-full w-full cursor-grab active:cursor-grabbing" />

                        <View track={stageRef}>
                            <PerspectiveCamera makeDefault position={ANGLE_PRESETS.angled} fov={35} near={0.1} far={40} />
                            <ambientLight intensity={0.7} />
                            <hemisphereLight args={['#ffffff', '#8a99a8', 0.85]} />
                            <directionalLight position={[4, 6, 4]} intensity={2.0} color="#fff7eb" castShadow />
                            <directionalLight position={[-4, 3, -3]} intensity={0.85} color="#a9d4f7" />
                            <ProceduralEnvironment preset="studio" intensity={0.95} />

                            <CameraAngleRig angleKey={angleKey} zoomScale={zoomScale} />
                            <SpinningProductModel productId={product.id} hovered={hovered} reducedMotion={reducedMotion} />

                            <ContactShadows
                                frames={1}
                                position={[0, -0.82, 0]}
                                opacity={0.38}
                                scale={6}
                                blur={2.2}
                                far={3}
                                resolution={isMobile ? 128 : 256}
                            />
                            <OrbitControls
                                makeDefault
                                enableZoom={false}
                                enablePan={false}
                                enableDamping
                                dampingFactor={0.08}
                            />
                        </View>
                    </>
                ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#102B46]">
                        <Box className="h-12 w-12 text-[#1769AA]" />
                        <span className="mt-2 font-display text-sm font-bold">{product.name}</span>
                        <span className="mt-1 text-xs text-[#556575]">{product.jointType}</span>
                    </div>
                )}

                {/* Top Left Product Code Badge */}
                <div className="pointer-events-none absolute left-3.5 top-3.5 z-20">
                    <span className="rounded-full bg-[#102B46] px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#E8B64B] shadow-sm">
                        {product.code}
                    </span>
                </div>

                {/* Top Right 360° & Zoom Controls */}
                <div className="absolute right-3.5 top-3.5 z-20 flex items-center gap-1 rounded-full border border-[#102B46]/12 bg-white/90 px-2 py-1 shadow-sm backdrop-blur">
                    <span className="inline-flex items-center gap-1 px-1.5 text-[10px] font-bold uppercase tracking-wider text-[#1769AA]">
                        <RotateCw className="h-3 w-3 text-[#F07828]" />
                        360° 3D
                    </span>
                    <button
                        type="button"
                        onClick={() => adjustZoom(-0.12)}
                        aria-label={`Zoom in ${product.name}`}
                        className="rounded-full p-1 text-[#102B46] transition hover:bg-[#102B46]/10"
                    >
                        <ZoomIn className="h-3.5 w-3.5" />
                    </button>
                    <button
                        type="button"
                        onClick={() => adjustZoom(0.12)}
                        aria-label={`Zoom out ${product.name}`}
                        className="rounded-full p-1 text-[#102B46] transition hover:bg-[#102B46]/10"
                    >
                        <ZoomOut className="h-3.5 w-3.5" />
                    </button>
                </div>

                {/* Bottom Camera Angle Selector */}
                <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 rounded-full bg-[#102B46]/85 p-1 backdrop-blur">
                        {[
                            { key: 'angled', label: 'Angled' },
                            { key: 'front', label: 'Front Bore' },
                            { key: 'side', label: 'Side' },
                        ].map((preset) => (
                            <button
                                key={preset.key}
                                type="button"
                                onClick={() => setAngleKey(preset.key)}
                                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold transition ${
                                    angleKey === preset.key
                                        ? 'bg-[#E8B64B] text-[#102B46]'
                                        : 'text-white/85 hover:text-white'
                                }`}
                            >
                                {preset.label}
                            </button>
                        ))}
                    </div>
                    <span className="hidden rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-[#102B46] shadow-sm sm:inline-block">
                        Drag to rotate
                    </span>
                </div>
            </div>

            {/* Card Content */}
            <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                    <h3 className="font-display text-xl font-extrabold text-[#102B46] transition-colors group-hover:text-[#1769AA]">
                        {product.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4f6070]">{product.shortDesc}</p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                        {product.specs.map((spec) => (
                            <span
                                key={spec}
                                className="rounded-lg bg-[#EEF3F8] px-2.5 py-1 text-[11px] font-semibold text-[#102B46]"
                            >
                                {spec}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#102B46]/10 pt-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1769AA]">
                        Interactive 3D Specs
                    </span>
                    <button
                        type="button"
                        onClick={() => onExplore(product)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#102B46] px-4 py-2 text-xs font-bold text-white transition-all duration-300 hover:bg-[#F07828]"
                    >
                        <span>Inspect 3D</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                </div>
            </div>
        </article>
    );
}
