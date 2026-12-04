import React from 'react';
import { motion } from 'framer-motion';

interface FancyHeadlineProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
  accentWords?: string[];
  delay?: number;
}

/**
 * FancyHeadline:
 * High-end editorial kinetic typography.
 * Splits text into masked lines/words that rise out of an overflow:hidden
 * baseline with luxury easing (cubic-bezier(0.16, 1, 0.3, 1)) and optional
 * champagne gold shimmer accents.
 */
export const FancyHeadline: React.FC<FancyHeadlineProps> = ({
  text,
  className = '',
  as: Component = 'h1',
  accentWords = [],
  delay = 0.02,
}) => {
  const words = text.split(' ');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.035,
        delayChildren: delay,
      },
    },
  };

  const wordVariants = {
    hidden: {
      y: '110%',
      opacity: 0,
      rotateX: -12,
      filter: 'blur(3px)',
    },
    visible: {
      y: '0%',
      opacity: 1,
      rotateX: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.55,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <Component className={`${className} overflow-hidden`}>
      <motion.span
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="inline-flex flex-wrap items-baseline gap-x-[0.28em] gap-y-[0.08em] will-change-transform"
      >
        {words.map((word, i) => {
          const isAccent = accentWords.some(
            (aw) => aw.toLowerCase() === word.toLowerCase().replace(/[^a-zA-Z0-9]/g, '')
          );

          return (
            <span key={i} className="inline-block overflow-hidden py-0.5">
              <motion.span
                variants={wordVariants}
                className={`inline-block will-change-transform ${
                  isAccent
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#C6B39A] via-[#E5D7C5] to-[#C6B39A] font-semibold drop-shadow-[0_2px_12px_rgba(198,179,154,0.3)]'
                    : ''
                }`}
              >
                {word}
              </motion.span>
            </span>
          );
        })}
      </motion.span>
    </Component>
  );
};

interface ExpandingHeroVisualProps {
  imageSrc?: string;
  className?: string;
  overlayClassName?: string;
  bgPositionClass?: string;
  children?: React.ReactNode;
  parallaxRate?: number;
}

/**
 * ExpandingHeroVisual:
 * Architectural lens expansion for hero imagery.
 * When mounting, the image starts slightly scaled (1.14) and focused within an
 * architectural frame, expanding smoothly into its full bounds with a champagne
 * light sweep flare.
 */
export const ExpandingHeroVisual: React.FC<ExpandingHeroVisualProps> = ({
  imageSrc,
  className = '',
  overlayClassName = 'bg-gradient-to-r from-black/90 via-black/65 to-black/35',
  bgPositionClass = 'bg-[center_22%]',
  children,
  parallaxRate = -0.38,
}) => {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Expanding Image Layer */}
      {imageSrc && (
        <motion.div
          initial={{
            scale: 1.08,
            opacity: 0.25,
            filter: 'blur(4px)',
          }}
          animate={{
            scale: 1,
            opacity: 0.35,
            filter: 'blur(0px)',
            transition: {
              duration: 0.7,
              ease: [0.16, 1, 0.3, 1] as const,
            },
          }}
          data-sc-parallax={parallaxRate}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src={imageSrc}
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            className={`w-full h-full object-cover ${
              bgPositionClass === 'bg-center' ? 'object-center' : 'object-[center_22%]'
            }`}
          />
        </motion.div>
      )}

      {/* Champagne Light Sweep Flare during expansion */}
      <motion.div
        initial={{ x: '-100%', opacity: 0.7 }}
        animate={{
          x: '200%',
          opacity: 0,
          transition: {
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1] as const,
            delay: 0.05,
          },
        }}
        className="absolute inset-0 pointer-events-none z-10 bg-gradient-to-r from-transparent via-[#C6B39A]/25 to-transparent skew-x-[-25deg] will-change-transform"
      />

      {/* Gradient Vignette */}
      <div className={`absolute inset-0 pointer-events-none ${overlayClassName}`} />

      {/* Hero Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};

interface StaggerItemProps {
  children: React.ReactNode;
  index?: number;
  className?: string;
  delayBase?: number;
}

/**
 * StaggerCard:
 * Individual card that expands into its exact grid position with 3D depth.
 */
export const StaggerCard: React.FC<StaggerItemProps> = ({
  children,
  index = 0,
  className = '',
  delayBase = 0.05,
}) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 28,
        scale: 0.96,
        filter: 'blur(3px)',
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
        transition: {
          duration: 0.48,
          ease: [0.16, 1, 0.3, 1] as const,
          delay: delayBase + index * 0.035,
        },
      }}
      className={`will-change-[transform,opacity] ${className}`}
    >
      {children}
    </motion.div>
  );
};
