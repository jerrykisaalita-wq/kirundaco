import React, { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';

export const LuxuryCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isPointerDevice, setIsPointerDevice] = useState(true);

  useEffect(() => {
    // Check if device has a fine pointer (mouse/trackpad)
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsPointerDevice(false);
      return;
    }

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) setIsVisible(true);

      // Instant inner dot placement
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    const onMouseDown = () => {
      if (ringRef.current) {
        animate(ringRef.current, {
          scale: isHovered ? 1.7 : 0.85,
          duration: 200,
          ease: 'outQuad',
        });
      }
    };

    const onMouseUp = () => {
      if (ringRef.current) {
        animate(ringRef.current, {
          scale: isHovered ? 2.2 : 1,
          duration: 350,
          ease: 'outElastic(1, .6)',
        });
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    // Smooth RAF loop for the liquid outer ring with gentle lag
    let animationFrameId: number;
    const render = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      animationFrameId = requestAnimationFrame(render);
    };
    animationFrameId = requestAnimationFrame(render);

    // Hover state management for interactive elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest('a, button, select, input, textarea, [role="button"], .card-hover-effect');
      if (interactive) {
        setIsHovered(true);
        if (ringRef.current) {
          animate(ringRef.current, {
            scale: 2.2,
            borderColor: 'rgba(206, 172, 138, 0.7)',
            backgroundColor: 'rgba(206, 172, 138, 0.12)',
            duration: 300,
            ease: 'outQuad',
          });
        }
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest('a, button, select, input, textarea, [role="button"], .card-hover-effect');
      if (interactive) {
        setIsHovered(false);
        if (ringRef.current) {
          animate(ringRef.current, {
            scale: 1,
            borderColor: 'rgba(206, 172, 138, 0.45)',
            backgroundColor: 'transparent',
            duration: 300,
            ease: 'outQuad',
          });
        }
      }
    };

    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isVisible, isHovered]);

  if (!isPointerDevice) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Inner Precision Dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -ml-[3px] -mt-[3px] w-[6px] h-[6px] rounded-full bg-[#C6B39A] transition-opacity duration-300 pointer-events-none ${
          isVisible ? 'opacity-90' : 'opacity-0'
        }`}
      />

      {/* Outer Liquid Ring Aura */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -ml-[18px] -mt-[18px] w-[36px] h-[36px] rounded-full border border-[#C6B39A]/50 backdrop-blur-[1.5px] pointer-events-none transition-opacity duration-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
