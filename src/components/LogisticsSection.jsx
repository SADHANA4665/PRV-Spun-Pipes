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
            className="relative overflow-hidden bg-[#F5F5F2] py-24 text-[#111111] sm:py-32"
        >
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                    {/* Editorial Copy */}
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

                    {/* Highway Transport Stage */}
                    <div className="relative h-[380px] overflow-hidden rounded-3xl border border-[#111111]/15 bg-[#c8dff2] shadow-[0_24px_70px_rgba(17,17,17,0.16)] sm:h-[460px] lg:col-span-7">
                        {webglReady ? (
                            <LogisticsScene3D isMobile={isMobile} reducedMotion={reducedMotion} inView={inView} />
                        ) : (
                            <img
                                src={assetUrl('assets/images/infra-highway.jpg')}
                                alt="PRV Spun Pipe highway logistics supply"
                                className="h-full w-full object-cover"
                            />
                        )}
                        <div className="glass-dark pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl px-5 py-3.5 text-white">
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
