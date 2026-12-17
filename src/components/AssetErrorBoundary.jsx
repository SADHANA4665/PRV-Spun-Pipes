import React from 'react';

/**
 * Isolates optional 3D asset (HDRI / GLB) or WebGL errors so missing static
 * assets degrade gracefully instead of crashing the entire application.
 */
export class AssetErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error) {
        if (import.meta.env.DEV) {
            console.warn('[AssetErrorBoundary] Non-fatal 3D/asset error caught:', error);
        }
    }

    render() {
        if (this.state.hasError) {
            return this.props.fallback ?? null;
        }
        return this.props.children;
    }
}
