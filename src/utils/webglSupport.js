let cachedSupport = null;

/**
 * Checks whether WebGL is available in the current browser context so constrained
 * mobile devices or disabled-WebGL browsers render a clean visual fallback.
 */
export function isWebGLSupported() {
    if (cachedSupport !== null) return cachedSupport;
    if (typeof window === 'undefined' || typeof document === 'undefined') {
        cachedSupport = true;
        return true;
    }
    try {
        const canvas = document.createElement('canvas');
        const gl =
            canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
            canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false }) ||
            canvas.getContext('experimental-webgl');
        cachedSupport = Boolean(gl);
    } catch {
        cachedSupport = false;
    }
    return cachedSupport;
}
