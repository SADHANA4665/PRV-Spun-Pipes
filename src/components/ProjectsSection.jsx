import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass } from 'lucide-react';
import { INFRASTRUCTURE_SECTORS } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

export function ProjectsSection({ reducedMotion }) {
    const containerRef = useRef(null);

    useEffect(() => {
        if (reducedMotion) return;
        const ctx = gsap.context(() => {
            gsap.utils.toArray('.sector-card').forEach((card) => {
                gsap.from(card, {
                    y: 36,
                    opacity: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 86%',
                        once: true,
                    },
                });
            });
        }, containerRef);

        return () => ctx.revert();
    }, [reducedMotion]);

    return (
        <section
            id="infrastructure"
            ref={containerRef}
            className="relative overflow-hidden bg-gradient-to-b from-[#F4F7FB] via-[#EBF2F9] to-[#F7F9FC] py-24 text-[#102B46] sm:py-32"
        >
            {/* Subtle atmospheric glow */}
            <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#1769AA]/12 blur-[120px]" />

            <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
                <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#1769AA]/20 bg-[#1769AA]/10 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-[#1769AA]">
                            <Compass className="h-3.5 w-3.5 text-[#F07828]" />
                            Infrastructure Applications
                        </span>
                        <h2 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-[#102B46] sm:text-5xl lg:text-6xl">
                            POWERING THE INFRASTRUCTURE THAT MOVES INDIA.
                        </h2>
                    </div>
                    <p className="max-w-md text-sm leading-relaxed text-[#455666] sm:text-base">
                        Supplied across civil works, NHAI corridors, PWD infrastructure, industrial parks, and urban developments
                        across South India.
                    </p>
                </div>

                {/* 8 International Editorial Image Blocks */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {INFRASTRUCTURE_SECTORS.map((sector, idx) => (
                        <article
                            key={sector.id}
                            className="sector-card group relative h-[320px] overflow-hidden rounded-3xl border border-[#102B46]/12 bg-[#173a5e] shadow-[0_18px_50px_rgba(16,43,70,0.14)] sm:h-[380px]"
                        >
                            <img
                                src={sector.image}
                                alt={`${sector.title} — ${sector.subtitle}`}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                            {/* Editorial Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#081726] via-[#102B46]/50 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-95" />

                            {/* Top Index & Accent */}
                            <div className="absolute left-6 right-6 top-6 flex items-center justify-between">
                                <span className="rounded-full bg-[#102B46]/80 px-3 py-1 font-mono text-xs font-bold tracking-widest text-[#E8B64B] backdrop-blur">
                                    SECTOR 0{idx + 1}
                                </span>
                                <span className="h-2.5 w-2.5 rounded-full bg-[#F07828] transition-transform duration-300 group-hover:scale-150" />
                            </div>

                            {/* Bottom Layered Typography */}
                            <div className="absolute bottom-6 left-6 right-6">
                                <div className="text-xs font-bold uppercase tracking-wider text-[#F07828]">
                                    {sector.subtitle}
                                </div>
                                <h3 className="mt-1 font-display text-2xl font-extrabold uppercase tracking-tight text-white sm:text-3xl">
                                    {sector.title}
                                </h3>
                                <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#AEB8C2]">
                                    {sector.description}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
