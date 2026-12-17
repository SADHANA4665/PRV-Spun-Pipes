import React, { useMemo } from 'react';
import * as THREE from 'three';
import { getConcreteMaterial, getSteelPlateMaterial } from '../materials';

/**
 * Reusable realistic thick-walled RCC spun concrete pipe with chamfered ends & optional cutaway
 */
export function DetailedRCCPipe({
    radius = 0.8,
    length = 3.2,
    wall = 0.16,
    axis = 'z',
    type = 'normal', // 'normal' | 'spigot' | 'interlocking'
    cutAngle = Math.PI * 2,
    tint = '#cfd6dc',
    repeat = [3, 2],
    showRebarRim = true,
    showMouldSeams = false,
    position = [0, 0, 0],
    rotation = [0, 0, 0],
}) {
    const concMat = useMemo(
        () =>
            getConcreteMaterial({
                repeat,
                tint,
                roughness: 0.92,
                side: cutAngle < Math.PI * 2 ? THREE.DoubleSide : THREE.FrontSide,
            }),
        [repeat, tint, cutAngle]
    );

    const steelMat = useMemo(() => getSteelPlateMaterial([1, 1], '#5f6b75'), []);
    const seamMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#8f99a3', roughness: 0.95 }), []);
    const gasketMat = useMemo(
        () => new THREE.MeshStandardMaterial({ color: '#1b2026', roughness: 0.8, metalness: 0.08 }),
        []
    );

    const geometry = useMemo(() => {
        const inner = radius - wall;
        const h = length;
        const ch = Math.min(0.035, wall * 0.28);
        let pts = [];

        if (type === 'spigot') {
            const sockOuter = radius + wall * 0.72;
            const sockInner = radius + 0.02;
            const sockLen = Math.min(0.38, length * 0.15);
            const spigLen = Math.min(0.32, length * 0.12);
            const spigOuter = radius - wall * 0.22;
            pts = [
                [inner, 0],
                [spigOuter - ch, 0],
                [spigOuter, ch],
                [spigOuter, spigLen],
                [radius, spigLen + 0.06],
                [radius, h - sockLen - 0.12],
                [sockOuter, h - sockLen],
                [sockOuter, h - ch],
                [sockOuter - ch, h],
                [sockInner, h],
                [sockInner, h - sockLen + 0.05],
                [inner, h - sockLen - 0.06],
                [inner, 0],
            ];
        } else if (type === 'interlocking') {
            const midR = inner + wall * 0.52;
            const step = Math.min(0.18, length * 0.07);
            pts = [
                [inner, 0],
                [midR, 0],
                [midR, step],
                [radius - ch, step],
                [radius, step + ch],
                [radius, h - ch],
                [radius - ch, h],
                [midR, h],
                [midR, h - step],
                [inner, h - step],
                [inner, 0],
            ];
        } else {
            pts = [
                [inner, 0],
                [radius - ch, 0],
                [radius, ch],
                [radius, h - ch],
                [radius - ch, h],
                [inner, h],
                [inner, 0],
            ];
        }

        const vecs = pts.map(([x, y]) => new THREE.Vector2(x, y));
        const geo = new THREE.LatheGeometry(vecs, 56, 0, cutAngle);
        geo.translate(0, -h / 2, 0);
        geo.computeVertexNormals();
        return geo;
    }, [radius, length, wall, type, cutAngle]);

    const axisRot = useMemo(() => {
        if (axis === 'z') return [Math.PI / 2, 0, 0];
        if (axis === 'x') return [0, 0, -Math.PI / 2];
        return [0, 0, 0];
    }, [axis]);

    return (
        <group position={position} rotation={rotation}>
            <group rotation={axisRot}>
                <mesh geometry={geometry} material={concMat} castShadow receiveShadow />
                {showRebarRim && (
                    <mesh position={[0, length / 2 - 0.01, 0]} rotation={[Math.PI / 2, 0, 0]} material={steelMat}>
                        <torusGeometry args={[radius - wall * 0.5, 0.011, 8, 40, cutAngle]} />
                    </mesh>
                )}
                {/* Subtle spun mould circumferential seams */}
                {showMouldSeams &&
                    [-0.3, 0, 0.3].map((f) => (
                        <mesh
                            key={f}
                            position={[0, length * f, 0]}
                            rotation={[Math.PI / 2, 0, 0]}
                            material={seamMat}
                        >
                            <torusGeometry args={[radius + 0.004, 0.006, 6, 44]} />
                        </mesh>
                    ))}
                {/* Spigot & Socket elastomeric seal groove */}
                {type === 'spigot' && (
                    <mesh
                        position={[0, -length / 2 + 0.14, 0]}
                        rotation={[Math.PI / 2, 0, 0]}
                        material={gasketMat}
                    >
                        <torusGeometry args={[radius - wall * 0.18, 0.022, 10, 44]} />
                    </mesh>
                )}
                {/* Interlocking mechanical dark collar band */}
                {type === 'interlocking' && (
                    <mesh
                        position={[0, length / 2 - 0.28, 0]}
                        rotation={[Math.PI / 2, 0, 0]}
                        material={gasketMat}
                    >
                        <torusGeometry args={[radius + 0.016, 0.028, 10, 44]} />
                    </mesh>
                )}
            </group>
        </group>
    );
}

/**
 * Product 04: Collar Joint Pipes — Twin heavy precast concrete collar sleeves
 * matching the reference product showcase
 */
function CollarJointPipeModel() {
    const collarMat = useMemo(() => getConcreteMaterial({ repeat: [2, 1], tint: '#d4dade' }), []);
    const gasketMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#1b2026', roughness: 0.8 }), []);

    const collarGeo = useMemo(() => {
        const rIn = 0.56;
        const rOut = 0.72;
        const h = 0.54;
        const ch = 0.028;
        const pts = [
            [rIn, 0],
            [rOut - ch, 0],
            [rOut, ch],
            [rOut, h - ch],
            [rOut - ch, h],
            [rIn, h],
            [rIn, 0],
        ].map(([x, y]) => new THREE.Vector2(x, y));
        const g = new THREE.LatheGeometry(pts, 48);
        g.translate(0, -h / 2, 0);
        g.computeVertexNormals();
        return g;
    }, []);

    const CollarRing = ({ pos, rotY }) => (
        <group position={pos} rotation={[0, rotY, 0]}>
            <group rotation={[Math.PI / 2, 0, 0]}>
                <mesh geometry={collarGeo} material={collarMat} castShadow receiveShadow />
                <mesh position={[0, 0.14, 0]} rotation={[Math.PI / 2, 0, 0]} material={gasketMat}>
                    <torusGeometry args={[0.56, 0.016, 8, 36]} />
                </mesh>
                <mesh position={[0, -0.14, 0]} rotation={[Math.PI / 2, 0, 0]} material={gasketMat}>
                    <torusGeometry args={[0.56, 0.016, 8, 36]} />
                </mesh>
            </group>
        </group>
    );

    return (
        <group position={[0, -0.05, 0]}>
            <CollarRing pos={[-0.68, 0, 0.14]} rotY={0.42} />
            <CollarRing pos={[0.68, 0, -0.1]} rotY={0.32} />
        </group>
    );
}

/**
 * Product 05: RCC Well Rings — foreground single ring + 2 stacked rings behind
 */
function RCCWellRingsModel() {
    const steelMat = useMemo(() => getSteelPlateMaterial([1, 1], '#5c6670'), []);

    const WellRing = ({ pos, radius = 0.68 }) => (
        <group position={pos}>
            <DetailedRCCPipe
                radius={radius}
                length={0.42}
                wall={0.11}
                axis="y"
                type="interlocking"
                tint="#d3dade"
                repeat={[3, 1]}
            />
            {[-1, 1].map((side) => (
                <mesh key={side} position={[side * (radius - 0.03), 0, 0]} material={steelMat}>
                    <boxGeometry args={[0.04, 0.06, 0.06]} />
                </mesh>
            ))}
        </group>
    );

    return (
        <group position={[0, -0.28, 0]} rotation={[0.06, -0.25, 0]}>
            {/* Foreground single ring */}
            <WellRing pos={[-0.44, 0, 0.56]} radius={0.66} />
            {/* Rear 2-ring vertical stack */}
            <WellRing pos={[0.48, 0, -0.34]} radius={0.68} />
            <WellRing pos={[0.48, 0.44, -0.34]} radius={0.68} />
        </group>
    );
}

/**
 * Product 06: Precast Cement Blocks — 3-tier pyramid stack
 */
function PrecastBlocksModel() {
    const concLight = useMemo(() => getConcreteMaterial({ repeat: [1, 1], tint: '#d4dbe0' }), []);
    const concDark = useMemo(() => getConcreteMaterial({ repeat: [1, 1], tint: '#c0c8d0' }), []);

    const Block = ({ pos, mat }) => (
        <mesh position={pos} material={mat} castShadow receiveShadow>
            <boxGeometry args={[0.52, 0.34, 0.44]} />
        </mesh>
    );

    return (
        <group position={[0, -0.45, 0]} rotation={[0.06, -0.42, 0]}>
            {/* Bottom tier (4 across x 2 deep) */}
            {[-0.84, -0.28, 0.28, 0.84].map((x, idx) => (
                <React.Fragment key={x}>
                    <Block pos={[x, 0.17, 0.24]} mat={idx % 2 === 0 ? concLight : concDark} />
                    <Block pos={[x, 0.17, -0.24]} mat={idx % 2 === 0 ? concDark : concLight} />
                </React.Fragment>
            ))}
            {/* Middle tier (3 across) */}
            {[-0.56, 0, 0.56].map((x, idx) => (
                <React.Fragment key={x}>
                    <Block pos={[x, 0.53, 0.22]} mat={idx % 2 === 0 ? concDark : concLight} />
                    <Block pos={[x, 0.53, -0.24]} mat={idx % 2 === 0 ? concLight : concDark} />
                </React.Fragment>
            ))}
            {/* Top tier (2 across) */}
            <Block pos={[-0.28, 0.89, 0]} mat={concLight} />
            <Block pos={[0.28, 0.89, 0]} mat={concDark} />
        </group>
    );
}

/**
 * Product 07: Precast Structural Concrete Slabs — 4 stacked slabs with lifting pockets
 */
function PrecastSlabsModel() {
    const slabMat = useMemo(() => getConcreteMaterial({ repeat: [2, 2], tint: '#d4dbe0' }), []);
    const pocketMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#333b42', roughness: 0.9 }), []);
    const woodMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#584434', roughness: 0.95 }), []);

    const SlabUnit = ({ y }) => (
        <group position={[0, y, 0]}>
            <mesh material={slabMat} castShadow receiveShadow>
                <boxGeometry args={[2.25, 0.16, 1.4]} />
            </mesh>
            {/* Corner anchor pockets matching reference */}
            {[-0.95, 0.95].map((x) => (
                <mesh key={x} position={[x, 0, 0.705]} material={pocketMat}>
                    <boxGeometry args={[0.12, 0.08, 0.02]} />
                </mesh>
            ))}
        </group>
    );

    return (
        <group position={[0, -0.42, 0]} rotation={[0.08, -0.48, 0]}>
            {[0, 1, 2, 3].map((i) => (
                <React.Fragment key={i}>
                    <SlabUnit y={0.1 + i * 0.22} />
                    {i < 3 && (
                        <>
                            <mesh position={[-0.85, 0.21 + i * 0.22, 0]} material={woodMat}>
                                <boxGeometry args={[0.09, 0.05, 1.3]} />
                            </mesh>
                            <mesh position={[0.85, 0.21 + i * 0.22, 0]} material={woodMat}>
                                <boxGeometry args={[0.09, 0.05, 1.3]} />
                            </mesh>
                        </>
                    )}
                </React.Fragment>
            ))}
        </group>
    );
}

/**
 * Dispatcher rendering the distinct, technically accurate 3D model for each of the 7 PRV products
 */
export function Product3DModel({ productId }) {
    switch (productId) {
        case 'normal-hume-pipes':
            return (
                <group rotation={[0.12, -0.62, 0]}>
                    <DetailedRCCPipe
                        radius={0.76}
                        length={2.55}
                        wall={0.16}
                        axis="x"
                        type="normal"
                        showMouldSeams
                    />
                </group>
            );
        case 'spigot-socket-pipes':
            return (
                <group rotation={[0.12, -0.62, 0]}>
                    <DetailedRCCPipe
                        radius={0.72}
                        length={2.55}
                        wall={0.15}
                        axis="x"
                        type="spigot"
                        tint="#d7dde2"
                        showMouldSeams
                    />
                </group>
            );
        case 'interlocking-pipes':
            return (
                <group rotation={[0.12, -0.62, 0]}>
                    <DetailedRCCPipe
                        radius={0.75}
                        length={2.55}
                        wall={0.16}
                        axis="x"
                        type="interlocking"
                        tint="#cfd6dc"
                        showMouldSeams
                    />
                </group>
            );
        case 'collar-joint-pipes':
            return <CollarJointPipeModel />;
        case 'rcc-well-rings':
            return <RCCWellRingsModel />;
        case 'precast-cement-blocks':
            return <PrecastBlocksModel />;
        case 'precast-slabs':
            return <PrecastSlabsModel />;
        default:
            return <DetailedRCCPipe radius={0.76} length={2.55} wall={0.16} axis="x" type="normal" />;
    }
}
