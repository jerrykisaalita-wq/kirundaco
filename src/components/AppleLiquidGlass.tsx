import React, { useEffect, useRef } from 'react';

export interface WaterRipple {
  x: number;
  y: number;
  time: number;
  strength: number;
}

interface AppleLiquidGlassProps {
  className?: string;
  mousePos?: { x: number; y: number };
  velocity?: { vx: number; vy: number };
  dropletRect?: { x: number; y: number; width: number; height: number };
  isHovered?: boolean;
  isOverLight?: boolean;
  morphTrigger?: number;
}

/**
 * AppleLiquidGlass — Physical Water & Optical Crown Glass WebGL Surface
 * Combines:
 * - Signed Distance Field (SDF) rounded capsule dome (IOR 1.52, Fresnel F0 = 0.04)
 * - 2D capillary water wave heightfield with 4-point wake ripple ring buffer
 * - Velocity-driven bow wave & active nav-droplet meniscus wave interference
 * - Scroll-triggered Liquid Pour Wave Cascade (u_morphWave) during Hero <-> Main Navbar morph
 * - Laplacian water caustics (crystal white + champagne gold #C6B39A)
 */
export const AppleLiquidGlass: React.FC<AppleLiquidGlassProps> = ({
  className = '',
  mousePos = { x: 0, y: 0 },
  velocity = { vx: 0, vy: 0 },
  dropletRect = { x: 0, y: 0, width: 0, height: 0 },
  isHovered = false,
  isOverLight = false,
  morphTrigger = 0,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Store live interactive state in a ref so the WebGL context is created ONCE
  // and runs at a locked 60fps without re-compiling shaders on mousemove.
  const liveRef = useRef({
    mouseX: 0,
    mouseY: 0,
    prevMouseX: 0,
    prevMouseY: 0,
    vx: 0,
    vy: 0,
    smoothVx: 0,
    smoothVy: 0,
    hoverMix: 0,
    lightMix: 0,
    morphWave: 0,
    isHovered: false,
    isOverLight: false,
    droplet: { x: 0, y: 0, width: 0, height: 0 },
    ripples: [
      { x: -999, y: -999, time: -10, strength: 0 },
      { x: -999, y: -999, time: -10, strength: 0 },
      { x: -999, y: -999, time: -10, strength: 0 },
      { x: -999, y: -999, time: -10, strength: 0 },
    ] as WaterRipple[],
    rippleIndex: 0,
    lastRippleSpawn: 0,
  });

  // Trigger a 4-point water-wave ripple cascade across the glass surface during Hero <-> Main Navbar morph
  useEffect(() => {
    if (!morphTrigger) return;
    const s = liveRef.current;
    const canvas = canvasRef.current;
    const w = canvas?.clientWidth || 720;
    const h = canvas?.clientHeight || 56;
    const now = performance.now() * 0.001;

    s.morphWave = 1.35;
    const positions = [0.85, 0.62, 0.38, 0.14];
    for (let i = 0; i < 4; i++) {
      s.ripples[i] = {
        x: w * positions[i],
        y: h * 0.5,
        time: now + i * 0.055,
        strength: 1.45,
      };
    }
  }, [morphTrigger]);

  // Synchronize incoming props into the live ref and spawn water wake ripples on movement
  useEffect(() => {
    const s = liveRef.current;
    const dx = mousePos.x - s.mouseX;
    const dy = mousePos.y - s.mouseY;
    const dist = Math.hypot(dx, dy);

    s.prevMouseX = s.mouseX;
    s.prevMouseY = s.mouseY;
    s.mouseX = mousePos.x;
    s.mouseY = mousePos.y;
    s.vx = velocity.vx || dx;
    s.vy = velocity.vy || dy;
    s.isHovered = isHovered;
    s.isOverLight = isOverLight;
    s.droplet = dropletRect;

    const now = performance.now() * 0.001;
    if (isHovered && dist > 6 && now - s.lastRippleSpawn > 0.055) {
      const idx = s.rippleIndex % 4;
      s.ripples[idx] = {
        x: mousePos.x,
        y: mousePos.y,
        time: now,
        strength: Math.min(0.35 + dist * 0.032, 1.35),
      };
      s.rippleIndex = (s.rippleIndex + 1) % 4;
      s.lastRippleSpawn = now;
    }
  }, [
    mousePos.x,
    mousePos.y,
    velocity.vx,
    velocity.vy,
    dropletRect.x,
    dropletRect.y,
    dropletRect.width,
    dropletRect.height,
    isHovered,
    isOverLight,
  ]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
    });
    if (!gl) return;

    const vsSource = `
      attribute vec2 a_position;
      varying vec2 v_uv;
      void main() {
        v_uv = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fsSource = `
      precision highp float;
      varying vec2 v_uv;

      uniform vec2 u_resolution;
      uniform vec2 u_mouse;
      uniform vec2 u_velocity;
      uniform vec4 u_droplet;
      uniform float u_hovered;
      uniform float u_lightMode;
      uniform float u_morphWave;
      uniform float u_time;
      uniform vec4 u_ripple0;
      uniform vec4 u_ripple1;
      uniform vec4 u_ripple2;
      uniform vec4 u_ripple3;

      float sdCapsule(vec2 p, vec2 a, vec2 b, float r) {
        vec2 pa = p - a, ba = b - a;
        float denom = max(dot(ba, ba), 0.0001);
        float h = clamp(dot(pa, ba) / denom, 0.0, 1.0);
        return length(pa - ba * h) - r;
      }

      float singleRipple(vec2 p, vec4 rData, float t) {
        float age = t - rData.z;
        if (age < 0.0 || age > 2.6 || rData.w <= 0.001) return 0.0;
        float d = length(p - rData.xy);
        float waveRadius = age * 210.0;
        float band = exp(-pow((d - waveRadius) * 0.032, 2.0));
        float osc = sin(d * 0.14 - age * 18.0);
        float decay = exp(-age * 1.85) * exp(-d * 0.0035);
        return osc * band * decay * rData.w;
      }

      // 2D Physical Water Surface Heightfield
      float waterHeight(vec2 p, float t) {
        float h = 0.0;

        // 1. Concentric wake ripples spawned by cursor motion & morph cascade
        h += singleRipple(p, u_ripple0, t);
        h += singleRipple(p, u_ripple1, t);
        h += singleRipple(p, u_ripple2, t);
        h += singleRipple(p, u_ripple3, t);

        // 2. Live cursor meniscus depression & capillary ring
        vec2 toCursor = p - u_mouse;
        float dCursor = length(toCursor);
        float speed = length(u_velocity);
        float cursorRing = sin(dCursor * 0.12 - t * 10.0) * exp(-dCursor * 0.018);
        h += cursorRing * u_hovered * (0.35 + min(speed * 0.04, 0.85));

        // 3. Sliding Nav Droplet Meniscus Wave
        if (u_droplet.z > 4.0) {
          float dropR = u_droplet.w * 0.5;
          vec2 dA = vec2(u_droplet.x + dropR, u_droplet.y + dropR);
          vec2 dB = vec2(u_droplet.x + max(u_droplet.z - dropR, dropR), u_droplet.y + dropR);
          float dDrop = sdCapsule(p, dA, dB, dropR);
          float meniscus = exp(-abs(dDrop) * 0.09) * cos(dDrop * 0.18 - t * 5.0);
          h += meniscus * 0.42;
        }

        // 4. Liquid Pour Wave Cascade during Hero <-> Main Navbar Expansion/Contraction
        if (u_morphWave > 0.005) {
          float pourWave = sin(p.x * 0.022 + t * 16.0) * cos(p.y * 0.06 - t * 9.0);
          h += pourWave * u_morphWave * 0.65;
        }

        // 5. Ambient harmonic water surface tension
        float ambient = sin(p.x * 0.018 + t * 1.7) * cos(p.y * 0.045 - t * 1.3) * 0.08;
        ambient += sin((p.x - p.y) * 0.032 - t * 2.3) * 0.05 * (0.4 + 0.6 * u_hovered);
        h += ambient;

        return h;
      }

      void main() {
        vec2 pixelCoord = v_uv * u_resolution;
        float radius = u_resolution.y * 0.5;
        vec2 capStart = vec2(radius, radius);
        vec2 capEnd = vec2(max(u_resolution.x - radius, radius), radius);

        float dist = sdCapsule(pixelCoord, capStart, capEnd, radius);
        float alpha = clamp(0.5 - dist, 0.0, 1.0);
        if (alpha <= 0.001) {
          discard;
        }

        const float IOR = 1.52;
        float normDist = clamp(-dist / max(radius, 1.0), 0.0, 1.0);
        float edgeLensing = 1.0 + pow(1.0 - normDist, 1.5) * 1.15;

        // Capsule SDF gradient
        vec2 eps = vec2(1.5, 0.0);
        float dX = sdCapsule(pixelCoord + eps.xy, capStart, capEnd, radius) - sdCapsule(pixelCoord - eps.xy, capStart, capEnd, radius);
        float dY = sdCapsule(pixelCoord + eps.yx, capStart, capEnd, radius) - sdCapsule(pixelCoord - eps.yx, capStart, capEnd, radius);
        vec2 grad = normalize(vec2(dX, dY) + 1e-6);

        // Water wave heightfield gradient & Laplacian (for water caustics)
        float hC = waterHeight(pixelCoord, u_time);
        float hR = waterHeight(pixelCoord + vec2(2.0, 0.0), u_time);
        float hL = waterHeight(pixelCoord - vec2(2.0, 0.0), u_time);
        float hU = waterHeight(pixelCoord + vec2(0.0, 2.0), u_time);
        float hD = waterHeight(pixelCoord - vec2(0.0, 2.0), u_time);
        vec2 waterGrad = vec2(hR - hL, hU - hD) * 0.38;
        float laplacian = (hR + hL + hU + hD - 4.0 * hC);
        float waterCaustic = clamp(-laplacian * 2.4, 0.0, 1.0);

        float domeZ = sqrt(max(0.001, 1.0 - pow(clamp(abs(dist) / max(radius, 1.0), 0.0, 1.0), 2.0)));
        vec3 normal = normalize(vec3(-grad * (1.0 - domeZ) * edgeLensing + waterGrad, domeZ));
        vec3 viewDir = vec3(0.0, 0.0, 1.0);

        // Chromatic aberration refraction vectors
        vec3 refrR = refract(-viewDir, normal, 1.0 / (IOR * 1.005));
        vec3 refrG = refract(-viewDir, normal, 1.0 / IOR);
        vec3 refrB = refract(-viewDir, normal, 1.0 / (IOR * 0.993));

        float cosTheta = clamp(dot(normal, viewDir), 0.0, 1.0);
        float fresnel = 0.04 + (1.0 - 0.04) * pow(1.0 - cosTheta, 5.0);
        float rimFactor = pow(1.0 - normDist, 1.45);

        // Dual specular highlights + water wave crest glints
        vec3 primaryLightDir = normalize(vec3(-0.15, 0.82, 0.55));
        vec3 halfDir1 = normalize(primaryLightDir + viewDir);
        float specSharp = pow(clamp(dot(normal, halfDir1), 0.0, 1.0), 96.0) * 0.95 * (rimFactor + abs(hC) * 0.45);

        vec3 fillLightDir = normalize(vec3(0.05, 0.95, 0.30));
        vec3 halfDir2 = normalize(fillLightDir + viewDir);
        float specSoft = pow(clamp(dot(normal, halfDir2), 0.0, 1.0), 16.0) * 0.42 * (rimFactor + waterCaustic * 0.35);

        // Interactive cursor water caustic & ripple sheen
        vec2 toMouse = (u_mouse - pixelCoord) / max(u_resolution.y, 1.0);
        float mouseDist = length(toMouse);
        float mouseGlow = u_hovered * exp(-mouseDist * 3.2) * 0.28;
        float rippleGlow = clamp(abs(hC) * 0.55 + waterCaustic * 0.45, 0.0, 0.65) * u_hovered;

        float edgeGlow = fresnel * rimFactor * 0.38;

        vec3 crystalWhite = mix(vec3(1.0, 0.99, 0.97), vec3(0.96, 0.92, 0.86), u_lightMode * 0.4);
        vec3 champagneGold = vec3(0.776, 0.702, 0.604); // #C6B39A

        vec3 specColor = crystalWhite * (specSharp + specSoft + edgeGlow + waterCaustic * 0.22);
        specColor += champagneGold * (mouseGlow + rippleGlow * 0.65);

        vec3 chromaticRim = vec3(
          length(refrR.xy) * 0.04,
          length(refrG.xy) * 0.025,
          length(refrB.xy) * 0.05
        ) * (rimFactor + abs(hC) * 0.25);

        vec3 baseTint = vec3(1.0, 1.0, 1.0);
        float baseAlpha = 0.03;

        vec3 finalColor = baseTint * baseAlpha + specColor + chromaticRim;
        float finalAlpha = clamp(
          baseAlpha + fresnel * rimFactor * 0.45 + specSharp + specSoft * 0.5 + rippleGlow * 0.28,
          0.0,
          0.82
        ) * alpha;

        gl_FragColor = vec4(finalColor, finalAlpha);
      }
    `;

    function compileShader(type: number, source: string) {
      const shader = gl!.createShader(type);
      if (!shader) return null;
      gl!.shaderSource(shader, source);
      gl!.compileShader(shader);
      if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
        gl!.deleteShader(shader);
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
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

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
    const uVelLoc = gl.getUniformLocation(program, 'u_velocity');
    const uDropLoc = gl.getUniformLocation(program, 'u_droplet');
    const uHoverLoc = gl.getUniformLocation(program, 'u_hovered');
    const uLightLoc = gl.getUniformLocation(program, 'u_lightMode');
    const uMorphWaveLoc = gl.getUniformLocation(program, 'u_morphWave');
    const uTimeLoc = gl.getUniformLocation(program, 'u_time');
    const uRippleLocs = [
      gl.getUniformLocation(program, 'u_ripple0'),
      gl.getUniformLocation(program, 'u_ripple1'),
      gl.getUniformLocation(program, 'u_ripple2'),
      gl.getUniformLocation(program, 'u_ripple3'),
    ];

    let animId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));

      if (Math.abs(canvas.width - w) > 8 || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const render = () => {
      resize();
      const s = liveRef.current;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const now = performance.now() * 0.001;
      const ch = canvas.clientHeight || 1;

      s.hoverMix += ((s.isHovered ? 1.0 : 0.0) - s.hoverMix) * 0.12;
      s.lightMix += ((s.isOverLight ? 1.0 : 0.0) - s.lightMix) * 0.1;
      s.morphWave *= 0.94;
      s.smoothVx += (s.vx - s.smoothVx) * 0.18;
      s.smoothVy += (s.vy - s.smoothVy) * 0.18;
      s.vx *= 0.85;
      s.vy *= 0.85;

      gl.uniform2f(uResLoc, canvas.width, canvas.height);
      gl.uniform2f(uMouseLoc, s.mouseX * dpr, (ch - s.mouseY) * dpr);
      gl.uniform2f(uVelLoc, s.smoothVx * dpr, -s.smoothVy * dpr);
      gl.uniform4f(
        uDropLoc,
        s.droplet.x * dpr,
        (ch - (s.droplet.y + s.droplet.height)) * dpr,
        s.droplet.width * dpr,
        s.droplet.height * dpr
      );
      gl.uniform1f(uHoverLoc, s.hoverMix);
      gl.uniform1f(uLightLoc, s.lightMix);
      gl.uniform1f(uMorphWaveLoc, Math.max(s.hoverMix * 0.15, s.morphWave));
      gl.uniform1f(uTimeLoc, now);

      for (let i = 0; i < 4; i++) {
        const r = s.ripples[i];
        gl.uniform4f(
          uRippleLocs[i],
          r.x * dpr,
          (ch - r.y) * dpr,
          r.time,
          r.strength
        );
      }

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
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none rounded-[inherit] z-[1] ${className}`}
    />
  );
};
