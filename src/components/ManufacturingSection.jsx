import React, { useState } from 'react';
import { MANUFACTURING_STEPS, SITE_CONFIG } from '../data/siteData';
import { ManufacturingScene3D } from '../three/ManufacturingScene3D';
import { useInView } from '../hooks/useInView';
import { isWebGLSupported } from '../utils/webglSupport';
import { assetUrl } from '../utils/assetUrl';
import { Cog } from 'lucide-react';

export function ManufacturingSection({ isMobile, reducedMotion }) {
    const [activeStep, setActiveStep] = useState(0);
    const [sectionRef, inView] = useInView('250px 0px');
    const webglReady = isWebGLSupported();

    return (
        <section
            id="manufacturing"
            ref={sectionRef}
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
                        Select each manufacturing stage to inspect our centrifugal RCC pipe structure, internal steel
                        reinforcement cage, and Bureau Veritas quality-backed process.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
                    {/* Left Visual Stage: Real Factory Photograph Backdrop + Interactive PBR 3D Concrete Pipe & Steel Cage */}
                    <div className="relative h-[400px] overflow-hidden rounded-3xl border border-white/15 bg-[#16181c] shadow-2xl sm:h-[490px] lg:col-span-7 lg:h-auto lg:min-h-[560px]">
                        {/* Subtle real concrete surface texture & factory photo backdrop */}
                        <img
                            src={assetUrl('assets/images/factory-yard.jpg')}
                            alt="PRV Spun Pipe factory yard"
                            loading="lazy"
                            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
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
                                    src={assetUrl('assets/images/factory-yard.jpg')}
                                    alt="PRV Spun Pipe manufacturing process"
                                    className="h-full w-full object-cover"
                                />
                            )}
                        </div>

                        <div className="glass-dark pointer-events-none absolute bottom-4 left-4 right-4 z-20 rounded-2xl p-4 sm:bottom-6 sm:left-6 sm:right-6">
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#E87524]">
                                        Stage {MANUFACTURING_STEPS[activeStep].step} of 07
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

                    {/* 7-Step Manufacturing Selector List */}
                    <div className="flex flex-col justify-between gap-2.5 lg:col-span-5">
                        {MANUFACTURING_STEPS.map((item, idx) => {
                            const isActive = idx === activeStep;
                            return (
                                <button
                                    key={item.step}
                                    type="button"
                                    onClick={() => setActiveStep(idx)}
                                    className={`group flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300 ${
                                        isActive
                                            ? 'border-[#E87524] bg-[#E87524]/15 shadow-lg'
                                            : 'border-white/10 bg-[#111111]/60 hover:border-white/25 hover:bg-[#111111]/85'
                                    }`}
                                >
                                    <span
                                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold transition-colors ${
                                            isActive
                                                ? 'bg-[#E87524] text-white'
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
