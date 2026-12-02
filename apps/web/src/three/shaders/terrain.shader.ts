export const vertex = /* glsl */ `
  varying vec3 vPos;
  varying float vDist;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vPos = world.xyz;
    vec4 view = viewMatrix * world;
    vDist = -view.z;
    gl_Position = projectionMatrix * view;
  }
`;

// Contour lines like a survey map, tinted by the nearest stream region.
export const fragment = /* glsl */ `
  uniform vec3 uBg, uLand, uLine;
  uniform vec3 uCenters[6];
  uniform vec3 uColors[6];
  uniform float uFocus, uReveal;
  varying vec3 vPos;
  varying float vDist;
  void main() {
    float h = vPos.y * 1.7;
    float w = fwidth(h);
    float line = 1.0 - smoothstep(0.0, w * 1.4, abs(fract(h - 0.5) - 0.5));
    vec3 tint = uLine;
    float glow = 0.0;
    for (int i = 0; i < 6; i++) {
      float d = distance(vPos.xz, uCenters[i].xz);
      float near = 1.0 - smoothstep(1.0, 9.0, d);
      float focused = step(abs(uFocus - float(i)), 0.1);
      tint = mix(tint, uColors[i], near);
      glow += near * (0.1 + focused * 0.4);
    }
    vec3 color = mix(uLand, tint, glow * 0.45);
    color = mix(color, tint, line * (0.4 + glow));
    float reveal = 1.0 - smoothstep(uReveal - 8.0, uReveal, length(vPos.xz));
    float fog = smoothstep(28.0, 78.0, vDist);
    gl_FragColor = vec4(mix(uBg, color, reveal * (1.0 - fog)), 1.0);
    #include <colorspace_fragment>
  }
`;
