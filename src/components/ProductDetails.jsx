import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useThree } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import { ArrowUpRight, RotateCw, X } from 'lucide-react';
import { Product3DModel } from '../three/components/ProductModels3D';
import { ProceduralEnvironment } from '../three/components/ProceduralEnvironment';
import { AssetErrorBoundary } from './AssetErrorBoundary';

const MODAL_ANGLES = {
    angled: [2.4, 1.0, 3.2],
    front: [3.4, 0.25, 0.15],
    side: [0.1, 0.45, 3.6],
};

function ModalCameraController({ angle }) {
    const { camera } = useThree();
    const targetPos = useRef(new THREE.Vector3(...MODAL_ANGLES.angled));

    useEffect(() => {
        const next = MODAL_ANGLES[angle] || MODAL_ANGLES.angled;
        targetPos.current.set(...next);
        camera.position.set(...next);
        camera.lookAt(0, 0, 0);
    }, [angle, camera]);

    return null;
}

export function ProductDetails({ product, onClose }) {
    const [angle, setAngle] = useState('angled');

    useEffect(() => {
        setAngle('angled');
        if (!product) return;
        const onKey = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [product, onClose]);

    if (!product) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#091a2c]/78 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
            onClick={onClose}
        >
            <div
                className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-3xl border border-white/20 bg-[#102B46] text-white shadow-2xl md:grid-cols-2"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close product inspector"
                    className="absolute right-4 top-4 z-20 rounded-full bg-white/15 p-2 text-white transition hover:bg-[#F07828]"
                >
                    <X className="h-5 w-5" />
                </button>

                {/* Left 3D Stage */}
                <div className="relative h-72 bg-gradient-to-br from-[#23659c] via-[#174670] to-[#0f2942] md:h-[450px]">
                    <AssetErrorBoundary>
                        <Canvas
                            shadows
                            dpr={[1, 1.75]}
                            camera={{ position: MODAL_ANGLES[angle], fov: 38 }}
                            gl={{
                                antialias: true,
                                toneMapping: THREE.ACESFilmicToneMapping,
                                toneMappingExposure: 1.15,
                                outputColorSpace: THREE.SRGBColorSpace,
                            }}
                        >
                            <ambientLight intensity={0.75} />
                            <hemisphereLight args={['#eef6ff', '#5d6b78', 0.9]} />
                            <directionalLight position={[5, 6, 5]} intensity={2.1} color="#fff7eb" castShadow />
                            <directionalLight position={[-4, 3, -3]} intensity={0.85} color="#a8d4f8" />
                            <ProceduralEnvironment preset="studio" intensity={1.0} />
                            <ModalCameraController angle={angle} />
                            <Product3DModel productId={product.id} />
                            <ContactShadows frames={1} position={[0, -0.82, 0]} opacity={0.45} scale={6} blur={2} />
                            <OrbitControls
                                enablePan={false}
                                autoRotate
                                autoRotateSpeed={1.1}
                                minDistance={2.0}
                                maxDistance={6.2}
                            />
                        </Canvas>
                    </AssetErrorBoundary>

                    {/* Angle Controls */}
                    <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1 rounded-full bg-[#081523]/80 p-1 backdrop-blur">
                            {[
                                { id: 'angled', label: 'Angled' },
                                { id: 'front', label: 'Front Bore' },
                                { id: 'side', label: 'Side' },
                            ].map((btn) => (
                                <button
                                    key={btn.id}
                                    type="button"
                                    onClick={() => setAngle(btn.id)}
                                    className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                                        angle === btn.id
                                            ? 'bg-[#E8B64B] text-[#102B46]'
                                            : 'text-white/80 hover:text-white'
                                    }`}
                                >
                                    {btn.label}
                                </button>
                            ))}
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#081523]/80 px-3 py-1 text-[11px] font-medium text-[#E8B64B] backdrop-blur">
                            <RotateCw className="h-3 w-3" />
                            Drag 360° · Scroll to Zoom
                        </span>
                    </div>
                </div>

                {/* Right Technical Specs */}
                <div className="flex flex-col justify-between p-6 sm:p-8">
                    <div>
                        <span className="inline-block rounded-full bg-[#F07828]/20 px-3 py-1 font-mono text-xs font-bold tracking-widest text-[#E8B64B]">
                            {product.code}
                        </span>
                        <h3 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
                            {product.name}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#d0dce8]">{product.shortDesc}</p>

                        <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                            <div>
                                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E8B64B]">
                                    Joint Profile
                                </div>
                                <div className="mt-0.5 text-white/95">{product.jointType}</div>
                            </div>
                            <div>
                                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E8B64B]">
                                    Primary Applications
                                </div>
                                <div className="mt-0.5 text-white/95">{product.application}</div>
                            </div>
                            <div>
                                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E8B64B]">
                                    Engineering Highlights
                                </div>
                                <div className="mt-2 flex flex-wrap gap-2">
                                    {product.specs.map((sp) => (
                                        <span
                                            key={sp}
                                            className="rounded-lg border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white"
                                        >
                                            {sp}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                        <a
                            href="#contact"
                            onClick={onClose}
                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F07828] to-[#E8B64B] px-5 py-3 text-sm font-extrabold text-[#102B46] shadow-lg transition hover:brightness-105"
                        >
                            <span>Request Quote for {product.name}</span>
                            <ArrowUpRight className="h-4 w-4" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
