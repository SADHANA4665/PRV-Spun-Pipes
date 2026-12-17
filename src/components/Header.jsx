import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../data/siteData';

export function Header({ scrolled, progressBarRef }) {
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleNavClick = (e, href) => {
        e.preventDefault();
        setMobileOpen(false);
        const el = document.querySelector(href);
        if (el) {
            if (window.__prvLenis) {
                window.__prvLenis.scrollTo(el, { duration: 1.0 });
            } else {
                el.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return (
        <header
            className={`fixed left-0 right-0 top-0 z-40 transition-all duration-500 ${scrolled
                    ? 'border-b border-white/15 bg-[#102B46]/85 py-2.5 shadow-[0_10px_35px_rgba(8,21,35,0.35)] backdrop-blur-xl'
                    : 'bg-gradient-to-b from-[#102B46]/75 via-[#102B46]/30 to-transparent py-4'
                }`}
        >
            {/* Top Scroll Progress Bar (updated directly via ref for 0-re-render scrolling) */}
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10">
                <div
                    ref={progressBarRef}
                    className="h-full bg-gradient-to-r from-[#1769AA] via-[#E8B64B] to-[#F07828]"
                    style={{ width: '0%' }}
                />
            </div>

            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
                {/* Authentic PRV Spun Pipe Logo — Unaltered Colors & Proportions */}
                <a
                    href="#hero"
                    onClick={(e) => handleNavClick(e, '#hero')}
                    className="group inline-flex items-center rounded-xl bg-white/95 px-3 py-1.5 shadow-md ring-1 ring-black/5 transition-transform duration-300 hover:scale-[1.02]"
                    aria-label="PRV Spun Pipe Home"
                >
                    <img
                        src={SITE_CONFIG.logoSrc}
                        alt="PRV Spun Pipe - Strength that Lasts Generations"
                        className="h-8 w-auto object-contain sm:h-10 md:h-11"
                    />
                </a>

                {/* Desktop Navigation */}
                <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
                    {NAV_LINKS.slice(0, -1).map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={(e) => handleNavClick(e, link.href)}
                            className="text-sm font-semibold text-[#F7F8FA]/90 transition-colors duration-200 hover:text-[#E8B64B]"
                        >
                            {link.label}
                        </a>
                    ))}
                    <a
                        href="#contact"
                        onClick={(e) => handleNavClick(e, '#contact')}
                        data-magnetic="true"
                        className="rounded-full bg-gradient-to-r from-[#F07828] to-[#E8B64B] px-5 py-2.5 text-sm font-bold text-[#102B46] shadow-lg transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[#F07828]/35"
                    >
                        Contact Us
                    </a>
                </nav>

                {/* Mobile Hamburger */}
                <button
                    type="button"
                    onClick={() => setMobileOpen((v) => !v)}
                    aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-[#102B46]/80 text-white lg:hidden"
                >
                    {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
            </div>

            {/* Mobile Navigation Drawer */}
            {mobileOpen && (
                <div className="border-t border-white/10 bg-[#102B46]/95 px-5 py-6 backdrop-blur-xl lg:hidden">
                    <div className="flex flex-col gap-3">
                        {NAV_LINKS.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={(e) => handleNavClick(e, link.href)}
                                className="rounded-xl px-4 py-3 text-base font-semibold text-white transition hover:bg-white/10 hover:text-[#E8B64B]"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
}
