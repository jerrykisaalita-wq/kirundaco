import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface PageTransitionProps {
  children: React.ReactNode;
}

/**
 * PageTransition:
 * Studio-grade, non-blocking in-place spatial page transition.
 *
 * Replaces heavy fullscreen curtain overlays with:
 * 1. Top Champagne Horizon Beam: Whisper-thin (2px) laser indicator darting across the top edge.
 * 2. Spatial Element Entrance: Incoming page text, hero imagery, and cards expand smoothly
 *    into their exact positions using an organic Apple/Awwwards cubic-bezier curve (0.16, 1, 0.3, 1).
 * 3. Graceful Deconstruction Exit: Outgoing page elements gently lift and dissolve with soft blur,
 *    allowing uninterrupted focus on the new incoming content.
 */
export const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const media = window.matchMedia('(prefers-reduced-motion: reduce)');
      setPrefersReduced(media.matches);

      const listener = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
      media.addEventListener('change', listener);
      return () => media.removeEventListener('change', listener);
    }
  }, []);

  if (prefersReduced) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="w-full flex-1 flex flex-col"
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      className="w-full flex-1 flex flex-col relative"
    >
      {/* 1. Golden Horizon Laser Progress Beam (Fixed at Viewport Top, z-[55]) */}
      <motion.div
        variants={{
          initial: { scaleX: 0, opacity: 0 },
          animate: {
            scaleX: [0, 0.85, 1],
            opacity: [0, 1, 0],
            transition: { duration: 0.6, times: [0, 0.7, 1], ease: 'easeInOut' },
          },
          exit: {
            scaleX: [0, 0.9, 1],
            opacity: [0, 1, 1],
            transition: { duration: 0.25, times: [0, 0.6, 1], ease: 'easeOut' },
          },
        }}
        style={{ transformOrigin: 'left center' }}
        className="fixed top-0 left-0 right-0 h-[2.5px] z-[55] pointer-events-none bg-gradient-to-r from-transparent via-[#C6B39A] to-[#F5F1EB] shadow-[0_0_12px_rgba(198,179,154,0.8)]"
      />

      {/* 2. Page Content Spatial Expansion & Kinetic Depth */}
      <motion.div
        variants={{
          initial: {
            opacity: 0.4,
            y: 12,
            scale: 0.995,
          },
          animate: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
              duration: 0.32,
              ease: [0.16, 1, 0.3, 1] as const,
            },
          },
          exit: {
            opacity: 0,
            y: -6,
            transition: {
              duration: 0.08,
              ease: 'easeOut',
            },
          },
        }}
        className="w-full flex-1 flex flex-col will-change-[transform,opacity]"
      >
        {children}
      </motion.div>
    </motion.div>
  );
};
