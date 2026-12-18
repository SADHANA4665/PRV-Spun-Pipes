import React, { useState } from 'react';
import { MANUFACTURING_STEPS } from '../data/siteData';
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
            className="relative overflow-hidden bg-gradient-to-b from-[#173a5e] via-[#133252] to-[#102B46] py-24 text-white sm:py-32"
        >
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#F07828]/40 bg-[#F07828]/10 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-[#E8B64B]">
                            <Cog className="h-3.5 w-3.5 text-[#F07828]" />
                            7-Stage Centrifugal RCC Process
                        </span>
                        <h2 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl lg:text-6xl">
                            PRECISION IN EVERY PIPE. QUALITY IN EVERY PROCESS.
                        </h2>
                    </div>
                    <p className="max-w-md text-sm leading-relaxed text-[#AEB8C2] sm:text-base">
                        Select any stage below to move the 3D factory camera across raw batching, steel cage fabrication,
                        centrifugal spinning, controlled curing, demoulding, and PPE-led inspection.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
                    {/* Interactive 3D Manufacturing Line Viewport */}
                    <div className="relative h-[380px] overflow-hidden rounded-3xl border border-white/15 bg-[#26384b] shadow-2xl sm:h-[480px] lg:col-span-7 lg:h-auto lg:min-h-[540px]">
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
                        <div className="glass-charcoal pointer-events-none absolute bottom-4 left-4 right-4 rounded-2xl p-4 sm:bottom-6 sm:left-6 sm:right-6">
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#F07828]">
                                        Stage {MANUFACTURING_STEPS[activeStep].step} of 07
                                    </div>
                                    <div className="mt-0.5 font-display text-lg font-bold text-white sm:text-xl">
                                        {MANUFACTURING_STEPS[activeStep].title}
                                    </div>
                                </div>
                                <div className="hidden rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-[#AEB8C2] sm:block">
                                    Live 3D Plant Line
                                </div>
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-[#AEB8C2] sm:text-sm">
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
                                    className={`group flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300 ${isActive
                                            ? 'border-[#F07828] bg-gradient-to-r from-[#1769AA]/35 to-[#F07828]/20 shadow-lg'
                                            : 'border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.07]'
                                        }`}
                                >
                                    <span
                                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold transition-colors ${isActive
                                                ? 'bg-[#F07828] text-white'
                                                : 'bg-white/10 text-[#AEB8C2] group-hover:bg-[#1769AA] group-hover:text-white'
                                            }`}
                                    >
                                        {item.step}
                                    </span>
                                    <div>
                                        <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                                        <p className="mt-1 text-xs leading-relaxed text-[#AEB8C2]">{item.detail}</p>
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
