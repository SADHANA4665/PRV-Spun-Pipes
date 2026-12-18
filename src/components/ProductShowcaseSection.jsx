import React, { useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { View } from '@react-three/drei';
import { Box } from 'lucide-react';
import { PRODUCTS } from '../data/siteData';
import { ProductCard } from './ProductCard';
import { ProductDetails } from './ProductDetails';
import { useInView } from '../hooks/useInView';
import { AssetErrorBoundary } from './AssetErrorBoundary';
import { isWebGLSupported } from '../utils/webglSupport';

export function ProductShowcaseSection({ isMobile, reducedMotion }) {
    const [activeProduct, setActiveProduct] = useState(null);
    const sectionRef = useRef(null);
    const [viewSensorRef, inView] = useInView('400px 0px');
    const webglReady = isWebGLSupported();

    return (
        <section
            id="products"
            ref={(el) => {
                sectionRef.current = el;
                viewSensorRef.current = el;
            }}
            className="relative overflow-x-clip bg-gradient-to-b from-[#F7F9FC] via-white to-[#EEF3F8] py-24 text-[#102B46] sm:py-32"
        >
            {/* Subtle architectural blueprint grid */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.045]"
                style={{
                    backgroundImage:
                        'linear-gradient(#102B46 1px, transparent 1px), linear-gradient(90deg, #102B46 1px, transparent 1px)',
                    backgroundSize: '48px 48px',
                }}
            />

            {/* Single Shared WebGL Canvas rendering all 7 live 3D product cards via @react-three/drei View */}
            {webglReady && inView && (
                <div className="pointer-events-none sticky top-0 z-10 h-screen w-full overflow-hidden -mb-[100vh]">
                    <AssetErrorBoundary>
                        <Canvas
                            shadows
                            eventSource={sectionRef}
                            dpr={isMobile ? [1, 1.25] : [1, 1.65]}
                            gl={{
                                antialias: !isMobile,
                                alpha: true,
                                toneMapping: THREE.ACESFilmicToneMapping,
                                toneMappingExposure: 1.15,
                                outputColorSpace: THREE.SRGBColorSpace,
                            }}
                            style={{ pointerEvents: 'none' }}
                        >
                            <View.Port />
                        </Canvas>
                    </AssetErrorBoundary>
                </div>
            )}

            <div className="relative z-20 mx-auto max-w-7xl px-5 sm:px-8">
                <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#1769AA]/20 bg-[#1769AA]/10 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-[#1769AA]">
                            <Box className="h-3.5 w-3.5 text-[#F07828]" />
                            Interactive 3D Precast Concrete Showcase
                        </span>
                        <h2 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-[#102B46] sm:text-5xl lg:text-6xl">
                            ENGINEERED FOR EVERY INFRASTRUCTURE NEED.
                        </h2>
                    </div>
                    <p className="max-w-md text-sm leading-relaxed text-[#455666] sm:text-base">
                        Drag any 3D concrete model to rotate 360°, switch camera angles (Angled, Front Bore, Side),
                        zoom in on joint profiles, or open the full engineering specification inspector.
                    </p>
                </div>

                {/* 7 Live 3D Product Cards */}
                <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
                    {PRODUCTS.map((product, idx) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            index={idx}
                            onExplore={setActiveProduct}
                            isMobile={isMobile}
                            reducedMotion={reducedMotion}
                        />
                    ))}
                </div>
            </div>

            {/* Full Interactive 3D & Specification Inspector Modal */}
            <ProductDetails product={activeProduct} onClose={() => setActiveProduct(null)} />
        </section>
    );
}
