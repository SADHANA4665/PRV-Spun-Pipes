import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, MapPin, ShieldCheck } from 'lucide-react';
import { COMPANY_CONTENT, SITE_CONFIG } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

gsap.registerPlugin(ScrollTrigger);

export function CompanyIntroSection({ reducedMotion }) {
    const sectionRef = useRef(null);
    const imgRef = useRef(null);
    const countRef = useRef(null);

    useEffect(() => {
        if (reducedMotion) return;

        const ctx = gsap.context(() => {
            if (imgRef.current) {
                gsap.fromTo(
                    imgRef.current,
                    { scale: 1.08, yPercent: -4 },
                    {
                        scale: 1.0,
                        yPercent: 4,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: true,
                        },
                    }
                );
            }

            if (countRef.current) {
                const obj = { val: 0 };
                gsap.to(obj, {
                    val: 30,
                    duration: 1.6,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: countRef.current,
                        start: 'top 85%',
                        once: true,
                    },
                    onUpdate: () => {
                        if (countRef.current) {
                            countRef.current.textContent = `${Math.round(obj.val)}+`;
                        }
                    },
                });
            }

            gsap.from('.intro-reveal', {
                y: 28,
                opacity: 0,
                duration: 0.85,
                stagger: 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 76%',
                    once: true,
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, [reducedMotion]);

    return (
        <section
            id="about"
            ref={sectionRef}
            className="relative overflow-hidden bg-[#F5F5F2] py-24 text-[#111111] sm:py-32"
        >
            {/* Subtle authentic brushed concrete texture backdrop */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                    backgroundImage: `url(${assetUrl('assets/textures/concrete_diff.jpg')})`,
                    backgroundSize: '420px 420px',
                }}
            />

            <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
                {/* Left: Authentic PRV Factory & Pipe Yard Photograph */}
                <div className="relative lg:col-span-6">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-[#202020] shadow-[0_24px_70px_rgba(17,17,17,0.18)]">
                        <img
                            ref={imgRef}
                            src={SITE_CONFIG.heroPosterSrc}
                            alt="PRV Spun Pipe precast concrete pipe manufacturing yard with gantry crane and engineers"
                            loading="lazy"
                            className="h-full w-full object-cover will-change-transform"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent" />

                        {/* Floating 30+ Years Experience Card */}
                        <div className="glass-dark absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl p-4 text-white sm:bottom-5 sm:left-5 sm:right-auto sm:min-w-[290px] sm:p-5">
                            <div>
                                <div
                                    ref={countRef}
                                    className="font-display text-4xl font-extrabold tracking-tight text-[#E87524] sm:text-5xl"
                                >
                                    30+
                                </div>
                                <div className="mt-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#A6A6A6]">
                                    Years of Industry Experience
                                </div>
                            </div>
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E87524] text-white shadow-lg">
                                <Award className="h-6 w-6" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Editorial Company Copy */}
                <div className="lg:col-span-6">
                    <span className="intro-reveal inline-flex items-center gap-2 rounded-full border border-[#111111]/12 bg-white px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-[#E87524] shadow-sm">
                        About PRV Spun Pipe
                    </span>
                    <h2 className="intro-reveal mt-4 font-display text-3xl font-extrabold uppercase leading-[1.02] tracking-tight text-[#111111] sm:text-5xl">
                        {COMPANY_CONTENT.headline}
                    </h2>

                    <div className="intro-reveal mt-6 space-y-4 text-base leading-relaxed text-[#2d2d2d] sm:text-[17px]">
                        {COMPANY_CONTENT.paragraphs.map((p, idx) => (
                            <p key={idx}>{p}</p>
                        ))}
                    </div>

                    <div className="intro-reveal mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="flex items-start gap-3 rounded-2xl border border-[#111111]/10 bg-white p-4 shadow-sm">
                            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E87524]" />
                            <div>
                                <div className="text-sm font-bold text-[#111111]">4 South Indian States</div>
                                <div className="mt-0.5 text-xs text-[#555555]">
                                    Tamil Nadu, Andhra Pradesh, Kerala &amp; Karnataka
                                </div>
                            </div>
                        </div>
                        <div className="flex items-start gap-3 rounded-2xl border border-[#111111]/10 bg-white p-4 shadow-sm">
                            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#E87524]" />
                            <div>
                                <div className="text-sm font-bold text-[#111111]">Bureau Veritas Certified</div>
                                <div className="mt-0.5 text-xs text-[#555555]">
                                    Civil, NHAI, PWD &amp; Major Infrastructure Supply
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
