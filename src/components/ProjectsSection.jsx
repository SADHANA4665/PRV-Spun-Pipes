import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass } from 'lucide-react';
import { INFRASTRUCTURE_SECTORS } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

export function ProjectsSection({ reducedMotion }) {
    const containerRef = useRef(null);
    const trackRef = useRef(null);

    useEffect(() => {
        if (reducedMotion) return;
        const ctx = gsap.context(() => {
            if (trackRef.current && window.innerWidth >= 1024) {
                const scrollDist = Math.max(0, trackRef.current.scrollWidth - window.innerWidth + 96);
                if (scrollDist > 0) {
                    gsap.to(trackRef.current, {
                        x: -scrollDist,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: containerRef.current,
                            start: 'top top',
                            end: () => `+=${Math.min(scrollDist, 2200)}`,
                            scrub: true,
                            pin: true,
                            anticipatePin: 1,
                        },
                    });
                }
            } else {
                gsap.utils.toArray('.sector-card').forEach((card) => {
                    gsap.from(card, {
                        y: 30,
                        opacity: 0,
                        duration: 0.75,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 86%',
                            once: true,
                        },
                    });
                });
            }
        }, containerRef);

        return () => ctx.revert();
    }, [reducedMotion]);

    return (
        <section
            id="infrastructure"
            ref={containerRef}
            className="relative overflow-hidden bg-[#111111] py-20 text-white lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-24"
        >
            <div className="pointer-events-none absolute -top-32 left-1/2 h-[400px] w-[780px] -translate-x-1/2 rounded-full bg-[#E87524]/10 blur-[130px]" />

            <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
                <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-[#E87524]">
                            <Compass className="h-3.5 w-3.5" />
                            Infrastructure Sectors
                        </span>
                        <h2 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl lg:text-6xl">
                            OUR PRODUCTS. POWERING LANDMARK INFRASTRUCTURE.
                        </h2>
                    </div>
                    <p className="max-w-md text-sm leading-relaxed text-[#A6A6A6] sm:text-base">
                        We have worked on flagship projects across various sectors, supporting the development of
                        essential infrastructure and large-scale construction.
                    </p>
                </div>
            </div>

            {/* Horizontal Scroll Gallery on Desktop / Responsive Grid on Tablet & Mobile */}
            <div className="relative z-10 mt-4 px-5 sm:px-8 lg:px-0">
                <div
                    ref={trackRef}
                    className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:flex lg:w-max lg:gap-7 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-12"
                >
                    {INFRASTRUCTURE_SECTORS.map((sector, idx) => (
                        <article
                            key={sector.id}
                            className="sector-card group relative h-[320px] overflow-hidden rounded-3xl border border-white/15 bg-[#202020] shadow-2xl sm:h-[380px] lg:h-[430px] lg:w-[460px] lg:shrink-0"
                        >
                            <img
                                src={sector.image}
                                alt={`${sector.title} — ${sector.subtitle}`}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/45 to-transparent" />

                            <div className="absolute left-6 right-6 top-6 flex items-center justify-between">
                                <span className="rounded-full bg-[#111111]/85 px-3.5 py-1 font-mono text-xs font-bold tracking-widest text-[#E87524] backdrop-blur">
                                    0{idx + 1}
                                </span>
                                <span className="h-2.5 w-2.5 rounded-full bg-[#E87524] transition-transform duration-300 group-hover:scale-150" />
                            </div>

                            <div className="absolute bottom-6 left-6 right-6">
                                <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#E87524]">
                                    {sector.subtitle}
                                </div>
                                <h3 className="mt-1 font-display text-2xl font-extrabold uppercase tracking-tight text-white sm:text-3xl">
                                    {sector.title}
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-[#d4d4d4]">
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
