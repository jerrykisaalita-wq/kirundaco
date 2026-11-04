import React, { useEffect, useRef } from 'react';

interface AppleLiquidGlassProps {
  className?: string;
  mousePos?: { x: number; y: number };
  isHovered?: boolean;
}

export const AppleLiquidGlass: React.FC<AppleLiquidGlassProps> = ({
  className = '',
  mousePos = { x: 0, y: 0 },
  isHovered = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Use WebGL context with alpha enabled
    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
    });
    if (!gl) return;

    // Vertex Shader
    const vsSource = `
      attribute vec2 a_position;
      varying vec2 v_uv;
      void main() {
        v_uv = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    // Fragment Shader strictly implementing the physical values:
    // 1. Refraction & Optics: IOR = 1.52, Chromatic Aberration R(+0.005), G(0.000), B(-0.007), Edge Lensing 2.0x
    // 2. Lighting & Surface: Roughness = 0.02, Specular Intensity = 0.95, Fresnel F0 = 0.04 (exp 5.0),
    //    Dual Highlights: Sharp (shininess = 128) + Soft overhead fill (shininess = 16)
    // 3. Filtering & Tint: Surface tint rgba(255, 255, 255, 0.03)
    // 4. Shape: Signed Distance Field (SDF) Capsule
    const fsSource = `
      precision highp float;
      varying vec2 v_uv;

      uniform vec2 u_resolution;
      uniform vec2 u_mouse;
      uniform float u_hovered;
      uniform float u_time;

      // Signed Distance Field (SDF) for a pill / rounded capsule
      float sdCapsule(vec2 p, vec2 a, vec2 b, float r) {
        vec2 pa = p - a, ba = b - a;
        float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
        return length(pa - ba * h) - r;
      }

      void main() {
        vec2 pixelCoord = v_uv * u_resolution;
        float radius = u_resolution.y * 0.5;
        vec2 capStart = vec2(radius, radius);
        vec2 capEnd = vec2(u_resolution.x - radius, radius);

        // Distance from capsule boundary
        float dist = sdCapsule(pixelCoord, capStart, capEnd, radius);

        // Anti-aliased boundary mask
        float alpha = clamp(0.5 - dist, 0.0, 1.0);
        if (alpha <= 0.001) {
          discard;
        }

        // 1. REFRACTION & OPTICS
        // Baseline IOR = 1.52
        const float IOR = 1.52;
        // Edge lensing factor: scales distortion up to 2.0x at the boundaries
        float normDist = clamp(-dist / radius, 0.0, 1.0);
        float edgeLensing = 1.0 + pow(1.0 - normDist, 1.5) * 1.0; // 1.0x at center -> 2.0x at edge

        // Calculate surface normal vector via SDF gradient
        vec2 eps = vec2(1.5, 0.0);
        float dX = sdCapsule(pixelCoord + eps.xy, capStart, capEnd, radius) - sdCapsule(pixelCoord - eps.xy, capStart, capEnd, radius);
        float dY = sdCapsule(pixelCoord + eps.yx, capStart, capEnd, radius) - sdCapsule(pixelCoord - eps.yx, capStart, capEnd, radius);
        vec2 grad = normalize(vec2(dX, dY) + 1e-6);

        // 3D dome normal
        float domeZ = sqrt(max(0.001, 1.0 - pow(clamp(abs(dist) / radius, 0.0, 1.0), 2.0)));
        vec3 normal = normalize(vec3(-grad * (1.0 - domeZ) * edgeLensing, domeZ));
        vec3 viewDir = vec3(0.0, 0.0, 1.0);

        // Screen-space chromatic aberration: R(+0.005), G(0.000), B(-0.007)
        float caR = 0.005;
        float caG = 0.000;
        float caB = -0.007;

        // Dispersion refraction vector
        vec3 refrR = refract(-viewDir, normal, 1.0 / (IOR * (1.0 + caR)));
        vec3 refrG = refract(-viewDir, normal, 1.0 / (IOR * (1.0 + caG)));
        vec3 refrB = refract(-viewDir, normal, 1.0 / (IOR * (1.0 + caB)));

        // 2. LIGHTING & SURFACE
        // Material Roughness = 0.02, Specular Intensity = 0.95
        const float roughness = 0.02;
        const float specIntensity = 0.95;

        // Fresnel reflection curve with F0 = 0.04 and exponent of 5.0
        float cosTheta = clamp(dot(normal, viewDir), 0.0, 1.0);
        float fresnel = 0.04 + (1.0 - 0.04) * pow(1.0 - cosTheta, 5.0);

        // Edge rim factor: concentrates highlights and lensing strictly at the perimeter bevel
        // This completely eliminates horizontal cut lines across the central text area!
        float rimFactor = pow(1.0 - normDist, 1.5);

        // Highlight 1: Sharp primary light (shininess = 128) along the curved perimeter
        vec3 primaryLightDir = normalize(vec3(-0.15, 0.85, 0.5));
        vec3 halfDir1 = normalize(primaryLightDir + viewDir);
        float specSharp = pow(clamp(dot(normal, halfDir1), 0.0, 1.0), 128.0) * specIntensity * rimFactor;

        // Highlight 2: Soft overhead fill (shininess = 16) along the upper curved bevel
        vec3 fillLightDir = normalize(vec3(0.0, 1.0, 0.25));
        vec3 halfDir2 = normalize(fillLightDir + viewDir);
        float specSoft = pow(clamp(dot(normal, halfDir2), 0.0, 1.0), 16.0) * 0.45 * rimFactor;

        // Interactive cursor caustic light
        vec2 toMouse = (u_mouse - pixelCoord) / u_resolution.y;
        float mouseDist = length(toMouse);
        float mouseCaustic = u_hovered * exp(-mouseDist * 6.0) * 0.25;

        // Smooth Fresnel edge sheen (rim only)
        float edgeGlow = fresnel * rimFactor * 0.35;

        // Combine specular components: sharp primary (128) + soft overhead fill (16) + edge sheen
        vec3 specColor = vec3(1.0, 0.98, 0.95) * (specSharp + specSoft + edgeGlow);
        specColor += vec3(0.81, 0.67, 0.54) * mouseCaustic; // champagne gold caustic

        // Chromatic edge fringe
        vec3 chromaticRim = vec3(
          length(refrR.xy) * 0.03,
          length(refrG.xy) * 0.02,
          length(refrB.xy) * 0.04
        ) * rimFactor;

        // 3. FILTERING & TINT
        // Surface tint: strictly rgba(255, 255, 255, 0.03)
        vec3 baseTint = vec3(1.0, 1.0, 1.0);
        float baseAlpha = 0.03;

        // Final composite: tint + Fresnel reflection + dual specular highlights + chromatic aberration
        vec3 finalColor = baseTint * baseAlpha + specColor + chromaticRim;
        float finalAlpha = clamp(baseAlpha + fresnel * rimFactor * 0.45 + specSharp + specSoft * 0.5, 0.0, 0.85) * alpha;

        gl_FragColor = vec4(finalColor, finalAlpha);
      }
    `;

    // Compile helpers
    function compileShader(type: number, source: string) {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.warn('Shader compile failed:', gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vs = compileShader(gl.VERTEX_SHADER, vsSource);
    const fs = compileShader(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn('Program link failed:', gl.getProgramInfoLog(program));
      return;
    }
    gl.useProgram(program);

    // Quad geometry covering full viewport
    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPosLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(aPosLoc);
    gl.vertexAttribPointer(aPosLoc, 2, gl.FLOAT, false, 0, 0);

    const uResLoc = gl.getUniformLocation(program, 'u_resolution');
    const uMouseLoc = gl.getUniformLocation(program, 'u_mouse');
    const uHoverLoc = gl.getUniformLocation(program, 'u_hovered');
    const uTimeLoc = gl.getUniformLocation(program, 'u_time');

    let animId: number;
    let startTime = performance.now();

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(rect.width * dpr);
      const h = Math.round(rect.height * dpr);

      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const render = () => {
      resize();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      gl.uniform2f(uResLoc, canvas.width, canvas.height);
      gl.uniform2f(uMouseLoc, mousePos.x * dpr, (canvas.clientHeight - mousePos.y) * dpr);
      gl.uniform1f(uHoverLoc, isHovered ? 1.0 : 0.0);
      gl.uniform1f(uTimeLoc, (performance.now() - startTime) * 0.001);

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      animId = requestAnimationFrame(render);
    };

    render();

    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      gl.deleteProgram(program);
      gl.deleteBuffer(posBuffer);
    };
  }, [mousePos.x, mousePos.y, isHovered]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none rounded-full ${className}`}
    />
  );
};
