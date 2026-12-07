/**
 * Cursor equations verified in the live Slater bundle and shaderSource captures:
 * https://assets.slater.app/slater/19858/59707.js?v=1.0 (2026-11-11).
 * Evidence: screenshots/original/fluid-cursor/desktop-probe.json.
 * These shaders simulate/colour dye; they do not sample or refract page content.
 */
export const vertexShader = /* glsl */ `
  precision highp float;
  in vec3 position;
  uniform vec2 texelSize;
  out vec2 vUv;
  out vec2 vL;
  out vec2 vR;
  out vec2 vT;
  out vec2 vB;
  void main() {
    vUv = position.xy * 0.5 + 0.5;
    vL = vUv - vec2(texelSize.x, 0.0);
    vR = vUv + vec2(texelSize.x, 0.0);
    vT = vUv + vec2(0.0, texelSize.y);
    vB = vUv - vec2(0.0, texelSize.y);
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

export const fragmentPreamble = /* glsl */ `
  precision highp float;
  precision highp sampler2D;
  uniform vec2 texelSize;
  in vec2 vUv;
  in vec2 vL;
  in vec2 vR;
  in vec2 vT;
  in vec2 vB;
  out vec4 fragColor;
`

export const splatShader = /* glsl */ `
  uniform sampler2D uTarget;
  uniform float uAspect;
  uniform vec3 uColor;
  uniform vec2 uPoint;
  uniform float uRadius;
  void main() {
    vec2 p = vUv - uPoint;
    p.x *= uAspect;
    fragColor = vec4(texture(uTarget, vUv).xyz + exp(-dot(p, p) / uRadius) * uColor, 1.0);
  }
`

export const divergenceShader = /* glsl */ `
  uniform sampler2D uVelocity;
  void main() {
    float L = texture(uVelocity, vL).x;
    float R = texture(uVelocity, vR).x;
    float T = texture(uVelocity, vT).y;
    float B = texture(uVelocity, vB).y;
    vec2 C = texture(uVelocity, vUv).xy;
    if (vL.x < 0.0) L = -C.x;
    if (vR.x > 1.0) R = -C.x;
    if (vT.y > 1.0) T = -C.y;
    if (vB.y < 0.0) B = -C.y;
    fragColor = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
  }
`

export const clearShader = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uValue;
  void main() { fragColor = uValue * texture(uTexture, vUv); }
`

export const pressureShader = /* glsl */ `
  uniform sampler2D uPressure;
  uniform sampler2D uDivergence;
  void main() {
    float L = texture(uPressure, vL).x;
    float R = texture(uPressure, vR).x;
    float T = texture(uPressure, vT).x;
    float B = texture(uPressure, vB).x;
    float div = texture(uDivergence, vUv).x;
    fragColor = vec4((L + R + B + T - div) * 0.25, 0.0, 0.0, 1.0);
  }
`

export const gradientShader = /* glsl */ `
  uniform sampler2D uPressure;
  uniform sampler2D uVelocity;
  void main() {
    float L = texture(uPressure, vL).x;
    float R = texture(uPressure, vR).x;
    float T = texture(uPressure, vT).x;
    float B = texture(uPressure, vB).x;
    fragColor = vec4(texture(uVelocity, vUv).xy - vec2(R - L, T - B), 0.0, 1.0);
  }
`

export const advectionShader = /* glsl */ `
  uniform sampler2D uVelocity;
  uniform sampler2D uSource;
  uniform float uDt;
  uniform float uDissipation;
  void main() {
    vec2 coord = vUv - uDt * texture(uVelocity, vUv).xy * texelSize;
    fragColor = vec4(uDissipation * texture(uSource, coord).xyz, 1.0);
  }
`

export const displayShader = /* glsl */ `
  uniform sampler2D uDensity;
  uniform vec3 uColor;
  uniform float uIntensity;
  uniform sampler2D uMask;
  uniform vec4 uMaskRect;
  uniform float uMaskIntensity;
  uniform float uMaskOpacity;
  void main() {
    float density = texture(uDensity, vUv).b;
    vec2 m = (vUv - uMaskRect.xy) / uMaskRect.zw;
    float inside = step(0.0, m.x) * step(m.x, 1.0) * step(0.0, m.y) * step(m.y, 1.0);
    float logo = texture(uMask, m).a * inside * uMaskOpacity * clamp(density * uMaskIntensity, 0.0, 1.0);
    float a = max(clamp(density * uIntensity, 0.0, 1.0), logo);
    fragColor = vec4(uColor * a, a);
  }
`
