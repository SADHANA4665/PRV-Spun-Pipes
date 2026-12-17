import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Layers, Play } from 'lucide-react';
import { HERO_CAMERA_STAGES, HIGHWAY_STAGES } from './data/siteData';
import { useLenis } from './hooks/useLenis';
import { useMediaQuery } from './hooks/useMediaQuery';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useInView } from './hooks/useInView';
import { HeroIndustrialWorld } from './three/HeroIndustrialWorld';
import { HighwayUndergroundScene } from './three/HighwayUndergroundScene';
import { Header } from './components/Header';
import { CustomCursor } from './components/CustomCursor';
import { CompanyIntroSection } from './components/CompanyIntroSection';
import { ProductShowcaseSection } from './components/ProductShowcaseSection';
import { ManufacturingSection } from './components/ManufacturingSection';
import { ProjectsSection } from './components/ProjectsSection';
import { LogisticsSection } from './components/LogisticsSection';
import { QualityStatsSection } from './components/QualityStatsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

/**
 * Custom PRV Concrete Pipe-Themed Scroll Indicator
 * Circular concrete pipe cross-section with orange accent rim & gentle vertical pulse
 */
function PipeScrollIndicator({ reducedMotion }) {
    return (
        <div className="mt-4 hidden items-center gap-3 lg:flex">
            <div
                className={`relative flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#AEB8C2]/65 bg-[#102B46]/70 shadow-lg backdrop-blur ${reducedMotion ? '' : 'animate-[bounce_2.4s_ease-in-out_infinite]'
                    }`}
            >
                <svg className="h-7 w-7" viewBox="0 0 36 36" aria-hidden="true">
                    <circle cx="18" cy="18" r="14" fill="none" stroke="#AEB8C2" strokeWidth="4" />
                    <circle cx="18" cy="18" r="14" fill="none" stroke="#F07828" strokeWidth="1.6" strokeDasharray="24 14" />
                    <circle cx="18" cy="18" r="7" fill="#081624" stroke="#E8B64B" strokeWidth="1.2" />
                    <circle cx="18" cy="21" r="2" fill="#F07828" />
                </svg>
            </div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#F7F8FA]/85">
                Scroll to travel through the RCC pipe
            </span>
        </div>
    );
}

export default function App() {
    const heroTriggerRef = useRef(null);
    const heroScrollRef = useRef(0);
    const highwayTriggerRef = useRef(null);
    const highwayScrollRef = useRef(0);
    const progressBarRef = useRef(null);

    const [heroViewRef, heroInView] = useInView('300px 0px');
    const [highwayViewRef, highwayInView] = useInView('300px 0px');

    const [scrolled, setScrolled] = useState(false);
    const [heroStage, setHeroStage] = useState(0);
    const [highwayStage, setHighwayStage] = useState(0);

    const isMobile = useMediaQuery('(max-width: 859px)');
    const reducedMotion = useReducedMotion();

    // Single shared Lenis smooth-scroll instance
    useLenis(reducedMotion);

    // Zero-rerender scroll listener + GSAP ScrollTrigger + Magnetic hover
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
                trigger: heroTriggerRef.current,
                start: 'top top',
                end: 'bottom bottom',
                scrub: true,
                onUpdate: (self) => {
                    heroScrollRef.current = self.progress;
                },
            });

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

    return (
        <div className="min-h-screen bg-[#102B46] text-white">
            <CustomCursor reducedMotion={reducedMotion} />
            <Header scrolled={scrolled} progressBarRef={progressBarRef} />

            <main>
                {/* ============================================================
            SECTION 1: HERO – REALISTIC 3D INDUSTRIAL WORLD + PIPE-THROUGH FLIGHT
           ============================================================ */}
                <section
                    id="hero"
                    ref={(el) => {
                        heroTriggerRef.current = el;
                        heroViewRef.current = el;
                    }}
                    className="relative h-[260vh] w-full bg-[#b7cde0]"
                >
                    <div className="sticky top-0 h-screen w-full overflow-hidden">
                        {/* Full-screen R3F 3D Industrial Facility (pauses automatically when scrolled past) */}
                        <HeroIndustrialWorld
                            scrollProgressRef={heroScrollRef}
                            onStageChange={setHeroStage}
                            isMobile={isMobile}
                            reducedMotion={reducedMotion}
                            inView={heroInView}
                        />

                        {/* Cinematic Editorial Gradient Scrim */}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102B46]/90 via-[#102B46]/20 to-[#102B46]/40" />

                        {/* Hero Overlay Content */}
                        <div className="pointer-events-none absolute inset-0 z-10 mx-auto flex max-w-7xl flex-col justify-between px-5 pb-10 pt-28 sm:px-8 sm:pb-14 sm:pt-32">
                            {/* Top-left live 3D camera tour badge */}
                            <div className="flex items-center justify-between gap-4">
                                <div className="glass-navy inline-flex items-center gap-3 rounded-full px-4 py-2 text-xs font-semibold text-white shadow-lg">
                                    <span className="h-2 w-2 rounded-full bg-[#F07828]" />
                                    <span className="font-mono uppercase tracking-wider text-[#E8B64B]">
                                        {HERO_CAMERA_STAGES[heroStage]?.label}
                                    </span>
                                </div>
                            </div>

                            {/* Bottom Hero Headline + CTAs + Pipe-Through Milestone HUD */}
                            <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
                                <div className="pointer-events-auto lg:col-span-8">
                                    <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.96] tracking-tight text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.45)] sm:text-6xl lg:text-7xl">
                                        BUILDING THE FOUNDATIONS OF TOMORROW.
                                    </h1>
                                    <p className="mt-5 max-w-2xl text-base font-medium leading-relaxed text-[#F7F8FA]/95 drop-shadow sm:text-xl">
                                        30+ Years of Expertise in Concrete Drainage &amp; Infrastructure Solutions.
                                    </p>

                                    <div className="mt-7 flex flex-wrap items-center gap-4">
                                        <a
                                            href="#products"
                                            data-magnetic="true"
                                            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F07828] to-[#E8B64B] px-7 py-3.5 text-sm font-extrabold uppercase tracking-wider text-[#102B46] shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[#F07828]/40"
                                        >
                                            <span>Explore Our Products</span>
                                            <ArrowRight className="h-4 w-4" />
                                        </a>
                                        <a
                                            href="#about"
                                            data-magnetic="true"
                                            className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-[#102B46]/55 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white backdrop-blur-md transition-all duration-300 hover:border-[#E8B64B] hover:bg-[#102B46]/80"
                                        >
                                            <span>Discover PRV</span>
                                        </a>
                                    </div>
                                </div>

                                {/* Right: Pipe-Through Milestone Headline & PRV Pipe Scroll Indicator */}
                                <div className="lg:col-span-4 lg:flex lg:flex-col lg:items-end">
                                    <div className="glass-navy w-full max-w-sm rounded-2xl p-4 text-left">
                                        <div className="flex items-center justify-between">
                                            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#E8B64B]">
                                                {HERO_CAMERA_STAGES[heroStage]?.headline}
                                            </span>
                                            <Play className="h-3.5 w-3.5 text-[#F07828]" />
                                        </div>
                                        <p className="mt-1.5 text-xs leading-relaxed text-[#AEB8C2] sm:text-sm">
                                            {HERO_CAMERA_STAGES[heroStage]?.caption}
                                        </p>
                                        <div className="mt-3 flex gap-1">
                                            {HERO_CAMERA_STAGES.map((st, i) => (
                                                <span
                                                    key={st.id}
                                                    className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= heroStage ? 'bg-[#F07828]' : 'bg-white/20'
                                                        }`}
                                                />
                                            ))}
                                        </div>
                                    </div>

                                    <PipeScrollIndicator reducedMotion={reducedMotion} />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ============================================================
            SECTION 2: COMPANY INTRODUCTION
           ============================================================ */}
                <CompanyIntroSection reducedMotion={reducedMotion} />

                {/* ============================================================
            SECTION 3: REALISTIC HIGHWAY & UNDERGROUND PIPE CUTAWAY 3D
           ============================================================ */}
                <section
                    id="underground"
                    ref={(el) => {
                        highwayTriggerRef.current = el;
                        highwayViewRef.current = el;
                    }}
                    className="relative h-[210vh] w-full bg-[#b8d0e4]"
                >
                    <div className="sticky top-0 h-screen w-full overflow-hidden">
                        <HighwayUndergroundScene
                            scrollProgressRef={highwayScrollRef}
                            onStageChange={setHighwayStage}
                            isMobile={isMobile}
                            reducedMotion={reducedMotion}
                            inView={highwayInView}
                        />

                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#102B46]/80 via-[#102B46]/25 to-transparent" />

                        {/* Synchronized Subsurface Cutaway HUD */}
                        <div className="pointer-events-none absolute inset-0 z-10 mx-auto flex max-w-7xl flex-col justify-between px-5 pb-10 pt-24 sm:px-8 sm:pb-14">
                            <div className="flex items-center justify-between">
                                <span className="glass-navy inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest text-[#E8B64B]">
                                    <Layers className="h-3.5 w-3.5 text-[#F07828]" />
                                    Expressway Cutaway &amp; Sub-Surface Drainage
                                </span>
                            </div>

                            <div className="max-w-xl">
                                <div className="glass-navy rounded-3xl p-6 shadow-2xl sm:p-8">
                                    <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#F07828]">
                                        Phase 0{highwayStage + 1} · {HIGHWAY_STAGES[highwayStage]?.title}
                                    </div>
                                    <h2 className="mt-2 font-display text-2xl font-extrabold uppercase leading-tight text-white sm:text-4xl">
                                        ENGINEERED BENEATH EVERY CORRIDOR.
                                    </h2>
                                    <p className="mt-3 text-sm leading-relaxed text-[#AEB8C2] sm:text-base">
                                        {HIGHWAY_STAGES[highwayStage]?.detail}
                                    </p>

                                    {/* Cutaway progress indicators */}
                                    <div className="mt-5 grid grid-cols-4 gap-2">
                                        {HIGHWAY_STAGES.map((st, idx) => (
                                            <div key={st.id} className="space-y-1.5">
                                                <div
                                                    className={`h-1.5 rounded-full transition-all duration-300 ${idx <= highwayStage ? 'bg-[#E8B64B]' : 'bg-white/20'
                                                        }`}
                                                />
                                                <div
                                                    className={`hidden text-[10px] font-bold uppercase tracking-wider sm:block ${idx === highwayStage ? 'text-white' : 'text-[#AEB8C2]/60'
                                                        }`}
                                                >
                                                    0{idx + 1}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ============================================================
            SECTION 4: 7 INDIVIDUAL INTERACTIVE 3D PRODUCT CARDS
           ============================================================ */}
                <ProductShowcaseSection isMobile={isMobile} reducedMotion={reducedMotion} />

                {/* ============================================================
            SECTION 5: 7-STAGE MANUFACTURING EXPERIENCE 3D
           ============================================================ */}
                <ManufacturingSection isMobile={isMobile} reducedMotion={reducedMotion} />

                {/* ============================================================
            SECTION 6: INFRASTRUCTURE PROJECTS (8 SECTORS)
           ============================================================ */}
                <ProjectsSection reducedMotion={reducedMotion} />

                {/* ============================================================
            SECTION 7: OWN LOGISTICS & HEAVY FLEET 3D
           ============================================================ */}
                <LogisticsSection isMobile={isMobile} reducedMotion={reducedMotion} />

                {/* ============================================================
            SECTION 8: QUALITY, BUREAU VERITAS & STATS
           ============================================================ */}
                <QualityStatsSection reducedMotion={reducedMotion} />

                {/* ============================================================
            SECTION 9: MODERN CONTACT SECTION
           ============================================================ */}
                <ContactSection />
            </main>

            <Footer />
        </div>
    );
}
