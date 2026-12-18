import * as THREE from 'three';
import { assetUrl } from '../utils/assetUrl';

const textureLoader = new THREE.TextureLoader();
const textureCache = new Map();
const materialCache = new Map();

function loadTex(path, { isColor = false, repeat = [1, 1] } = {}) {
    const url = assetUrl(path);
    const key = `${url}|${isColor}|${repeat[0]}x${repeat[1]}`;
    if (textureCache.has(key)) return textureCache.get(key);

    const tex = textureLoader.load(url);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat[0], repeat[1]);
    tex.anisotropy = 8;
    tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    textureCache.set(key, tex);
    return tex;
}

/**
 * Natural spun concrete PBR material using CC0 Poly Haven brushed_concrete maps.
 */
export function getConcreteMaterial({
    repeat = [2, 2],
    tint = '#b9c0c6',
    roughness = 0.88,
    side = THREE.FrontSide,
    transparent = false,
    opacity = 1,
} = {}) {
    const key = `conc|${repeat[0]}x${repeat[1]}|${tint}|${roughness}|${side}|${transparent}|${opacity}`;
    if (materialCache.has(key)) return materialCache.get(key);

    const mat = new THREE.MeshStandardMaterial({
        color: tint,
        map: loadTex('assets/textures/concrete_diff.jpg', { isColor: true, repeat }),
        normalMap: loadTex('assets/textures/concrete_nor.jpg', { repeat }),
        normalScale: new THREE.Vector2(1.05, 1.05),
        roughnessMap: loadTex('assets/textures/concrete_rough.jpg', { repeat }),
        roughness,
        metalness: 0.02,
        envMapIntensity: 0.72,
        side,
        transparent,
        opacity,
    });
    materialCache.set(key, mat);
    return mat;
}

/**
 * Slightly darker, damp concrete interior bore material for realistic tunnel/pipe depth.
 */
export function getConcreteBoreMaterial({
    repeat = [3, 2],
    tint = '#8e969e',
    side = THREE.DoubleSide,
} = {}) {
    const key = `conc-bore|${repeat[0]}x${repeat[1]}|${tint}|${side}`;
    if (materialCache.has(key)) return materialCache.get(key);

    const mat = new THREE.MeshStandardMaterial({
        color: tint,
        map: loadTex('assets/textures/concrete_diff.jpg', { isColor: true, repeat }),
        normalMap: loadTex('assets/textures/concrete_nor.jpg', { repeat }),
        normalScale: new THREE.Vector2(1.15, 1.15),
        roughnessMap: loadTex('assets/textures/concrete_rough.jpg', { repeat }),
        roughness: 0.78,
        metalness: 0.03,
        envMapIntensity: 0.65,
        side,
    });
    materialCache.set(key, mat);
    return mat;
}

export function getFactoryFloorMaterial(repeat = [18, 18]) {
    const key = `floor|${repeat[0]}x${repeat[1]}`;
    if (materialCache.has(key)) return materialCache.get(key);

    const mat = new THREE.MeshStandardMaterial({
        color: '#b8c0c8',
        map: loadTex('assets/textures/floor_diff.jpg', { isColor: true, repeat }),
        normalMap: loadTex('assets/textures/floor_nor.jpg', { repeat }),
        normalScale: new THREE.Vector2(0.9, 0.9),
        roughnessMap: loadTex('assets/textures/floor_rough.jpg', { repeat }),
        roughness: 0.88,
        metalness: 0.03,
        envMapIntensity: 0.6,
    });
    materialCache.set(key, mat);
    return mat;
}

export function getAsphaltMaterial(repeat = [3, 18], transparent = false) {
    const key = `asphalt|${repeat[0]}x${repeat[1]}|${transparent}`;
    if (materialCache.has(key)) return materialCache.get(key);

    const mat = new THREE.MeshStandardMaterial({
        color: '#767d85',
        map: loadTex('assets/textures/asphalt_diff.jpg', { isColor: true, repeat }),
        normalMap: loadTex('assets/textures/asphalt_nor.jpg', { repeat }),
        normalScale: new THREE.Vector2(1.1, 1.1),
        roughnessMap: loadTex('assets/textures/asphalt_rough.jpg', { repeat }),
        roughness: 0.9,
        metalness: 0.02,
        envMapIntensity: 0.65,
        transparent,
    });
    materialCache.set(key, mat);
    return mat;
}

export function getCorrugatedShedMaterial(repeat = [6, 3], tint = '#7a8f9f') {
    const key = `shed|${repeat[0]}x${repeat[1]}|${tint}`;
    if (materialCache.has(key)) return materialCache.get(key);

    const mat = new THREE.MeshStandardMaterial({
        color: tint,
        map: loadTex('assets/textures/corrugated_iron_diff.jpg', { isColor: true, repeat }),
        normalMap: loadTex('assets/textures/corrugated_iron_nor.jpg', { repeat }),
        normalScale: new THREE.Vector2(1.2, 1.2),
        roughnessMap: loadTex('assets/textures/corrugated_iron_rough.jpg', { repeat }),
        roughness: 0.52,
        metalness: 0.35,
        envMapIntensity: 0.95,
        side: THREE.DoubleSide,
    });
    materialCache.set(key, mat);
    return mat;
}

export function getSteelPlateMaterial(repeat = [2, 2], tint = '#8d98a3') {
    const key = `steel|${repeat[0]}x${repeat[1]}|${tint}`;
    if (materialCache.has(key)) return materialCache.get(key);

    const mat = new THREE.MeshStandardMaterial({
        color: tint,
        map: loadTex('assets/textures/metal_plate_diff.jpg', { isColor: true, repeat }),
        normalMap: loadTex('assets/textures/metal_plate_nor.jpg', { repeat }),
        normalScale: new THREE.Vector2(0.85, 0.85),
        roughnessMap: loadTex('assets/textures/metal_plate_rough.jpg', { repeat }),
        roughness: 0.44,
        metalness: 0.55,
        envMapIntensity: 1.05,
    });
    materialCache.set(key, mat);
    return mat;
}

export function getSoilMaterial(repeat = [8, 2], tint = '#b59a7d') {
    const key = `soil|${repeat[0]}x${repeat[1]}|${tint}`;
    if (materialCache.has(key)) return materialCache.get(key);

    const mat = new THREE.MeshStandardMaterial({
        color: tint,
        map: loadTex('assets/textures/soil_diff.jpg', { isColor: true, repeat }),
        normalMap: loadTex('assets/textures/soil_nor.jpg', { repeat }),
        normalScale: new THREE.Vector2(1.25, 1.25),
        roughnessMap: loadTex('assets/textures/soil_rough.jpg', { repeat }),
        roughness: 0.96,
        metalness: 0.01,
    });
    materialCache.set(key, mat);
    return mat;
}

export function getGravelMaterial(repeat = [10, 2], tint = '#aeb4ba') {
    const key = `gravel|${repeat[0]}x${repeat[1]}|${tint}`;
    if (materialCache.has(key)) return materialCache.get(key);

    const mat = new THREE.MeshStandardMaterial({
        color: tint,
        map: loadTex('assets/textures/gravel_diff.jpg', { isColor: true, repeat }),
        normalMap: loadTex('assets/textures/gravel_nor.jpg', { repeat }),
        normalScale: new THREE.Vector2(1.3, 1.3),
        roughnessMap: loadTex('assets/textures/gravel_rough.jpg', { repeat }),
        roughness: 0.94,
        metalness: 0.02,
    });
    materialCache.set(key, mat);
    return mat;
}

export function getGrassMaterial(repeat = [8, 24], tint = '#9fb58e') {
    const key = `grass|${repeat[0]}x${repeat[1]}|${tint}`;
    if (materialCache.has(key)) return materialCache.get(key);

    const mat = new THREE.MeshStandardMaterial({
        color: tint,
        map: loadTex('assets/textures/grass_diff.jpg', { isColor: true, repeat }),
        normalMap: loadTex('assets/textures/grass_nor.jpg', { repeat }),
        normalScale: new THREE.Vector2(1.0, 1.0),
        roughnessMap: loadTex('assets/textures/grass_rough.jpg', { repeat }),
        roughness: 0.92,
        metalness: 0.01,
    });
    materialCache.set(key, mat);
    return mat;
}

export function getBarkMaterial(repeat = [1, 2]) {
    const key = `bark|${repeat[0]}x${repeat[1]}`;
    if (materialCache.has(key)) return materialCache.get(key);

    const mat = new THREE.MeshStandardMaterial({
        color: '#b8a696',
        map: loadTex('assets/textures/bark_diff.jpg', { isColor: true, repeat }),
        normalMap: loadTex('assets/textures/bark_nor.jpg', { repeat }),
        normalScale: new THREE.Vector2(1.2, 1.2),
        roughnessMap: loadTex('assets/textures/bark_rough.jpg', { repeat }),
        roughness: 0.95,
        metalness: 0.01,
    });
    materialCache.set(key, mat);
    return mat;
}

export function getTimberMaterial(repeat = [2, 1], tint = '#b59472') {
    const key = `timber|${repeat[0]}x${repeat[1]}|${tint}`;
    if (materialCache.has(key)) return materialCache.get(key);

    const mat = new THREE.MeshStandardMaterial({
        color: tint,
        map: loadTex('assets/textures/wood_diff.jpg', { isColor: true, repeat }),
        normalMap: loadTex('assets/textures/wood_nor.jpg', { repeat }),
        normalScale: new THREE.Vector2(1.0, 1.0),
        roughnessMap: loadTex('assets/textures/wood_rough.jpg', { repeat }),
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
            metalness: 0.06,
            envMapIntensity: 1.0,
        }),
        whiteHelmet: new THREE.MeshStandardMaterial({
            color: '#F7F8FA',
            roughness: 0.28,
            metalness: 0.05,
            envMapIntensity: 1.0,
        }),
        orangeVest: new THREE.MeshStandardMaterial({
            color: '#F07828',
            roughness: 0.62,
            metalness: 0.04,
            emissive: '#381502',
            emissiveIntensity: 0.16,
        }),
        reflectiveStrip: new THREE.MeshStandardMaterial({
            color: '#eef4fa',
            roughness: 0.2,
            metalness: 0.55,
            emissive: '#cfd9e3',
            emissiveIntensity: 0.25,
        }),
        gantryYellow: new THREE.MeshStandardMaterial({
            color: '#e6a024',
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
            color: '#8db4d4',
            roughness: 0.06,
            metalness: 0.15,
            clearcoat: 1.0,
            clearcoatRoughness: 0.05,
            transparent: true,
            opacity: 0.82,
            envMapIntensity: 1.45,
        }),
        tireRubber: new THREE.MeshStandardMaterial({
            color: '#2c3136',
            roughness: 0.86,
            metalness: 0.04,
        }),
    };
    return cachedSafetyMats;
}
