/**
 * Resolves a static public/ asset path against Vite's configured base URL
 * so assets work both locally and under subpaths like /PRV-Spun-Pipes/.
 */
export function assetUrl(path) {
    if (!path) return path;
    if (/^(?:https?:)?\/\//i.test(path) || path.startsWith('data:') || path.startsWith('blob:')) {
        return path;
    }
    const base = import.meta.env.BASE_URL || '/';
    const normalizedBase = base.endsWith('/') ? base : `${base}/`;
    return `${normalizedBase}${path.replace(/^\/+/, '')}`;
}
