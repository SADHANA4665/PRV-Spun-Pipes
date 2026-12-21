import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Truck } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

export function LogisticsSection({ reducedMotion }) {
    const sectionRef = useRef(null);
    const pipeBgRef = useRef(null);
    const videoRef = useRef(null);
    const [videoFailed, setVideoFailed] = useState(false);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.play().catch(() => {
                // Silent autoplay fallback
            });
        }
    }, []);

    useEffect(() => {
        if (reducedMotion || !sectionRef.current || !pipeBgRef.current) return;
        const ctx = gsap.context(() => {
            gsap.to(pipeBgRef.current, {
                xPercent: -9,
                ease: 'none',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                },
            });
        }, sectionRef);
        return () => ctx.revert();
    }, [reducedMotion]);

    return (
        <section
            id="logistics"
            ref={sectionRef}
            className="relative overflow-hidden bg-[#F5F5F2] py-24 text-[#111111] sm:py-32"
        >
            {/* Subtle animated RCC concrete pipe silhouettes in background */}
            <div
                ref={pipeBgRef}
                aria-hidden="true"
                className="pointer-events-none absolute -left-16 bottom-12 z-0 flex gap-12 opacity-[0.1]"
            >
                {[0, 1, 2].map((i) => (
                    <div
                        key={i}
                        className="relative h-56 w-56 rounded-full border-[24px] border-[#8b9096] shadow-[inset_0_0_32px_rgba(17,17,17,0.3)] sm:h-64 sm:w-64"
                    >
                        <div className="absolute inset-5 rounded-full border border-[#E87524]/30" />
                    </div>
                ))}
            </div>

            <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                    {/* Editorial Copy (Preserved) */}
                    <div className="lg:col-span-5">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#111111]/12 bg-white px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-[#E87524] shadow-sm">
                            <Truck className="h-3.5 w-3.5" />
                            Logistics &amp; Supply
                        </span>
                        <h2 className="mt-4 font-display text-3xl font-extrabold uppercase leading-[1.02] tracking-tight text-[#111111] sm:text-5xl">
                            FROM OUR FACILITY TO YOUR PROJECT SITE.
                        </h2>
                        <p className="mt-5 text-lg font-medium leading-relaxed text-[#242424]">
                            We also have our own logistics to supply and cater to project requirements wherever and
                            whenever possible.
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-[#525252]">
                            Heavy commercial pipe transport linking our precast yards directly with expressway, NHAI,
                            PWD, port, and industrial estate construction sites across South India.
                        </p>

                        <div className="mt-8 grid grid-cols-2 gap-4">
                            <div className="rounded-2xl border border-[#111111]/10 bg-white p-4 shadow-sm">
                                <div className="font-display text-xl font-extrabold text-[#E87524]">Own Logistics</div>
                                <div className="mt-1 text-xs font-semibold text-[#555555]">
                                    Dedicated flatbed concrete pipe haulage when &amp; where needed
                                </div>
                            </div>
                            <div className="rounded-2xl border border-[#111111]/10 bg-white p-4 shadow-sm">
                                <div className="font-display text-xl font-extrabold text-[#111111]">4 States</div>
                                <div className="mt-1 text-xs font-semibold text-[#555555]">
                                    Tamil Nadu · Andhra Pradesh · Kerala · Karnataka
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right-Side Visual Area: Uploaded Logistics Video Only (Unaltered Colours & Full Proportions) */}
                    <div className="relative overflow-hidden rounded-3xl border border-[#111111]/15 bg-[#16181c] shadow-[0_24px_70px_rgba(17,17,17,0.16)] lg:col-span-7">
                        <div className="relative aspect-video w-full bg-[#16181c]">
                            {!videoFailed ? (
                                <video
                                    ref={videoRef}
                                    src={SITE_CONFIG.logisticsVideoSrc}
                                    poster={SITE_CONFIG.logisticsPosterSrc}
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    preload="metadata"
                                    onError={() => setVideoFailed(true)}
                                    className="h-full w-full object-contain"
                                />
                            ) : (
                                <img
                                    src={SITE_CONFIG.logisticsPosterSrc}
                                    alt="PRV Spun Pipe factory loading and highway logistics supply"
                                    className="h-full w-full object-contain"
                                />
                            )}
                        </div>
                        <div className="glass-dark pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-2xl px-4 py-3 text-white sm:bottom-4 sm:left-4 sm:right-4 sm:px-5">
                            <div>
                                <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#E87524]">
                                    Regional Concrete Pipe Delivery
                                </div>
                                <div className="text-xs text-white/95 sm:text-sm">
                                    Heavy-duty transport carrying strapped RCC concrete drainage pipes
                                </div>
                            </div>
                            <span className="hidden h-2.5 w-2.5 rounded-full bg-[#E87524] sm:inline-block" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
