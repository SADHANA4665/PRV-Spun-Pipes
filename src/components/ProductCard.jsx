import React, { Suspense, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, OrbitControls } from '@react-three/drei';
import { ArrowUpRight, Box, Eye, Image as ImageIcon, RotateCw } from 'lucide-react';
import { Product3DModel } from '../three/components/ProductModels3D';
import { assetUrl } from '../utils/assetUrl';
import { AssetErrorBoundary } from './AssetErrorBoundary';

const ANGLE_PRESETS = {
    angled: [2.2, 0.95, 3.1],
    front: [3.2, 0.25, 0.2],
    side: [0.05, 0.55, 3.55],
};

function CameraAngleRig({ angleKey }) {
    const { camera } = useThree();
    const targetPos = useRef(new THREE.Vector3(...ANGLE_PRESETS.angled));

    useEffect(() => {
        const preset = ANGLE_PRESETS[angleKey] || ANGLE_PRESETS.angled;
        targetPos.current.set(...preset);
        camera.position.set(...preset);
        camera.lookAt(0, 0, 0);
    }, [angleKey, camera]);

    return null;
}

function SpinningProductModel({ productId, hovered, reducedMotion }) {
    const ref = useRef();
    useFrame((state, delta) => {
        if (!ref.current || reducedMotion) return;
        ref.current.rotation.y += delta * (hovered ? 0.85 : 0.28);
        ref.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.025;
    });

    return (
        <group ref={ref}>
            <Product3DModel productId={productId} />
        </group>
    );
}

export function ProductCard({
    product,
    index,
    is3DActive,
    onActivate3D,
    onDeactivate3D,
    onExplore,
    isMobile,
    reducedMotion,
}) {
    const [hovered, setHovered] = useState(false);
    const [imgError, setImgError] = useState(false);
    const [angleKey, setAngleKey] = useState('angled');
    const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

    const handlePointerMove = (e) => {
        if (is3DActive || isMobile || reducedMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({ rx: -ny * 7, ry: nx * 9 });
    };

    const resetTilt = () => {
        setHovered(false);
        setTilt({ rx: 0, ry: 0 });
    };

    return (
        <article
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={resetTilt}
            className={`group relative flex flex-col overflow-hidden rounded-3xl border border-[#102B46]/12 bg-white shadow-[0_14px_40px_rgba(16,43,70,0.08)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#F07828]/55 hover:shadow-[0_24px_60px_rgba(16,43,70,0.16)] ${index === 0 ? 'lg:col-span-2' : ''
                }`}
        >
            {/* Top Product Presentation Frame (Verified Product Photo + Live 3D 360° Mode) */}
            <div
                onPointerMove={handlePointerMove}
                className="relative h-60 w-full overflow-hidden bg-gradient-to-b from-[#faf8f2] via-[#f5f2e9] to-[#ece6d9] sm:h-64"
            >
                {/* Subtle industrial backdrop grid */}
                <div
                    className="pointer-events-none absolute inset-0 opacity-[0.06]"
                    style={{
                        backgroundImage:
                            'radial-gradient(#102B46 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                    }}
                />

                {/* Always-available Verified Product Photo Layer */}
                {!is3DActive && (
                    <div
                        className="relative flex h-full w-full items-center justify-center p-3 transition-transform duration-300 ease-out"
                        style={{
                            transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${hovered && !reducedMotion ? 1.04 : 1
                                })`,
                        }}
                    >
                        {!imgError ? (
                            <img
                                src={product.image}
                                alt={product.name}
                                loading="lazy"
                                onError={() => setImgError(true)}
                                className="h-full w-full rounded-2xl object-contain mix-blend-multiply drop-shadow-[0_12px_20px_rgba(16,43,70,0.16)]"
                            />
                        ) : (
                            /* Fallback if local image fails: instant single-card 3D render */
                            <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl bg-[#eef2f6] text-[#102B46]">
                                <Box className="h-10 w-10 text-[#1769AA]" />
                                <span className="mt-2 text-xs font-bold">{product.name}</span>
                            </div>
                        )}
                    </div>
                )}

                {/* On-Demand Interactive 3D Three.js Studio Viewport (max 1 active WebGL context in section) */}
                {is3DActive && (
                    <div className="relative h-full w-full cursor-grab active:cursor-grabbing">
                        <AssetErrorBoundary>
                        <Canvas
                            shadows
                            dpr={isMobile ? [1, 1.35] : [1, 1.75]}
                            camera={{ position: ANGLE_PRESETS[angleKey], fov: 36, near: 0.1, far: 40 }}
                            gl={{
                                antialias: !isMobile,
                                alpha: true,
                                toneMapping: THREE.ACESFilmicToneMapping,
                            }}
                        >
                            <ambientLight intensity={0.55} />
                            <directionalLight position={[4, 6, 4]} intensity={1.8} color="#fff7eb" castShadow />
                            <directionalLight position={[-4, 3, -3]} intensity={0.7} color="#8fc4f0" />
                            <AssetErrorBoundary>
                                <Suspense fallback={null}>
                                    <Environment files={assetUrl('assets/hdr/studio_light.hdr')} environmentIntensity={0.9} />
                                </Suspense>
                            </AssetErrorBoundary>
                            <CameraAngleRig angleKey={angleKey} />
                            <SpinningProductModel
                                productId={product.id}
                                hovered={hovered}
                                reducedMotion={reducedMotion}
                            />
                            <ContactShadows
                                frames={1}
                                position={[0, -0.82, 0]}
                                opacity={0.42}
                                scale={6}
                                blur={2.2}
                                far={3}
                                resolution={isMobile ? 128 : 256}
                            />
                            <OrbitControls
                                enableZoom={false}
                                enablePan={false}
                                enableDamping
                                dampingFactor={0.08}
                            />
                        </Canvas>
                        </AssetErrorBoundary>
                    </div>
                )}

                {/* Top Left Product Code Badge */}
                <div className="pointer-events-none absolute left-3.5 top-3.5 z-20">
                    <span className="rounded-full bg-[#102B46] px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#E8B64B] shadow-sm">
                        {product.code}
                    </span>
                </div>

                {/* Top Right Photo / 3D 360° Toggle */}
                <div className="absolute right-3.5 top-3.5 z-20 flex items-center gap-1 rounded-full border border-[#102B46]/12 bg-white/90 p-1 shadow-sm backdrop-blur">
                    <button
                        type="button"
                        onClick={() => onDeactivate3D()}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition ${!is3DActive
                                ? 'bg-[#102B46] text-white'
                                : 'text-[#102B46] hover:bg-[#102B46]/10'
                            }`}
                    >
                        <ImageIcon className="h-3 w-3" />
                        <span>Photo</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => onActivate3D(product.id)}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition ${is3DActive
                                ? 'bg-[#F07828] text-white'
                                : 'text-[#102B46] hover:bg-[#F07828]/15'
                            }`}
                    >
                        <RotateCw className="h-3 w-3" />
                        <span>3D 360°</span>
                    </button>
                </div>

                {/* Bottom Angle Presets Bar when 3D Mode is active */}
                {is3DActive ? (
                    <div className="absolute bottom-2.5 left-3.5 right-3.5 z-20 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1 rounded-full bg-[#102B46]/85 p-1 backdrop-blur">
                            {[
                                { key: 'angled', label: 'Angled' },
                                { key: 'front', label: 'Front Bore' },
                                { key: 'side', label: 'Side' },
                            ].map((a) => (
                                <button
                                    key={a.key}
                                    type="button"
                                    onClick={() => setAngleKey(a.key)}
                                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider transition ${angleKey === a.key
                                            ? 'bg-[#F07828] text-white'
                                            : 'text-white/80 hover:text-white'
                                        }`}
                                >
                                    {a.label}
                                </button>
                            ))}
                        </div>
                        <span className="pointer-events-none rounded-full bg-white/85 px-2.5 py-0.5 text-[10px] font-bold text-[#102B46]">
                            Drag to rotate
                        </span>
                    </div>
                ) : (
                    <button
                        type="button"
                        onClick={() => onActivate3D(product.id)}
                        className="absolute bottom-2.5 right-3.5 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#102B46]/85 px-3 py-1 text-[11px] font-semibold text-white shadow backdrop-blur transition hover:bg-[#F07828]"
                    >
                        <Eye className="h-3 w-3 text-[#E8B64B]" />
                        <span>Inspect 3D Angles</span>
                    </button>
                )}
            </div>

            {/* Product Details & Explore CTA */}
            <div className="flex flex-1 flex-col justify-between border-t border-[#102B46]/8 bg-white p-6">
                <div>
                    <div className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1769AA]">
                        {product.jointType}
                    </div>
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#102B46] sm:text-2xl">
                        {product.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3a4a5a]">{product.shortDesc}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#102B46]/10 pt-4">
                    <span className="text-xs font-semibold text-[#5c6c7c]">PRV Precast Concrete</span>
                    <button
                        type="button"
                        onClick={() => onExplore(product)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#102B46] px-4 py-2 text-xs font-bold text-white transition-all duration-300 hover:bg-[#F07828] hover:shadow-lg"
                    >
                        <span>Explore Product</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                </div>
            </div>
        </article>
    );
}
