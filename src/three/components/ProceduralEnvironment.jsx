import React from 'react';
import { Environment, Lightformer } from '@react-three/drei';

/**
 * GPU-generated HDR PMREM lighting dome using Lightformer softboxes.
 * Guarantees crisp industrial reflections on concrete, steel, and glass with zero external HDR 404s.
 */
export function ProceduralEnvironment({ preset = 'daylight', intensity = 0.9 }) {
    if (preset === 'studio') {
        return (
            <Environment resolution={256} frames={1} environmentIntensity={intensity}>
                <color attach="background" args={['#dbe7f2']} />
                {/* Overhead main diffused softbox */}
                <Lightformer
                    form="rect"
                    intensity={2.8}
                    color="#ffffff"
                    position={[0, 8, 0]}
                    rotation={[Math.PI / 2, 0, 0]}
                    scale={[16, 12, 1]}
                />
                {/* Warm key strip */}
                <Lightformer
                    form="rect"
                    intensity={2.2}
                    color="#fff0d8"
                    position={[7, 4, 5]}
                    rotation={[0, -Math.PI / 3, 0]}
                    scale={[8, 5, 1]}
                />
                {/* Cool sky-blue rim light */}
                <Lightformer
                    form="rect"
                    intensity={1.7}
                    color="#b8dcff"
                    position={[-7, 3, -5]}
                    rotation={[0, Math.PI / 3, 0]}
                    scale={[8, 5, 1]}
                />
                {/* Bright studio floor bounce */}
                <Lightformer
                    form="rect"
                    intensity={1.1}
                    color="#cfd8e0"
                    position={[0, -5, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                    scale={[20, 20, 1]}
                />
            </Environment>
        );
    }

    // Daylight outdoor industrial plant & expressway environment
    return (
        <Environment resolution={256} frames={1} environmentIntensity={intensity}>
            <color attach="background" args={['#cbe2f5']} />
            {/* Sky zenith */}
            <Lightformer
                form="circle"
                intensity={2.4}
                color="#e3f1ff"
                position={[0, 12, 0]}
                rotation={[Math.PI / 2, 0, 0]}
                scale={24}
            />
            {/* Warm morning sun disk */}
            <Lightformer
                form="circle"
                intensity={4.0}
                color="#fff1cf"
                position={[14, 9, 8]}
                scale={6}
            />
            {/* Bright horizon ring */}
            <Lightformer
                form="ring"
                intensity={1.5}
                color="#eef6fc"
                position={[0, 2, -12]}
                scale={18}
            />
            {/* Natural sunlit concrete & greenery ground bounce */}
            <Lightformer
                form="rect"
                intensity={1.15}
                color="#9aa8b4"
                position={[0, -6, 0]}
                rotation={[-Math.PI / 2, 0, 0]}
                scale={[30, 30, 1]}
            />
        </Environment>
    );
}
