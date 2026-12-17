import React, { useEffect, useRef, useState } from 'react';

export function CustomCursor({ reducedMotion }) {
    const dotRef = useRef(null);
    const ringRef = useRef(null);
    const [enabled, setEnabled] = useState(false);

    useEffect(() => {
        const finePointer = window.matchMedia('(pointer: fine)').matches;
        if (!finePointer || reducedMotion) return;

        setEnabled(true);
        document.documentElement.classList.add('has-custom-cursor');

        let mx = window.innerWidth / 2;
        let my = window.innerHeight / 2;
        let rx = mx;
        let ry = my;
        let hovered = false;
        let rafId = 0;

        const onMove = (e) => {
            mx = e.clientX;
            my = e.clientY;
            const target = e.target?.closest?.('a, button, input, select, textarea, [data-magnetic]');
            hovered = Boolean(target);
        };

        const tick = () => {
            rx += (mx - rx) * 0.18;
            ry += (my - ry) * 0.18;
            if (dotRef.current) {
                dotRef.current.style.transform = `translate3d(${mx - 4}px, ${my - 4}px, 0)`;
            }
            if (ringRef.current) {
                const s = hovered ? 1.65 : 1;
                ringRef.current.style.transform = `translate3d(${rx - 18}px, ${ry - 18}px, 0) scale(${s})`;
                ringRef.current.style.borderColor = hovered ? '#F07828' : 'rgba(232,182,75,0.85)';
            }
            rafId = requestAnimationFrame(tick);
        };

        window.addEventListener('pointermove', onMove, { passive: true });
        rafId = requestAnimationFrame(tick);

        return () => {
            document.documentElement.classList.remove('has-custom-cursor');
            window.removeEventListener('pointermove', onMove);
            cancelAnimationFrame(rafId);
        };
    }, [reducedMotion]);

    if (!enabled) return null;

    return (
        <>
            <div
                ref={dotRef}
                aria-hidden="true"
                className="pointer-events-none fixed left-0 top-0 z-[90] h-2 w-2 rounded-full bg-[#F07828]"
            />
            <div
                ref={ringRef}
                aria-hidden="true"
                className="pointer-events-none fixed left-0 top-0 z-[89] h-9 w-9 rounded-full border-2 border-[#E8B64B]/80 transition-colors duration-200"
            />
        </>
    );
}
