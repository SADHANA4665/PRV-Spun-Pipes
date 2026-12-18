import React, { useState } from 'react';
import { ArrowRight, Box } from 'lucide-react';

export function ProductCard({ product, onExplore, isMobile, reducedMotion }) {
    const [hovered, setHovered] = useState(false);
    const [imgError, setImgError] = useState(false);
    const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

    const handlePointerMove = (e) => {
        if (isMobile || reducedMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        setTilt({
            rx: -(py - 0.5) * 8,
            ry: (px - 0.5) * 10,
            gx: Math.round(px * 100),
            gy: Math.round(py * 100),
        });
    };

    const resetTilt = () => {
        setHovered(false);
        setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
    };

    return (
        <article
            onMouseEnter={() => setHovered(true)}
            onMouseMove={handlePointerMove}
            onMouseLeave={resetTilt}
            style={{
                transform:
                    isMobile || reducedMotion
                        ? undefined
                        : `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${hovered ? '-6px' : '0px'})`,
            }}
            className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#111111]/10 bg-white shadow-[0_14px_40px_rgba(17,17,17,0.08)] transition-all duration-300 ease-out hover:border-[#E87524]/60 hover:shadow-[0_26px_65px_rgba(232,117,36,0.16)]"
        >
            {/* Dynamic orange ambient highlight following pointer */}
            <div
                className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                    background: `radial-gradient(380px circle at ${tilt.gx}% ${tilt.gy}%, rgba(232, 117, 36, 0.12), transparent 65%)`,
                }}
            />

            {/* Complete Uncropped Original Product Image Container */}
            <div className="relative flex h-56 w-full items-center justify-center overflow-hidden bg-[#faf6ec] p-4 sm:h-60">
                <span className="absolute left-3.5 top-3.5 z-20 rounded-full bg-[#111111] px-3 py-1 font-mono text-[10px] font-bold tracking-widest text-[#E87524]">
                    {product.code}
                </span>

                {!imgError ? (
                    <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        onError={() => setImgError(true)}
                        className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    />
                ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl bg-[#ecebe4] text-[#111111]">
                        <Box className="h-10 w-10 text-[#E87524]" />
                        <span className="mt-2 font-display text-sm font-bold">{product.name}</span>
                    </div>
                )}
            </div>

            {/* Card Copy & CTA */}
            <div className="relative z-20 flex flex-1 flex-col justify-between p-6">
                <div>
                    <h3 className="font-display text-xl font-extrabold text-[#111111] transition-colors group-hover:text-[#E87524]">
                        {product.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4b4b4b]">{product.shortDesc}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#111111]/10 pt-4">
                    <button
                        type="button"
                        onClick={() => onExplore(product)}
                        className="inline-flex items-center gap-2 text-sm font-extrabold text-[#E87524] transition-all duration-300 hover:gap-3"
                    >
                        <span>Explore Product</span>
                        <ArrowRight className="h-4 w-4" />
                    </button>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#A6A6A6]">
                        3D Inspect
                    </span>
                </div>
            </div>
        </article>
    );
}
