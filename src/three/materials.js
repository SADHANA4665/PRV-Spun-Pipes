import * as THREE from 'three';

const textureSetCache = new Map();
const materialCache = new Map();

function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function makeCanvas(size = 256) {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    return { canvas, ctx: canvas.getContext('2d') };
}

function finalizeTexture(canvas, { isColor = false, repeat = [1, 1] } = {}) {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat[0], repeat[1]);
    tex.anisotropy = 8;
    tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.needsUpdate = true;
    return tex;
}

/**
 * Generates seamless procedural PBR maps (diffuse, bump, roughness) on canvas
 * so Three.js materials never rely on external texture files that could 404.
 */
function getProceduralTextures(kind, repeat = [1, 1]) {
    const key = `${kind}|${repeat[0]}x${repeat[1]}`;
    if (textureSetCache.has(key)) return textureSetCache.get(key);

    const size = 256;
    const { canvas: diffC, ctx: diff } = makeCanvas(size);
    const { canvas: bumpC, ctx: bump } = makeCanvas(size);
    const { canvas: roughC, ctx: rough } = makeCanvas(size);
    const rand = mulberry32(
        kind.split('').reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 17)
    );

    if (kind === 'concrete' || kind === 'concrete_bore') {
        const base = kind === 'concrete_bore' ? 202 : 226;
        diff.fillStyle = `rgb(${base}, ${base + 2}, ${base + 5})`;
        diff.fillRect(0, 0, size, size);
        bump.fillStyle = 'rgb(128, 128, 128)';
        bump.fillRect(0, 0, size, size);
        rough.fillStyle = kind === 'concrete_bore' ? 'rgb(198, 198, 198)' : 'rgb(218, 218, 218)';
        rough.fillRect(0, 0, size, size);

        // Subtle horizontal centrifugal spun-concrete bands (very gentle, never dotted)
        for (let y = 0; y < size; y += 2) {
            const band = Math.round((rand() - 0.5) * 7);
            diff.fillStyle = `rgba(${180 + band}, ${184 + band}, ${188 + band}, 0.14)`;
            diff.fillRect(0, y, size, 2);
        }

        // Ultra-fine Portland cement mineral grain (soft low-contrast micro-speckle)
        for (let i = 0; i < 4200; i++) {
            const x = Math.floor(rand() * size);
            const y = Math.floor(rand() * size);
            const delta = Math.round((rand() - 0.5) * 18);
            const v = Math.min(248, Math.max(175, base + delta));
            diff.fillStyle = `rgba(${v}, ${v + 1}, ${v + 3}, 0.35)`;
            diff.fillRect(x, y, 2, 2);

            const b = Math.min(180, Math.max(85, 128 + delta * 1.4));
            bump.fillStyle = `rgb(${b}, ${b}, ${b})`;
            bump.fillRect(x, y, 2, 2);
        }
    } else if (kind === 'floor') {
        diff.fillStyle = '#d3dae1';
        diff.fillRect(0, 0, size, size);
        bump.fillStyle = 'rgb(132, 132, 132)';
        bump.fillRect(0, 0, size, size);
        rough.fillStyle = 'rgb(220, 220, 220)';
        rough.fillRect(0, 0, size, size);

        for (let i = 0; i < 3600; i++) {
            const x = Math.floor(rand() * size);
            const y = Math.floor(rand() * size);
            const v = Math.round(196 + (rand() - 0.5) * 26);
            diff.fillStyle = `rgba(${v}, ${v + 3}, ${v + 6}, 0.35)`;
            diff.fillRect(x, y, 2, 2);
        }

        // Clean concrete yard expansion joint seams
        diff.strokeStyle = 'rgba(138, 149, 160, 0.45)';
        diff.lineWidth = 2;
        diff.strokeRect(1, 1, size - 2, size - 2);
        bump.strokeStyle = 'rgb(75, 75, 75)';
        bump.lineWidth = 2;
        bump.strokeRect(1, 1, size - 2, size - 2);
    } else if (kind === 'asphalt') {
        // Medium-dark weathered aggregate asphalt — clearly visible, never pure black
        diff.fillStyle = '#586069';
        diff.fillRect(0, 0, size, size);
        bump.fillStyle = 'rgb(128, 128, 128)';
        bump.fillRect(0, 0, size, size);
        rough.fillStyle = 'rgb(224, 224, 224)';
        rough.fillRect(0, 0, size, size);

        for (let i = 0; i < 6500; i++) {
            const x = Math.floor(rand() * size);
            const y = Math.floor(rand() * size);
            const tone = Math.round(74 + rand() * 48);
            diff.fillStyle = `rgba(${tone}, ${tone + 3}, ${tone + 7}, 0.55)`;
            diff.fillRect(x, y, 2, 2);
            const b = Math.round(100 + rand() * 65);
            bump.fillStyle = `rgb(${b}, ${b}, ${b})`;
            bump.fillRect(x, y, 2, 2);
        }
    } else if (kind === 'corrugated') {
        diff.fillStyle = '#cbd4dd';
        diff.fillRect(0, 0, size, size);
        rough.fillStyle = 'rgb(138, 138, 138)';
        rough.fillRect(0, 0, size, size);

        const ribs = 16;
        for (let x = 0; x < size; x++) {
            const wave = Math.sin((x / size) * ribs * Math.PI * 2);
            const shade = Math.round(202 + wave * 28);
            diff.fillStyle = `rgb(${shade}, ${shade + 4}, ${shade + 8})`;
            diff.fillRect(x, 0, 1, size);

            const b = Math.round(128 + wave * 68);
            bump.fillStyle = `rgb(${b}, ${b}, ${b})`;
            bump.fillRect(x, 0, 1, size);

            const r = Math.round(132 - wave * 22);
            rough.fillStyle = `rgb(${r}, ${r}, ${r})`;
            rough.fillRect(x, 0, 1, size);
        }
    } else if (kind === 'steel') {
        diff.fillStyle = '#bfc8d1';
        diff.fillRect(0, 0, size, size);
        bump.fillStyle = 'rgb(128, 128, 128)';
        bump.fillRect(0, 0, size, size);
        rough.fillStyle = 'rgb(112, 112, 112)';
        rough.fillRect(0, 0, size, size);

        for (let y = 0; y < size; y++) {
            const v = Math.round(184 + (rand() - 0.5) * 26);
            diff.fillStyle = `rgba(${v}, ${v + 4}, ${v + 8}, 0.42)`;
            diff.fillRect(0, y, size, 1);
            const r = Math.round(104 + (rand() - 0.5) * 24);
            rough.fillStyle = `rgb(${r}, ${r}, ${r})`;
            rough.fillRect(0, y, size, 1);
        }
    } else if (kind === 'timber') {
        diff.fillStyle = '#9c7853';
        diff.fillRect(0, 0, size, size);
        bump.fillStyle = 'rgb(128, 128, 128)';
        bump.fillRect(0, 0, size, size);
        rough.fillStyle = 'rgb(225, 225, 225)';
        rough.fillRect(0, 0, size, size);

        for (let y = 0; y < size; y += 2) {
            const wave = Math.sin(y * 0.18 + rand() * 0.5) * 14;
            const r = Math.round(148 + wave);
            const g = Math.round(112 + wave * 0.8);
            const b = Math.round(76 + wave * 0.5);
            diff.fillStyle = `rgb(${r}, ${g}, ${b})`;
            diff.fillRect(0, y, size, 2);
        }
    }

    const set = {
        map: finalizeTexture(diffC, { isColor: true, repeat }),
        bumpMap: finalizeTexture(bumpC, { isColor: false, repeat }),
        roughnessMap: finalizeTexture(roughC, { isColor: false, repeat }),
    };
    textureSetCache.set(key, set);
    return set;
}

export function getConcreteMaterial({
    repeat = [2, 2],
    tint = '#d2d8de',
    roughness = 0.85,
    side = THREE.FrontSide,
    transparent = false,
    opacity = 1,
} = {}) {
    const key = `conc|${repeat[0]}x${repeat[1]}|${tint}|${roughness}|${side}|${transparent}|${opacity}`;
    if (materialCache.has(key)) return materialCache.get(key);

    const tex = getProceduralTextures('concrete', repeat);
    const mat = new THREE.MeshStandardMaterial({
        color: tint,
        map: tex.map,
        bumpMap: tex.bumpMap,
        bumpScale: 0.012,
        roughnessMap: tex.roughnessMap,
        roughness,
        metalness: 0.03,
        envMapIntensity: 0.65,
        side,
        transparent,
        opacity,
    });
    materialCache.set(key, mat);
    return mat;
}

export function getConcreteBoreMaterial({
    repeat = [2, 2],
    tint = '#bcc4cc',
    side = THREE.DoubleSide,
} = {}) {
    const key = `conc-bore|${repeat[0]}x${repeat[1]}|${tint}|${side}`;
    if (materialCache.has(key)) return materialCache.get(key);

    const tex = getProceduralTextures('concrete_bore', repeat);
    const mat = new THREE.MeshStandardMaterial({
        color: tint,
        map: tex.map,
        bumpMap: tex.bumpMap,
        bumpScale: 0.008,
        roughnessMap: tex.roughnessMap,
        roughness: 0.78,
        metalness: 0.03,
        envMapIntensity: 0.55,
        side,
    });
    materialCache.set(key, mat);
    return mat;
}

export function getFactoryFloorMaterial(repeat = [18, 18]) {
    const key = `floor|${repeat[0]}x${repeat[1]}`;
    if (materialCache.has(key)) return materialCache.get(key);

    const tex = getProceduralTextures('floor', repeat);
    const mat = new THREE.MeshStandardMaterial({
        color: '#cdd5dd',
        map: tex.map,
        bumpMap: tex.bumpMap,
        bumpScale: 0.015,
        roughnessMap: tex.roughnessMap,
        roughness: 0.88,
        metalness: 0.02,
        envMapIntensity: 0.55,
    });
    materialCache.set(key, mat);
    return mat;
}

export function getAsphaltMaterial(repeat = [3, 18], transparent = false) {
    const key = `asphalt|${repeat[0]}x${repeat[1]}|${transparent}`;
    if (materialCache.has(key)) return materialCache.get(key);

    const tex = getProceduralTextures('asphalt', repeat);
    const mat = new THREE.MeshStandardMaterial({
        color: '#6b747e',
        map: tex.map,
        bumpMap: tex.bumpMap,
        bumpScale: 0.02,
        roughnessMap: tex.roughnessMap,
        roughness: 0.88,
        metalness: 0.04,
        envMapIntensity: 0.55,
        transparent,
    });
    materialCache.set(key, mat);
    return mat;
}

export function getCorrugatedShedMaterial(repeat = [6, 3], tint = '#6f879e') {
    const key = `shed|${repeat[0]}x${repeat[1]}|${tint}`;
    if (materialCache.has(key)) return materialCache.get(key);

    const tex = getProceduralTextures('corrugated', repeat);
    const mat = new THREE.MeshStandardMaterial({
        color: tint,
        map: tex.map,
        bumpMap: tex.bumpMap,
        bumpScale: 0.032,
        roughnessMap: tex.roughnessMap,
        roughness: 0.5,
        metalness: 0.28,
        envMapIntensity: 0.95,
        side: THREE.DoubleSide,
    });
    materialCache.set(key, mat);
    return mat;
}

export function getSteelPlateMaterial(repeat = [2, 2], tint = '#8b97a3') {
    const key = `steel|${repeat[0]}x${repeat[1]}|${tint}`;
    if (materialCache.has(key)) return materialCache.get(key);

    const tex = getProceduralTextures('steel', repeat);
    const mat = new THREE.MeshStandardMaterial({
        color: tint,
        map: tex.map,
        bumpMap: tex.bumpMap,
        bumpScale: 0.014,
        roughnessMap: tex.roughnessMap,
        roughness: 0.42,
        metalness: 0.48,
        envMapIntensity: 1.0,
    });
    materialCache.set(key, mat);
    return mat;
}

export function getTimberMaterial(repeat = [2, 1], tint = '#9b7650') {
    const key = `timber|${repeat[0]}x${repeat[1]}|${tint}`;
    if (materialCache.has(key)) return materialCache.get(key);

    const tex = getProceduralTextures('timber', repeat);
    const mat = new THREE.MeshStandardMaterial({
        color: tint,
        map: tex.map,
        bumpMap: tex.bumpMap,
        bumpScale: 0.018,
        roughness: 0.9,
        metalness: 0.02,
    });
    materialCache.set(key, mat);
    return mat;
}

let cachedSafetyMats = null;

export function getSafetyGearMaterials() {
    if (cachedSafetyMats) return cachedSafetyMats;
    cachedSafetyMats = {
        yellowHelmet: new THREE.MeshStandardMaterial({
            color: '#E8B64B',
            roughness: 0.3,
            metalness: 0.08,
            envMapIntensity: 1.0,
        }),
        whiteHelmet: new THREE.MeshStandardMaterial({
            color: '#F7F8FA',
            roughness: 0.25,
            metalness: 0.05,
            envMapIntensity: 1.0,
        }),
        orangeVest: new THREE.MeshStandardMaterial({
            color: '#F07828',
            roughness: 0.58,
            metalness: 0.04,
            emissive: '#381502',
            emissiveIntensity: 0.18,
        }),
        reflectiveStrip: new THREE.MeshStandardMaterial({
            color: '#eef4fa',
            roughness: 0.2,
            metalness: 0.55,
            emissive: '#cfd9e3',
            emissiveIntensity: 0.3,
        }),
        gantryYellow: new THREE.MeshStandardMaterial({
            color: '#eba426',
            roughness: 0.38,
            metalness: 0.32,
            envMapIntensity: 1.0,
        }),
        navyPaint: new THREE.MeshStandardMaterial({
            color: '#173d63',
            roughness: 0.36,
            metalness: 0.32,
            envMapIntensity: 1.0,
        }),
        royalBluePaint: new THREE.MeshStandardMaterial({
            color: '#1b73b8',
            roughness: 0.32,
            metalness: 0.35,
            envMapIntensity: 1.05,
        }),
        cabGlass: new THREE.MeshPhysicalMaterial({
            color: '#a8d1f0',
            roughness: 0.08,
            metalness: 0.1,
            transparent: true,
            opacity: 0.78,
            envMapIntensity: 1.35,
        }),
        tireRubber: new THREE.MeshStandardMaterial({
            color: '#2b3138',
            roughness: 0.85,
            metalness: 0.04,
        }),
    };
    return cachedSafetyMats;
}
