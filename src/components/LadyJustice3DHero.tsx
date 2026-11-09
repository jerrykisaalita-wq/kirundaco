import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

interface LadyJustice3DHeroProps {
  className?: string;
}

export const LadyJustice3DHero: React.FC<LadyJustice3DHeroProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let isDisposed = false;
    let animId: number | null = null;
    let isVisible = true;

    // 1. Dimensions & Device Metrics
    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;

    // 2. Three.js Scene & Camera
    const scene = new THREE.Scene();

    const aspect = width / height;
    const fov = aspect < 0.65 ? 48 : aspect < 1.0 ? 44 : 38;
    const camera = new THREE.PerspectiveCamera(fov, aspect, 0.1, 50);

    // Initial camera placement framing waist-up with full sword arm & scale clearance
    const camZ = isMobile ? 4.65 : isTablet ? 4.5 : 4.45;
    const camY = 0.08;
    camera.position.set(0, camY, camZ);
    const lookAtTarget = new THREE.Vector3(isMobile ? -0.02 : 0, 0.08, 0);
    camera.lookAt(lookAtTarget);

    // 3. High-Performance WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    // 4. Studio Museum Chiaroscuro Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    // Crisp Key Light for metallic highlights
    const keyLight = new THREE.DirectionalLight(0xf1f5f9, 2.6);
    keyLight.position.set(-2.5, 4.0, 3.5);
    scene.add(keyLight);

    // Warm Platinum Rim Light on the back-right
    const rimLight = new THREE.DirectionalLight(0xfaf5ee, 2.0);
    rimLight.position.set(3.5, 2.8, -2.5);
    scene.add(rimLight);

    // Soft Fill Light
    const fillLight = new THREE.DirectionalLight(0xe2e8f0, 0.8);
    fillLight.position.set(0, -2.5, 2.5);
    scene.add(fillLight);

    // Focused Torso & Scale Spotlight
    const spotLight = new THREE.SpotLight(0xffffff, 1.8, 15, Math.PI / 4, 0.4, 1.0);
    spotLight.position.set(-1.2, 2.8, 3.2);
    spotLight.target.position.set(0, 0, 0);
    scene.add(spotLight);
    scene.add(spotLight.target);

    // 5. Model Container Group
    const modelGroup = new THREE.Group();
    scene.add(modelGroup);

    // Scale & Offset parameters
    const modelScale = isMobile ? 2.85 : isTablet ? 3.6 : 4.4;
    // Base noble pose: slightly turned toward the visitor / text (left)
    const baseRotY = isMobile ? -0.16 : -0.22;
    const baseRotX = 0.02;
    modelGroup.rotation.y = baseRotY;
    modelGroup.rotation.x = baseRotX;
    if (isMobile) {
      modelGroup.position.x = 0.32;
    }

    // 6. Load the Optimized 3D Model
    const loader = new GLTFLoader();
    loader.load(
      '/models/lady_justice.glb',
      (gltf) => {
        if (isDisposed) return;
        const root = gltf.scene;
        root.scale.setScalar(modelScale);

        // Center Lady Justice waist-up based on bounding box metrics
        const targetY = (-0.275 - 0.05) * modelScale;
        root.position.x = 0.204 * modelScale;
        root.position.y = targetY;
        root.position.z = -0.156 * modelScale;

        // Enhance material properties for realistic polished metal
        root.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            // Preserve the artist-modeled smooth normals from the GLTF
            if (mesh.material) {
              const mat = mesh.material as THREE.MeshStandardMaterial;
              mat.roughness = 0.36;
              mat.metalness = 0.42;
              if (mesh.geometry.attributes.color) {
                mat.vertexColors = true;
              } else {
                mat.color = new THREE.Color(0xdad8d3);
              }
            }
          }
        });

        modelGroup.add(root);
        updateResponsiveLayout();
        setIsLoaded(true);
      },
      undefined,
      (err) => {
        console.warn('Error loading Lady Justice 3D model:', err);
      }
    );

    // 7. Interactive Subtle Mouse Parallax (PC / Desktop only)
    const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let targetParallaxX = 0;
    let targetParallaxY = 0;
    let currentParallaxX = 0;
    let currentParallaxY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (!hasFinePointer) return;
      // Normalized between -1 and 1
      const normX = (e.clientX / window.innerWidth - 0.5) * 2;
      const normY = (e.clientY / window.innerHeight - 0.5) * 2;

      // Subtle, controlled rotation range (approx ±7 degrees)
      targetParallaxX = normX * 0.18;
      targetParallaxY = normY * 0.10;
    };

    if (hasFinePointer) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    // 8. Responsive Layout Updates for Desktop / Tablet / Mobile
    const updateResponsiveLayout = () => {
      if (!container || isDisposed) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      const isMobileNow = window.innerWidth < 768;
      const isTabletNow = window.innerWidth >= 768 && window.innerWidth < 1024;
      const newAspect = width / height;

      camera.aspect = newAspect;
      camera.fov = isMobileNow ? 46 : newAspect < 1.0 ? 42 : 38;
      camera.position.z = isMobileNow ? 4.65 : isTabletNow ? 4.5 : 4.45;
      camera.position.y = isMobileNow ? 0.09 : 0.08;
      lookAtTarget.set(isMobileNow ? -0.02 : 0, 0.08, 0);
      camera.lookAt(lookAtTarget);

      // Scaled out to only appear from the waist up:
      // Her waist sits at the lower frame edge, while her torso, blindfolded head, sword arm & balance scales have complete breathing room
      const targetScale = isMobileNow ? 2.8 : isTabletNow ? 3.3 : 3.5;
      if (modelGroup.children.length > 0) {
        const root = modelGroup.children[0];
        root.scale.setScalar(targetScale);
        const targetY = (-0.22 - 0.05) * targetScale;
        root.position.x = 0.204 * targetScale;
        root.position.y = targetY;
        root.position.z = -0.156 * targetScale;
      }
      // Offset slightly to provide comfortable clearance for both the left scales and right sword arm
      modelGroup.position.x = isMobileNow ? 0.05 : -0.06;

      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    // 9. Viewport Visibility Tracking (Pause WebGL when scrolled out of view)
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    window.addEventListener('resize', updateResponsiveLayout, { passive: true });

    // 10. Smooth Render Loop with Damped Inertial Lerp
    const renderLoop = () => {
      if (isDisposed) return;
      animId = requestAnimationFrame(renderLoop);

      // Save 100% GPU when hero is scrolled offscreen
      if (!isVisible) return;

      // Inertial smoothing for mouse parallax
      if (hasFinePointer) {
        currentParallaxX += (targetParallaxX - currentParallaxX) * 0.055;
        currentParallaxY += (targetParallaxY - currentParallaxY) * 0.055;

        modelGroup.rotation.y = baseRotY + currentParallaxX;
        modelGroup.rotation.x = baseRotX + currentParallaxY;

        // Subtle camera position shift
        camera.position.x = currentParallaxX * 0.35;
        camera.position.y = camY - currentParallaxY * 0.25;
        camera.lookAt(lookAtTarget);
      }

      renderer.render(scene, camera);
    };

    renderLoop();

    // 11. Cleanup on Unmount
    return () => {
      isDisposed = true;
      if (animId) cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', updateResponsiveLayout);
      if (hasFinePointer) {
        window.removeEventListener('mousemove', handleMouseMove);
      }

      // Dispose Three.js resources
      renderer.dispose();
      scene.clear();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className={`w-full h-full block transition-opacity duration-700 ease-out ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          maskImage: 'linear-gradient(to bottom, black 82%, transparent 98%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 98%)',
        }}
      />

      {/* Atmospheric ambient soft white glow behind and around the 3D model */}
      <div
        className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center opacity-60"
        aria-hidden="true"
      >
        <div className="w-[85%] h-[85%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0.6)_45%,transparent_75%)] blur-2xl" />
      </div>
    </div>
  );
};
