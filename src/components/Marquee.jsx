import React from 'react';

const MARQUEE_ITEMS = [
    'ENGINEERED FOR INFRASTRUCTURE',
    'BUILT ON TRUST',
    'QUALITY THAT LASTS',
    'POWERING PROGRESS',
];

export function Marquee() {
    return (
        <div
            aria-label="PRV Spun Pipe capabilities"
            className="relative overflow-hidden border-y border-white/10 bg-[#202020] py-5 text-white"
        >
            <div className="animate-marquee items-center gap-10">
                {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
                    <div key={`${text}-${idx}`} className="flex items-center gap-10 whitespace-nowrap">
                        <span className="font-display text-lg font-extrabold uppercase tracking-[0.16em] text-white/90 sm:text-2xl">
                            {text}
                        </span>
                        <span className="text-xl font-bold text-[#E87524]" aria-hidden="true">
                            •
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
