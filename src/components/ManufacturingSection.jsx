import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Cog } from 'lucide-react';
import { MANUFACTURING_STEPS, SITE_CONFIG } from '../data/siteData';
import { ManufacturingScene3D } from '../three/ManufacturingScene3D';
import { useInView } from '../hooks/useInView';
import { isWebGLSupported } from '../utils/webglSupport';
import { assetUrl } from '../utils/assetUrl';

gsap.registerPlugin(ScrollTrigger);

const STEP_IMAGES = [
    assetUrl('assets/images/factory-yard.jpg'),
    assetUrl('assets/images/infra-sidco.jpg'),
    assetUrl('assets/images/infra-sipcot.jpg'),
    assetUrl('assets/images/factory-yard.jpg'),
    assetUrl('assets/images/infra-highway.jpg'),
    assetUrl('assets/images/infra-expressway.jpg'),
    assetUrl('assets/images/infra-logistics.jpg'),
];

export function ManufacturingSection({ isMobile, reducedMotion }) {
    const [activeStep, setActiveStep] = useState(0);
    const [inViewRef, inView] = useInView('250px 0px');
    const sectionRef = useRef(null);
    const pipeBgRef = useRef(null);
    const lastStepRef = useRef(0);
    const webglReady = isWebGLSupported();

    useEffect(() => {
        if (reducedMotion || !sectionRef.current) return;

        const ctx = gsap.context(() => {
            // Automatic scroll-driven step activation (01 -> 07, bidirectional forward & reverse)
            ScrollTrigger.create({
                trigger: sectionRef.current,
                start: 'top 38%',
                end: 'bottom 76%',
                scrub: true,
                onUpdate: (self) => {
                    const nextIdx = Math.min(
                        MANUFACTURING_STEPS.length - 1,
                        Math.max(0, Math.floor(self.progress * MANUFACTURING_STEPS.length))
                    );
                    if (nextIdx !== lastStepRef.current) {
                        lastStepRef.current = nextIdx;
                        setActiveStep(nextIdx);
                    }
                },
            });

            // Subtle scroll parallax on background RCC pipe silhouettes
            if (pipeBgRef.current) {
                gsap.to(pipeBgRef.current, {
                    xPercent: -8,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: true,
                    },
                });
            }
        }, sectionRef);

        return () => ctx.revert();
    }, [reducedMotion]);

    const handleManualSelect = (idx) => {
        lastStepRef.current = idx;
        setActiveStep(idx);
    };

    const currentBackdrop = STEP_IMAGES[activeStep] || SITE_CONFIG.heroPosterSrc;

    return (
        <section
            id="manufacturing"
            ref={(el) => {
                sectionRef.current = el;
                inViewRef.current = el;
            }}
            className="relative overflow-hidden bg-[#202020] py-24 text-white sm:py-32"
        >
            {/* Subtle animated industrial video background for authentic plant atmosphere */}
            <video
                src={SITE_CONFIG.heroVideoSrc}
                poster={SITE_CONFIG.heroPosterSrc}
                autoPlay
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#111111]/92 via-[#202020]/85 to-[#111111]/95" />

            {/* Cinematic scroll-parallax RCC concrete pipe background silhouettes */}
            <div
                ref={pipeBgRef}
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 top-16 flex gap-10 opacity-[0.14]"
            >
                {[0, 1, 2].map((i) => (
                    <div
                        key={i}
                        className="relative h-64 w-64 rounded-full border-[28px] border-[#A6A6A6]/65 shadow-[inset_0_0_45px_rgba(0,0,0,0.85),0_0_55px_rgba(232,117,36,0.18)] sm:h-80 sm:w-80"
                    >
                        <div className="absolute inset-6 rounded-full border border-white/15" />
                    </div>
                ))}
            </div>

            <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
                <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#E87524]/40 bg-[#E87524]/15 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-[#E87524]">
                            <Cog className="h-3.5 w-3.5" />
                            Manufacturing &amp; Quality Process
                        </span>
                        <h2 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl lg:text-6xl">
                            PRECISION IN EVERY PIPE. QUALITY IN EVERY PROCESS.
                        </h2>
                    </div>
                    <p className="max-w-md text-sm leading-relaxed text-[#d0d0d0] sm:text-base">
                        Scroll to step automatically through our seven centrifugal RCC manufacturing stages and
                        inspect every synced 3D process cross-section.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                    {/* Left Sticky Visual Stage: Step-Matched Backdrop + Synced 3D Engineering Stage */}
                    <div className="relative h-[400px] overflow-hidden rounded-3xl border border-white/15 bg-[#16181c] shadow-2xl sm:h-[490px] lg:sticky lg:top-24 lg:col-span-7 lg:h-[580px]">
                        {/* Dynamic step-matched real facility backdrop */}
                        <img
                            key={activeStep}
                            src={currentBackdrop}
                            alt={`PRV Spun Pipe — ${MANUFACTURING_STEPS[activeStep].title}`}
                            loading="lazy"
                            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40 transition-opacity duration-500"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/45 to-[#111111]/70" />

                        <div className="relative z-10 h-full w-full">
                            {webglReady ? (
                                <ManufacturingScene3D
                                    activeStep={activeStep}
                                    isMobile={isMobile}
                                    reducedMotion={reducedMotion}
                                    inView={inView}
                                />
                            ) : (
                                <img
                                    src={currentBackdrop}
                                    alt={MANUFACTURING_STEPS[activeStep].title}
                                    className="h-full w-full object-cover transition-opacity duration-500"
                                />
                            )}
                        </div>

                        <div className="glass-dark pointer-events-none absolute bottom-4 left-4 right-4 z-20 rounded-2xl p-4 sm:bottom-6 sm:left-6 sm:right-6">
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#E87524]">
                                        Stage {MANUFACTURING_STEPS[activeStep].step} of 07 · Auto Scroll Synced
                                    </div>
                                    <div className="mt-0.5 font-display text-lg font-bold text-white sm:text-xl">
                                        {MANUFACTURING_STEPS[activeStep].title}
                                    </div>
                                </div>
                                <div className="hidden rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] font-medium text-[#A6A6A6] sm:block">
                                    Drag 3D Cross-Section
                                </div>
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#d4d4d4] sm:text-sm">
                                {MANUFACTURING_STEPS[activeStep].detail}
                            </p>
                        </div>
                    </div>

                    {/* 7-Step Auto-Scrolling Manufacturing Selector List */}
                    <div className="flex flex-col justify-between gap-4 lg:col-span-5 lg:gap-5">
                        {MANUFACTURING_STEPS.map((item, idx) => {
                            const isActive = idx === activeStep;
                            return (
                                <button
                                    key={item.step}
                                    type="button"
                                    onClick={() => handleManualSelect(idx)}
                                    className={`group flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-300 ${
                                        isActive
                                            ? 'scale-[1.015] border-[#E87524] bg-[#E87524]/18 shadow-[0_12px_36px_rgba(232,117,36,0.2)]'
                                            : 'border-white/10 bg-[#111111]/65 opacity-80 hover:border-white/25 hover:bg-[#111111]/85 hover:opacity-100'
                                    }`}
                                >
                                    <span
                                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold transition-colors ${
                                            isActive
                                                ? 'bg-[#E87524] text-white shadow'
                                                : 'bg-white/10 text-[#A6A6A6] group-hover:bg-[#E87524]/80 group-hover:text-white'
                                        }`}
                                    >
                                        {item.step}
                                    </span>
                                    <div>
                                        <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                                        <p className="mt-1 text-xs leading-relaxed text-[#c2c2c2]">{item.detail}</p>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
