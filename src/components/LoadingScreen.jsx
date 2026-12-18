import React, { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../data/siteData';

export function LoadingScreen({ ready }) {
    const [progress, setProgress] = useState(25);
    const [dismissed, setDismissed] = useState(false);

    useEffect(() => {
        const tick = setInterval(() => {
            setProgress((prev) => (prev < 90 ? prev + 14 : prev));
        }, 90);
        const safety = setTimeout(() => {
            setProgress(100);
            setTimeout(() => setDismissed(true), 240);
        }, 700);
        return () => {
            clearInterval(tick);
            clearTimeout(safety);
        };
    }, []);

    useEffect(() => {
        if (!ready) return;
        setProgress(100);
        const t = setTimeout(() => setDismissed(true), 220);
        return () => clearTimeout(t);
    }, [ready]);

    if (dismissed) return null;

    return (
        <div
            aria-hidden="true"
            className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#111111] px-6 text-center transition-opacity duration-500 ${
                progress >= 100 ? 'pointer-events-none opacity-0' : 'opacity-100'
            }`}
        >
            <img
                src={SITE_CONFIG.logoSrc}
                alt="PRV Spun Pipe"
                className="mb-6 h-14 w-auto rounded-2xl bg-white px-4 py-2 object-contain shadow-xl"
            />
            <div className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-[#E87524]">
                PRV SPUN PIPE
            </div>
            <p className="mt-2 font-display text-lg font-bold tracking-wide text-white sm:text-2xl">
                ENGINEERING STRENGTH FOR TOMORROW.
            </p>
            <div className="mt-6 h-1 w-56 overflow-hidden rounded-full bg-white/15">
                <div
                    className="h-full bg-gradient-to-r from-[#A6A6A6] via-[#E87524] to-white transition-all duration-200"
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    );
}
