import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, CheckCircle2, FileCheck2, MapPin } from 'lucide-react';
import { QUALITY_HIGHLIGHTS, SITE_CONFIG, STATS, WHY_CHOOSE_PRV } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

gsap.registerPlugin(ScrollTrigger);

const STATES = [
    {
        name: 'Tamil Nadu',
        code: 'TN',
        cx: 170,
        cy: 274,
        note: 'Civil construction, NHAI highways, PWD drainage, SIDCO & SIPCOT industrial parks.',
    },
    {
        name: 'Andhra Pradesh',
        code: 'AP',
        cx: 215,
        cy: 118,
        note: 'Expressways, coastal logistics corridors, ports, and major trunk drainage projects.',
    },
    {
        name: 'Kerala',
        code: 'KL',
        cx: 102,
        cy: 256,
        note: 'High-rainfall stormwater culverts, municipal drainage, and highway upgrades.',
    },
    {
        name: 'Karnataka',
        code: 'KA',
        cx: 115,
        cy: 118,
        note: 'Industrial estates, real estate townships, logistics hubs, and civic infrastructure.',
    },
];

export function QualityStatsSection({ reducedMotion }) {
    const sectionRef = useRef(null);
    const footprintRef = useRef(null);
    const footprintVideoRef = useRef(null);
    const pipeRowARef = useRef(null);
    const pipeRowBRef = useRef(null);
    const [footprintVideoFailed, setFootprintVideoFailed] = useState(false);
    const [activeState, setActiveState] = useState(0);

    useEffect(() => {
        if (footprintVideoRef.current) {
            footprintVideoRef.current.play().catch(() => {
                // Silent autoplay fallback
            });
        }
    }, []);

    useEffect(() => {
        if (reducedMotion) return;
        const timer = setInterval(() => {
            setActiveState((prev) => (prev + 1) % STATES.length);
        }, 3200);
        return () => clearInterval(timer);
    }, [reducedMotion]);

    useEffect(() => {
        if (reducedMotion) {
            document.querySelectorAll('.stat-counter').forEach((el) => {
                el.textContent = el.dataset.target + (el.dataset.suffix || '');
            });
            return;
        }

        const ctx = gsap.context(() => {
            if (pipeRowARef.current) {
                gsap.to(pipeRowARef.current, {
                    xPercent: -9,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: true,
                    },
                });
            }
            if (pipeRowBRef.current) {
                gsap.to(pipeRowBRef.current, {
                    xPercent: 9,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: true,
                    },
                });
            }

            if (footprintVideoRef.current && footprintRef.current) {
                gsap.fromTo(
                    footprintVideoRef.current,
                    { scale: 1.08, yPercent: -3 },
                    {
                        scale: 1.0,
                        yPercent: 3,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: footprintRef.current,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: true,
                        },
                    }
                );
            }

            gsap.fromTo(
                '.stat-card-reveal',
                { y: 18 },
                {
                    y: 0,
                    duration: 0.65,
                    stagger: 0.08,
                    ease: 'power3.out',
                    clearProps: 'transform',
                    scrollTrigger: {
                        trigger: '.stats-grid-wrap',
                        start: 'top 86%',
                        once: true,
                    },
                }
            );

            gsap.utils.toArray('.stat-counter').forEach((el) => {
                const target = Number(el.dataset.target);
                const suffix = el.dataset.suffix || '';
                const obj = { val: 0 };
                gsap.to(obj, {
                    val: target,
                    duration: 1.5,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 88%',
                        once: true,
                    },
                    onUpdate: () => {
                        el.textContent = `${Math.round(obj.val)}${suffix}`;
                    },
                });
            });
        }, sectionRef);

        return () => ctx.revert();
    }, [reducedMotion]);

    return (
        <section
            id="quality"
            ref={sectionRef}
            className="relative overflow-hidden bg-[#111111] py-24 text-white sm:py-32"
        >
            {/* Balanced charcoal concrete lighting + subtle RCC pipe parallax silhouettes */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.09]"
                style={{
                    backgroundImage: `url(${assetUrl('assets/textures/concrete_diff.jpg')})`,
                    backgroundSize: '420px 420px',
                }}
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(232,117,36,0.12),transparent_48%),radial-gradient(circle_at_82%_62%,rgba(166,166,166,0.12),transparent_52%)]"
            />
            <div
                ref={pipeRowARef}
                aria-hidden="true"
                className="pointer-events-none absolute -left-16 top-16 flex gap-12 opacity-[0.14]"
            >
                {[0, 1, 2, 3].map((i) => (
                    <div
                        key={i}
                        className="relative h-56 w-56 rounded-full border-[26px] border-[#A6A6A6]/60 shadow-[inset_0_0_45px_rgba(0,0,0,0.8),0_0_45px_rgba(232,117,36,0.15)] sm:h-72 sm:w-72"
                    >
                        <div className="absolute inset-5 rounded-full border border-white/15" />
                    </div>
                ))}
            </div>
            <div
                ref={pipeRowBRef}
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 bottom-44 flex gap-12 opacity-[0.14]"
            >
                {[0, 1, 2, 3].map((i) => (
                    <div
                        key={i}
                        className="relative h-52 w-52 rounded-full border-[24px] border-[#A6A6A6]/55 shadow-[inset_0_0_45px_rgba(0,0,0,0.8),0_0_40px_rgba(232,117,36,0.14)] sm:h-64 sm:w-64"
                    >
                        <div className="absolute inset-5 rounded-full border border-[#E87524]/25" />
                    </div>
                ))}
            </div>

            <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
                {/* Quality & Bureau Veritas Certification Block */}
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-6">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#E87524]/40 bg-[#E87524]/15 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-[#E87524]">
                            <Award className="h-3.5 w-3.5" />
                            Quality &amp; Bureau Veritas
                        </span>
                        <h2 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
                            QUALITY YOU CAN BUILD ON.
                        </h2>
                        <p className="mt-4 text-base leading-relaxed text-[#A6A6A6]">
                            Every RCC pipe and precast unit reflects over three decades of manufacturing discipline,
                            supported by Bureau Veritas Certifications and consistent process-level inspection.
                        </p>

                        <ul className="mt-7 space-y-3">
                            {QUALITY_HIGHLIGHTS.map((item) => (
                                <li key={item} className="flex items-start gap-3 text-sm text-white/95 sm:text-base">
                                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#E87524]" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Dedicated Bureau Veritas Certification Showcase Area (no fabricated cert numbers/dates) */}
                    <div className="lg:col-span-6">
                        <div className="glass-charcoal relative overflow-hidden rounded-3xl p-7 shadow-2xl sm:p-9">
                            <div className="flex items-center gap-4">
                                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#E87524] text-white shadow-lg">
                                    <FileCheck2 className="h-8 w-8" />
                                </div>
                                <div>
                                    <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#E87524]">
                                        Quality Assurance
                                    </div>
                                    <h3 className="font-display text-2xl font-extrabold text-white">
                                        Bureau Veritas Certifications
                                    </h3>
                                </div>
                            </div>

                            <p className="mt-5 text-sm leading-relaxed text-[#d0d0d0]">
                                Our commitment to quality is supported by Bureau Veritas Certifications across our
                                concrete drainage pipes, spun pipes, Hume pipes, and precast infrastructure products.
                            </p>

                            <div className="relative mt-6 rounded-2xl border border-dashed border-[#E87524]/45 bg-[#15171b]/80 p-6 text-center shadow-inner">
                                <span className="absolute left-3 top-3 h-3 w-3 border-l-2 border-t-2 border-[#E87524]/70" />
                                <span className="absolute right-3 top-3 h-3 w-3 border-r-2 border-t-2 border-[#E87524]/70" />
                                <span className="absolute bottom-3 left-3 h-3 w-3 border-b-2 border-l-2 border-[#E87524]/70" />
                                <span className="absolute bottom-3 right-3 h-3 w-3 border-b-2 border-r-2 border-[#E87524]/70" />
                                <div className="mx-auto mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#E87524]">
                                    <Award className="h-5 w-5" />
                                </div>
                                <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#E87524]">
                                    Official Certification Display Area
                                </div>
                                <p className="mt-1.5 text-xs leading-relaxed text-[#b8b8b8]">
                                    Dedicated frame reserved for official Bureau Veritas certification artwork supplied
                                    by PRV Spun Pipe.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Why Choose PRV Spun Pipe — Enhanced Company Presence & 4 Engineering Pillars */}
                <div className="mt-24">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                        <div className="lg:col-span-7">
                            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#E87524]">
                                Why Choose PRV Spun Pipe
                            </span>
                            <h3 className="mt-2 font-display text-2xl font-extrabold uppercase text-white sm:text-4xl">
                                PROVEN PRESENCE ACROSS SOUTH INDIA
                            </h3>
                            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#d4d4d4] sm:text-base">
                                {WHY_CHOOSE_PRV.paragraph}
                            </p>
                        </div>

                        {/* Authentic RCC Concrete Pipe Photography Highlight */}
                        <div className="lg:col-span-5">
                            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-white/15 bg-[#1b1e23] shadow-2xl">
                                <img
                                    src={assetUrl('assets/underground-rcc-installation.png')}
                                    alt="PRV Spun Pipes RCC concrete pipe installation along highway corridor"
                                    loading="lazy"
                                    className="h-full w-full object-cover"
                                />
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-transparent to-transparent" />
                                <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between">
                                    <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#E87524]">
                                        TN · AP · KL · KA
                                    </span>
                                    <span className="rounded-full border border-white/20 bg-[#111111]/75 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                                        IS 458:2003 · 30+ Years
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Four Professional Content Highlights */}
                    <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                        {WHY_CHOOSE_PRV.highlights.map((item) => (
                            <div
                                key={item.num}
                                className="group rounded-3xl border border-white/12 bg-[#1c1f24]/95 p-6 shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E87524]/70"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E87524]/15 font-mono text-sm font-extrabold text-[#E87524] ring-1 ring-[#E87524]/35">
                                        {item.num}
                                    </span>
                                    <span className="h-0.5 w-8 rounded-full bg-white/15 transition-colors group-hover:bg-[#E87524]" />
                                </div>
                                <h4 className="mt-4 font-display text-base font-extrabold uppercase tracking-tight text-white">
                                    {item.title}
                                </h4>
                                <p className="mt-2 text-xs leading-relaxed text-[#b8b8b8] sm:text-sm">
                                    {item.detail}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Verified Metric Cards with Animated Counters */}
                    <div className="stats-grid-wrap mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {STATS.map((st) => (
                            <div
                                key={st.label}
                                className="stat-card-reveal group relative overflow-hidden rounded-3xl border border-white/12 bg-[#202020]/95 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E87524]/60"
                            >
                                <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#E87524]/12 blur-xl transition-transform duration-500 group-hover:scale-150" />
                                {st.value !== null ? (
                                    <div
                                        className="stat-counter font-display text-5xl font-extrabold tracking-tight text-[#E87524] sm:text-6xl"
                                        data-target={st.value}
                                        data-suffix={st.suffix}
                                    >
                                        0{st.suffix}
                                    </div>
                                ) : (
                                    <div className="font-display text-5xl font-extrabold tracking-tight text-[#E87524] sm:text-6xl">
                                        {st.display}
                                    </div>
                                )}
                                <div className="mt-2 font-mono text-xs font-bold uppercase tracking-widest text-white">
                                    {st.label}
                                </div>
                                <p className="mt-3 text-sm leading-relaxed text-[#A6A6A6]">{st.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Interactive 4-State Service Footprint with Full-Section Transport Video Background */}
                <div
                    ref={footprintRef}
                    className="relative mt-16 overflow-hidden rounded-3xl border border-white/15 bg-[#16181c] p-6 shadow-2xl sm:p-10"
                >
                    {/* Full-section highway & RCC pipe transportation video background */}
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                        {!footprintVideoFailed ? (
                            <video
                                ref={footprintVideoRef}
                                src={SITE_CONFIG.logisticsVideoSrc}
                                poster={assetUrl('assets/images/infra-highway.jpg')}
                                autoPlay
                                muted
                                loop
                                playsInline
                                preload="metadata"
                                onError={() => setFootprintVideoFailed(true)}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <img
                                src={assetUrl('assets/images/infra-highway.jpg')}
                                alt=""
                                className="h-full w-full object-cover"
                            />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/86 via-[#111111]/72 to-[#111111]/64" />
                    </div>

                    <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                        <div className="lg:col-span-5">
                            <div className="inline-flex items-center gap-2 rounded-full border border-[#E87524]/40 bg-[#111111]/70 px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-[#E87524] backdrop-blur-sm">
                                <MapPin className="h-4 w-4" />
                                Regional Infrastructure Footprint
                            </div>
                            <h4 className="mt-3 font-display text-2xl font-extrabold uppercase text-white drop-shadow sm:text-3xl">
                                Serving 4 South Indian States
                            </h4>
                            <p className="mt-2 text-sm leading-relaxed text-[#e0e0e0]">
                                Tamil Nadu · Andhra Pradesh · Kerala · Karnataka — Select a state to inspect regional
                                supply coverage across civil, NHAI, and PWD infrastructure projects.
                            </p>

                            <div className="mt-5 grid grid-cols-2 gap-3">
                                {STATES.map((st, idx) => (
                                    <button
                                        key={st.name}
                                        type="button"
                                        onClick={() => setActiveState(idx)}
                                        className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-bold backdrop-blur-md transition-all ${
                                            activeState === idx
                                                ? 'border-[#E87524] bg-[#E87524]/25 text-white shadow-lg'
                                                : 'border-white/15 bg-[#111111]/75 text-[#d4d4d4] hover:border-white/35 hover:text-white'
                                        }`}
                                    >
                                        <span>{st.name}</span>
                                        <span
                                            className={`font-mono text-[10px] ${
                                                activeState === idx ? 'text-[#E87524]' : 'text-white/55'
                                            }`}
                                        >
                                            0{idx + 1}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="lg:col-span-7">
                            <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/15 bg-[#111111]/78 p-6 shadow-xl backdrop-blur-md sm:flex-row">
                                <svg
                                    className="h-60 w-52 shrink-0"
                                    viewBox="40 20 270 380"
                                    role="img"
                                    aria-label="Supply corridor across Tamil Nadu, Andhra Pradesh, Kerala and Karnataka"
                                >
                                    <path
                                        onClick={() => setActiveState(3)}
                                        className="cursor-pointer transition-all duration-300"
                                        fill={activeState === 3 ? '#E87524' : '#3a3a3a'}
                                        fillOpacity={activeState === 3 ? 0.85 : 0.45}
                                        stroke="#ffffff"
                                        strokeOpacity="0.55"
                                        strokeWidth="2"
                                        d="M60 60L120 40L175 70L170 140L150 190L105 210L85 170L70 110Z"
                                    />
                                    <path
                                        onClick={() => setActiveState(1)}
                                        className="cursor-pointer transition-all duration-300"
                                        fill={activeState === 1 ? '#E87524' : '#3a3a3a'}
                                        fillOpacity={activeState === 1 ? 0.85 : 0.45}
                                        stroke="#ffffff"
                                        strokeOpacity="0.55"
                                        strokeWidth="2"
                                        d="M175 70L235 50L290 90L260 160L215 200L175 205L150 190L170 140Z"
                                    />
                                    <path
                                        onClick={() => setActiveState(0)}
                                        className="cursor-pointer transition-all duration-300"
                                        fill={activeState === 0 ? '#E87524' : '#3a3a3a'}
                                        fillOpacity={activeState === 0 ? 0.85 : 0.45}
                                        stroke="#ffffff"
                                        strokeOpacity="0.55"
                                        strokeWidth="2"
                                        d="M150 190L175 205L215 200L235 230L215 300L175 380L140 330L120 280L115 225L105 210Z"
                                    />
                                    <path
                                        onClick={() => setActiveState(2)}
                                        className="cursor-pointer transition-all duration-300"
                                        fill={activeState === 2 ? '#E87524' : '#3a3a3a'}
                                        fillOpacity={activeState === 2 ? 0.85 : 0.45}
                                        stroke="#ffffff"
                                        strokeOpacity="0.55"
                                        strokeWidth="2"
                                        d="M85 185L105 210L115 225L120 280L140 330L118 300L92 250L78 205Z"
                                    />

                                    <path
                                        d="M170 274 Q205 196 215 118 Q155 188 102 256 Q102 185 115 118"
                                        fill="none"
                                        stroke="#E87524"
                                        strokeWidth="3"
                                        strokeDasharray="7 6"
                                        strokeLinecap="round"
                                    />
                                    {!reducedMotion && (
                                        <circle r="6" fill="#E87524" stroke="#ffffff" strokeWidth="2">
                                            <animateMotion
                                                dur="6s"
                                                repeatCount="indefinite"
                                                path="M170 274 Q205 196 215 118 Q155 188 102 256 Q102 185 115 118"
                                            />
                                        </circle>
                                    )}

                                    {STATES.map((st, idx) => (
                                        <g key={st.code} onClick={() => setActiveState(idx)} className="cursor-pointer">
                                            <circle
                                                cx={st.cx}
                                                cy={st.cy}
                                                r={activeState === idx ? 8 : 5}
                                                fill={activeState === idx ? '#E87524' : '#ffffff'}
                                                stroke="#111111"
                                                strokeWidth="2"
                                            />
                                            <text
                                                x={st.cx - 12}
                                                y={st.cy - 12}
                                                fill="#ffffff"
                                                fontSize="11"
                                                fontWeight="800"
                                            >
                                                0{idx + 1}·{st.code}
                                            </text>
                                        </g>
                                    ))}
                                </svg>

                                <div className="flex-1">
                                    <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#E87524]">
                                        0{activeState + 1} · Supply Region
                                    </div>
                                    <h5 className="mt-1 font-display text-2xl font-extrabold text-white">
                                        {STATES[activeState].name}
                                    </h5>
                                    <p className="mt-3 text-sm leading-relaxed text-[#d4d4d4]">
                                        {STATES[activeState].note}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
