import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { animate, cubicBezier } from 'animejs';

interface LadyJusticeCanvasProps {
  scrollProgress: number; // 0.0 to 1.0
  onLoaded?: () => void;
  className?: string;
}

export const LadyJusticeCanvas: React.FC<LadyJusticeCanvasProps> = ({
  scrollProgress,
  onLoaded,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loadPercent, setLoadPercent] = useState<number>(0);
  const [isReady, setIsReady] = useState<boolean>(false);

  // References for animation loop
  const sceneRef = useRef<THREE.Scene | null>(null);
  const modelGroupRef = useRef<THREE.Group | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const targetRotationRef = useRef<{ y: number; x: number }>({ y: 0.25, x: 0 });
  const targetZoomRef = useRef<{ z: number; targetY: number }>({ z: 4.65, targetY: 0.12 });
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const scrollVelRef = useRef<number>(0);
  const lastScrollProgress = useRef<number>(0);

  // Update target rotation and progressive zoom when scrollProgress changes
  useEffect(() => {
    // Measure scroll velocity for particle inertia
    const delta = scrollProgress - lastScrollProgress.current;
    lastScrollProgress.current = scrollProgress;
    scrollVelRef.current = delta * 15.0;

    // 1. PROGRESSIVE TURNING across 4 narrative modules:
    // Module 1 (0.0): Regal 3/4 frontal perspective (~15 deg)
    // Module 2 (0.33): Turns towards the Scales of Justice (+55 deg)
    // Module 3 (0.66): Turns towards the Sword of Advocacy (+105 deg)
    // Module 4 (1.0): Elevated dramatic dynamic angle (+145 deg)
    const isNarrow = window.innerWidth < 1024;
    const baseZ = isNarrow ? 5.8 : 4.65;
    const zoomDelta = isNarrow ? 0.6 : 0.85;
    const zoomZ = baseZ - Math.pow(scrollProgress, 0.85) * zoomDelta;
    const focusY = 0.12 + scrollProgress * 0.22;
    targetZoomRef.current.z = zoomZ;
    targetZoomRef.current.targetY = focusY;
    targetRotationRef.current.y = 0.25 + scrollProgress * (Math.PI * 0.78);
    targetRotationRef.current.x = Math.sin(scrollProgress * Math.PI) * 0.08 - 0.02;
  }, [scrollProgress]);

  // Track gentle mouse parallax interaction
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseRef.current.x = (e.clientX / innerWidth - 0.5) * 0.2;
      mouseRef.current.y = (e.clientY / innerHeight - 0.5) * 0.2;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // Camera setup with responsive FOV and offset: positions statue firmly on the right side
    const aspect = width / height;
    const fov = aspect < 0.6 ? 54 : aspect < 1.0 ? 48 : 42;
    const camera = new THREE.PerspectiveCamera(fov, aspect, 0.1, 100);
    camera.position.set(0, 0, 4.65);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // 2. Cinematic Lighting for Head & Torso Bust
    // Ambient fill for deep shadows
    const ambientLight = new THREE.AmbientLight(0x282c34, 1.8);
    scene.add(ambientLight);

    // Key Light: warm daylight illuminating the classical drapery and face
    const keyLight = new THREE.DirectionalLight(0xfff5ea, 3.2);
    keyLight.position.set(3.5, 4.5, 5);
    scene.add(keyLight);

    // Dynamic Champagne Rim Light (signature Kirunda champagne accent)
    const goldRimLight = new THREE.DirectionalLight(0xC6B39A, 4.5);
    goldRimLight.position.set(-4.5, 3.5, -2.5);
    scene.add(goldRimLight);

    // Soft fill from below
    const fillLight = new THREE.DirectionalLight(0x607282, 1.1);
    fillLight.position.set(0, -3.5, 3);
    scene.add(fillLight);

    // Focused spot on the raised balance scales
    const scalesSpot = new THREE.SpotLight(0xfffae8, 3.8, 12, Math.PI / 4, 0.45, 1);
    scalesSpot.position.set(2, 3.8, 3.5);
    scene.add(scalesSpot);

    // Subtle face warmth point light
    const faceLight = new THREE.PointLight(0xffedd8, 1.8, 8);
    faceLight.position.set(0.5, 1.8, 3);
    scene.add(faceLight);

    // 3. Load & Position Lady Justice 3D Model (Head to Waist Focus)
    const modelGroup = new THREE.Group();
    scene.add(modelGroup);
    modelGroupRef.current = modelGroup;

    const loader = new GLTFLoader();
    const modelUrl = '/models/lady_justice.glb';

    loader.load(
      modelUrl,
      (gltf) => {
        const root = gltf.scene;

        // Responsive model scale & position: large regal bust from head to waist
        const isMobile = window.innerWidth < 640;
        const isTablet = window.innerWidth < 1024;
        const scale = isMobile ? 3.0 : isTablet ? 4.0 : 5.0;
        root.scale.setScalar(scale);

        // Center on torso spine / chest axis so rotation pivots around the body (head to waist framing)
        const targetY = (-0.275 - 0.05) * scale;
        root.position.x = 0.204 * scale;
        root.position.y = targetY;
        root.position.z = -0.156 * scale;

        // Enhance material properties with rich antique bronze & marble sheen
        root.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            if (mesh.material) {
              const mat = mesh.material as THREE.MeshStandardMaterial;
              mat.roughness = 0.35;
              mat.metalness = 0.35;
              mat.envMapIntensity = 1.4;
            }
          }
        });

        // High-Inertia Entrance Rise: Spring-damped reveal on load
        root.position.y = targetY - 0.65;
        root.scale.setScalar(scale * 0.88);

        animate(root.position, {
          y: targetY,
          duration: 1700,
          ease: cubicBezier(0.16, 1, 0.3, 1),
        });
        animate(root.scale, {
          x: scale,
          y: scale,
          z: scale,
          duration: 1700,
          ease: cubicBezier(0.16, 1, 0.3, 1),
        });

        modelGroup.add(root);
        setIsReady(true);
        if (onLoaded) onLoaded();
      },
      (xhr) => {
        if (xhr.total > 0) {
          const percent = Math.round((xhr.loaded / xhr.total) * 100);
          setLoadPercent(percent);
        }
      },
      (error) => {
        console.warn('Could not load 3D GLB directly, using fallback preview:', error);
        setIsReady(true);
      }
    );

    // 4. Render & Animation Loop with Smooth Spring Damping & Parallax
    let animationFrameId: number;
    const clock = new THREE.Clock();

    let currentRotationY = 0.25;
    let currentRotationX = 0;
    let currentCameraZ = 4.65;
    let currentCameraX = 0;
    let currentLookAtY = 0.12;

    const animateLoop = () => {
      animationFrameId = requestAnimationFrame(animateLoop);
      const elapsedTime = clock.getElapsedTime();

      // Desktop offset: position model firmly on the right side of the screen, away from left text
      const isNarrow = (container.clientWidth / container.clientHeight) < 1.05;
      const targetModelX = isNarrow ? 0.0 : 1.38;

      if (modelGroup) {
        // Subtle organic breathing motion
        const idleFloat = Math.sin(elapsedTime * 0.7) * 0.02;
        const idleTilt = Math.cos(elapsedTime * 0.5) * 0.01;

        // Smooth rotation damping
        const targetY = targetRotationRef.current.y + mouseRef.current.x * 0.3;
        const targetX = targetRotationRef.current.x - mouseRef.current.y * 0.2 + idleTilt;

        currentRotationY += (targetY - currentRotationY) * 0.08;
        currentRotationX += (targetX - currentRotationX) * 0.08;

        modelGroup.rotation.y = currentRotationY;
        modelGroup.rotation.x = currentRotationX;
        modelGroup.position.x = targetModelX + mouseRef.current.x * 0.15;
        modelGroup.position.y = idleFloat;
      }

      // Smooth progressive zoom and camera framing
      const targetZ = targetZoomRef.current.z;
      const targetFocusY = targetZoomRef.current.targetY;
      const targetCamX = mouseRef.current.x * 0.25;

      currentCameraZ += (targetZ - currentCameraZ) * 0.08;
      currentLookAtY += (targetFocusY - currentLookAtY) * 0.08;
      currentCameraX += (targetCamX - currentCameraX) * 0.06;

      camera.position.x = currentCameraX;
      camera.position.y = currentLookAtY * 0.35;
      camera.position.z = currentCameraZ;
      camera.lookAt(targetModelX * 0.2, currentLookAtY, 0);

      renderer.render(scene, camera);
    };

    animateLoop();

    // 5. Responsive Resize Handler via ResizeObserver
    const updateSize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const asp = w / h;
      camera.aspect = asp;
      camera.fov = asp < 0.6 ? 54 : asp < 1.0 ? 48 : 42;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(() => updateSize());
    resizeObserver.observe(container);
    window.addEventListener('resize', updateSize);

    // 6. Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateSize);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className={`relative w-full h-full ${className}`}>
      {/* 3D WebGL Canvas Viewport */}
      <div ref={containerRef} className="w-full h-full pointer-events-none" />

      {/* Fallback & Loading Indicator */}
      {!isReady && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm z-20 pointer-events-none">
          <div className="w-12 h-12 rounded-full border-2 border-[#C6B39A]/20 border-t-[#C6B39A] animate-spin mb-3" />
          <div className="text-[11px] font-mono tracking-widest text-[#C6B39A] uppercase">
            Sculpting Lady Justice {loadPercent > 0 ? `${loadPercent}%` : ''}
          </div>
        </div>
      )}
    </div>
  );
};
