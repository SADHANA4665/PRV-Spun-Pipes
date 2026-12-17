import { useEffect, useRef, useState } from 'react';

/**
 * Tracks whether a 3D viewport section is near/inside the screen so off-screen WebGL canvases
 * pause their render loop, keeping mouse scrolling and desktop GPU performance fast.
 */
export function useInView(rootMargin = '280px 0px') {
    const ref = useRef(null);
    const [inView, setInView] = useState(true);

    useEffect(() => {
        const el = ref.current;
        if (!el || typeof IntersectionObserver === 'undefined') return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setInView(entry.isIntersecting);
            },
            { rootMargin, threshold: 0.01 }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [rootMargin]);

    return [ref, inView];
}
