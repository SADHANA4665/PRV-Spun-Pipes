import * as THREE from 'three';
import { assetUrl } from '../utils/assetUrl';

const textureLoader = new THREE.TextureLoader();
const textureCache = new Map();

function loadTex(url, { isColor = false, repeat = [1, 1] } = {}) {
    const resolvedUrl = assetUrl(url);
    const key = `${resolvedUrl}|${isColor}|${repeat[0]}x${repeat[1]}`;
    if (textureCache.has(key)) return textureCache.get(key);

    const tex = textureLoader.load(resolvedUrl);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat[0], repeat[1]);
    tex.anisotropy = 8;
    if (isColor) {
        tex.colorSpace = THREE.SRGBColorSpace;
    }
    textureCache.set(key, tex);
    return tex;
}

export function getConcreteMaterial({
    repeat = [2, 2],
    tint = '#d2d8dd',
    roughness = 0.92,
    side = THREE.FrontSide,
    transparent = false,
    opacity = 1,
} = {}) {
    return new THREE.MeshStandardMaterial({
        color: tint,
        map: loadTex('/assets/textures/concrete_diff.jpg', { isColor: true, repeat }),
        normalMap: loadTex('/assets/textures/concrete_nor.jpg', { repeat }),
        normalScale: new THREE.Vector2(1.15, 1.15),
        roughnessMap: loadTex('/assets/textures/concrete_rough.jpg', { repeat }),
        roughness,
        metalness: 0.04,
        envMapIntensity: 0.75,
        side,
        transparent,
        opacity,
    });
}

export function getFactoryFloorMaterial(repeat = [18, 18]) {
    return new THREE.MeshStandardMaterial({
        color: '#bfc6cc',
        map: loadTex('/assets/textures/floor_diff.jpg', { isColor: true, repeat }),
        normalMap: loadTex('/assets/textures/floor_nor.jpg', { repeat }),
        normalScale: new THREE.Vector2(0.85, 0.85),
        roughnessMap: loadTex('/assets/textures/floor_rough.jpg', { repeat }),
        roughness: 0.9,
        metalness: 0.05,
        envMapIntensity: 0.6,
    });
}

export function getAsphaltMaterial(repeat = [3, 18], transparent = false) {
    return new THREE.MeshStandardMaterial({
        color: '#343a40',
        map: loadTex('/assets/textures/asphalt_diff.jpg', { isColor: true, repeat }),
        normalMap: loadTex('/assets/textures/asphalt_nor.jpg', { repeat }),
        normalScale: new THREE.Vector2(1.1, 1.1),
        roughnessMap: loadTex('/assets/textures/asphalt_rough.jpg', { repeat }),
        roughness: 0.95,
        metalness: 0.02,
        envMapIntensity: 0.55,
        transparent,
    });
}

export function getCorrugatedShedMaterial(repeat = [6, 3], tint = '#6f8191') {
    return new THREE.MeshStandardMaterial({
        color: tint,
        map: loadTex('/assets/textures/corrugated_iron_diff.jpg', { isColor: true, repeat }),
        normalMap: loadTex('/assets/textures/corrugated_iron_nor.jpg', { repeat }),
        normalScale: new THREE.Vector2(1.3, 1.3),
        roughnessMap: loadTex('/assets/textures/corrugated_iron_rough.jpg', { repeat }),
        roughness: 0.62,
        metalness: 0.68,
        envMapIntensity: 0.95,
        side: THREE.DoubleSide,
    });
}

export function getSteelPlateMaterial(repeat = [2, 2], tint = '#7a8691') {
    return new THREE.MeshStandardMaterial({
        color: tint,
        map: loadTex('/assets/textures/metal_plate_diff.jpg', { isColor: true, repeat }),
        normalMap: loadTex('/assets/textures/metal_plate_nor.jpg', { repeat }),
        normalScale: new THREE.Vector2(0.8, 0.8),
        roughnessMap: loadTex('/assets/textures/metal_plate_rough.jpg', { repeat }),
        roughness: 0.48,
        metalness: 0.84,
        envMapIntensity: 1.1,
    });
}

export function getSafetyGearMaterials() {
    return {
        yellowHelmet: new THREE.MeshStandardMaterial({
            color: '#E8B64B',
            roughness: 0.28,
            metalness: 0.08,
            envMapIntensity: 1.1,
        }),
        whiteHelmet: new THREE.MeshStandardMaterial({
            color: '#F7F8FA',
            roughness: 0.25,
            metalness: 0.06,
            envMapIntensity: 1.0,
        }),
        orangeVest: new THREE.MeshStandardMaterial({
            color: '#F07828',
            roughness: 0.65,
            metalness: 0.05,
            emissive: '#381502',
            emissiveIntensity: 0.25,
        }),
        reflectiveStrip: new THREE.MeshStandardMaterial({
            color: '#eef4fa',
            roughness: 0.22,
            metalness: 0.72,
            emissive: '#cfd9e3',
            emissiveIntensity: 0.35,
        }),
        gantryYellow: new THREE.MeshStandardMaterial({
            color: '#e69d1e',
            roughness: 0.42,
            metalness: 0.55,
            envMapIntensity: 1.0,
        }),
        navyPaint: new THREE.MeshStandardMaterial({
            color: '#102B46',
            roughness: 0.38,
            metalness: 0.45,
            envMapIntensity: 1.0,
        }),
        royalBluePaint: new THREE.MeshStandardMaterial({
            color: '#1769AA',
            roughness: 0.34,
            metalness: 0.48,
            envMapIntensity: 1.05,
        }),
        cabGlass: new THREE.MeshPhysicalMaterial({
            color: '#9ec6e6',
            roughness: 0.08,
            metalness: 0.15,
            transmission: 0.45,
            transparent: true,
            opacity: 0.85,
            envMapIntensity: 1.4,
        }),
        tireRubber: new THREE.MeshStandardMaterial({
            color: '#1b1f24',
            roughness: 0.88,
            metalness: 0.04,
        }),
    };
}
