import React from 'react';
import { Truck } from 'lucide-react';
import { LogisticsScene3D } from '../three/LogisticsScene3D';
import { useInView } from '../hooks/useInView';
import { isWebGLSupported } from '../utils/webglSupport';
import { assetUrl } from '../utils/assetUrl';

export function LogisticsSection({ isMobile, reducedMotion }) {
    const [sectionRef, inView] = useInView('250px 0px');
    const webglReady = isWebGLSupported();

    return (
        <section
            id="logistics"
            ref={sectionRef}
            className="relative overflow-hidden bg-[#F7F8FA] py-24 text-[#102B46] sm:py-32"
        >
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                    {/* Editorial Copy */}
                    <div className="lg:col-span-5">
                        <span className="inline-flex items-center gap-2 rounded-full bg-[#F07828]/12 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-[#F07828]">
                            <Truck className="h-3.5 w-3.5" />
                            Dedicated Fleet &amp; Dispatch
                        </span>
                        <h2 className="mt-4 font-display text-3xl font-extrabold uppercase leading-[1.03] tracking-tight text-[#102B46] sm:text-5xl">
                            DELIVERING STRENGTH. CONNECTING PROJECTS.
                        </h2>
                        <p className="mt-5 text-lg font-medium leading-relaxed text-[#2d3e4f]">
                            We also have our own logistics to supply and cater to the needs when and where it is possible.
                        </p>
                        <p className="mt-4 text-sm leading-relaxed text-[#526373]">
                            Purpose-cradled heavy flatbed trailers haul cured RCC pipes directly from our South Indian
                            manufacturing yards to expressway, NHAI, PWD, and industrial construction corridors with secured
                            multi-point strapping.
                        </p>

                        <div className="mt-8 grid grid-cols-2 gap-4">
                            <div className="rounded-2xl border border-[#102B46]/10 bg-white p-4 shadow-sm">
                                <div className="font-display text-2xl font-extrabold text-[#1769AA]">Direct Yard</div>
                                <div className="mt-1 text-xs font-semibold text-[#556575]">
                                    Cradle-mounted transport to project sites
                                </div>
                            </div>
                            <div className="rounded-2xl border border-[#102B46]/10 bg-white p-4 shadow-sm">
                                <div className="font-display text-2xl font-extrabold text-[#F07828]">4 States</div>
                                <div className="mt-1 text-xs font-semibold text-[#556575]">
                                    TN · AP · Kerala · Karnataka corridor coverage
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Live 3D Tracking Highway Logistics Scene */}
                    <div className="relative h-[380px] overflow-hidden rounded-3xl border border-[#102B46]/15 bg-[#b9d2e6] shadow-[0_24px_70px_rgba(16,43,70,0.16)] sm:h-[460px] lg:col-span-7">
                        {webglReady ? (
                            <LogisticsScene3D isMobile={isMobile} reducedMotion={reducedMotion} inView={inView} />
                        ) : (
                            <img
                                src={assetUrl('assets/images/infra-highway.jpg')}
                                alt="PRV Spun Pipe highway logistics supply"
                                className="h-full w-full object-cover"
                            />
                        )}
                        <div className="glass-navy pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl px-5 py-3.5 text-white">
                            <div>
                                <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#E8B64B]">
                                    Live 3D Transport Fleet
                                </div>
                                <div className="text-xs text-[#F7F8FA] sm:text-sm">
                                    Heavy-duty flatbed haulers carrying strapped precast RCC concrete pipes
                                </div>
                            </div>
                            <span className="hidden h-2.5 w-2.5 rounded-full bg-[#F07828] sm:inline-block" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
