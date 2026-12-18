import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronDown, Layers, Play } from 'lucide-react';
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
import { assetUrl } from './utils/assetUrl';
import { isWebGLSupported } from './utils/webglSupport';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
    const heroTriggerRef = useRef(null);
    const heroScrollRef = useRef(0);
    const heroCopyRef = useRef(null);
    const highwayTriggerRef = useRef(null);
    const highwayScrollRef = useRef(0);
    const progressBarRef = useRef(null);

    const [heroViewRef, heroInView] = useInView('300px 0px');
    const [highwayViewRef, highwayInView] = useInView('300px 0px');

    const [scrolled, setScrolled] = useState(false);
    const [heroStage, setHeroStage] = useState(0);
    const [manualHeroStage, setManualHeroStage] = useState(null);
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
            if (!reducedMotion && heroCopyRef.current) {
                gsap.from(heroCopyRef.current.querySelectorAll('.hero-reveal'), {
                    y: 26,
                    opacity: 0,
                    duration: 0.85,
                    stagger: 0.1,
                    ease: 'power3.out',
                    clearProps: 'transform',
                });
            }

            ScrollTrigger.create({
                trigger: heroTriggerRef.current,
                start: 'top top',
                end: 'bottom bottom',
                scrub: true,
                onUpdate: (self) => {
                    heroScrollRef.current = self.progress;
                    if (self.progress > 0.02) {
                        setManualHeroStage(null);
                    }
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

    const currentStageIndex = manualHeroStage !== null ? manualHeroStage : heroStage;

    return (
        <div className="min-h-screen overflow-x-clip bg-[#F7F9FC] text-[#102B46]">
            <CustomCursor reducedMotion={reducedMotion} />
            <Header scrolled={scrolled} progressBarRef={progressBarRef} />

            <main>
                {/* ============================================================
            SECTION 1: HERO – SUNLIT REALISTIC 3D INDUSTRIAL CAMPUS
           ============================================================ */}
                <section
                    id="hero"
                    ref={(el) => {
                        heroTriggerRef.current = el;
                        heroViewRef.current = el;
                    }}
                    className="relative h-[180vh] w-full bg-[#cde3f4]"
                >
                    <div className="sticky top-0 h-screen w-full overflow-hidden">
                        {/* Full-screen Sunlit 3D Industrial Campus (with photorealistic image fallback if WebGL unavailable) */}
                        {webglReady ? (
                            <HeroIndustrialWorld
                                scrollProgressRef={heroScrollRef}
                                activeStageOverride={manualHeroStage}
                                onStageChange={setHeroStage}
                                isMobile={isMobile}
                                reducedMotion={reducedMotion}
                                inView={heroInView}
                            />
                        ) : (
                            <img
                                src={assetUrl('assets/images/factory-yard.jpg')}
                                alt="PRV Spun Pipe RCC manufacturing yard"
                                className="h-full w-full object-cover"
                            />
                        )}

                        {/* Dedicated Left Editorial Scrim so headline text always stays crisp and clear of 3D geometry */}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0d2742]/88 via-[#102B46]/45 to-transparent lg:w-[68%]" />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0d2742]/80 via-[#0d2742]/30 to-transparent" />

                        {/* Hero Overlay Content — Dedicated Clean Content Area */}
                        <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-between px-5 pb-8 pt-24 sm:px-8 sm:pb-12 sm:pt-28">
                            {/* Top status pill */}
                            <div className="flex flex-wrap items-center justify-between gap-4">
                                <div className="glass-navy inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-semibold text-white shadow-lg">
                                    <span className="h-2 w-2 rounded-full bg-[#F07828]" />
                                    <span className="font-mono uppercase tracking-wider text-[#E8B64B]">
                                        {HERO_CAMERA_STAGES[currentStageIndex]?.label}
                                    </span>
                                </div>
                            </div>

                            {/* Bottom Split: Left Clean Text Panel + Right Cinematic Scene Switcher */}
                            <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
                                <div
                                    ref={heroCopyRef}
                                    className="pointer-events-auto rounded-3xl border border-white/15 bg-[#0f2b46]/72 p-6 shadow-2xl backdrop-blur-md sm:p-8 lg:col-span-7"
                                >
                                    <div className="hero-reveal inline-flex items-center gap-2 rounded-full border border-[#E8B64B]/40 bg-[#E8B64B]/15 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#E8B64B]">
                                        PRV Spun Pipe · South India Infrastructure Leader
                                    </div>

                                    <h1 className="hero-reveal mt-4 font-display text-3xl font-extrabold uppercase leading-[0.98] tracking-tight text-white sm:text-5xl lg:text-6xl">
                                        BUILDING THE FOUNDATIONS OF TOMORROW.
                                    </h1>

                                    <p className="hero-reveal mt-4 max-w-xl text-base font-medium leading-relaxed text-[#EEF3F8] sm:text-lg">
                                        30+ Years of Expertise in Concrete Drainage &amp; Infrastructure Solutions.
                                    </p>

                                    <div className="hero-reveal mt-6 flex flex-wrap items-center gap-3.5">
                                        <a
                                            href="#products"
                                            data-magnetic="true"
                                            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F07828] to-[#E8B64B] px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-[#102B46] shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[#F07828]/40"
                                        >
                                            <span>Explore Our Products</span>
                                            <ArrowRight className="h-4 w-4" />
                                        </a>
                                        <a
                                            href="#about"
                                            data-magnetic="true"
                                            className="inline-flex items-center gap-2 rounded-full border border-white/45 bg-white/10 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white backdrop-blur-md transition-all duration-300 hover:border-[#E8B64B] hover:bg-[#1769AA]/60"
                                        >
                                            <span>Discover PRV</span>
                                        </a>
                                    </div>
                                </div>

                                {/* Right: Interactive 4-Scene Cinematic Transition HUD */}
                                <div className="pointer-events-auto lg:col-span-5 lg:flex lg:flex-col lg:items-end">
                                    <div className="glass-navy w-full max-w-md rounded-2xl p-4 text-left shadow-xl">
                                        <div className="flex items-center justify-between">
                                            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#E8B64B]">
                                                {HERO_CAMERA_STAGES[currentStageIndex]?.headline}
                                            </span>
                                            <Play className="h-3.5 w-3.5 text-[#F07828]" />
                                        </div>
                                        <p className="mt-1.5 text-xs leading-relaxed text-[#dbe4ee] sm:text-sm">
                                            {HERO_CAMERA_STAGES[currentStageIndex]?.caption}
                                        </p>

                                        {/* Scene selection buttons */}
                                        <div className="mt-3.5 grid grid-cols-4 gap-1.5">
                                            {HERO_CAMERA_STAGES.map((st, idx) => (
                                                <button
                                                    key={st.id}
                                                    type="button"
                                                    onClick={() => setManualHeroStage(idx)}
                                                    aria-label={`View ${st.label}`}
                                                    className={`rounded-lg py-1.5 font-mono text-[10px] font-bold transition ${
                                                        idx === currentStageIndex
                                                            ? 'bg-[#F07828] text-white shadow'
                                                            : 'bg-white/10 text-[#dbe4ee] hover:bg-white/20'
                                                    }`}
                                                >
                                                    0{idx + 1}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <a
                                        href="#about"
                                        className="mt-3 hidden items-center gap-2 rounded-full bg-[#0f2b46]/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white/90 backdrop-blur transition hover:text-[#E8B64B] lg:inline-flex"
                                    >
                                        <ChevronDown className="h-4 w-4 text-[#F07828]" />
                                        <span>Scroll to explore campus</span>
                                    </a>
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
                    className="relative h-[185vh] w-full bg-[#cfe4f5]"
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
                                src={assetUrl('assets/images/infra-expressway.jpg')}
                                alt="Expressway RCC stormwater culvert drainage corridor"
                                className="h-full w-full object-cover"
                            />
                        )}

                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0e2844]/85 via-[#102B46]/30 to-transparent lg:w-[60%]" />

                        <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-between px-5 pb-10 pt-24 sm:px-8 sm:pb-14">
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
                                    <p className="mt-3 text-sm leading-relaxed text-[#d9e3ed] sm:text-base">
                                        {HIGHWAY_STAGES[highwayStage]?.detail}
                                    </p>

                                    <div className="mt-5 grid grid-cols-4 gap-2">
                                        {HIGHWAY_STAGES.map((st, idx) => (
                                            <div key={st.id} className="space-y-1.5">
                                                <div
                                                    className={`h-1.5 rounded-full transition-all duration-300 ${
                                                        idx <= highwayStage ? 'bg-[#E8B64B]' : 'bg-white/25'
                                                    }`}
                                                />
                                                <div
                                                    className={`hidden text-[10px] font-bold uppercase tracking-wider sm:block ${
                                                        idx === highwayStage ? 'text-white' : 'text-white/55'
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
            SECTION 4: 7 LIVE INTERACTIVE 3D PRODUCT MODELS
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
