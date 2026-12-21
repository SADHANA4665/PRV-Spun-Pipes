import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Box, ShieldCheck } from 'lucide-react';
import { MANUFACTURING_STANDARD_CLASSES, PRODUCTS } from '../data/siteData';
import { ProductCard } from './ProductCard';
import { ProductDetails } from './ProductDetails';
import { assetUrl } from '../utils/assetUrl';

gsap.registerPlugin(ScrollTrigger);

export function ProductShowcaseSection({ isMobile, reducedMotion }) {
    const [activeProduct, setActiveProduct] = useState(null);
    const sectionRef = useRef(null);
    const pipeRowTopRef = useRef(null);
    const pipeRowBotRef = useRef(null);

    useEffect(() => {
        if (reducedMotion) return;
        const ctx = gsap.context(() => {
            if (pipeRowTopRef.current) {
                gsap.to(pipeRowTopRef.current, {
                    xPercent: -10,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: true,
                    },
                });
            }
            if (pipeRowBotRef.current) {
                gsap.to(pipeRowBotRef.current, {
                    xPercent: 10,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: true,
                    },
                });
            }

            gsap.from('.product-card-reveal', {
                y: 38,
                scale: 0.96,
                opacity: 0,
                duration: 0.72,
                stagger: 0.09,
                ease: 'power3.out',
                clearProps: 'transform',
                scrollTrigger: {
                    trigger: '.products-grid-wrap',
                    start: 'top 82%',
                    toggleActions: 'play none none reverse',
                },
            });

            gsap.from('.standard-card-reveal', {
                y: 26,
                opacity: 0,
                duration: 0.65,
                stagger: 0.1,
                ease: 'power3.out',
                clearProps: 'transform',
                scrollTrigger: {
                    trigger: '.standards-panel-wrap',
                    start: 'top 85%',
                    toggleActions: 'play none none reverse',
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

            {/* Animated concrete pipe background cross-sections moving slowly behind product cards */}
            <div
                ref={pipeRowTopRef}
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 top-20 z-0 flex gap-14 opacity-[0.12]"
            >
                {[0, 1, 2, 3].map((i) => (
                    <div
                        key={i}
                        className="relative h-64 w-64 rounded-full border-[28px] border-[#8b9096] bg-gradient-to-br from-[#d2d5d9]/60 to-transparent shadow-[inset_0_0_40px_rgba(17,17,17,0.35)] sm:h-80 sm:w-80"
                    >
                        <div className="absolute inset-6 rounded-full border-2 border-[#111111]/15" />
                    </div>
                ))}
            </div>
            <div
                ref={pipeRowBotRef}
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 bottom-28 z-0 flex gap-14 opacity-[0.11]"
            >
                {[0, 1, 2, 3].map((i) => (
                    <div
                        key={i}
                        className="relative h-60 w-60 rounded-full border-[26px] border-[#8b9096] shadow-[inset_0_0_38px_rgba(17,17,17,0.32)] sm:h-72 sm:w-72"
                    >
                        <div className="absolute inset-5 rounded-full border-2 border-[#E87524]/30" />
                    </div>
                ))}
            </div>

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
                        authentic concrete finish with studio photography and interactive 3D inspection.
                    </p>
                </div>

                {/* 7 Interactive Product Cards (Always Visible, Zero Cropping, Photo + 3D View) */}
                <div className="products-grid-wrap grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-12">
                    {PRODUCTS.map((product, idx) => (
                        <div
                            key={product.id}
                            className={`product-card-reveal ${
                                idx < 4 ? 'lg:col-span-6 xl:col-span-6' : 'lg:col-span-4'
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

                {/* NP2, NP3 & NP4 Manufacturing Standards Panel (IS 458:2003) */}
                <div className="standards-panel-wrap mt-16 overflow-hidden rounded-3xl border border-[#111111]/12 bg-[#16181c] p-7 text-white shadow-[0_24px_65px_rgba(17,17,17,0.16)] sm:p-10">
                    <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
                        <div className="max-w-3xl">
                            <span className="inline-flex items-center gap-2 rounded-full border border-[#E87524]/45 bg-[#E87524]/15 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-widest text-[#E87524]">
                                <ShieldCheck className="h-3.5 w-3.5" />
                                {MANUFACTURING_STANDARD_CLASSES.standardCode} Standard Compliance
                            </span>
                            <h3 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-tight text-white sm:text-3xl">
                                {MANUFACTURING_STANDARD_CLASSES.statement}
                            </h3>
                        </div>
                        <div className="inline-flex shrink-0 items-center rounded-2xl border border-[#E87524]/45 bg-[#202020] px-5 py-3 font-mono text-sm font-extrabold tracking-widest text-[#E87524]">
                            {MANUFACTURING_STANDARD_CLASSES.standardCode}
                        </div>
                    </div>

                    <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
                        {MANUFACTURING_STANDARD_CLASSES.classes.map((cls) => (
                            <div
                                key={cls.code}
                                className="standard-card-reveal rounded-2xl border border-white/10 bg-[#202020]/90 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#E87524]/60"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="font-display text-3xl font-extrabold text-[#E87524]">
                                        {cls.code}
                                    </span>
                                    <span className="rounded-full border border-white/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#d4d4d4]">
                                        {MANUFACTURING_STANDARD_CLASSES.standardCode}
                                    </span>
                                </div>
                                <h4 className="mt-3 font-display text-lg font-bold text-white">{cls.title}</h4>
                                <p className="mt-2 text-xs leading-relaxed text-[#b8b8b8] sm:text-sm">
                                    {cls.summary}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Product Details + Interactive 3D Inspection Modal */}
            <ProductDetails product={activeProduct} onClose={() => setActiveProduct(null)} />
        </section>
    );
}
