import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronRight } from './ProIcons';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

// Configure ScrollTrigger to prevent mobile address bar jump
ScrollTrigger.config({ ignoreMobileResize: true });

// Shared mutable state linking the DOM ScrollTrigger and the 3D WebGL render loop
export const heroScrollState = { progress: 0 };

// Character-by-character typewriter splitting component with natural hidden initial state
const SplitText: React.FC<{ text: string; className?: string; charClassName?: string }> = ({
  text,
  className = '',
  charClassName = '',
}) => {
  return (
    <span className={`inline-block ${className}`}>
      {text.split(' ').map((word, wordIdx) => (
        <span key={wordIdx} className="inline-block whitespace-nowrap mr-[0.28em]">
          {word.split('').map((char, charIdx) => (
            <span
              key={charIdx}
              className={`split-char ${charClassName} inline-block opacity-0 will-change-transform will-change-opacity`}
              style={{ transform: 'translateY(24px)' }}
            >
              {char}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
};
const SplitChars = SplitText;

// =============================================================================
// 3D KEYFRAME POSE DEFINITIONS ACROSS 4 STAGES (0.0, 0.33, 0.66, 1.0)
// =============================================================================
const DESKTOP_POSES = [
  // Pose 1: Hero Intro (Center-stage waist-up framing)
  {
    modelPos: { x: 0, y: 0, z: 0 },
    modelRot: { x: 0, y: -0.25, z: 0 },
    camPos: { x: 0, y: 0, z: 4.65 },
    lookAt: { x: 0, y: 0.12, z: 0 },
    spotLight: { x: -3.8, y: 5.0, z: 4.2, intensity: 5.5 },
    rimLight: { intensity: 4.2 },
  },
  // Pose 2: Key Disciplines / Pillars (Right-panned profile turn)
  {
    modelPos: { x: 1.5, y: 0, z: 0 },
    modelRot: { x: 0, y: -1.15, z: 0 },
    camPos: { x: 0, y: 0, z: 4.15 },
    lookAt: { x: 0.35, y: 0.12, z: 0 },
    spotLight: { x: -2.0, y: 4.5, z: 4.0, intensity: 6.0 },
    rimLight: { intensity: 4.8 },
  },
  // Pose 3: Deep Dive / Rigor (Intimate close-up on blindfold and scales)
  {
    modelPos: { x: 1.1, y: 0, z: 0 },
    modelRot: { x: 0.15, y: -0.45, z: 0 },
    camPos: { x: 0, y: 0.22, z: 3.65 },
    lookAt: { x: 0.2, y: 0.32, z: 0 },
    spotLight: { x: -1.5, y: 3.8, z: 3.5, intensity: 6.5 },
    rimLight: { intensity: 5.2 },
  },
  // Pose 4: Commanding Advocacy CTA (Dramatic pulled-back hero silhouette)
  {
    modelPos: { x: -0.9, y: 0, z: 0 },
    modelRot: { x: 0, y: 0.55, z: 0 },
    camPos: { x: 0, y: 0, z: 5.1 },
    lookAt: { x: -0.15, y: 0.12, z: 0 },
    spotLight: { x: -3.0, y: 5.0, z: 4.5, intensity: 5.8 },
    rimLight: { intensity: 4.5 },
  },
];

const MOBILE_POSES = [
  // Mobile Pose 1: Centered, elevated (+0.32), wider Z to frame head and scales
  {
    modelPos: { x: 0.12, y: 0.32, z: 0 },
    modelRot: { x: 0, y: -0.2, z: 0 },
    camPos: { x: 0, y: 0.15, z: 6.25 },
    lookAt: { x: 0.05, y: 0.25, z: 0 },
    spotLight: { x: -3.0, y: 4.5, z: 4.0, intensity: 5.2 },
    rimLight: { intensity: 4.0 },
  },
  // Mobile Pose 2: Gentle profile shift without clipping
  {
    modelPos: { x: 0.45, y: 0.32, z: 0 },
    modelRot: { x: 0, y: -1.05, z: 0 },
    camPos: { x: 0, y: 0.15, z: 5.5 },
    lookAt: { x: 0.2, y: 0.25, z: 0 },
    spotLight: { x: -1.8, y: 4.2, z: 3.8, intensity: 5.8 },
    rimLight: { intensity: 4.5 },
  },
  // Mobile Pose 3: Zoomed facial contours and raised arm
  {
    modelPos: { x: 0.1, y: 0.38, z: 0 },
    modelRot: { x: 0.15, y: -0.35, z: 0 },
    camPos: { x: 0, y: 0.2, z: 4.8 },
    lookAt: { x: 0.1, y: 0.35, z: 0 },
    spotLight: { x: -1.2, y: 3.5, z: 3.2, intensity: 6.2 },
    rimLight: { intensity: 4.8 },
  },
  // Mobile Pose 4: Pulled-back commanding silhouette
  {
    modelPos: { x: -0.2, y: 0.28, z: 0 },
    modelRot: { x: 0, y: 0.45, z: 0 },
    camPos: { x: 0, y: 0.1, z: 6.2 },
    lookAt: { x: -0.05, y: 0.2, z: 0 },
    spotLight: { x: -2.5, y: 4.5, z: 4.0, intensity: 5.5 },
    rimLight: { intensity: 4.2 },
  },
];

// Continuous smooth interpolation across the 4 keyframes
function interpolateKeyframes(poses: typeof DESKTOP_POSES, progress: number) {
  const p = Math.max(0, Math.min(1, progress));
  const segment = p * 3;
  const index = Math.min(Math.floor(segment), 2);
  const rawT = segment - index;
  // Smoothstep easing for physical momentum between stages
  const t = rawT * rawT * (3 - 2 * rawT);

  const a = poses[index];
  const b = poses[index + 1];

  return {
    modelPos: {
      x: a.modelPos.x + (b.modelPos.x - a.modelPos.x) * t,
      y: a.modelPos.y + (b.modelPos.y - a.modelPos.y) * t,
      z: a.modelPos.z + (b.modelPos.z - a.modelPos.z) * t,
    },
    modelRot: {
      x: a.modelRot.x + (b.modelRot.x - a.modelRot.x) * t,
      y: a.modelRot.y + (b.modelRot.y - a.modelRot.y) * t,
      z: a.modelRot.z + (b.modelRot.z - a.modelRot.z) * t,
    },
    camPos: {
      x: a.camPos.x + (b.camPos.x - a.camPos.x) * t,
      y: a.camPos.y + (b.camPos.y - a.camPos.y) * t,
      z: a.camPos.z + (b.camPos.z - a.camPos.z) * t,
    },
    lookAt: {
      x: a.lookAt.x + (b.lookAt.x - a.lookAt.x) * t,
      y: a.lookAt.y + (b.lookAt.y - a.lookAt.y) * t,
      z: a.lookAt.z + (b.lookAt.z - a.lookAt.z) * t,
    },
    spotLight: {
      x: a.spotLight.x + (b.spotLight.x - a.spotLight.x) * t,
      y: a.spotLight.y + (b.spotLight.y - a.spotLight.y) * t,
      z: a.spotLight.z + (b.spotLight.z - a.spotLight.z) * t,
      intensity: a.spotLight.intensity + (b.spotLight.intensity - a.spotLight.intensity) * t,
    },
    rimLight: {
      intensity: a.rimLight.intensity + (b.rimLight.intensity - a.rimLight.intensity) * t,
    },
  };
}

export const MuseumHeroScrollytelling: React.FC = () => {
  // 1. Contained Viewport Refs
  const heroTrackRef = useRef<HTMLDivElement>(null);
  const heroStageRef = useRef<HTMLDivElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);

  // 2. Direct Module Refs (Zero selector conflicts)
  const module1Ref = useRef<HTMLDivElement>(null);
  const module2Ref = useRef<HTMLDivElement>(null);
  const module3Ref = useRef<HTMLDivElement>(null);
  const module4Ref = useRef<HTMLDivElement>(null);

  // Three.js instances
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const modelGroupRef = useRef<THREE.Group | null>(null);
  const keySpotRef = useRef<THREE.SpotLight | null>(null);
  const rimLightRef = useRef<THREE.DirectionalLight | null>(null);

  // Dynamic Camera & Mouse / Touch Parallax Tracking
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const touchTiltRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // State
  const [activeModule, setActiveModule] = useState(0);
  const activeModuleRef = useRef(0);

  // 1. Initialize Three.js Scene, Lighting, and 60+ FPS Frame Interpolation Loop
  useEffect(() => {
    const container = canvasContainerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isMobile = window.innerWidth < 768;

    // A. Scene & Camera
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const aspect = width / height;
    const fov = aspect < 0.6 ? 56 : aspect < 1.0 ? 50 : 42;
    const camera = new THREE.PerspectiveCamera(fov, aspect, 0.1, 100);
    const initialZ = isMobile ? 6.25 : 4.65;
    camera.position.set(0, 0, initialZ);
    cameraRef.current = camera;

    // B. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // C. Chiaroscuro Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xe2e8f0, 0.16);
    scene.add(ambientLight);

    const keySpot = new THREE.SpotLight(0xffffff, 5.5, 35, Math.PI / 3.2, 0.35, 1.2);
    keySpot.position.set(-3.8, 5.0, 4.2);
    scene.add(keySpot);
    keySpotRef.current = keySpot;

    const rimLight = new THREE.DirectionalLight(0xdbeafe, 4.2);
    rimLight.position.set(4.5, 3.2, -3.2);
    scene.add(rimLight);
    rimLightRef.current = rimLight;

    const fillLight = new THREE.DirectionalLight(0x475569, 0.65);
    fillLight.position.set(0, -2.8, 2.8);
    scene.add(fillLight);

    const faceLight = new THREE.PointLight(0xffedd8, 1.4, 7);
    faceLight.position.set(0.5, 1.6, 2.8);
    scene.add(faceLight);

    // D. 3D Model Group & Loading
    const modelGroup = new THREE.Group();
    scene.add(modelGroup);
    modelGroupRef.current = modelGroup;

    const isTablet = window.innerWidth < 1024;
    const modelScale = isMobile ? 3.2 : isTablet ? 4.0 : 5.0;

    const loader = new GLTFLoader();
    loader.load(
      '/models/lady_justice.glb',
      (gltf) => {
        const root = gltf.scene;
        root.scale.setScalar(modelScale);

        const targetY = (-0.275 - 0.05) * modelScale;
        root.position.x = 0.204 * modelScale;
        root.position.y = targetY;
        root.position.z = -0.156 * modelScale;

        root.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.geometry.computeVertexNormals();
            if (mesh.material) {
              const mat = mesh.material as THREE.MeshStandardMaterial;
              mat.roughness = 0.32;
              mat.metalness = 0.38;
              mat.envMapIntensity = 1.5;
            }
          }
        });

        modelGroup.add(root);
      },
      undefined,
      (err) => {
        console.warn('Error loading GLB statue:', err);
      }
    );

    // E. Parallax & Mouse / Touch Listeners
    let currentParallaxX = 0;
    let currentParallaxY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 0.32;
      mouseRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 0.22;
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        touchStartY = e.touches[0].clientY;
      }
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const diffY = (e.touches[0].clientY - touchStartY) * 0.0003;
        touchTiltRef.current.x = Math.max(-0.04, Math.min(0.04, diffY));
      }
    };
    const handleTouchEnd = () => {
      touchTiltRef.current.x = 0;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    // F. WebGL Frame Interpolation Loop (Decoupled from DOM lifecycle)
    // Smooth lerp states
    const activePoses = isMobile ? MOBILE_POSES : DESKTOP_POSES;
    const currentModelPos = { ...activePoses[0].modelPos };
    const currentModelRot = { ...activePoses[0].modelRot };
    const currentCamPos = { ...activePoses[0].camPos };
    const currentLookAt = { ...activePoses[0].lookAt };

    let animationFrameId: number;
    const renderLoop = () => {
      animationFrameId = requestAnimationFrame(renderLoop);

      // Performance Optimization: Skip WebGL pass completely when hero stage is off-screen
      if (heroTrackRef.current) {
        const rect = heroTrackRef.current.getBoundingClientRect();
        if (rect.bottom <= -50 || rect.top >= window.innerHeight + 50) {
          return;
        }
      }

      const isMobileNow = window.innerWidth < 768;
      const poses = isMobileNow ? MOBILE_POSES : DESKTOP_POSES;

      // Compute target keyframe state from shared ScrollTrigger progress proxy
      const targetState = interpolateKeyframes(poses, heroScrollState.progress);

      // High-performance responsive inertial smoothing (lerp 0.14 desktop / 0.16 mobile)
      const lerp = isMobileNow ? 0.16 : 0.14;
      currentModelPos.x += (targetState.modelPos.x - currentModelPos.x) * lerp;
      currentModelPos.y += (targetState.modelPos.y - currentModelPos.y) * lerp;
      currentModelPos.z += (targetState.modelPos.z - currentModelPos.z) * lerp;

      currentModelRot.x += (targetState.modelRot.x - currentModelRot.x) * lerp;
      currentModelRot.y += (targetState.modelRot.y - currentModelRot.y) * lerp;
      currentModelRot.z += (targetState.modelRot.z - currentModelRot.z) * lerp;

      currentCamPos.x += (targetState.camPos.x - currentCamPos.x) * lerp;
      currentCamPos.y += (targetState.camPos.y - currentCamPos.y) * lerp;
      currentCamPos.z += (targetState.camPos.z - currentCamPos.z) * lerp;

      currentLookAt.x += (targetState.lookAt.x - currentLookAt.x) * lerp;
      currentLookAt.y += (targetState.lookAt.y - currentLookAt.y) * lerp;
      currentLookAt.z += (targetState.lookAt.z - currentLookAt.z) * lerp;

      // Additive mouse & touch parallax
      const targetParallaxX = mouseRef.current.x;
      const targetParallaxY = mouseRef.current.y + touchTiltRef.current.x;
      currentParallaxX += (targetParallaxX - currentParallaxX) * 0.08;
      currentParallaxY += (targetParallaxY - currentParallaxY) * 0.08;

      // Update camera
      camera.position.set(
        currentCamPos.x + currentParallaxX,
        currentCamPos.y + currentParallaxY,
        currentCamPos.z
      );

      camera.lookAt(
        currentLookAt.x + currentParallaxX * 0.2,
        currentLookAt.y,
        currentLookAt.z
      );

      // Update 3D Model Parent Group (interpolates immediately, even while GLB is loading)
      if (modelGroupRef.current) {
        modelGroupRef.current.position.set(currentModelPos.x, currentModelPos.y, currentModelPos.z);
        modelGroupRef.current.rotation.set(currentModelRot.x, currentModelRot.y, currentModelRot.z);
      }

      // Update Lighting
      if (keySpotRef.current) {
        keySpotRef.current.position.set(
          targetState.spotLight.x,
          targetState.spotLight.y,
          targetState.spotLight.z
        );
        keySpotRef.current.intensity = targetState.spotLight.intensity;
      }
      if (rimLightRef.current) {
        rimLightRef.current.intensity = targetState.rimLight.intensity;
      }

      renderer.render(scene, camera);
    };
    renderLoop();

    // G. Resize Observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const asp = w / h;
      camera.aspect = asp;
      camera.fov = asp < 0.6 ? 56 : asp < 1.0 ? 50 : 42;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      ScrollTrigger.refresh();
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('resize', handleResize);
      resizeObserver.disconnect();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // 2. Master DOM ScrollTrigger (Text Modules & Shared Scroll Progress Proxy)
  useLayoutEffect(() => {
    if (
      !heroTrackRef.current ||
      !module1Ref.current ||
      !module2Ref.current ||
      !module3Ref.current ||
      !module4Ref.current
    )
      return;

    const ctx = gsap.context(() => {
      if (window.__lenis) {
        window.__lenis.on('scroll', ScrollTrigger.update);
      }

      // Hard-Lock initial CSS states (Zero FOUC)
      gsap.set(module1Ref.current, { autoAlpha: 1, y: 0 });
      gsap.set([module2Ref.current, module3Ref.current, module4Ref.current], {
        autoAlpha: 0,
        y: 40,
      });

      // Initial tick indicator states
      gsap.set('#tick-indicator-0', {
        width: 32,
        backgroundColor: '#C6B39A',
        boxShadow: '0 0 14px rgba(198,179,154,0.85)',
      });
      gsap.set(['#tick-indicator-1', '#tick-indicator-2', '#tick-indicator-3'], {
        width: 12,
        backgroundColor: 'rgba(255,255,255,0.3)',
        boxShadow: 'none',
      });

      // Initial luxury typewriter cascading entrance for Module 1 heading
      gsap.to(module1Ref.current?.querySelectorAll('.split-char'), {
        opacity: 1,
        y: 0,
        stagger: 0.022,
        duration: 0.85,
        ease: 'power3.out',
        delay: 0.25,
      });

      const mm = gsap.matchMedia();

      // =======================================================================
      // DESKTOP & TABLET DOM CHOREOGRAPHY (min-width: 768px)
      // Master timeline duration: 6.0 (continuous, flowing, luxury pacing)
      // =======================================================================
      mm.add('(min-width: 768px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: heroTrackRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.2,
            snap: {
              snapTo: [0, 0.333, 0.666, 1.0],
              duration: { min: 0.25, max: 0.55 },
              delay: 0.12,
              ease: 'power2.out',
            },
            onUpdate: (self) => {
              // Feed shared scroll progress proxy to 3D WebGL render loop
              heroScrollState.progress = self.progress;

              const p = self.progress;
              const idx = p < 0.22 ? 0 : p < 0.55 ? 1 : p < 0.82 ? 2 : 3;
              if (idx !== activeModuleRef.current) {
                activeModuleRef.current = idx;
                setActiveModule(idx);
              }
            },
          },
        });
        (window as any).__museumTl = tl;

        // =====================================================================
        // STAGE 1 -> 2 TRANSITION (Center: 2.0 = scroll 33.3%)
        // =====================================================================
        // Module 1 remains anchored through early scroll, then dissolves upward
        tl.to(module1Ref.current, { autoAlpha: 0, y: -45, ease: 'power2.inOut', duration: 1.0 }, 0.5);
        tl.to('#tick-indicator-0', { width: 12, backgroundColor: 'rgba(255,255,255,0.3)', boxShadow: 'none', duration: 0.5 }, 0.6);

        // Module 2 glides in seamlessly as 3D Lady Justice rotates to profile
        tl.to('#tick-indicator-1', { width: 32, backgroundColor: '#C6B39A', boxShadow: '0 0 14px rgba(198,179,154,0.85)', duration: 0.5 }, 1.3);
        tl.to(module2Ref.current, { autoAlpha: 1, y: 0, ease: 'power2.out', duration: 1.0 }, 1.2);
        
        // Flowing character typewriter cascade across Module 2 headlines
        tl.to(
          module2Ref.current?.querySelectorAll('.split-char'),
          { 
            opacity: 1, 
            y: 0, 
            stagger: { amount: 0.22 }, 
            ease: 'power2.out', 
            duration: 0.5, 
          },
          1.3
        );

        // =====================================================================
        // STAGE 2 -> 3 TRANSITION (Center: 4.0 = scroll 66.6%)
        // =====================================================================
        // Module 2 remains settled at Stage 2, then dissolves upward
        tl.to(module2Ref.current, { autoAlpha: 0, y: -40, ease: 'power2.inOut', duration: 1.0 }, 2.5);
        tl.to('#tick-indicator-1', { width: 12, backgroundColor: 'rgba(255,255,255,0.3)', boxShadow: 'none', duration: 0.5 }, 2.6);

        // Module 3 glides in seamlessly
        tl.to('#tick-indicator-2', { width: 32, backgroundColor: '#C6B39A', boxShadow: '0 0 14px rgba(198,179,154,0.85)', duration: 0.5 }, 3.2);
        tl.to(module3Ref.current, { autoAlpha: 1, y: 0, ease: 'power2.out', duration: 1.0 }, 3.1);

        // Flowing character typewriter cascade across Module 3 headline
        tl.to(
          module3Ref.current?.querySelectorAll('.split-char'),
          { 
            opacity: 1, 
            y: 0, 
            stagger: { amount: 0.22 }, 
            ease: 'power2.out', 
            duration: 0.5, 
          },
          3.2
        );

        // =====================================================================
        // STAGE 3 -> 4 TRANSITION (Center: 6.0 = scroll 100%)
        // =====================================================================
        // Module 3 remains settled at Stage 3, then dissolves upward
        tl.to(module3Ref.current, { autoAlpha: 0, y: -40, ease: 'power2.inOut', duration: 1.0 }, 4.4);
        tl.to('#tick-indicator-2', { width: 12, backgroundColor: 'rgba(255,255,255,0.3)', boxShadow: 'none', duration: 0.5 }, 4.5);

        // Module 4 glides in with final commanding advocacy headline and CTAs
        tl.to('#tick-indicator-3', { width: 32, backgroundColor: '#C6B39A', boxShadow: '0 0 14px rgba(198,179,154,0.85)', duration: 0.5 }, 5.1);
        tl.to(module4Ref.current, { autoAlpha: 1, y: 0, ease: 'power2.out', duration: 1.0 }, 5.1);

        // Flowing character typewriter cascade across Module 4 headline
        tl.to(
          module4Ref.current?.querySelectorAll('.split-char'),
          { 
            opacity: 1, 
            y: 0, 
            stagger: { amount: 0.20 }, 
            ease: 'power2.out', 
            duration: 0.5, 
          },
          5.1
        );

        // Timeline end pad guaranteeing exact 6.0 total duration
        tl.set({}, {}, 6.0);
      });

      // =======================================================================
      // MOBILE PORTRAIT DOM CHOREOGRAPHY (max-width: 767px)
      // =======================================================================
      mm.add('(max-width: 767px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: heroTrackRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.0,
            snap: {
              snapTo: [0, 0.333, 0.666, 1.0],
              duration: { min: 0.25, max: 0.45 },
              delay: 0.12,
              ease: 'power2.out',
            },
            onUpdate: (self) => {
              // Feed shared scroll progress proxy to 3D WebGL render loop
              heroScrollState.progress = self.progress;

              const p = self.progress;
              const idx = p < 0.22 ? 0 : p < 0.55 ? 1 : p < 0.82 ? 2 : 3;
              if (idx !== activeModuleRef.current) {
                activeModuleRef.current = idx;
                setActiveModule(idx);
              }
            },
          },
        });
        (window as any).__museumTl = tl;

        // Mobile Stage 1 -> 2
        tl.to(module1Ref.current, { autoAlpha: 0, y: -25, ease: 'power2.inOut', duration: 1.0 }, 0.5);
        tl.to('#tick-indicator-0', { width: 10, backgroundColor: 'rgba(255,255,255,0.3)', boxShadow: 'none', duration: 0.5 }, 0.6);

        tl.to('#tick-indicator-1', { width: 24, backgroundColor: '#C6B39A', boxShadow: '0 0 10px rgba(198,179,154,0.85)', duration: 0.5 }, 1.3);
        tl.to(module2Ref.current, { autoAlpha: 1, y: 0, ease: 'power2.out', duration: 1.0 }, 1.2);
        tl.to(
          module2Ref.current?.querySelectorAll('.split-char'),
          { opacity: 1, y: 0, stagger: { amount: 0.18 }, ease: 'power2.out', duration: 0.45 },
          1.3
        );

        // Mobile Stage 2 -> 3
        tl.to(module2Ref.current, { autoAlpha: 0, y: -25, ease: 'power2.inOut', duration: 1.0 }, 2.5);
        tl.to('#tick-indicator-1', { width: 10, backgroundColor: 'rgba(255,255,255,0.3)', boxShadow: 'none', duration: 0.5 }, 2.6);

        tl.to('#tick-indicator-2', { width: 24, backgroundColor: '#C6B39A', boxShadow: '0 0 10px rgba(198,179,154,0.85)', duration: 0.5 }, 3.2);
        tl.to(module3Ref.current, { autoAlpha: 1, y: 0, ease: 'power2.out', duration: 1.0 }, 3.1);
        tl.to(
          module3Ref.current?.querySelectorAll('.split-char'),
          { opacity: 1, y: 0, stagger: { amount: 0.18 }, ease: 'power2.out', duration: 0.45 },
          3.2
        );

        // Mobile Stage 3 -> 4
        tl.to(module3Ref.current, { autoAlpha: 0, y: -25, ease: 'power2.inOut', duration: 1.0 }, 4.4);
        tl.to('#tick-indicator-2', { width: 10, backgroundColor: 'rgba(255,255,255,0.3)', boxShadow: 'none', duration: 0.5 }, 4.5);

        tl.to('#tick-indicator-3', { width: 24, backgroundColor: '#C6B39A', boxShadow: '0 0 10px rgba(198,179,154,0.85)', duration: 0.5 }, 5.1);
        tl.to(module4Ref.current, { autoAlpha: 1, y: 0, ease: 'power2.out', duration: 1.0 }, 5.1);
        tl.to(
          module4Ref.current?.querySelectorAll('.split-char'),
          { opacity: 1, y: 0, stagger: { amount: 0.18 }, ease: 'power2.out', duration: 0.45 },
          5.1
        );

        // Timeline end pad guaranteeing exact 6.0 total duration
        tl.set({}, {}, 6.0);
      });
    }, heroTrackRef);

    return () => ctx.revert();
  }, []);

  // Jump smoothly to a module on click
  const scrollToModule = (index: number) => {
    if (!heroTrackRef.current) return;
    const total = heroTrackRef.current.offsetHeight - window.innerHeight;
    const targetY = heroTrackRef.current.offsetTop + (total / 3) * index;

    if (window.__lenis) {
      window.__lenis.scrollTo(targetY, { duration: 1.0 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  return (
    <div
      id="museum-scrollytelling"
      ref={heroTrackRef}
      className="relative w-full h-[400vh] bg-[#070707] text-white"
    >
      {/* 
        Contained position: sticky Viewport (100svh):
        Physically scrolls out of view when user moves to subsequent sections.
        Can never bleed or stick over the rest of the site!
      */}
      <div
        ref={heroStageRef}
        className="sticky top-0 w-full h-[100svh] overflow-hidden select-none"
      >
        {/* Deep Matte Obsidian Background */}
        <div className="absolute inset-0 bg-[#070707] pointer-events-none" />

        {/* Architectural Grid Hairlines */}
        <div className="absolute inset-0 pointer-events-none z-[5] grid grid-cols-3 md:grid-cols-6 h-full w-full">
          <div className="border-r border-white/[0.05] h-full" />
          <div className="border-r border-white/[0.05] h-full" />
          <div className="border-r border-white/[0.05] h-full hidden md:block" />
          <div className="border-r border-white/[0.05] h-full hidden md:block" />
          <div className="border-r border-white/[0.05] h-full hidden md:block" />
          <div className="h-full" />
        </div>

        {/* 3D WebGL Canvas Viewport */}
        <div
          ref={canvasContainerRef}
          className="absolute inset-0 w-full h-full z-10 pointer-events-none"
        />

        {/* Bottom Obsidian Gradient Scrim for Mobile */}
        <div
          className="absolute inset-x-0 bottom-0 h-[58%] pointer-events-none z-[15] md:hidden"
          style={{
            background:
              'linear-gradient(to top, rgba(7,7,7,0.96) 0%, rgba(7,7,7,0.76) 42%, rgba(7,7,7,0.0) 85%)',
          }}
        />

        {/* Progress Indicator Ticks */}
        <div className="absolute right-3 sm:right-6 md:right-auto md:left-6 lg:left-10 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-4 sm:gap-5 pointer-events-auto">
          {[0, 1, 2, 3].map((idx) => {
            const isActive = activeModule === idx;
            return (
              <button
                key={idx}
                onClick={() => scrollToModule(idx)}
                className="group flex items-center py-1 focus:outline-none cursor-pointer"
                aria-label={`Jump to stage 0${idx + 1}`}
              >
                <div
                  id={`tick-indicator-${idx}`}
                  className="h-[2px] transition-all duration-300 rounded-full"
                  style={{
                    width: isActive ? '28px' : '10px',
                    backgroundColor: isActive ? '#C6B39A' : 'rgba(255, 255, 255, 0.3)',
                    boxShadow: isActive ? '0 0 12px rgba(198, 179, 154, 0.85)' : 'none',
                  }}
                />
                <span
                  className={`ml-2 sm:ml-3 font-mono text-[9px] sm:text-[10px] tracking-widest transition-opacity duration-300 ${
                    isActive ? 'text-[#C6B39A] opacity-100 font-bold' : 'text-white/30 opacity-0 md:group-hover:opacity-75'
                  }`}
                >
                  0{idx + 1}
                </span>
              </button>
            );
          })}
        </div>

        {/* =====================================================================
            TYPOGRAPHY OVERLAY CONTAINER (z-index: 20)
            Contained inside sticky stage.
        ===================================================================== */}
        <div className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center px-4 sm:px-10 lg:px-16">
          {/* 
            MODULE 1: Hero Introduction
            Hard-Locked Initial CSS State: opacity-100 visible
          */}
          <div
            ref={module1Ref}
            id="museum-module-1"
            className="absolute inset-0 flex flex-col justify-between py-16 sm:py-24 lg:py-28 px-5 sm:px-12 lg:px-24 pointer-events-none opacity-100 visible"
          >
            <div className="pt-2 sm:pt-4">
              <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-mono uppercase tracking-[0.18em] text-[#C6B39A] font-semibold">
                ● Kampala Chambers
              </div>
            </div>

            <div className="w-full pb-4 sm:pb-0">
              <div className="max-w-2xl lg:max-w-3xl mb-4 sm:mb-8">
                <h1 className="font-luxury text-[2.6rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight text-white leading-[0.98]">
                  <span className="block"><SplitText text="Trusted." /></span>
                  <span className="block text-white/95"><SplitText text="Experienced." /></span>
                  <span className="block text-white/80"><SplitText text="Leading." /></span>
                </h1>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-6 gap-4 sm:gap-6 items-end">
                <div className="md:col-start-4 md:col-span-3 lg:col-start-4 lg:col-span-3 space-y-2 sm:space-y-3 max-w-lg">
                  <div className="font-luxury italic text-lg sm:text-2xl text-white/90 font-light">
                    Counsel in Kampala, Uganda.
                  </div>
                  <p className="text-xs sm:text-sm text-white/65 font-light leading-relaxed">
                    The Advocates of Kirunda & Co. provide exceptional advocacy and strategic advice across landmark disputes, appellate tax litigation, and high-value commercial transactions.
                  </p>
                  <div className="pt-1 flex items-center gap-2 text-[10px] sm:text-[11px] font-mono tracking-widest uppercase text-white/40">
                    <span>Scroll to Advance Jurisprudence</span>
                    <ChevronRight size={13} className="text-[#C6B39A] animate-pulse" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 
            MODULE 2: Key Specifications / Pillars
            Hard-Locked Initial CSS State: opacity-0 invisible pointer-events-none
          */}
          <div
            ref={module2Ref}
            id="museum-module-2"
            className="absolute inset-0 flex items-end sm:items-center pb-12 sm:pb-0 px-5 sm:px-12 lg:px-24 pointer-events-none opacity-0 invisible"
          >
            <div className="w-full max-w-xl space-y-4 sm:space-y-8 lg:pl-10">
              <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs uppercase tracking-luxury text-[#C6B39A] font-semibold">
                ● Core Legal Disciplines
              </div>

              <div className="space-y-1 sm:space-y-2 border-l-2 border-white/10 pl-3 sm:pl-5">
                <h2 className="font-luxury text-xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-snug">
                  <SplitChars text="Taxation & Statutory Defense" />
                </h2>
                <p className="text-[11px] sm:text-sm text-white/60 font-light leading-relaxed max-w-md">
                  Appellate litigation before the Tax Appeals Tribunal, complex transfer pricing audits, and high-stakes revenue defense.
                </p>
              </div>

              <div className="space-y-1 sm:space-y-2 border-l-2 border-white/10 pl-3 sm:pl-5">
                <h2 className="font-luxury text-xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-snug">
                  <SplitChars text="Commercial Dispute Resolution" />
                </h2>
                <p className="text-[11px] sm:text-sm text-white/60 font-light leading-relaxed max-w-md">
                  Strategic trial and appellate representation across the High Court, Court of Appeal, and Supreme Court of Uganda.
                </p>
              </div>

              <div className="space-y-1 sm:space-y-2 border-l-2 border-white/10 pl-3 sm:pl-5">
                <h2 className="font-luxury text-xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-snug">
                  <SplitChars text="Energy Concessions & PPPs" />
                </h2>
                <p className="text-[11px] sm:text-sm text-white/60 font-light leading-relaxed max-w-md">
                  Advising multilateral sponsors and state entities on energy corridors, cross-border infrastructure, and East African Community treaties.
                </p>
              </div>
            </div>
          </div>

          {/* 
            MODULE 3: Deep Dive / Core Narrative
            Hard-Locked Initial CSS State: opacity-0 invisible pointer-events-none
          */}
          <div
            ref={module3Ref}
            id="museum-module-3"
            className="absolute inset-0 flex flex-col justify-end sm:justify-between py-12 sm:py-24 lg:py-28 px-5 sm:px-12 lg:px-24 pointer-events-none opacity-0 invisible"
          >
            <div className="hidden sm:inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-[#C6B39A] font-semibold">
              ● Jurisprudential Rigor
            </div>

            <div className="max-w-xl lg:max-w-2xl mb-4 sm:mb-0">
              <div className="sm:hidden inline-flex items-center gap-2 text-[10px] uppercase tracking-luxury text-[#C6B39A] font-semibold mb-2">
                ● Jurisprudential Rigor
              </div>
              <h2 className="font-luxury text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.12]">
                <SplitChars text="Advocating with independence, precision, and relentless intellectual rigor." />
              </h2>
            </div>

            <div className="w-full grid grid-cols-1 md:grid-cols-6 gap-4">
              <div className="md:col-start-3 md:col-span-4 lg:col-start-4 lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6 bg-[#070707]/90 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-white/10 shadow-2xl">
                <p className="text-[11px] sm:text-xs text-white/70 font-light leading-relaxed">
                  Our practice is built on technical mastery of substantive law. Every brief is approached with forensic analysis, meticulous case theory, and strategic foresight.
                </p>
                <p className="text-[11px] sm:text-xs text-white/70 font-light leading-relaxed">
                  From senior international arbitration under ICC and LCIA rules to complex corporate reorganizations, we protect client capital and reputation where the stakes are highest.
                </p>
              </div>
            </div>
          </div>

          {/* 
            MODULE 4: Final Module & Call to Action
            Hard-Locked Initial CSS State: opacity-0 invisible pointer-events-none
          */}
          <div
            ref={module4Ref}
            id="museum-module-4"
            className="absolute inset-0 flex items-end sm:items-center justify-start sm:justify-end pb-12 sm:pb-0 px-5 sm:px-12 lg:px-24 pointer-events-none opacity-0 invisible"
          >
            <div className="w-full md:w-3/5 lg:w-1/2 space-y-4 sm:space-y-6 max-w-xl">
              <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs uppercase tracking-luxury text-[#C6B39A] font-semibold">
                ● Instructing Counsel
              </div>

              <h2 className="font-luxury text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
                <SplitChars text="Commanding Advocacy Across East Africa." />
              </h2>

              <p className="text-[11px] sm:text-sm lg:text-base text-white/70 font-light leading-relaxed">
                Direct briefs are accepted from multinational enterprises, financial institutions, sovereign bodies, and instructing solicitors worldwide. Our Practice Administration ensures rapid turnaround, conflict clearance, and seamless registry management.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pointer-events-auto w-full sm:w-auto">
                <Link
                  to="/barristers"
                  className="min-h-[48px] px-6 sm:px-7 py-3 bg-[#C6B39A] text-[#171717] text-xs font-bold uppercase tracking-wider rounded-full hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(198,179,154,0.5)] hover:shadow-white/20"
                >
                  <span>Explore Advocates & Counsel</span>
                  <ArrowRight size={14} />
                </Link>
                <Link
                  to="/clerk"
                  className="min-h-[44px] px-5 sm:px-6 py-3 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-wider rounded-full border border-white/20 backdrop-blur-md transition-all duration-300 flex items-center justify-center text-center"
                >
                  <span>Brief Practice Management</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
