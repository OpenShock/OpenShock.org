import type { Material, MeshStandardMaterial } from 'three';

/**
 * Procedural FDM 3D-print look, patched into a MeshStandardMaterial:
 * - side walls get horizontal layer lines (rounded ridges stacked along the object's up axis)
 * - up-facing surfaces get diagonal top-layer infill lines
 *
 * Works in object space, so the pattern sticks to the part when it moves (e.g. the lid lifting).
 * Both patterns fade out once a line gets thinner than about a pixel, to avoid moiré.
 */
export interface PrintTextureOptions {
  /** Distance between layer lines, in model units (the case's longest side is 1). */
  layerHeight?: number;
  /** Distance between top-surface lines, in model units. */
  lineSpacing?: number;
  /** Strength of the layer-line normal perturbation. */
  layerStrength?: number;
  /** Strength of the top-surface line normal perturbation. */
  topStrength?: number;
  /** Extra roughness on up-facing surfaces, so the top reads matte instead of glossy. */
  topMatte?: number;
}

const PATCHED = '__printTexture';

export function applyPrintTexture(material: Material, options: PrintTextureOptions = {}): void {
  const mat = material as MeshStandardMaterial;
  if (!mat.isMeshStandardMaterial || mat.userData[PATCHED]) return;
  mat.userData[PATCHED] = true;

  const {
    layerHeight = 0.011,
    lineSpacing = 0.016,
    layerStrength = 0.45,
    topStrength = 0.5,
    topMatte = 0.25,
  } = options;

  mat.customProgramCacheKey = () =>
    `print-texture:${layerHeight}:${lineSpacing}:${layerStrength}:${topStrength}:${topMatte}`;

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uLayerHeight = { value: layerHeight };
    shader.uniforms.uLineSpacing = { value: lineSpacing };
    shader.uniforms.uLayerStrength = { value: layerStrength };
    shader.uniforms.uTopStrength = { value: topStrength };
    shader.uniforms.uTopMatte = { value: topMatte };

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        /* glsl */ `#include <common>
varying vec3 vPrintPos;
varying vec3 vPrintObjNormal;
varying vec3 vPrintUpView;
varying vec3 vPrintDiagView;`
      )
      .replace(
        '#include <begin_vertex>',
        /* glsl */ `#include <begin_vertex>
vPrintPos = position;
vPrintObjNormal = normal;
vPrintUpView = normalize(normalMatrix * vec3(0.0, 1.0, 0.0));
vPrintDiagView = normalize(normalMatrix * normalize(vec3(1.0, 0.0, -1.0)));`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        /* glsl */ `#include <common>
uniform float uLayerHeight;
uniform float uLineSpacing;
uniform float uLayerStrength;
uniform float uTopStrength;
uniform float uTopMatte;
varying vec3 vPrintPos;
varying vec3 vPrintObjNormal;
varying vec3 vPrintUpView;
varying vec3 vPrintDiagView;

// Fades the ridges out once they get denser than about a pixel apart (avoids moiré).
float printFade(float t) {
  return 1.0 - smoothstep(0.3, 0.7, fwidth(t));
}

// Slope of a rounded ridge profile at coordinate t (one ridge per unit).
float printRidgeSlope(float t) {
  return sin(t * 6.2831853) * printFade(t);
}

// 0..1 ridge height, used to vary roughness slightly along the lines.
float printRidgeHeight(float t) {
  return (0.5 - 0.5 * cos(t * 6.2831853)) * printFade(t);
}

// Side walls get layer lines, up-facing surfaces get top-layer lines.
float printWallMask() {
  return 1.0 - smoothstep(0.55, 0.85, abs(normalize(vPrintObjNormal).y));
}
float printTopMask() {
  return smoothstep(0.9, 0.98, normalize(vPrintObjNormal).y);
}

float printLayerT() {
  return vPrintPos.y / uLayerHeight;
}
float printDiagT() {
  return dot(vPrintPos.xz, normalize(vec2(1.0, -1.0))) / uLineSpacing;
}`
      )
      .replace(
        '#include <color_fragment>',
        /* glsl */ `#include <color_fragment>
// Slightly lighter ridge crests, like light catching each extruded line.
diffuseColor.rgb *= 1.0 + 0.35 * (
  (printRidgeHeight(printLayerT()) - 0.5) * printWallMask() +
  (printRidgeHeight(printDiagT()) - 0.5) * printTopMask()
);`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        /* glsl */ `#include <roughnessmap_fragment>
// Walls: a soft sheen along each layer. Top: matte, so the up-facing surface doesn't mirror
// the bright sky of the environment map.
roughnessFactor = clamp(
  roughnessFactor
    - 0.2 * printRidgeHeight(printLayerT()) * printWallMask()
    + (uTopMatte + 0.08 * printRidgeHeight(printDiagT())) * printTopMask(),
  0.0, 1.0
);`
      )
      .replace(
        '#include <normal_fragment_maps>',
        /* glsl */ `#include <normal_fragment_maps>
{
  vec3 up = vPrintUpView - normal * dot(vPrintUpView, normal);
  vec3 across = vPrintDiagView - normal * dot(vPrintDiagView, normal);
  normal = normalize(
    normal
    - up * printRidgeSlope(printLayerT()) * uLayerStrength * printWallMask()
    - across * printRidgeSlope(printDiagT()) * uTopStrength * printTopMask()
  );
}`
      );
  };
  mat.needsUpdate = true;
}
