import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __lenis?: Lenis;
  }
  interface HTMLElement {
    __scSplitUnits?: HTMLElement[];
    __scOrigText?: string;
    __scScrubWords?: HTMLElement[];
    __scCounted?: boolean;
  }
}

const clamp = (x: number, a: number, b: number) => (x < a ? a : x > b ? b : x);
const clamp01 = (x: number) => clamp(x, 0, 1);

/**
 * Splits a plain-text heading into descender-safe line masks or word masks
 * per scroll-craft devices.md §5.
 */
function splitKineticElement(el: HTMLElement, mode: 'lines' | 'words'): HTMLElement[] {
  if (el.__scSplitUnits && el.__scSplitUnits.length > 0) {
    return el.__scSplitUnits;
  }
  // Do not split if element contains interactive children like <a> or <button>
  if (el.querySelector('a, button, svg, img')) {
    return [];
  }
  const rawText = (el.__scOrigText ?? el.textContent ?? '').trim();
  if (!rawText) return [];
  el.__scOrigText = rawText;

  const units: HTMLElement[] = [];

  if (mode === 'words') {
    const parts = rawText.split(/(\s+)/);
    el.textContent = '';
    parts.forEach((part) => {
      if (/^\s+$/.test(part)) {
        el.appendChild(document.createTextNode(part));
        return;
      }
      const mask = document.createElement('span');
      mask.className = 'sc-split';
      const inner = document.createElement('span');
      inner.className = 'sc-split__i';
      inner.textContent = part;
      mask.appendChild(inner);
      el.appendChild(mask);
      units.push(inner);
    });
  } else {
    // Measure real line boxes by probing word offsetTop
    const words = rawText.split(/\s+/).filter(Boolean);
    el.textContent = '';
    const probes = words.map((w, i) => {
      const s = document.createElement('span');
      s.textContent = w;
      s.style.display = 'inline-block';
      el.appendChild(s);
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
      return s;
    });

    const lines: string[][] = [];
    let curLine: string[] | null = null;
    let lastTop: number | null = null;

    probes.forEach((probe) => {
      const top = probe.offsetTop;
      if (lastTop === null || Math.abs(top - lastTop) > 4) {
        curLine = [];
        lines.push(curLine);
        lastTop = top;
      }
      curLine!.push(probe.textContent || '');
    });

    el.textContent = '';
    lines.forEach((lineWords, idx) => {
      const mask = document.createElement('span');
      mask.className = 'sc-split sc-split--line';
      const inner = document.createElement('span');
      inner.className = 'sc-split__i';
      inner.style.transitionDelay = `${idx * 70}ms`;
      inner.textContent = lineWords.join(' ');
      mask.appendChild(inner);
      el.appendChild(mask);
      if (idx < lines.length - 1) {
        el.appendChild(document.createTextNode(' '));
      }
      units.push(inner);
    });
  }

  el.classList.add('sc-kinetic-ready');
  el.__scSplitUnits = units;
  return units;
}

/**
 * Prepares a paragraph for scroll-scrubbed progressive word illumination
 * (Inspired by STILL / FORM Residence 2)
 */
function prepareScrubText(el: HTMLElement): HTMLElement[] {
  if (el.__scScrubWords && el.__scScrubWords.length > 0) {
    return el.__scScrubWords;
  }
  if (el.querySelector('a, button')) return [];
  const raw = (el.textContent || '').trim();
  if (!raw) return [];

  const parts = raw.split(/(\s+)/);
  el.textContent = '';
  const words: HTMLElement[] = [];

  parts.forEach((part) => {
    if (/^\s+$/.test(part)) {
      el.appendChild(document.createTextNode(part));
      return;
    }
    const span = document.createElement('span');
    span.className = 'sc-scrub-word';
    span.textContent = part;
    el.appendChild(span);
    words.push(span);
  });

  el.__scScrubWords = words;
  return words;
}

/**
 * Parses a verified counter spec like "0 10+" or "0 100%" or "0 9"
 */
function parseCounterSpec(specStr: string) {
  const parts = specStr.trim().split(/\s+/);
  const startRaw = parts[0] || '0';
  const endRaw = parts[1] || parts[0] || '0';
  const startNum = parseFloat(startRaw.replace(/[^0-9.-]/g, '')) || 0;
  const match = endRaw.match(/^([^0-9.-]*)(-?\d+(?:\.\d+)?)(.*)$/);
  if (!match) {
    return { start: 0, end: 0, prefix: '', suffix: endRaw, decimals: 0 };
  }
  const prefix = match[1] || '';
  const numStr = match[2] || '0';
  const suffix = match[3] || '';
  const dotIdx = numStr.indexOf('.');
  const decimals = dotIdx > -1 ? numStr.length - dotIdx - 1 : 0;
  return {
    start: startNum,
    end: parseFloat(numStr) || 0,
    prefix,
    suffix,
    decimals,
  };
}

export function useAnimeScroll() {
  const location = useLocation();
  const lenisRef = useRef<Lenis | null>(null);

  // 1. Initialize Lenis Smooth Scroll & Sync with GSAP ScrollTrigger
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

    lenis.on('scroll', () => {
      ScrollTrigger.update();
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const progress = clamp01(window.scrollY / maxScroll);
      document.documentElement.style.setProperty('--sc-progress', progress.toFixed(4));
      document.documentElement.style.setProperty('--sc-velocity', lenis.velocity.toFixed(3));
    });

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
      delete window.__lenis;
    };
  }, []);

  // 2. Scroll-Craft & Awwwards Choreography Engine across EVERY Page
  useEffect(() => {
    if (!(window as any).__pageTransitionActive) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    document.documentElement.classList.add('sc-ready');

    let ioReveal: IntersectionObserver | null = null;
    let ioCounter: IntersectionObserver | null = null;
    let mutationObs: MutationObserver | null = null;
    let scrollRafId = 0;
    let pointerRafId = 0;
    let isDisposed = false;

    const scrubElements: HTMLElement[] = [];
    const parallaxElements: { el: HTMLElement; rate: number }[] = [];
    const tilts: { el: HTMLElement; max: number; x: number; y: number; tx: number; ty: number }[] = [];
    const magnets: { el: HTMLElement; k: number; x: number; y: number; tx: number; ty: number }[] = [];
    const spotlights: HTMLElement[] = [];

    const isInsideUntouchedHero = (el: Element | null) =>
      Boolean(
        el &&
          (el.id === 'museum-scrollytelling' ||
            el.id === 'legal-point-hero' ||
            el.id === 'specialties-3d-carousel-stage' ||
            el.id === 'time-loop-portal-zone' ||
            el.closest('#museum-scrollytelling') ||
            el.closest('#legal-point-hero') ||
            el.closest('#specialties-3d-carousel-stage') ||
            el.closest('#time-loop-portal-zone') ||
            el.closest('header'))
      );

    const runCounter = (el: HTMLElement) => {
      if (el.__scCounted) return;
      el.__scCounted = true;
      const spec = parseCounterSpec(el.getAttribute('data-sc-count') || '0 0');
      const ms = parseFloat(el.getAttribute('data-sc-count-ms') || '1400');
      if (prefersReducedMotion || ms <= 0) {
        el.textContent = `${spec.prefix}${spec.end.toFixed(spec.decimals)}${spec.suffix}`;
        return;
      }
      let t0: number | null = null;
      const step = (now: number) => {
        if (isDisposed) return;
        if (t0 === null) t0 = now;
        const t = Math.min((now - t0) / ms, 1);
        const eased = 1 - Math.pow(1 - t, 3); // cubic ease-out per scroll-craft devices.md §7
        const current = spec.start + (spec.end - spec.start) * eased;
        el.textContent = `${spec.prefix}${current.toFixed(spec.decimals)}${spec.suffix}`;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const triggerElementReveal = (target: HTMLElement) => {
      if (
        target.hasAttribute('data-sc-kinetic') ||
        target.hasAttribute('data-sc-reveal') ||
        target.hasAttribute('data-sc-rule') ||
        target.hasAttribute('data-sc-spine')
      ) {
        if (!target.classList.contains('sc-revealed')) {
          target.classList.add('sc-revealed');
          if (target.__scSplitUnits) {
            target.__scSplitUnits.forEach((u, idx) => {
              u.style.transitionDelay = `${idx * 70}ms`;
              u.classList.add('sc-in');
            });
          }
        }
      }

      if (target.hasAttribute('data-sc-in') && !target.classList.contains('sc-in')) {
        target.classList.add('sc-in');
      }

      if (target.hasAttribute('data-sc-stagger')) {
        target.classList.add('sc-in');
        const staggerMs = parseFloat(target.getAttribute('data-sc-stagger') || '65') || 65;
        Array.from(target.children).forEach((child, idx) => {
          const c = child as HTMLElement;
          if (!c.classList.contains('sc-in')) {
            c.style.transitionDelay = `${idx * staggerMs}ms`;
            c.classList.add('sc-in');
          }
        });
      }

      ioReveal?.unobserve(target);
    };

    const wireDOM = () => {
      if (isDisposed) return;

      // Auto-upgrade legacy [data-anime] & key editorial elements outside #museum-scrollytelling
      document.querySelectorAll<HTMLElement>('main section:not(#museum-scrollytelling), footer').forEach((sec) => {
        if (isInsideUntouchedHero(sec)) return;

        // Upgrade legacy [data-anime="stagger-cards"] to [data-sc-stagger="65"]
        sec.querySelectorAll<HTMLElement>('[data-anime="stagger-cards"]').forEach((grid) => {
          if (!grid.hasAttribute('data-sc-stagger')) {
            grid.setAttribute('data-sc-stagger', '65');
          }
        });

        // Upgrade legacy [data-anime="fade-up"] to [data-sc-in]
        sec.querySelectorAll<HTMLElement>('[data-anime="fade-up"]').forEach((block) => {
          if (!block.hasAttribute('data-sc-in')) {
            block.setAttribute('data-sc-in', '');
          }
        });

        // Upgrade cards with .card-hover-effect to have subtle 3D tilt & radial champagne spotlight
        sec.querySelectorAll<HTMLElement>('.card-hover-effect, .liquid-glass-card').forEach((card) => {
          if (!card.hasAttribute('data-sc-spotlight')) {
            card.setAttribute('data-sc-spotlight', '');
          }
          if (!card.hasAttribute('data-sc-tilt') && card.classList.contains('card-hover-effect')) {
            card.setAttribute('data-sc-tilt', '4');
          }
        });
      });

      // 1. Kinetic headings
      const kineticNodes = Array.from(
        document.querySelectorAll<HTMLElement>('main [data-sc-kinetic], footer [data-sc-kinetic]')
      ).filter((el) => !isInsideUntouchedHero(el));

      kineticNodes.forEach((el) => {
        const mode = (el.getAttribute('data-sc-kinetic') === 'words' ? 'words' : 'lines') as 'lines' | 'words';
        splitKineticElement(el, mode);
        if (prefersReducedMotion) {
          el.classList.add('sc-revealed');
          el.__scSplitUnits?.forEach((u) => u.classList.add('sc-in'));
        } else if (ioReveal && !el.classList.contains('sc-revealed')) {
          ioReveal.observe(el);
        }
      });

      // 2. Curtain & Frame Image Reveals + Rules + Spines
      const revealNodes = Array.from(
        document.querySelectorAll<HTMLElement>('main [data-sc-reveal], main [data-sc-rule], main [data-sc-spine], footer [data-sc-rule]')
      ).filter((el) => !isInsideUntouchedHero(el));

      revealNodes.forEach((el) => {
        if (prefersReducedMotion) {
          el.classList.add('sc-revealed');
        } else if (ioReveal && !el.classList.contains('sc-revealed')) {
          ioReveal.observe(el);
        }
      });

      // 3. Flow & Stagger Entrances
      const flowNodes = Array.from(
        document.querySelectorAll<HTMLElement>('main [data-sc-in], main [data-sc-stagger], footer [data-sc-in], footer [data-sc-stagger]')
      ).filter((el) => !isInsideUntouchedHero(el));

      flowNodes.forEach((el) => {
        if (prefersReducedMotion) {
          el.classList.add('sc-in');
          Array.from(el.children).forEach((c) => c.classList.add('sc-in'));
        } else if (el.classList.contains('sc-in')) {
          // Ensure any dynamically filtered or re-rendered children inside an already-revealed stagger container immediately get .sc-in
          if (el.hasAttribute('data-sc-stagger')) {
            Array.from(el.children).forEach((child, idx) => {
              const c = child as HTMLElement;
              if (!c.classList.contains('sc-in')) {
                c.style.transitionDelay = `${Math.min(idx * 45, 220)}ms`;
                c.classList.add('sc-in');
              }
            });
          }
        } else if (ioReveal) {
          ioReveal.observe(el);
        }
      });

      // 4. Scroll-Scrubbed Manifesto Paragraphs
      scrubElements.length = 0;
      Array.from(document.querySelectorAll<HTMLElement>('main [data-sc-scrub-text]'))
        .filter((el) => !isInsideUntouchedHero(el))
        .forEach((el) => {
          prepareScrubText(el);
          scrubElements.push(el);
        });

      // 5. Continuous Parallax Layers
      parallaxElements.length = 0;
      Array.from(document.querySelectorAll<HTMLElement>('main [data-sc-parallax]'))
        .filter((el) => !isInsideUntouchedHero(el))
        .forEach((el) => {
          const rate = parseFloat(el.getAttribute('data-sc-parallax') || '-0.35') || -0.35;
          parallaxElements.push({ el, rate });
        });

      // 6. Verified Real-Number Counters
      Array.from(document.querySelectorAll<HTMLElement>('main [data-sc-count]'))
        .filter((el) => !isInsideUntouchedHero(el))
        .forEach((el) => {
          if (ioCounter && !el.__scCounted) {
            ioCounter.observe(el);
          }
        });

      // 7. Pointer Physics (Tilt, Magnet, Spotlight)
      if (!prefersReducedMotion && isFinePointer) {
        tilts.length = 0;
        magnets.length = 0;
        spotlights.length = 0;

        Array.from(document.querySelectorAll<HTMLElement>('main [data-sc-tilt]'))
          .filter((el) => !isInsideUntouchedHero(el))
          .forEach((el) => {
            tilts.push({
              el,
              max: parseFloat(el.getAttribute('data-sc-tilt') || '4.5') || 4.5,
              x: 0,
              y: 0,
              tx: 0,
              ty: 0,
            });
          });

        Array.from(document.querySelectorAll<HTMLElement>('main [data-sc-magnet], footer [data-sc-magnet]'))
          .filter((el) => !isInsideUntouchedHero(el))
          .forEach((el) => {
            magnets.push({
              el,
              k: parseFloat(el.getAttribute('data-sc-magnet') || '0.22') || 0.22,
              x: 0,
              y: 0,
              tx: 0,
              ty: 0,
            });
          });

        Array.from(document.querySelectorAll<HTMLElement>('main [data-sc-spotlight]'))
          .filter((el) => !isInsideUntouchedHero(el))
          .forEach((el) => {
            spotlights.push(el);
          });
      }
    };

    // IntersectionObserver for one-shot reveals (never re-hides on scroll-up)
    if ('IntersectionObserver' in window) {
      ioReveal = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            triggerElementReveal(entry.target as HTMLElement);
          });
        },
        {
          threshold: 0,
          rootMargin: '0px 0px 10% 0px',
        }
      );

      ioCounter = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const target = entry.target as HTMLElement;
            runCounter(target);
            ioCounter?.unobserve(target);
          });
        },
        {
          threshold: 0.15,
          rootMargin: '0px 0px 6% 0px',
        }
      );
    }

    // Per-frame scroll read for continuous devices (scrub-text & parallax) + synchronous viewport reveal guard
    const readScrollFrame = () => {
      if (isDisposed) return;
      const vh = window.innerHeight || 1;

      // Synchronous viewport check so any element in view (including filtered grids & portraits) reveals reliably
      document
        .querySelectorAll<HTMLElement>(
          'main [data-sc-reveal]:not(.sc-revealed), main [data-sc-kinetic]:not(.sc-revealed), main [data-sc-rule]:not(.sc-revealed), main [data-sc-spine]:not(.sc-revealed), main [data-sc-in]:not(.sc-in), main [data-sc-stagger]:not(.sc-in), footer [data-sc-in]:not(.sc-in), footer [data-sc-stagger]:not(.sc-in), footer [data-sc-rule]:not(.sc-revealed)'
        )
        .forEach((el) => {
          if (isInsideUntouchedHero(el)) return;
          const r = el.getBoundingClientRect();
          if (r.top < vh * 1.12 && r.bottom > -40) {
            triggerElementReveal(el);
          }
        });

      // Also ensure any new children inside an already-revealed [data-sc-stagger].sc-in receive .sc-in immediately
      document.querySelectorAll<HTMLElement>('main [data-sc-stagger].sc-in').forEach((grid) => {
        Array.from(grid.children).forEach((child, idx) => {
          const c = child as HTMLElement;
          if (!c.classList.contains('sc-in')) {
            c.style.transitionDelay = `${Math.min(idx * 45, 220)}ms`;
            c.classList.add('sc-in');
          }
        });
      });

      document.querySelectorAll<HTMLElement>('main [data-sc-count]').forEach((el) => {
        if (el.__scCounted || isInsideUntouchedHero(el)) return;
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.92 && r.bottom > 0) {
          runCounter(el);
        }
      });

      // Update scroll-scrubbed manifesto paragraphs
      for (let i = 0; i < scrubElements.length; i++) {
        const el = scrubElements[i];
        const words = el.__scScrubWords;
        if (!words || !words.length) continue;

        if (prefersReducedMotion) {
          for (let w = 0; w < words.length; w++) {
            words[w].style.setProperty('--word-opacity', '1');
          }
          continue;
        }

        const rect = el.getBoundingClientRect();
        // Start illuminating when top enters 88% of viewport, finish by 32% of viewport
        const startY = vh * 0.88;
        const endY = vh * 0.30;
        const progress = clamp01((startY - rect.top) / Math.max(startY - endY, 1));

        const total = words.length;
        for (let w = 0; w < total; w++) {
          const wordThreshold = (w / total) * 0.82;
          const wordVis = clamp01((progress - wordThreshold) / 0.18);
          const opacity = 0.24 + wordVis * 0.76;
          words[w].style.setProperty('--word-opacity', opacity.toFixed(3));
        }
      }

      // Update subtle parallax layers
      if (!prefersReducedMotion) {
        for (let i = 0; i < parallaxElements.length; i++) {
          const item = parallaxElements[i];
          const rect = item.el.getBoundingClientRect();
          if (rect.bottom < -100 || rect.top > vh + 100) continue;
          const p = clamp01((vh - rect.top) / (vh + rect.height));
          const yShift = item.rate * (p - 0.5) * 90;
          item.el.style.transform = `translate3d(0, ${yShift.toFixed(2)}px, 0) scale(1.06)`;
        }
      }
    };

    let scrollTicking = false;
    const onScroll = () => {
      if (isDisposed || scrollTicking) return;
      scrollTicking = true;
      scrollRafId = requestAnimationFrame(() => {
        scrollTicking = false;
        readScrollFrame();
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    // Pointer physics loop (Tilt, Magnet, Spotlight)
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || isDisposed) return;
      const vh = window.innerHeight;

      for (let i = 0; i < tilts.length; i++) {
        const T = tilts[i];
        const r = T.el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) {
          T.tx = 0;
          T.ty = 0;
          continue;
        }
        const nx = (e.clientX - (r.left + r.width / 2)) / Math.max(r.width / 2, 1);
        const ny = (e.clientY - (r.top + r.height / 2)) / Math.max(r.height / 2, 1);
        const inside = Math.abs(nx) <= 1.05 && Math.abs(ny) <= 1.05;
        T.tx = inside ? clamp(ny, -1, 1) * -T.max : 0;
        T.ty = inside ? clamp(nx, -1, 1) * T.max : 0;
      }

      for (let m = 0; m < magnets.length; m++) {
        const M = magnets[m];
        const mr = M.el.getBoundingClientRect();
        const dx = e.clientX - (mr.left + mr.width / 2);
        const dy = e.clientY - (mr.top + mr.height / 2);
        const near = Math.abs(dx) < mr.width * 0.85 && Math.abs(dy) < mr.height * 1.6;
        M.tx = near ? dx * M.k : 0;
        M.ty = near ? dy * M.k : 0;
      }

      for (let s = 0; s < spotlights.length; s++) {
        const el = spotlights[s];
        const sr = el.getBoundingClientRect();
        if (sr.bottom < -50 || sr.top > vh + 50) continue;
        el.style.setProperty('--sc-mx', clamp01((e.clientX - sr.left) / Math.max(sr.width, 1)).toFixed(3));
        el.style.setProperty('--sc-my', clamp01((e.clientY - sr.top) / Math.max(sr.height, 1)).toFixed(3));
      }
    };

    const tickPointer = () => {
      if (isDisposed) return;
      for (let i = 0; i < tilts.length; i++) {
        const T = tilts[i];
        T.x += (T.tx - T.x) * 0.1;
        T.y += (T.ty - T.y) * 0.1;
        if (Math.abs(T.x) > 0.01 || Math.abs(T.y) > 0.01 || Math.abs(T.tx) > 0.01 || Math.abs(T.ty) > 0.01) {
          T.el.style.transform = `perspective(1100px) rotateX(${T.x.toFixed(2)}deg) rotateY(${T.y.toFixed(2)}deg)`;
        } else if (T.el.style.transform.includes('perspective')) {
          T.el.style.transform = '';
        }
      }

      for (let m = 0; m < magnets.length; m++) {
        const M = magnets[m];
        M.x += (M.tx - M.x) * 0.14;
        M.y += (M.ty - M.y) * 0.14;
        if (Math.abs(M.x) > 0.05 || Math.abs(M.y) > 0.05 || Math.abs(M.tx) > 0.05 || Math.abs(M.ty) > 0.05) {
          M.el.style.transform = `translate3d(${M.x.toFixed(2)}px, ${M.y.toFixed(2)}px, 0)`;
        } else if (M.el.style.transform.includes('translate3d')) {
          M.el.style.transform = '';
        }
      }

      pointerRafId = requestAnimationFrame(tickPointer);
    };

    if (!prefersReducedMotion && isFinePointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      pointerRafId = requestAnimationFrame(tickPointer);
    }

    // Wire initial DOM immediately and again after fonts & layout settle
    wireDOM();
    readScrollFrame();

    const initTimer = setTimeout(() => {
      wireDOM();
      readScrollFrame();

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          if (isDisposed) return;
          wireDOM();
          readScrollFrame();
        });
      }

      const mainEl = document.querySelector('main');
      if (mainEl && 'MutationObserver' in window) {
        mutationObs = new MutationObserver(() => {
          wireDOM();
          readScrollFrame();
        });
        mutationObs.observe(mainEl, { childList: true, subtree: true });
      }
    }, 40);

    return () => {
      isDisposed = true;
      clearTimeout(initTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      if (scrollRafId) cancelAnimationFrame(scrollRafId);
      if (pointerRafId) cancelAnimationFrame(pointerRafId);
      if (ioReveal) ioReveal.disconnect();
      if (ioCounter) ioCounter.disconnect();
      if (mutationObs) mutationObs.disconnect();
    };
  }, [location.pathname]);
}
