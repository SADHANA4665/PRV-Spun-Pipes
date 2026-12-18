import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../data/siteData';

export function Header({ scrolled, progressBarRef }) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeHref, setActiveHref] = useState('#hero');

    useEffect(() => {
        const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(Boolean);
        if (sections.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveHref(`#${entry.target.id}`);
                    }
                });
            },
            { rootMargin: '-35% 0px -55% 0px' }
        );

        sections.forEach((sec) => observer.observe(sec));
        return () => observer.disconnect();
    }, []);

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
            className={`fixed left-0 right-0 top-0 z-40 transition-all duration-500 ${
                scrolled
                    ? 'border-b border-white/10 bg-[#111111]/90 py-2.5 shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-xl'
                    : 'bg-gradient-to-b from-[#111111]/75 via-[#111111]/30 to-transparent py-4'
            }`}
        >
            {/* Top Scroll Progress Bar */}
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10">
                <div
                    ref={progressBarRef}
                    className="h-full bg-gradient-to-r from-[#A6A6A6] via-[#E87524] to-[#ffffff]"
                    style={{ width: '0%' }}
                />
            </div>

            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
                {/* Authentic PRV Spun Pipe Logo */}
                <a
                    href="#hero"
                    onClick={(e) => handleNavClick(e, '#hero')}
                    className="group inline-flex items-center rounded-xl bg-white/95 px-3 py-1.5 shadow-md ring-1 ring-black/5 transition-transform duration-300 hover:scale-[1.02]"
                    aria-label="PRV Spun Pipe Home"
                >
                    <img
                        src={SITE_CONFIG.logoSrc}
                        alt="PRV Spun Pipe"
                        className="h-8 w-auto object-contain sm:h-10"
                    />
                </a>

                {/* Desktop Navigation */}
                <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Main navigation">
                    {NAV_LINKS.map((link) => {
                        const isActive = activeHref === link.href;
                        return (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={(e) => handleNavClick(e, link.href)}
                                className={`relative text-xs font-semibold uppercase tracking-wider transition-colors duration-200 xl:text-sm ${
                                    isActive ? 'text-[#E87524]' : 'text-white/90 hover:text-[#E87524]'
                                }`}
                            >
                                {link.label}
                                {isActive && (
                                    <span className="absolute -bottom-1.5 left-0 right-0 h-0.5 rounded-full bg-[#E87524]" />
                                )}
                            </a>
                        );
                    })}
                    <a
                        href="#contact"
                        onClick={(e) => handleNavClick(e, '#contact')}
                        data-magnetic="true"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#E87524] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f08336]"
                    >
                        <span>Enquire Now</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                </nav>

                {/* Mobile Hamburger */}
                <button
                    type="button"
                    onClick={() => setMobileOpen((v) => !v)}
                    aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-[#111111]/80 text-white lg:hidden"
                >
                    {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
            </div>

            {/* Mobile Navigation Drawer */}
            {mobileOpen && (
                <div className="border-t border-white/10 bg-[#111111]/95 px-5 py-6 backdrop-blur-xl lg:hidden">
                    <div className="flex flex-col gap-2">
                        {NAV_LINKS.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={(e) => handleNavClick(e, link.href)}
                                className={`rounded-xl px-4 py-3 text-base font-semibold transition hover:bg-white/10 ${
                                    activeHref === link.href ? 'text-[#E87524]' : 'text-white'
                                }`}
                            >
                                {link.label}
                            </a>
                        ))}
                        <a
                            href="#contact"
                            onClick={(e) => handleNavClick(e, '#contact')}
                            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#E87524] px-5 py-3 text-sm font-bold uppercase tracking-wider text-white"
                        >
                            <span>Enquire Now</span>
                            <ArrowUpRight className="h-4 w-4" />
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}
