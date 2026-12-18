import React, { Suspense } from 'react';
import { Environment, Lightformer } from '@react-three/drei';
import { assetUrl } from '../../utils/assetUrl';
import { AssetErrorBoundary } from '../../components/AssetErrorBoundary';

function FallbackDome({ intensity }) {
    return (
        <Environment resolution={256} frames={1} environmentIntensity={intensity}>
            <color attach="background" args={['#dbe7f2']} />
            <Lightformer
                form="circle"
                intensity={2.6}
                color="#ffffff"
                position={[0, 10, 0]}
                rotation={[Math.PI / 2, 0, 0]}
                scale={22}
            />
            <Lightformer form="circle" intensity={3.5} color="#fff1cf" position={[12, 8, 8]} scale={6} />
            <Lightformer
                form="rect"
                intensity={1.1}
                color="#9aa8b4"
                position={[0, -6, 0]}
                rotation={[-Math.PI / 2, 0, 0]}
                scale={[26, 26, 1]}
            />
        </Environment>
    );
}

/**
 * Loads real CC0 Poly Haven 1K HDRI lighting maps (with Lightformer fallback)
 * for physically accurate reflections across concrete, asphalt, glass, and steel.
 */
export function ProceduralEnvironment({ preset = 'daylight', intensity = 0.9 }) {
    const hdrPath =
        preset === 'studio'
            ? assetUrl('assets/hdr/studio_light.hdr')
            : assetUrl('assets/hdr/industrial_sky.hdr');

    return (
        <AssetErrorBoundary fallback={<FallbackDome intensity={intensity} />}>
            <Suspense fallback={null}>
                <Environment files={hdrPath} environmentIntensity={intensity} />
            </Suspense>
        </AssetErrorBoundary>
    );
}
