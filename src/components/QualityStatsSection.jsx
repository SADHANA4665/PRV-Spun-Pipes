import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, CheckCircle2, FileCheck2, MapPin } from 'lucide-react';
import { INFRASTRUCTURE_SECTORS, QUALITY_HIGHLIGHTS, STATS } from '../data/siteData';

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
    const [activeState, setActiveState] = useState(0);

    // Automatic smooth route flow cycling through TN -> AP -> KL -> KA unless user pauses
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
            className="relative overflow-hidden bg-gradient-to-b from-[#16426e] via-[#123559] to-[#102B46] py-24 text-white sm:py-32"
        >
            {/* Scrolling Industrial Capability Marquee */}
            <div className="mb-20 overflow-hidden border-y border-white/10 bg-white/[0.03] py-4">
                <div className="animate-marquee items-center gap-10">
                    {[...INFRASTRUCTURE_SECTORS, ...INFRASTRUCTURE_SECTORS].map((s, idx) => (
                        <div key={`${s.id}-${idx}`} className="flex items-center gap-6 whitespace-nowrap">
                            <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-[#F7F8FA]/80">
                                {s.title}
                            </span>
                            <span className="h-1.5 w-1.5 rounded-full bg-[#F07828]" />
                        </div>
                    ))}
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                {/* Quality & Bureau Veritas Certification Block */}
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-6">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#E8B64B]/40 bg-[#E8B64B]/10 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-[#E8B64B]">
                            <Award className="h-3.5 w-3.5" />
                            Quality &amp; Certification
                        </span>
                        <h2 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
                            QUALITY YOU CAN BUILD ON.
                        </h2>
                        <p className="mt-4 text-base leading-relaxed text-[#AEB8C2]">
                            Every RCC pipe and precast unit reflects over three decades of manufacturing discipline,
                            supported by Bureau Veritas Certifications and rigorous process-level inspection.
                        </p>

                        <ul className="mt-7 space-y-3">
                            {QUALITY_HIGHLIGHTS.map((item) => (
                                <li key={item} className="flex items-start gap-3 text-sm text-[#F7F8FA] sm:text-base">
                                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#F07828]" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Clean Bureau Veritas Certification Showcase Panel (zero invented cert numbers) */}
                    <div className="lg:col-span-6">
                        <div className="glass-navy relative overflow-hidden rounded-3xl p-7 shadow-2xl sm:p-9">
                            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#E8B64B] to-[#F07828] text-[#102B46] shadow-lg">
                                        <FileCheck2 className="h-8 w-8" />
                                    </div>
                                    <div>
                                        <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#E8B64B]">
                                            Quality Assurance
                                        </div>
                                        <h3 className="font-display text-2xl font-extrabold text-white">
                                            Bureau Veritas Certifications
                                        </h3>
                                    </div>
                                </div>
                            </div>

                            <p className="mt-5 text-sm leading-relaxed text-[#AEB8C2]">
                                Our commitment to quality is supported by Bureau Veritas Certifications across our concrete
                                drainage pipes, spun pipes, Hume pipes, and precast infrastructure product manufacturing.
                            </p>

                            <div className="mt-6 rounded-2xl border border-dashed border-white/25 bg-white/[0.04] p-5 text-center">
                                <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#E8B64B]">
                                    Authorized Certification Artwork Slot
                                </div>
                                <p className="mt-1.5 text-xs leading-relaxed text-[#AEB8C2]">
                                    Ready to display official Bureau Veritas certificate scan or authorized certification artwork
                                    supplied by PRV Spun Pipe. No unverified certificate numbers or claims are displayed.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Why Choose PRV Spun Pipe — Animated Statistics Grid */}
                <div className="mt-24">
                    <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div>
                            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#F07828]">
                                Why Choose PRV Spun Pipe
                            </span>
                            <h3 className="mt-2 font-display text-2xl font-extrabold uppercase sm:text-4xl">
                                PROVEN SCALE ACROSS SOUTH INDIA
                            </h3>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {STATS.map((st) => (
                            <div
                                key={st.label}
                                className="group relative overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F07828]/50"
                            >
                                <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#F07828]/10 blur-xl transition-transform duration-500 group-hover:scale-150" />
                                {st.value !== null ? (
                                    <div
                                        className="stat-counter font-display text-5xl font-extrabold tracking-tight text-[#E8B64B] sm:text-6xl"
                                        data-target={st.value}
                                        data-suffix={st.suffix}
                                    >
                                        0{st.suffix}
                                    </div>
                                ) : (
                                    <div className="font-display text-5xl font-extrabold tracking-tight text-[#E8B64B] sm:text-6xl">
                                        {st.display}
                                    </div>
                                )}
                                <div className="mt-2 font-mono text-xs font-bold uppercase tracking-widest text-[#F07828]">
                                    {st.label}
                                </div>
                                <p className="mt-3 text-sm leading-relaxed text-[#AEB8C2]">{st.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Interactive 4-State Service Footprint */}
                <div className="mt-16 rounded-3xl border border-white/12 bg-white/[0.03] p-6 sm:p-10">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                        <div className="lg:col-span-5">
                            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#E8B64B]">
                                <MapPin className="h-4 w-4 text-[#F07828]" />
                                Regional Infrastructure Network
                            </div>
                            <h4 className="mt-2 font-display text-2xl font-extrabold uppercase sm:text-3xl">
                                Serving 4 Southern States
                            </h4>
                            <p className="mt-2 text-sm leading-relaxed text-[#AEB8C2]">
                                Select a state to inspect regional infrastructure coverage for civil, NHAI, and PWD works.
                            </p>

                            <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-[#AEB8C2]">
                                <span>Route Sequence:</span>
                                <span className="font-mono text-[#E8B64B]">
                                    Tamil Nadu → Andhra Pradesh → Kerala → Karnataka
                                </span>
                            </div>

                            <div className="mt-4 grid grid-cols-2 gap-3">
                                {STATES.map((st, idx) => (
                                    <button
                                        key={st.name}
                                        type="button"
                                        onClick={() => setActiveState(idx)}
                                        className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-bold transition-all ${activeState === idx
                                                ? 'border-[#E8B64B] bg-[#1769AA]/40 text-white shadow-lg'
                                                : 'border-white/10 bg-white/5 text-[#AEB8C2] hover:border-white/25 hover:text-white'
                                            }`}
                                    >
                                        <span>{st.name}</span>
                                        <span
                                            className={`font-mono text-[10px] ${activeState === idx ? 'text-[#F07828]' : 'text-white/40'
                                                }`}
                                        >
                                            0{idx + 1}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="lg:col-span-7">
                            <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/10 bg-[#0b1d30] p-6 sm:flex-row">
                                <svg
                                    className="h-60 w-52 shrink-0"
                                    viewBox="40 20 270 380"
                                    role="img"
                                    aria-label="Animated logistics flow across Tamil Nadu, Andhra Pradesh, Kerala and Karnataka"
                                >
                                    {/* Karnataka (index 3) */}
                                    <path
                                        onClick={() => setActiveState(3)}
                                        className="cursor-pointer transition-all duration-300"
                                        fill={activeState === 3 ? '#F07828' : '#1769AA'}
                                        fillOpacity={activeState === 3 ? 0.85 : 0.32}
                                        stroke="#ffffff"
                                        strokeOpacity="0.6"
                                        strokeWidth="2"
                                        d="M60 60L120 40L175 70L170 140L150 190L105 210L85 170L70 110Z"
                                    />
                                    {/* Andhra Pradesh (index 1) */}
                                    <path
                                        onClick={() => setActiveState(1)}
                                        className="cursor-pointer transition-all duration-300"
                                        fill={activeState === 1 ? '#F07828' : '#1769AA'}
                                        fillOpacity={activeState === 1 ? 0.85 : 0.32}
                                        stroke="#ffffff"
                                        strokeOpacity="0.6"
                                        strokeWidth="2"
                                        d="M175 70L235 50L290 90L260 160L215 200L175 205L150 190L170 140Z"
                                    />
                                    {/* Tamil Nadu (index 0) */}
                                    <path
                                        onClick={() => setActiveState(0)}
                                        className="cursor-pointer transition-all duration-300"
                                        fill={activeState === 0 ? '#F07828' : '#1769AA'}
                                        fillOpacity={activeState === 0 ? 0.85 : 0.32}
                                        stroke="#ffffff"
                                        strokeOpacity="0.6"
                                        strokeWidth="2"
                                        d="M150 190L175 205L215 200L235 230L215 300L175 380L140 330L120 280L115 225L105 210Z"
                                    />
                                    {/* Kerala (index 2) */}
                                    <path
                                        onClick={() => setActiveState(2)}
                                        className="cursor-pointer transition-all duration-300"
                                        fill={activeState === 2 ? '#F07828' : '#1769AA'}
                                        fillOpacity={activeState === 2 ? 0.85 : 0.32}
                                        stroke="#ffffff"
                                        strokeOpacity="0.6"
                                        strokeWidth="2"
                                        d="M85 185L105 210L115 225L120 280L140 330L118 300L92 250L78 205Z"
                                    />

                                    {/* Animated Highway Supply Route: TN -> AP -> KL -> KA */}
                                    <path
                                        id="prvRoutePath"
                                        d="M170 274 Q205 196 215 118 Q155 188 102 256 Q102 185 115 118"
                                        fill="none"
                                        stroke="#E8B64B"
                                        strokeWidth="3"
                                        strokeDasharray="7 6"
                                        strokeLinecap="round"
                                    />
                                    {!reducedMotion && (
                                        <circle r="6" fill="#F07828" stroke="#ffffff" strokeWidth="2">
                                            <animateMotion
                                                dur="6s"
                                                repeatCount="indefinite"
                                                path="M170 274 Q205 196 215 118 Q155 188 102 256 Q102 185 115 118"
                                            />
                                        </circle>
                                    )}

                                    {/* State Hub Nodes */}
                                    {STATES.map((st, idx) => (
                                        <g key={st.code} onClick={() => setActiveState(idx)} className="cursor-pointer">
                                            <circle
                                                cx={st.cx}
                                                cy={st.cy}
                                                r={activeState === idx ? 8 : 5}
                                                fill={activeState === idx ? '#E8B64B' : '#ffffff'}
                                                stroke="#102B46"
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
                                    <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#E8B64B]">
                                        Stop 0{activeState + 1} · Active Freight Corridor
                                    </div>
                                    <h5 className="mt-1 font-display text-2xl font-extrabold text-white">
                                        {STATES[activeState].name}
                                    </h5>
                                    <p className="mt-3 text-sm leading-relaxed text-[#AEB8C2]">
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
