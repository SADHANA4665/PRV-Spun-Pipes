import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    base: '/PRV-Spun-Pipes/',
    plugins: [react()],
    assetsInclude: ['**/*.glb', '**/*.gltf', '**/*.hdr'],
    build: {
        chunkSizeWarningLimit: 1200,
        rollupOptions: {
            output: {
                manualChunks: {
                    'react-vendor': ['react', 'react-dom'],
                    'three-core': ['three'],
                    'r3f-drei': ['@react-three/fiber', '@react-three/drei'],
                    'motion-ui': ['gsap', 'lenis', 'lucide-react'],
                },
            },
        },
    },
});
