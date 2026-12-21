import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronDown, Play } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

export function CinematicHero({ reducedMotion, onVideoReady }) {
    const sectionRef = useRef(null);
    const videoWrapRef = useRef(null);
    const videoRef = useRef(null);
    const copyRef = useRef(null);
    const [videoFailed, setVideoFailed] = useState(false);

    useEffect(() => {
        const video = videoRef.current;
        if (video) {
            video.defaultPlaybackRate = 0.72;
            video.playbackRate = 0.72;
            video.play().catch(() => {
                // Autoplay handled silently if browser requires interaction
            });
        }

        const ctx = gsap.context(() => {
            if (!reducedMotion && copyRef.current) {
                gsap.from(copyRef.current.querySelectorAll('.hero-stagger'), {
                    y: 34,
                    opacity: 0,
                    duration: 0.9,
                    stagger: 0.11,
                    ease: 'power3.out',
                    clearProps: 'transform',
                });
            }

            if (!reducedMotion && videoWrapRef.current && sectionRef.current) {
                gsap.to(videoWrapRef.current, {
                    scale: 1.07,
                    yPercent: 6,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top top',
                        end: 'bottom top',
                        scrub: true,
                    },
                });
            }
        }, sectionRef);

        return () => ctx.revert();
    }, [reducedMotion]);

    return (
        <section
            id="hero"
            ref={sectionRef}
            className="relative flex min-h-screen w-full items-end overflow-hidden bg-[#111111] pb-12 pt-28 sm:pb-16 sm:pt-32"
        >
            {/* Primary Full-Screen Uploaded Industrial Video (True Unaltered Concrete Colour & Texture) */}
            <div ref={videoWrapRef} className="absolute inset-0 will-change-transform">
                {!videoFailed ? (
                    <video
                        ref={videoRef}
                        src={SITE_CONFIG.heroVideoSrc}
                        poster={SITE_CONFIG.heroPosterSrc}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        onLoadedMetadata={(e) => {
                            e.currentTarget.defaultPlaybackRate = 0.72;
                            e.currentTarget.playbackRate = 0.72;
                        }}
                        onLoadedData={(e) => {
                            e.currentTarget.playbackRate = 0.72;
                            onVideoReady?.();
                        }}
                        onCanPlay={(e) => {
                            e.currentTarget.playbackRate = 0.72;
                            onVideoReady?.();
                        }}
                        onPlay={(e) => {
                            e.currentTarget.playbackRate = 0.72;
                        }}
                        onError={() => {
                            setVideoFailed(true);
                            onVideoReady?.();
                        }}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <img
                        src={SITE_CONFIG.heroPosterSrc}
                        alt="PRV Spun Pipe industrial manufacturing yard"
                        className="h-full w-full object-cover"
                    />
                )}
            </div>

            {/* Subtle Edge Scrim Only Where Needed for Typography Readability (Never Darkens Center Concrete) */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#111111]/82 via-[#111111]/35 to-transparent lg:w-[68%]" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#111111]/88 via-[#111111]/35 to-transparent" />

            {/* Editorial Foreground */}
            <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
                <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
                    <div ref={copyRef} className="max-w-3xl lg:col-span-8">
                        <div className="hero-stagger inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#111111]/65 px-4 py-1.5 backdrop-blur-md">
                            <span className="h-2 w-2 rounded-full bg-[#E87524]" />
                            <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#E87524]">
                                PRV SPUN PIPE
                            </span>
                            <span className="hidden text-xs font-medium text-[#A6A6A6] sm:inline">
                                · South India Infrastructure Partner
                            </span>
                        </div>

                        <h1 className="hero-stagger mt-5 font-display text-4xl font-extrabold uppercase leading-[0.96] tracking-tight text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)] sm:text-6xl lg:text-7xl">
                            ENGINEERED FOR STRENGTH.
                        </h1>

                        <p className="hero-stagger mt-4 text-lg font-semibold leading-snug text-white/95 drop-shadow sm:text-2xl">
                            Building the foundations of tomorrow&apos;s infrastructure.
                        </p>

                        <p className="hero-stagger mt-3 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#E87524] sm:text-sm">
                            QUALITY CONCRETE SOLUTIONS. BUILT FOR GENERATIONS.
                        </p>

                        <div className="hero-stagger mt-7 flex flex-wrap items-center gap-4">
                            <a
                                href="#products"
                                data-magnetic="true"
                                className="inline-flex items-center gap-2.5 rounded-full bg-[#E87524] px-7 py-3.5 text-sm font-extrabold uppercase tracking-wider text-white shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f08336]"
                            >
                                <span>EXPLORE OUR PRODUCTS</span>
                                <ArrowRight className="h-4 w-4" />
                            </a>
                            <a
                                href="#contact"
                                data-magnetic="true"
                                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-[#111111]/60 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white backdrop-blur-md transition-all duration-300 hover:border-[#E87524] hover:bg-[#202020]"
                            >
                                <span>GET IN TOUCH</span>
                            </a>
                        </div>
                    </div>

                    {/* Right Documentary Continuation Prompt */}
                    <div className="lg:col-span-4 lg:flex lg:flex-col lg:items-end">
                        <a
                            href="#underground"
                            className="glass-dark group inline-flex items-center gap-3.5 rounded-2xl px-5 py-4 text-left transition-all duration-300 hover:border-[#E87524]/70"
                        >
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E87524] text-white shadow">
                                <Play className="h-4 w-4 fill-current" />
                            </div>
                            <div>
                                <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#E87524]">
                                    Scroll Documentary
                                </div>
                                <div className="mt-0.5 text-xs font-semibold text-white/95 sm:text-sm">
                                    Highway → Underground RCC Pipe → Surface
                                </div>
                            </div>
                            <ChevronDown className="h-4 w-4 text-[#A6A6A6] transition-transform group-hover:translate-y-0.5 group-hover:text-[#E87524]" />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
