import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, PRODUCTS, SITE_CONFIG } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

export function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="relative overflow-hidden border-t border-white/15 bg-[#0b0c0f] text-white">
            {/* Ambient Underground RCC Pipe Engineering Backdrop + Concrete Texture */}
            <img
                src={assetUrl('assets/underground-rcc-installation.png')}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.12]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                    backgroundImage: `url(${assetUrl('assets/textures/concrete_diff.jpg')})`,
                    backgroundSize: '420px 420px',
                }}
            />

            {/* Architectural 3D Shaded Concentric RCC Pipe Bore Elements */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-36 -right-24 h-[440px] w-[440px] rounded-full border-[50px] border-[#A6A6A6]/14 shadow-[inset_0_0_90px_rgba(0,0,0,0.95),0_0_80px_rgba(232,117,36,0.14)]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 right-44 h-[300px] w-[300px] rounded-full border-[34px] border-[#E87524]/14 shadow-[inset_0_0_65px_rgba(0,0,0,0.9)]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 top-8 h-[310px] w-[310px] rounded-full border-[38px] border-white/[0.05] bg-[radial-gradient(circle,rgba(232,117,36,0.10)_0%,transparent_70%)]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080a] via-[#0e1014]/86 to-[#111318]/92"
            />

            <div className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
                {/* Top Amber Accent Line */}
                <div className="mb-12 flex items-center justify-between gap-4 border-b border-white/10 pb-8">
                    <div className="flex items-center gap-3">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#E87524] shadow-[0_0_12px_#E87524]" />
                        <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#E87524]">
                            IS 458:2003 Compliant · South India Infrastructure Supply
                        </span>
                    </div>
                    <span className="hidden font-mono text-xs font-semibold uppercase tracking-widest text-[#A6A6A6] sm:inline">
                        30+ Years Engineering Excellence
                    </span>
                </div>

                <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
                    {/* Brand Intro & Original PRV Logo */}
                    <div className="lg:col-span-4">
                        <a
                            href="#hero"
                            className="inline-flex items-center rounded-2xl bg-white/95 px-4 py-2.5 shadow-lg transition-transform duration-300 hover:scale-[1.02]"
                            aria-label="PRV Spun Pipe"
                        >
                            <img
                                src={SITE_CONFIG.logoSrc}
                                alt="PRV Spun Pipe"
                                className="h-10 w-auto object-contain sm:h-12"
                            />
                        </a>
                        <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#b4b7bc]">
                            Trusted manufacturer and supplier of Concrete Drainage Pipes, Concrete Spun Pipes, Hume
                            Pipes, RCC Pipes and Infrastructure Products with over 30 years of industry experience
                            across South India.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div className="lg:col-span-2">
                        <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-[#E87524]">
                            Navigation
                        </h4>
                        <ul className="mt-4 space-y-2.5">
                            {NAV_LINKS.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className="group inline-flex items-center gap-1.5 text-sm text-[#b4b7bc] transition-all duration-200 hover:translate-x-1 hover:text-[#E87524]"
                                    >
                                        <span>{link.label}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Product Categories */}
                    <div className="lg:col-span-3">
                        <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-[#E87524]">
                            Product Categories
                        </h4>
                        <ul className="mt-4 space-y-2.5">
                            {PRODUCTS.map((p) => (
                                <li key={p.id}>
                                    <a
                                        href="#products"
                                        className="inline-flex items-center gap-1.5 text-sm text-[#b4b7bc] transition-all duration-200 hover:translate-x-1 hover:text-[#E87524]"
                                    >
                                        <span>{p.name}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Details & Coverage */}
                    <div className="lg:col-span-3">
                        <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-[#E87524]">
                            Contact &amp; Coverage
                        </h4>
                        <div className="mt-4 space-y-2.5 text-sm text-[#b4b7bc]">
                            <p className="font-semibold text-white">{SITE_CONFIG.contact.regionLabel}</p>
                            <p>{SITE_CONFIG.contact.address}</p>
                            <p>{SITE_CONFIG.contact.phone}</p>
                            <p>{SITE_CONFIG.contact.email}</p>
                        </div>
                        <div className="mt-5 flex flex-wrap gap-3">
                            {SITE_CONFIG.social.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.03] px-4 py-1.5 text-xs font-semibold text-white transition-all duration-200 hover:border-[#E87524] hover:bg-[#E87524]/15 hover:text-[#E87524]"
                                >
                                    <span>{s.label}</span>
                                    <ArrowUpRight className="h-3 w-3" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#9ca0a6] sm:flex-row">
                    <p>© {year} PRV Spun Pipe. All rights reserved.</p>
                    <p className="font-mono font-semibold uppercase tracking-wider text-white/90">
                        PRV SPUN PIPE – ENGINEERING STRENGTH FOR TOMORROW.
                    </p>
                </div>
            </div>
        </footer>
    );
}
