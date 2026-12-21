import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Layers } from 'lucide-react';
import { HIGHWAY_JOURNEY_STAGES } from './data/siteData';
import { useLenis } from './hooks/useLenis';
import { useMediaQuery } from './hooks/useMediaQuery';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useInView } from './hooks/useInView';
import { LoadingScreen } from './components/LoadingScreen';
import { Header } from './components/Header';
import { CustomCursor } from './components/CustomCursor';
import { CinematicHero } from './components/CinematicHero';
import { HighwayUndergroundScene } from './three/HighwayUndergroundScene';
import { CompanyIntroSection } from './components/CompanyIntroSection';
import { Marquee } from './components/Marquee';
import { ProductShowcaseSection } from './components/ProductShowcaseSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ManufacturingSection } from './components/ManufacturingSection';
import { LogisticsSection } from './components/LogisticsSection';
import { QualityStatsSection } from './components/QualityStatsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { assetUrl } from './utils/assetUrl';
import { isWebGLSupported } from './utils/webglSupport';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
    const highwayTriggerRef = useRef(null);
    const highwayScrollRef = useRef(0);
    const progressBarRef = useRef(null);

    const [highwayViewRef, highwayInView] = useInView('300px 0px');
    const [heroReady, setHeroReady] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [highwayStage, setHighwayStage] = useState(0);

    const isMobile = useMediaQuery('(max-width: 859px)');
    const reducedMotion = useReducedMotion();
    const webglReady = isWebGLSupported();

    useLenis(reducedMotion);

    useEffect(() => {
        let wasScrolled = window.scrollY > 40;
        setScrolled(wasScrolled);

        const onScroll = () => {
            const y = window.scrollY;
            const nextScrolled = y > 40;
            if (nextScrolled !== wasScrolled) {
                wasScrolled = nextScrolled;
                setScrolled(nextScrolled);
            }
            if (progressBarRef.current) {
                const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
                progressBarRef.current.style.width = `${Math.min(100, Math.max(0, (y / max) * 100))}%`;
            }
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        const ctx = gsap.context(() => {
            ScrollTrigger.create({
                trigger: highwayTriggerRef.current,
                start: 'top top',
                end: 'bottom bottom',
                scrub: true,
                onUpdate: (self) => {
                    highwayScrollRef.current = self.progress;
                },
            });
        });

        const cleanups = [];
        if (!reducedMotion && window.matchMedia('(pointer: fine)').matches) {
            document.querySelectorAll('[data-magnetic="true"]').forEach((el) => {
                const onMove = (e) => {
                    const rect = el.getBoundingClientRect();
                    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.2;
                    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.2;
                    el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
                };
                const onLeave = () => {
                    el.style.transform = '';
                };
                el.addEventListener('pointermove', onMove);
                el.addEventListener('pointerleave', onLeave);
                cleanups.push(() => {
                    el.removeEventListener('pointermove', onMove);
                    el.removeEventListener('pointerleave', onLeave);
                });
            });
        }

        return () => {
            ctx.revert();
            window.removeEventListener('scroll', onScroll);
            cleanups.forEach((fn) => fn());
        };
    }, [reducedMotion]);

    const currentStage = HIGHWAY_JOURNEY_STAGES[highwayStage] || HIGHWAY_JOURNEY_STAGES[0];

    return (
        <div className="min-h-screen overflow-x-clip bg-[#111111] text-white">
            <LoadingScreen ready={heroReady} />
            <CustomCursor reducedMotion={reducedMotion} />
            <Header scrolled={scrolled} progressBarRef={progressBarRef} />

            <main>
                {/* SECTION 1: UPLOADED INDUSTRIAL VIDEO HERO */}
                <CinematicHero reducedMotion={reducedMotion} onVideoReady={() => setHeroReady(true)} />

                {/* SECTION 2: 6-STAGE 3D SCROLL SEQUENCE (HIGHWAY -> EXCAVATION -> CRANE HOIST -> PIPE JOINT -> UNDERGROUND -> REVEAL) */}
                <section
                    id="underground"
                    ref={(el) => {
                        highwayTriggerRef.current = el;
                        highwayViewRef.current = el;
                    }}
                    className="relative h-[360vh] w-full bg-[#111111]"
                >
                    <div className="sticky top-0 h-screen w-full overflow-hidden">
                        {webglReady ? (
                            <HighwayUndergroundScene
                                scrollProgressRef={highwayScrollRef}
                                onStageChange={setHighwayStage}
                                isMobile={isMobile}
                                reducedMotion={reducedMotion}
                                inView={highwayInView}
                            />
                        ) : (
                            <img
                                src={assetUrl('assets/ezgif-frame-001.jpg')}
                                alt="Expressway RCC stormwater culvert drainage corridor"
                                className="h-full w-full object-cover"
                            />
                        )}

                        {!currentStage.isFinalReveal && (
                            <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-[#111111]/72 via-[#111111]/20 to-transparent lg:w-[54%]" />
                        )}

                        {/* Scroll-Synchronized Engineering Documentary Labels */}
                        <div className="pointer-events-none absolute inset-0 z-10 mx-auto flex h-full max-w-7xl flex-col justify-between px-5 pb-8 pt-24 sm:px-8 sm:pb-10">
                            <div className="flex items-center justify-between gap-4">
                                <span className="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest text-[#E87524]">
                                    <Layers className="h-3.5 w-3.5" />
                                    Expressway to Underground RCC Drainage
                                </span>
                                <span className="glass-dark hidden rounded-full px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-widest text-white/90 sm:inline-flex">
                                    STAGE 0{highwayStage + 1} / 0{HIGHWAY_JOURNEY_STAGES.length}
                                </span>
                            </div>

                            {currentStage.isFinalReveal ? (
                                /* Compact bottom action bar on Stage 6 so centered PRV SPUN PIPES artwork remains 100% unobstructed */
                                <div className="pointer-events-auto flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/15 bg-[#111111]/82 px-5 py-3.5 shadow-2xl backdrop-blur-md">
                                    <div>
                                        <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#E87524]">
                                            {currentStage.tag}
                                        </div>
                                        <div className="text-xs font-medium text-[#d4d4d4] sm:text-sm">
                                            {currentStage.detail}
                                        </div>
                                    </div>
                                    <div className="flex flex-wrap items-center gap-3">
                                        <a
                                            href="#products"
                                            className="inline-flex items-center gap-2 rounded-full bg-[#E87524] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow transition hover:bg-[#f08336]"
                                        >
                                            <span>EXPLORE OUR PRODUCTS</span>
                                            <ArrowRight className="h-3.5 w-3.5" />
                                        </a>
                                        <a
                                            href="#contact"
                                            className="inline-flex items-center rounded-full border border-white/35 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:border-[#E87524]"
                                        >
                                            GET IN TOUCH
                                        </a>
                                    </div>
                                </div>
                            ) : (
                                <div className="pointer-events-auto max-w-xl">
                                    <div
                                        key={currentStage.id}
                                        className="glass-dark rounded-3xl p-5 shadow-2xl transition-all duration-500 sm:p-7"
                                    >
                                        <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#E87524]">
                                            {currentStage.tag}
                                        </div>
                                        <h2 className="mt-2 font-display text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl lg:text-4xl">
                                            {currentStage.headline}
                                        </h2>
                                        <p className="mt-2.5 text-sm leading-relaxed text-[#d4d4d4] sm:text-base">
                                            {currentStage.detail}
                                        </p>

                                        <div className="mt-5 grid grid-cols-6 gap-1.5">
                                            {HIGHWAY_JOURNEY_STAGES.map((st, idx) => (
                                                <div key={st.id} className="space-y-1">
                                                    <div
                                                        className={`h-1.5 rounded-full transition-all duration-300 ${
                                                            idx <= highwayStage ? 'bg-[#E87524]' : 'bg-white/20'
                                                        }`}
                                                    />
                                                    <div
                                                        className={`hidden text-[9px] font-bold uppercase tracking-wider sm:block ${
                                                            idx === highwayStage ? 'text-white' : 'text-white/45'
                                                        }`}
                                                    >
                                                        0{idx + 1}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* SECTION 3: COMPANY INTRODUCTION */}
                <CompanyIntroSection reducedMotion={reducedMotion} />

                {/* SECTION 4: INDUSTRIAL BRAND MARQUEE */}
                <Marquee />

                {/* SECTION 5: 7 ORIGINAL PRV PRODUCT CATEGORIES */}
                <ProductShowcaseSection isMobile={isMobile} reducedMotion={reducedMotion} />

                {/* SECTION 6: INFRASTRUCTURE PROJECTS (8 SECTORS) */}
                <ProjectsSection reducedMotion={reducedMotion} />

                {/* SECTION 7: MANUFACTURING & PROCESS */}
                <ManufacturingSection isMobile={isMobile} reducedMotion={reducedMotion} />

                {/* SECTION 8: LOGISTICS & SUPPLY */}
                <LogisticsSection isMobile={isMobile} reducedMotion={reducedMotion} />

                {/* SECTION 9: QUALITY, BUREAU VERITAS & WHY CHOOSE PRV */}
                <QualityStatsSection reducedMotion={reducedMotion} />

                {/* SECTION 10: CONTACT & ENQUIRY */}
                <ContactSection />
            </main>

            <Footer />
        </div>
    );
}
