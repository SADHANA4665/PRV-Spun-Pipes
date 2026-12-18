import React, { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import {
    getConcreteBoreMaterial,
    getConcreteMaterial,
    getSteelPlateMaterial,
    getTimberMaterial,
} from '../materials';

/**
 * Reusable realistic thick-walled RCC spun concrete pipe with smooth chamfered ends,
 * distinct inner-bore concrete shading, and optional cutaway for underground inspection.
 */
export function DetailedRCCPipe({
    radius = 0.8,
    length = 3.2,
    wall = 0.16,
    axis = 'z',
    type = 'normal', // 'normal' | 'spigot' | 'interlocking'
    cutAngle = Math.PI * 2,
    tint = '#b9c0c6',
    boreTint = '#8e969e',
    repeat = [3, 2],
    position = [0, 0, 0],
    rotation = [0, 0, 0],
}) {
    const outerMat = useMemo(
        () =>
            getConcreteMaterial({
                repeat,
                tint,
                roughness: 0.88,
                side: cutAngle < Math.PI * 2 ? THREE.DoubleSide : THREE.FrontSide,
            }),
        [repeat, tint, cutAngle]
    );

    const boreMat = useMemo(
        () =>
            getConcreteBoreMaterial({
                repeat,
                tint: boreTint,
                side: THREE.DoubleSide,
            }),
        [repeat, boreTint]
    );

    const gasketMat = useMemo(
        () => new THREE.MeshStandardMaterial({ color: '#242a30', roughness: 0.78, metalness: 0.06 }),
        []
    );

    const geometry = useMemo(() => {
        const inner = Math.max(0.08, radius - wall);
        const h = length;
        const ch = Math.min(0.028, wall * 0.24);
        let pts = [];

        if (type === 'spigot') {
            const sockOuter = radius + wall * 0.68;
            const sockInner = radius + 0.02;
            const sockLen = Math.min(0.36, length * 0.15);
            const spigLen = Math.min(0.3, length * 0.12);
            const spigOuter = radius - wall * 0.22;
            pts = [
                [inner, 0],
                [spigOuter - ch, 0],
                [spigOuter, ch],
                [spigOuter, spigLen],
                [radius, spigLen + 0.06],
                [radius, h - sockLen - 0.1],
                [sockOuter, h - sockLen],
                [sockOuter, h - ch],
                [sockOuter - ch, h],
                [sockInner, h],
                [sockInner, h - sockLen + 0.04],
                [inner, h - sockLen - 0.06],
                [inner, 0],
            ];
        } else if (type === 'interlocking') {
            const midR = inner + wall * 0.5;
            const step = Math.min(0.16, length * 0.07);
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
        const geo = new THREE.LatheGeometry(vecs, 72, 0, cutAngle);
        geo.translate(0, -h / 2, 0);
        geo.computeVertexNormals();
        return geo;
    }, [radius, length, wall, type, cutAngle]);

    const boreGeo = useMemo(() => {
        const inner = Math.max(0.08, radius - wall) + 0.002;
        const g = new THREE.CylinderGeometry(inner, inner, length * 0.96, 64, 1, true, 0, cutAngle);
        return g;
    }, [radius, wall, length, cutAngle]);

    useEffect(() => {
        return () => {
            geometry.dispose();
            boreGeo.dispose();
        };
    }, [geometry, boreGeo]);

    const axisRot = useMemo(() => {
        if (axis === 'z') return [Math.PI / 2, 0, 0];
        if (axis === 'x') return [0, 0, -Math.PI / 2];
        return [0, 0, 0];
    }, [axis]);

    return (
        <group position={position} rotation={rotation}>
            <group rotation={axisRot}>
                <mesh geometry={geometry} material={outerMat} castShadow receiveShadow />
                <mesh geometry={boreGeo} material={boreMat} receiveShadow />

                {/* Flush elastomeric gasket seated on spigot end */}
                {type === 'spigot' && (
                    <mesh
                        position={[0, -length / 2 + 0.14, 0]}
                        rotation={[Math.PI / 2, 0, 0]}
                        material={gasketMat}
                    >
                        <torusGeometry args={[radius - wall * 0.21, 0.015, 12, 56, cutAngle]} />
                    </mesh>
                )}
            </group>
        </group>
    );
}

/**
 * Product 04: Collar Joint Pipes — Twin RCC pipe ends joined via a heavy precast concrete collar sleeve
 */
function CollarJointPipeModel() {
    const collarMat = useMemo(() => getConcreteMaterial({ repeat: [2, 1], tint: '#c0c7cd' }), []);
    const gasketMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#242a30', roughness: 0.8 }), []);

    const collarGeo = useMemo(() => {
        const rIn = 0.61;
        const rOut = 0.77;
        const h = 0.72;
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
        const g = new THREE.LatheGeometry(pts, 64);
        g.translate(0, -h / 2, 0);
        g.computeVertexNormals();
        return g;
    }, []);

    useEffect(() => () => collarGeo.dispose(), [collarGeo]);

    return (
        <group rotation={[0.1, -0.58, 0]}>
            {/* Left & Right flush RCC pipes meeting inside the precast concrete collar */}
            <DetailedRCCPipe radius={0.58} length={1.25} wall={0.12} axis="x" type="normal" position={[-0.66, 0, 0]} />
            <DetailedRCCPipe radius={0.58} length={1.25} wall={0.12} axis="x" type="normal" position={[0.66, 0, 0]} />

            {/* External precast concrete collar sleeve */}
            <group rotation={[0, 0, -Math.PI / 2]}>
                <mesh geometry={collarGeo} material={collarMat} castShadow receiveShadow />
                {[-0.22, 0.22].map((y) => (
                    <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} material={gasketMat}>
                        <torusGeometry args={[0.61, 0.015, 10, 48]} />
                    </mesh>
                ))}
            </group>
        </group>
    );
}

/**
 * Product 05: RCC Well Rings — Stackable precast concrete circular rings with lifting pockets
 */
function RCCWellRingsModel() {
    const steelMat = useMemo(() => getSteelPlateMaterial([1, 1], '#73808c'), []);

    const WellRing = ({ pos, radius = 0.66 }) => (
        <group position={pos}>
            <DetailedRCCPipe
                radius={radius}
                length={0.42}
                wall={0.11}
                axis="y"
                type="interlocking"
                tint="#d4dade"
                repeat={[3, 1]}
            />
            {[-1, 1].map((side) => (
                <mesh key={side} position={[side * (radius - 0.015), 0, 0]} material={steelMat}>
                    <boxGeometry args={[0.03, 0.06, 0.08]} />
                </mesh>
            ))}
        </group>
    );

    return (
        <group position={[0, -0.26, 0]} rotation={[0.08, -0.28, 0]}>
            <WellRing pos={[-0.45, 0, 0.52]} radius={0.62} />
            <WellRing pos={[0.46, 0, -0.32]} radius={0.64} />
            <WellRing pos={[0.46, 0.44, -0.32]} radius={0.64} />
        </group>
    );
}

/**
 * Product 06: Precast Cement Blocks — Crisp chamfered high-density concrete blocks
 */
function PrecastBlocksModel() {
    const concLight = useMemo(() => getConcreteMaterial({ repeat: [1, 1], tint: '#d6dde3' }), []);
    const concDark = useMemo(() => getConcreteMaterial({ repeat: [1, 1], tint: '#c5cdd5' }), []);

    const blockGeo = useMemo(() => {
        const w = 0.48;
        const h = 0.3;
        const d = 0.4;
        const shape = new THREE.Shape();
        shape.moveTo(-w / 2, -h / 2);
        shape.lineTo(w / 2, -h / 2);
        shape.lineTo(w / 2, h / 2);
        shape.lineTo(-w / 2, h / 2);
        shape.closePath();

        const g = new THREE.ExtrudeGeometry(shape, {
            depth: d,
            bevelEnabled: true,
            bevelSegments: 2,
            steps: 1,
            bevelSize: 0.018,
            bevelThickness: 0.018,
        });
        g.center();
        return g;
    }, []);

    useEffect(() => () => blockGeo.dispose(), [blockGeo]);

    const Block = ({ pos, mat }) => (
        <mesh position={pos} geometry={blockGeo} material={mat} castShadow receiveShadow />
    );

    return (
        <group position={[0, -0.42, 0]} rotation={[0.08, -0.42, 0]}>
            {[-0.84, -0.28, 0.28, 0.84].map((x, idx) => (
                <React.Fragment key={x}>
                    <Block pos={[x, 0.17, 0.24]} mat={idx % 2 === 0 ? concLight : concDark} />
                    <Block pos={[x, 0.17, -0.24]} mat={idx % 2 === 0 ? concDark : concLight} />
                </React.Fragment>
            ))}
            {[-0.56, 0, 0.56].map((x, idx) => (
                <React.Fragment key={x}>
                    <Block pos={[x, 0.51, 0.22]} mat={idx % 2 === 0 ? concDark : concLight} />
                    <Block pos={[x, 0.51, -0.24]} mat={idx % 2 === 0 ? concLight : concDark} />
                </React.Fragment>
            ))}
            <Block pos={[-0.28, 0.85, 0]} mat={concLight} />
            <Block pos={[0.28, 0.85, 0]} mat={concDark} />
        </group>
    );
}

/**
 * Product 07: Precast Structural Concrete Slabs — Beveled trench cover slabs with lifting pockets
 */
function PrecastSlabsModel() {
    const slabMat = useMemo(() => getConcreteMaterial({ repeat: [2, 2], tint: '#d5dce2' }), []);
    const pocketMat = useMemo(() => getSteelPlateMaterial([1, 1], '#586470'), []);
    const woodMat = useMemo(() => getTimberMaterial([2, 1]), []);

    const slabGeo = useMemo(() => {
        const w = 2.15;
        const d = 1.32;
        const h = 0.14;
        const shape = new THREE.Shape();
        shape.moveTo(-w / 2, -d / 2);
        shape.lineTo(w / 2, -d / 2);
        shape.lineTo(w / 2, d / 2);
        shape.lineTo(-w / 2, d / 2);
        shape.closePath();

        const g = new THREE.ExtrudeGeometry(shape, {
            depth: h,
            bevelEnabled: true,
            bevelSegments: 2,
            steps: 1,
            bevelSize: 0.015,
            bevelThickness: 0.015,
        });
        g.rotateX(Math.PI / 2);
        g.center();
        return g;
    }, []);

    useEffect(() => () => slabGeo.dispose(), [slabGeo]);

    const SlabUnit = ({ y }) => (
        <group position={[0, y, 0]}>
            <mesh geometry={slabGeo} material={slabMat} castShadow receiveShadow />
            {[-0.85, 0.85].map((x) => (
                <mesh key={x} position={[x, 0.02, 0.67]} material={pocketMat}>
                    <boxGeometry args={[0.14, 0.06, 0.025]} />
                </mesh>
            ))}
        </group>
    );

    return (
        <group position={[0, -0.4, 0]} rotation={[0.08, -0.48, 0]}>
            {[0, 1, 2, 3].map((i) => (
                <React.Fragment key={i}>
                    <SlabUnit y={0.1 + i * 0.22} />
                    {i < 3 && (
                        <>
                            <mesh position={[-0.82, 0.21 + i * 0.22, 0]} material={woodMat}>
                                <boxGeometry args={[0.09, 0.05, 1.24]} />
                            </mesh>
                            <mesh position={[0.82, 0.21 + i * 0.22, 0]} material={woodMat}>
                                <boxGeometry args={[0.09, 0.05, 1.24]} />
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
                <group rotation={[0.1, -0.6, 0]}>
                    <DetailedRCCPipe radius={0.74} length={2.5} wall={0.15} axis="x" type="normal" />
                </group>
            );
        case 'spigot-socket-pipes':
            return (
                <group rotation={[0.1, -0.6, 0]}>
                    <DetailedRCCPipe radius={0.7} length={2.5} wall={0.15} axis="x" type="spigot" tint="#bfc6cc" />
                </group>
            );
        case 'interlocking-pipes':
            return (
                <group rotation={[0.1, -0.6, 0]}>
                    <DetailedRCCPipe radius={0.73} length={2.45} wall={0.16} axis="x" type="interlocking" tint="#b5bcc3" />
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
            return <DetailedRCCPipe radius={0.72} length={2.4} wall={0.15} axis="x" type="normal" />;
    }
}
