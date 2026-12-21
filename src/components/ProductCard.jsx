import React, { useState } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import { ArrowRight, Box, Sparkles } from 'lucide-react';
import { Product3DModel } from '../three/components/ProductModels3D';
import { ProceduralEnvironment } from '../three/components/ProceduralEnvironment';
import { AssetErrorBoundary } from './AssetErrorBoundary';
import { isWebGLSupported } from '../utils/webglSupport';

export function ProductCard({ product, onExplore, isMobile, reducedMotion }) {
    const [hovered, setHovered] = useState(false);
    const [imgError, setImgError] = useState(false);
    const [live3DActive, setLive3DActive] = useState(false);
    const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
    const webglReady = isWebGLSupported();

    const handlePointerMove = (e) => {
        if (isMobile || reducedMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        setTilt({
            rx: -(py - 0.5) * 8,
            ry: (px - 0.5) * 10,
            gx: Math.round(px * 100),
            gy: Math.round(py * 100),
        });
    };

    const resetTilt = () => {
        setHovered(false);
        setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
    };

    const showInteractiveCanvas = webglReady && !isMobile && (hovered || live3DActive);

    return (
        <article
            onMouseEnter={() => setHovered(true)}
            onMouseMove={handlePointerMove}
            onMouseLeave={resetTilt}
            style={{
                transform:
                    isMobile || reducedMotion
                        ? undefined
                        : `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${hovered ? '-8px' : '0px'})`,
            }}
            className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#111111]/12 bg-white shadow-[0_16px_45px_rgba(17,17,17,0.09)] transition-all duration-300 ease-out hover:border-[#E87524] hover:shadow-[0_28px_72px_rgba(232,117,36,0.28)]"
        >
            {/* Subtle glowing amber border halo + drifting edge atmospheric smoke on hover (never obscures center) */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-px z-30 rounded-3xl opacity-0 ring-2 ring-[#E87524]/75 transition-opacity duration-300 group-hover:opacity-100"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -left-10 z-10 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(232,117,36,0.22)_0%,rgba(245,158,11,0.08)_45%,transparent_72%)] opacity-0 blur-2xl transition-all duration-700 group-hover:translate-x-4 group-hover:opacity-100"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 z-10 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.22)_0%,rgba(232,117,36,0.08)_45%,transparent_72%)] opacity-0 blur-2xl transition-all duration-700 group-hover:-translate-x-4 group-hover:opacity-100"
            />

            {/* Dynamic pointer-tracked warm industrial spotlight */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                    background: `radial-gradient(420px circle at ${tilt.gx}% ${tilt.gy}%, rgba(232, 117, 36, 0.12), transparent 65%)`,
                }}
            />

            {/* Dual Product Showcase Stage: Uncropped Studio Product Photo + Separate 3D View */}
            <div className="relative grid grid-cols-12 gap-px bg-[#111111]/10">
                {/* 1. Primary Uncropped Studio Product Photograph (object-fit: contain) */}
                <div className="relative col-span-8 flex h-56 items-center justify-center overflow-hidden bg-[#f6f4ef] p-3.5 sm:h-64 sm:p-4">
                    <span className="absolute left-3 top-3 z-20 rounded-full bg-[#111111] px-2.5 py-1 font-mono text-[10px] font-bold tracking-widest text-[#E87524]">
                        {product.code}
                    </span>
                    <span className="absolute bottom-2.5 left-3 z-20 rounded-md bg-white/90 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#111111]/80 shadow-sm">
                        Studio Photo
                    </span>

                    {!imgError ? (
                        <img
                            src={product.image}
                            alt={product.name}
                            loading="lazy"
                            onError={() => setImgError(true)}
                            className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                        />
                    ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl bg-[#ecebe4] text-[#111111]">
                            <Box className="h-10 w-10 text-[#E87524]" />
                            <span className="mt-2 font-display text-sm font-bold">{product.name}</span>
                        </div>
                    )}
                </div>

                {/* 2. Separate 3D Product Render / Interactive 3D Angle Companion View */}
                <div className="relative col-span-4 flex h-56 flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#23262b] to-[#14161a] p-2 text-white sm:h-64">
                    <span className="absolute right-2.5 top-3 z-20 inline-flex items-center gap-1 rounded-full border border-[#E87524]/45 bg-[#111111]/85 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#E87524]">
                        <Box className="h-2.5 w-2.5" />
                        3D
                    </span>

                    {product.render3d ? (
                        <img
                            src={product.render3d}
                            alt={`${product.name} 3D render`}
                            loading="lazy"
                            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : showInteractiveCanvas ? (
                        <div className="h-full w-full">
                            <AssetErrorBoundary>
                                <Canvas
                                    shadows
                                    dpr={[1, 1.4]}
                                    camera={{ position: [2.2, 0.95, 2.9], fov: 40 }}
                                    gl={{
                                        antialias: true,
                                        alpha: true,
                                        toneMapping: THREE.ACESFilmicToneMapping,
                                        toneMappingExposure: 1.15,
                                        outputColorSpace: THREE.SRGBColorSpace,
                                    }}
                                >
                                    <ambientLight intensity={0.8} />
                                    <hemisphereLight args={['#eef6ff', '#5d6b78', 0.9]} />
                                    <directionalLight position={[4, 5, 4]} intensity={2.0} color="#fff7eb" />
                                    <ProceduralEnvironment preset="studio" intensity={0.95} />
                                    <Product3DModel productId={product.id} />
                                    <ContactShadows frames={1} position={[0, -0.82, 0]} opacity={0.4} scale={5} blur={2} />
                                    <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.8} />
                                </Canvas>
                            </AssetErrorBoundary>
                        </div>
                    ) : (
                        <button
                            type="button"
                            onClick={() => (webglReady ? setLive3DActive(true) : onExplore(product))}
                            className="flex h-full w-full flex-col items-center justify-center gap-2 p-2 text-center transition hover:bg-white/[0.04]"
                            aria-label={`Inspect ${product.name} in 3D`}
                        >
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E87524]/45 bg-[#E87524]/15 text-[#E87524] shadow-inner transition-transform duration-300 group-hover:scale-110">
                                <Box className="h-6 w-6" />
                            </div>
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-white/90">
                                Interactive 3D
                            </span>
                            <span className="text-[10px] leading-tight text-[#A6A6A6]">
                                Hover or tap to rotate model
                            </span>
                        </button>
                    )}

                    <span className="pointer-events-none absolute bottom-2.5 right-2.5 z-20 rounded bg-[#111111]/85 px-1.5 py-0.5 font-mono text-[8px] font-bold uppercase tracking-wider text-white/80">
                        3D Model
                    </span>
                </div>
            </div>

            {/* Card Copy & CTA */}
            <div className="relative z-20 flex flex-1 flex-col justify-between p-6">
                <div>
                    <h3 className="font-display text-xl font-extrabold text-[#111111] transition-colors group-hover:text-[#E87524]">
                        {product.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4b4b4b]">{product.shortDesc}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#111111]/10 pt-4">
                    <button
                        type="button"
                        onClick={() => onExplore(product)}
                        className="inline-flex items-center gap-2 text-sm font-extrabold text-[#E87524] transition-all duration-300 hover:gap-3"
                    >
                        <span>Explore Product</span>
                        <ArrowRight className="h-4 w-4" />
                    </button>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#808080]">
                        <Sparkles className="h-3 w-3 text-[#E87524]" />
                        Photo + 3D
                    </span>
                </div>
            </div>
        </article>
    );
}
