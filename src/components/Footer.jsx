import React from 'react';
import { NAV_LINKS, PRODUCTS, SITE_CONFIG } from '../data/siteData';

export function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="border-t border-white/10 bg-[#102B46] text-white">
            <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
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
                                alt="PRV Spun Pipe - Strength that Lasts Generations"
                                className="h-10 w-auto object-contain sm:h-12"
                            />
                        </a>
                        <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#AEB8C2]">
                            Trusted manufacturer and supplier of Concrete Drainage Pipes, Concrete Spun Pipes, Hume Pipes,
                            RCC Pipes and Infrastructure Products with over 30 years of industry experience across South India.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div className="lg:col-span-2">
                        <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-[#E8B64B]">
                            Navigation
                        </h4>
                        <ul className="mt-4 space-y-2.5">
                            {NAV_LINKS.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className="text-sm text-[#AEB8C2] transition-colors hover:text-[#F07828]"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Products */}
                    <div className="lg:col-span-3">
                        <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-[#E8B64B]">
                            Precast Products
                        </h4>
                        <ul className="mt-4 space-y-2.5">
                            {PRODUCTS.map((p) => (
                                <li key={p.id}>
                                    <a
                                        href="#products"
                                        className="text-sm text-[#AEB8C2] transition-colors hover:text-[#F07828]"
                                    >
                                        {p.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Configurable Contact & Social */}
                    <div className="lg:col-span-3">
                        <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-[#E8B64B]">
                            Contact &amp; Coverage
                        </h4>
                        <div className="mt-4 space-y-2.5 text-sm text-[#AEB8C2]">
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
                                    className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-[#F7F8FA] transition hover:border-[#F07828] hover:text-[#F07828]"
                                >
                                    {s.label}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#AEB8C2] sm:flex-row">
                    <p>© {year} PRV Spun Pipe. All rights reserved.</p>
                    <p>Strength that Lasts Generations · Tamil Nadu · Andhra Pradesh · Kerala · Karnataka</p>
                </div>
            </div>
        </footer>
    );
}
