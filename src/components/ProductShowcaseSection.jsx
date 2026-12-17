import React, { useState } from 'react';
import { Box } from 'lucide-react';
import { PRODUCTS } from '../data/siteData';
import { ProductCard } from './ProductCard';
import { ProductDetails } from './ProductDetails';

export function ProductShowcaseSection({ isMobile, reducedMotion }) {
    const [activeProduct, setActiveProduct] = useState(null);
    // Default first card in interactive 3D mode (or switchable on any of the 7 cards, 1 WebGL context max)
    const [active3DCardId, setActive3DCardId] = useState(null);

    return (
        <section
            id="products"
            className="relative overflow-hidden bg-[#F7F8FA] py-24 text-[#102B46] sm:py-32"
        >
            {/* Subtle architectural grid background */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.04]"
                style={{
                    backgroundImage:
                        'linear-gradient(#102B46 1px, transparent 1px), linear-gradient(90deg, #102B46 1px, transparent 1px)',
                    backgroundSize: '48px 48px',
                }}
            />

            <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
                <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center gap-2 rounded-full bg-[#1769AA]/10 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-[#1769AA]">
                            <Box className="h-3.5 w-3.5 text-[#F07828]" />
                            Precast Concrete Product Range
                        </span>
                        <h2 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-[#102B46] sm:text-5xl lg:text-6xl">
                            ENGINEERED FOR EVERY INFRASTRUCTURE NEED.
                        </h2>
                    </div>
                    <p className="max-w-md text-sm leading-relaxed text-[#455666] sm:text-base">
                        Every PRV precast concrete product displays its verified product photograph alongside
                        interactive 360° 3D angle controls (Angled, Front Bore, and Side Profile).
                    </p>
                </div>

                {/* 7 Individual Product Cards (Never Blank + Interactive 3D Angle Viewer) */}
                <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
                    {PRODUCTS.map((product, idx) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            index={idx}
                            is3DActive={active3DCardId === product.id}
                            onActivate3D={(id) => setActive3DCardId(id)}
                            onDeactivate3D={() => setActive3DCardId(null)}
                            onExplore={setActiveProduct}
                            isMobile={isMobile}
                            reducedMotion={reducedMotion}
                        />
                    ))}
                </div>
            </div>

            {/* Full Product 3D & Specification Inspector Modal */}
            <ProductDetails product={activeProduct} onClose={() => setActiveProduct(null)} />
        </section>
    );
}
