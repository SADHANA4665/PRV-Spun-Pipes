import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Box } from 'lucide-react';
import { PRODUCTS } from '../data/siteData';
import { ProductCard } from './ProductCard';
import { ProductDetails } from './ProductDetails';
import { assetUrl } from '../utils/assetUrl';

gsap.registerPlugin(ScrollTrigger);

export function ProductShowcaseSection({ isMobile, reducedMotion }) {
    const [activeProduct, setActiveProduct] = useState(null);
    const sectionRef = useRef(null);

    useEffect(() => {
        if (reducedMotion) return;
        const ctx = gsap.context(() => {
            gsap.from('.product-card-reveal', {
                y: 34,
                opacity: 0,
                duration: 0.75,
                stagger: 0.08,
                ease: 'power3.out',
                clearProps: 'transform',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 76%',
                    once: true,
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, [reducedMotion]);

    return (
        <section
            id="products"
            ref={sectionRef}
            className="relative overflow-hidden bg-[#F5F5F2] py-24 text-[#111111] sm:py-32"
        >
            {/* Subtle brushed concrete ambient texture */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.07]"
                style={{
                    backgroundImage: `url(${assetUrl('assets/textures/concrete_diff.jpg')})`,
                    backgroundSize: '480px 480px',
                }}
            />

            <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
                <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#111111]/12 bg-white px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-[#E87524] shadow-sm">
                            <Box className="h-3.5 w-3.5" />
                            PRV Precast Concrete Range
                        </span>
                        <h2 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-[#111111] sm:text-5xl lg:text-6xl">
                            ENGINEERED FOR EVERY INFRASTRUCTURE NEED.
                        </h2>
                    </div>
                    <p className="max-w-md text-sm leading-relaxed text-[#444444] sm:text-base">
                        Explore our seven RCC spun pipe and precast infrastructure categories presented in their
                        authentic concrete finish with interactive perspective inspection.
                    </p>
                </div>

                {/* 7 Interactive Product Cards (Always Visible, Zero Cropping, Full Product View) */}
                <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-12">
                    {PRODUCTS.map((product, idx) => (
                        <div
                            key={product.id}
                            className={`product-card-reveal ${
                                idx < 4 ? 'lg:col-span-3' : 'lg:col-span-4'
                            }`}
                        >
                            <ProductCard
                                product={product}
                                onExplore={setActiveProduct}
                                isMobile={isMobile}
                                reducedMotion={reducedMotion}
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Product Details + Interactive 3D Inspection Modal */}
            <ProductDetails product={activeProduct} onClose={() => setActiveProduct(null)} />
        </section>
    );
}
