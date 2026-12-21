import React from 'react';
import { NAV_LINKS, PRODUCTS, SITE_CONFIG } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';

export function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="relative overflow-hidden border-t border-white/10 bg-[#0d0e11] text-white">
            {/* Subtle RCC concrete texture & atmospheric rim-lit pipe bore visuals */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                    backgroundImage: `url(${assetUrl('assets/textures/concrete_diff.jpg')})`,
                    backgroundSize: '420px 420px',
                }}
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-32 -right-20 h-[420px] w-[420px] rounded-full border-[46px] border-[#A6A6A6]/12 shadow-[inset_0_0_80px_rgba(0,0,0,0.9),0_0_70px_rgba(232,117,36,0.12)]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 right-44 h-[290px] w-[290px] rounded-full border-[32px] border-[#E87524]/10 shadow-[inset_0_0_60px_rgba(0,0,0,0.85)]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 top-10 h-[300px] w-[300px] rounded-full border-[36px] border-white/[0.04] bg-[radial-gradient(circle,rgba(232,117,36,0.08)_0%,transparent_70%)]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090a0c] via-[#111111]/75 to-transparent"
            />

            <div className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
                    {/* Brand Intro & Original PRV Logo */}
                    <div className="lg:col-span-4">
                        <a
                            href="#hero"
                            className="inline-flex items-center rounded-2xl bg-white/95 px-4 py-2.5 shadow-md"
                            aria-label="PRV Spun Pipe"
                        >
                            <img
                                src={SITE_CONFIG.logoSrc}
                                alt="PRV Spun Pipe"
                                className="h-10 w-auto object-contain sm:h-12"
                            />
                        </a>
                        <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A6A6A6]">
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
                                        className="text-sm text-[#A6A6A6] transition-colors hover:text-[#E87524]"
                                    >
                                        {link.label}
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
                                        className="text-sm text-[#A6A6A6] transition-colors hover:text-[#E87524]"
                                    >
                                        {p.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Placeholders & Social */}
                    <div className="lg:col-span-3">
                        <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-[#E87524]">
                            Contact &amp; Coverage
                        </h4>
                        <div className="mt-4 space-y-2.5 text-sm text-[#A6A6A6]">
                            <p className="font-semibold text-white">{SITE_CONFIG.contact.regionLabel}</p>
                            <p>{SITE_CONFIG.contact.address}</p>
                            <p>{SITE_CONFIG.contact.phone}</p>
                            <p>{SITE_CONFIG.contact.email}</p>
                        </div>
                        <div className="mt-5 flex gap-3">
                            {SITE_CONFIG.social.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:border-[#E87524] hover:text-[#E87524]"
                                >
                                    {s.label}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#A6A6A6] sm:flex-row">
                    <p>© {year} PRV Spun Pipe. All rights reserved.</p>
                    <p className="font-mono font-semibold uppercase tracking-wider text-white/90">
                        PRV SPUN PIPE – ENGINEERING STRENGTH FOR TOMORROW.
                    </p>
                </div>
            </div>
        </footer>
    );
}
