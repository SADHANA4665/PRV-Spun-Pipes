import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Single shared Lenis smooth-scroll instance tuned for crisp, lag-free desktop mouse-wheel scrolling
 * synchronized with GSAP ScrollTrigger without artificial slowdowns or duplicate listeners.
 */
export function useLenis(reducedMotion) {
    useEffect(() => {
        if (reducedMotion) return;

        const lenis = new Lenis({
            lerp: 0.16,
            smoothWheel: true,
            wheelMultiplier: 1.15,
            touchMultiplier: 1.2,
        });

        const onLenisScroll = () => {
            ScrollTrigger.update();
        };
        lenis.on('scroll', onLenisScroll);

        const tick = (time) => {
            lenis.raf(time * 1000);
        };
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        // Expose cleanly for anchor link smooth scrolling without creating extra instances
        window.__prvLenis = lenis;

        return () => {
            if (window.__prvLenis === lenis) {
                delete window.__prvLenis;
            }
            gsap.ticker.remove(tick);
            lenis.off('scroll', onLenisScroll);
            lenis.destroy();
        };
    }, [reducedMotion]);
}
