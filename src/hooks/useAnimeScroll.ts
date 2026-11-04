import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { animate, cubicBezier } from 'animejs';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

// Signature Apple / Awwwards high-inertia silky curve
const luxuryEase = cubicBezier(0.16, 1, 0.3, 1);

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export function useAnimeScroll() {
  const location = useLocation();
  const lenisRef = useRef<Lenis | null>(null);

  // 1. Initialize Lenis Buttery Smooth Momentum Scrolling
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const isMobile = window.innerWidth < 768;
    const lenis = new Lenis({
      duration: isMobile ? 0.95 : 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: isMobile ? 1.2 : 1.5,
      wheelMultiplier: 0.95,
    });

    lenisRef.current = lenis;
    window.__lenis = lenis;

    let reqId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      reqId = requestAnimationFrame(raf);
    };
    reqId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(reqId);
      lenis.destroy();
      lenisRef.current = null;
      delete window.__lenis;
    };
  }, []);

  // 2. Smooth, Tasteful Reveal Animations across EVERY Page
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    const timer = setTimeout(() => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) {
        document.querySelectorAll<HTMLElement>('main *').forEach((el) => {
          el.style.opacity = '1';
        });
        return;
      }

      // Restore full visibility to any leftover elements
      document.querySelectorAll<HTMLElement>('main [style*="opacity: 0"], main [style*="opacity:0"]').forEach((el) => {
        el.style.opacity = '1';
      });

      // Target content blocks: headings, cards, articles, grid items, and explicit [data-anime]
      // Exclude the hero 3D scrollytelling container which manages its own GSAP timeline
      const candidates = Array.from(
        document.querySelectorAll<HTMLElement>(
          'main section:not(#museum-scrollytelling) h2, ' +
          'main section:not(#museum-scrollytelling) h3, ' +
          'main section:not(#museum-scrollytelling) .grid > div, ' +
          'main section:not(#museum-scrollytelling) article, ' +
          '[data-anime]'
        )
      ).filter((el) => !el.closest('#museum-scrollytelling') && !el.closest('header'));

      const windowH = window.innerHeight;
      const unTriggered: HTMLElement[] = [];

      candidates.forEach((el) => {
        const rect = el.getBoundingClientRect();
        // If element is already in or close to the viewport, reveal immediately
        if (rect.top < windowH * 0.92 && rect.bottom > 0) {
          el.dataset.animeTriggered = 'true';
          el.style.opacity = '1';
          el.style.transform = 'none';
        } else if (el.dataset.animeTriggered !== 'true') {
          // Subtle initial state: 16px offset, slight initial opacity
          el.style.opacity = '0.08';
          el.style.transform = 'translateY(16px)';
          el.style.willChange = 'transform, opacity';
          unTriggered.push(el);
        }
      });

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const target = entry.target as HTMLElement;
              if (target.dataset.animeTriggered === 'true') return;
              target.dataset.animeTriggered = 'true';

              animate(target, {
                y: [16, 0],
                opacity: [0.08, 1],
                duration: 580,
                ease: luxuryEase,
                complete: () => {
                  target.style.transform = 'none';
                  target.style.opacity = '1';
                },
              });

              observer.unobserve(target);
            }
          });
        },
        {
          threshold: 0.05,
          rootMargin: '100px 0px 40px 0px',
        }
      );

      unTriggered.forEach((el) => observer.observe(el));

      // Failsafe safety: after 700ms, guarantee that every single element has opacity 1
      setTimeout(() => {
        candidates.forEach((el) => {
          if (el.dataset.animeTriggered !== 'true') {
            el.dataset.animeTriggered = 'true';
            el.style.opacity = '1';
            el.style.transform = 'none';
          }
        });
      }, 700);
    }, 70);

    return () => clearTimeout(timer);
  }, [location.pathname]);
}
