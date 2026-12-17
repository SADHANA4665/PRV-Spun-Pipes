import React, { Suspense, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, OrbitControls } from '@react-three/drei';
import { ArrowUpRight, Image as ImageIcon, RotateCw, X } from 'lucide-react';
import { Product3DModel } from '../three/components/ProductModels3D';
import { assetUrl } from '../utils/assetUrl';
import { AssetErrorBoundary } from './AssetErrorBoundary';

const MODAL_ANGLES = {
    angled: [2.2, 1.0, 3.3],
    front: [3.4, 0.25, 0.2],
    side: [0.05, 0.6, 3.7],
};

function ModalCameraController({ angle }) {
    const { camera } = useThree();
    const initialized = useRef(false);

    useEffect(() => {
        const pos = MODAL_ANGLES[angle] || MODAL_ANGLES.angled;
        camera.position.set(...pos);
        camera.lookAt(0, 0, 0);
        initialized.current = true;
    }, [angle, camera]);

    return null;
}

export function ProductDetails({ product, onClose }) {
    const [angle, setAngle] = useState('angled');
    const [showPhoto, setShowPhoto] = useState(false);

    if (!product) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#081523]/80 p-4 backdrop-blur-md"
            onClick={onClose}
        >
            <div
                className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-3xl border border-white/15 bg-[#102B46] text-white shadow-2xl md:grid-cols-2"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close product inspector"
                    className="absolute right-4 top-4 z-20 rounded-full bg-white/10 p-2 text-white transition hover:bg-[#F07828]"
                >
                    <X className="h-5 w-5" />
                </button>

                {/* Left 3D / Photo Angle Stage */}
                <div className="relative h-72 bg-gradient-to-br from-[#1769AA]/30 to-[#0b1e31] md:h-[440px]">
                    {showPhoto ? (
                        <div className="flex h-full w-full items-center justify-center bg-[#f7f4ec] p-6">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="h-full w-full object-contain mix-blend-multiply"
                            />
                        </div>
                    ) : (
                        <AssetErrorBoundary>
                        <Canvas
                            shadows
                            dpr={[1, 1.75]}
                            camera={{ position: MODAL_ANGLES[angle], fov: 38 }}
                            gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
                        >
                            <ambientLight intensity={0.55} />
                            <directionalLight position={[5, 6, 5]} intensity={1.9} castShadow />
                            <AssetErrorBoundary>
                                <Suspense fallback={null}>
                                    <Environment files={assetUrl('assets/hdr/studio_light.hdr')} environmentIntensity={1} />
                                </Suspense>
                            </AssetErrorBoundary>
                            <ModalCameraController angle={angle} />
                            <Product3DModel productId={product.id} />
                            <ContactShadows frames={1} position={[0, -0.82, 0]} opacity={0.5} scale={6} blur={2} />
                            <OrbitControls
                                enablePan={false}
                                autoRotate
                                autoRotateSpeed={1.1}
                                minDistance={2.2}
                                maxDistance={6}
                            />
                        </Canvas>
                        </AssetErrorBoundary>
                    )}

                    {/* Angle & View Mode Controls */}
                    <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1 rounded-full bg-[#081523]/80 p-1 backdrop-blur">
                            {!showPhoto &&
                                [
                                    { id: 'angled', label: 'Angled' },
                                    { id: 'front', label: 'Front Bore' },
                                    { id: 'side', label: 'Side' },
                                ].map((btn) => (
                                    <button
                                        key={btn.id}
                                        type="button"
                                        onClick={() => setAngle(btn.id)}
                                        className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${angle === btn.id
                                                ? 'bg-[#F07828] text-white'
                                                : 'text-white/80 hover:text-white'
                                            }`}
                                    >
                                        {btn.label}
                                    </button>
                                ))}
                        </div>

                        <button
                            type="button"
                            onClick={() => setShowPhoto((v) => !v)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-bold text-[#102B46] shadow transition hover:bg-[#E8B64B]"
                        >
                            {showPhoto ? <RotateCw className="h-3.5 w-3.5" /> : <ImageIcon className="h-3.5 w-3.5" />}
                            <span>{showPhoto ? 'Switch to 3D' : 'Product Photo'}</span>
                        </button>
                    </div>
                </div>

                {/* Right Product Specification Panel */}
                <div className="flex flex-col justify-between p-7 sm:p-9">
                    <div>
                        <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#E8B64B]">
                            {product.code} · {product.jointType}
                        </span>
                        <h3 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
                            {product.name}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#AEB8C2]">{product.shortDesc}</p>

                        <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
                            <div className="text-xs font-bold uppercase tracking-wider text-[#F07828]">
                                Typical Infrastructure Application
                            </div>
                            <p className="mt-1 text-sm text-[#F7F8FA]">{product.application}</p>
                        </div>

                        <ul className="mt-5 space-y-2">
                            {product.specs.map((spec) => (
                                <li key={spec} className="flex items-center gap-2.5 text-sm text-[#F7F8FA]">
                                    <span className="h-2 w-2 rounded-full bg-[#E8B64B]" />
                                    {spec}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="mt-7 flex flex-wrap gap-3">
                        <a
                            href="#contact"
                            onClick={onClose}
                            className="inline-flex items-center gap-2 rounded-full bg-[#F07828] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#e0681a]"
                        >
                            <span>Request Specification &amp; Quote</span>
                            <ArrowUpRight className="h-4 w-4" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
