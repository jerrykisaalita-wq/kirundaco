import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from './ProIcons';
import { AppleLiquidGlass } from './AppleLiquidGlass';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about-us' },
  { name: 'Advocates', path: '/barristers' },
  { name: 'Practice Areas', path: '/specialties' },
  { name: 'International', path: '/international' },
  { name: 'Administration', path: '/clerk' },
  { name: 'Careers', path: '/apprenticeship-and-clerkship' },
  { name: 'Thought Leadership', path: '/thought-leadership' },
];

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOverLight, setIsOverLight] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 1024;
  });
  const [morphTrigger, setMorphTrigger] = useState(0);

  const location = useLocation();
  const isHomePage = location.pathname === '/';

  // Instant Docked vs Expanded state (switches at the exact start of scroll: scrollY <= 8px)
  const [isDockedInHero, setIsDockedInHero] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.location.pathname === '/' && window.innerWidth >= 1024 && window.scrollY <= 8;
  });

  // WebGL Shader Cursor & Droplet State
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [velocity, setVelocity] = useState({ vx: 0, vy: 0 });
  const [dropletRect, setDropletRect] = useState({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  });
  const lastMouseRef = useRef({ x: 0, y: 0, t: 0 });

  const navContainerRef = useRef<HTMLDivElement>(null);
  const logoSlotRef = useRef<HTMLDivElement>(null);
  const floatingLogoRef = useRef<HTMLAnchorElement>(null);
  const coalescenceRippleRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const linksRef = useRef<Record<string, HTMLAnchorElement | null>>({});

  // DOM refs for 60fps Viscous Water Droplet Physics & Dynamic SVG Refraction
  const capsuleRef = useRef<HTMLDivElement>(null);
  const satelliteRef = useRef<HTMLDivElement>(null);
  const cursorLensRef = useRef<HTMLDivElement>(null);
  const displacementRef = useRef<SVGFEDisplacementMapElement>(null);
  const turbulenceRef = useRef<SVGFETurbulenceElement>(null);

    const isDockedRef = useRef<boolean>(isDockedInHero);
    const morphBurstEnergyRef = useRef<number>(0);

    // Coupled Multi-Axis Spring State for Simultaneous Navbar Drop + Horizontal Pour + Shared-Element Logo Travel
    const navSpringRef = useRef({
      initialized: false,
      left: 540,
      top: 40,
      width: 830,
      logoSlotW: 0,
      vLeft: 0,
      vTop: 0,
      vWidth: 0,
      vLogoSlotW: 0,
      targetLeft: 540,
      targetTop: 40,
      targetWidth: 830,
      targetLogoSlotW: 0,
      // Shared-element persistent Brand Logo spring state
      logoX: 50,
      logoY: 28,
      logoScale: 1.06,
      vLogoX: 0,
      vLogoY: 0,
      vLogoScale: 0,
      targetLogoX: 50,
      targetLogoY: 28,
      targetLogoScale: 1.06,
      // Coalescence detection & pulse state
      wasEngulfed: false,
      coalescencePulse: 0,
    });

    // Coupled dual-spring physics state for the viscous water droplet pill
    const waterPhysicsRef = useRef({
      left: 0,
      right: 76,
      top: 4,
      height: 34,
      vLeft: 0,
      vRight: 0,
      targetLeft: 0,
      targetRight: 76,
      targetTop: 4,
      targetHeight: 34,
      opacity: 0,
      targetOpacity: 0,
      satX: 38,
      vSatX: 0,
      cursorX: 0,
      cursorY: 0,
      targetCursorX: 0,
      targetCursorY: 0,
      cursorSpeed: 0,
      initialized: false,
    });

  useEffect(() => {
    const checkViewport = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile && navContainerRef.current) {
        navContainerRef.current.style.position = '';
        navContainerRef.current.style.left = '';
        navContainerRef.current.style.top = '';
        navContainerRef.current.style.width = '';
        navContainerRef.current.style.transform = '';
      }
    };
    checkViewport();
    window.addEventListener('resize', checkViewport, { passive: true });
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  // Determine active path highlighting
  const activeRouteLink = navLinks.find((link) => {
    if (link.path === '/') return location.pathname === '/';
    if (link.path === '/thought-leadership') {
      return (
        location.pathname.startsWith('/thought-leadership') ||
        location.pathname.startsWith('/insights')
      );
    }
    if (link.path === '/apprenticeship-and-clerkship') {
      return (
        location.pathname.startsWith('/apprenticeship-and-clerkship') ||
        location.pathname.startsWith('/readership')
      );
    }
    return location.pathname.startsWith(link.path);
  });
  const currentHighlightPath = hoveredPath || (activeRouteLink ? activeRouteLink.path : '/');

  // Ref-backed highlight & route tracking to permanently avoid RAF stale closures
  const currentHighlightPathRef = useRef<string>(currentHighlightPath);
  currentHighlightPathRef.current = currentHighlightPath;

  const activeRouteRef = useRef<string>(activeRouteLink ? activeRouteLink.path : '/');
  activeRouteRef.current = activeRouteLink ? activeRouteLink.path : '/';

  const syncTargetCapsuleRef = useRef<() => void>(() => {});

  // Sync target water droplet geometry whenever hovered/active link changes
  const syncTargetCapsule = () => {
    const wp = waterPhysicsRef.current;
    const targetPath = currentHighlightPathRef.current;
    const activeEl =
      (targetPath && linksRef.current[targetPath]) ||
      (activeRouteRef.current && linksRef.current[activeRouteRef.current]) ||
      linksRef.current['/'];

    if (!activeEl || !navRef.current) {
      wp.targetOpacity = 0;
      setDropletRect({ x: 0, y: 0, width: 0, height: 0 });
      return;
    }

    const left = activeEl.offsetLeft;
    const width = activeEl.offsetWidth;
    const top = activeEl.offsetTop;
    const height = activeEl.offsetHeight;

    wp.targetLeft = left;
    wp.targetRight = left + width;
    wp.targetTop = top;
    wp.targetHeight = height;
    wp.targetOpacity = 1;

    if (!wp.initialized && width > 0) {
      wp.left = left;
      wp.right = left + width;
      wp.top = top;
      wp.height = height;
      wp.satX = left + width * 0.5;
      wp.opacity = 1;
      wp.initialized = true;
    }

    const navOffset = navRef.current.offsetLeft || 0;
    setDropletRect({
      x: navOffset + left,
      y: top,
      width,
      height,
    });
  };

  syncTargetCapsuleRef.current = syncTargetCapsule;

  // Re-sync on route change, dock state toggle, and window resize
  useEffect(() => {
    setHoveredPath(null);
    currentHighlightPathRef.current = activeRouteLink ? activeRouteLink.path : '/';
    syncTargetCapsule();

    // Re-verify after layout reflow
    const raf1 = requestAnimationFrame(() => {
      syncTargetCapsule();
      const raf2 = requestAnimationFrame(syncTargetCapsule);
      return () => cancelAnimationFrame(raf2);
    });

    window.addEventListener('resize', syncTargetCapsule);
    return () => {
      cancelAnimationFrame(raf1);
      window.removeEventListener('resize', syncTargetCapsule);
    };
  }, [location.pathname, isDockedInHero]);

    // Measure the Expanded Main Navbar geometry (State 3: full centered Main Navbar)
    const getExpandedGeometry = () => {
      const vw = window.innerWidth;
      const maxW = Math.min(vw * 0.96, 1340);
      const width = vw >= 1280 ? maxW : Math.min(vw - 32, 1180);
      const left = Math.round((vw - width) * 0.5);
      const top = vw >= 640 ? 14 : 10;
      return { left, top, width };
    };

        // Measure the Hero Dock Slot inside the 65% right-hand Lady Justice container (State 1)
        const measureHeroDockSlot = () => {
          const slot = document.getElementById('hero-navbar-dock-slot');
          if (slot) {
            const rect = slot.getBoundingClientRect();
            if (rect.width > 200) {
              return {
                left: Math.round(rect.left),
                top: 24,
                width: Math.round(rect.width),
              };
            }
          }
          const vw = window.innerWidth;
          const containerW = Math.min(vw - 48, 1440);
          const containerLeft = (vw - containerW) * 0.5;
          const rightColW = Math.round(containerW * 0.65);
          const rightColLeft = Math.round(containerLeft + containerW - rightColW);
          return {
            left: rightColLeft + 24,
            top: 24,
            width: Math.max(320, rightColW - 48),
          };
        };

            // Measure the Hero Top-Left Brand Logo Anchor (#hero-logo-anchor in Home.tsx)
            const measureHeroLogoAnchor = () => {
              const anchor = document.getElementById('hero-logo-anchor');
              if (anchor) {
                const rect = anchor.getBoundingClientRect();
                if (rect.width > 20) {
                  return {
                    x: Math.round(rect.left),
                    y: Math.max(14, Math.round(rect.top + (rect.height - 32) * 0.5)),
                  };
                }
              }
  const vw = window.innerWidth;
  const containerW = Math.min(vw - 48, 1440);
  const containerLeft = Math.round((vw - containerW) * 0.5);
  return {
    x: containerLeft,
    y: 28,
  };
};

    // Update Coupled Spring Targets & Instant Contrast State on Scroll / Route / Resize
    useLayoutEffect(() => {
      const updateTargetsAndContrast = () => {
        const scrollY = window.scrollY;
        const onDesktopHome = isHomePage && !isMobile;
        const legalPointHero = document.getElementById('legal-point-hero');
        const specialtiesDarkStage = document.getElementById('specialties-3d-carousel-stage');
        const timeLoopZone = document.getElementById('time-loop-portal-zone');
        const expandedHero = document.getElementById('specialties-expanded-hero');

        // 1. Instant Dynamic Contrast Detection:
        // - In Hero Docked state (scrollY <= 8 on '/'), navbar is in dark hero-dock mode (white text).
        // - The exact millisecond scrollY > 8 (morph start), navbar switches immediately to high-contrast light mode
        //   unless positioned directly over a dark contrast block (#services-section, #cta-banner-section, or 3D carousel).
        const shouldDock = onDesktopHome && scrollY <= 8;

        if (shouldDock !== isDockedRef.current) {
          const wasDocked = isDockedRef.current;
          isDockedRef.current = shouldDock;
          setIsDockedInHero(shouldDock);
          setMorphTrigger((c) => c + 1);
          morphBurstEnergyRef.current = 1.65;

            // Apply downward liquid gravity impulse at the exact instant of detachment
            if (wasDocked && !shouldDock) {
              navSpringRef.current.vTop += 260;
            }
          }

              if (legalPointHero) {
                if (shouldDock) {
                  setIsOverLight(false); // Hero Docked state uses high-contrast white text over smoked liquid glass
                } else {
                  const servicesSec = document.getElementById('services-section');
                  const ctaSec = document.getElementById('cta-banner-section');
                  const sRect = servicesSec?.getBoundingClientRect();
                  const cRect = ctaSec?.getBoundingClientRect();
                  const overDarkBlock =
                    Boolean(sRect && sRect.top <= 64 && sRect.bottom >= 64) ||
                    Boolean(cRect && cRect.top <= 64 && cRect.bottom >= 64);
                  // Instant switch to high-contrast dark text the millisecond the navbar leaves the Hero state
                  setIsOverLight(!overDarkBlock);
                }
              } else if (specialtiesDarkStage || timeLoopZone || expandedHero) {
                const stRect = specialtiesDarkStage?.getBoundingClientRect();
                const tlRect = timeLoopZone?.getBoundingClientRect();
                const ehRect = expandedHero?.getBoundingClientRect();
                const overDarkCarousel = Boolean(stRect && stRect.top <= 64 && stRect.bottom >= 64);
                const overTimeLoop = Boolean(tlRect && tlRect.top <= 90 && tlRect.bottom >= 64);
                const overExpandedHero = Boolean(ehRect && ehRect.top <= 64 && ehRect.bottom >= 90);
                setIsOverLight(!(overDarkCarousel || overTimeLoop || overExpandedHero));
              } else {
                setIsOverLight(scrollY > 80);
              }

                // 2. Update Coupled Multi-Axis Spring Targets for Navbar & Persistent Brand Logo
                const np = navSpringRef.current;
                const exp = getExpandedGeometry();

                if (shouldDock) {
                  const dock = measureHeroDockSlot();
                  const heroLogo = measureHeroLogoAnchor();
                  np.targetLeft = dock.left;
                  np.targetTop = dock.top;
                  np.targetWidth = dock.width;
                  np.targetLogoSlotW = 0;

                  np.targetLogoX = heroLogo.x;
                  np.targetLogoY = heroLogo.y;
                  np.targetLogoScale = 1.06;
                  np.wasEngulfed = false;
                } else {
                  np.targetLeft = exp.left;
                  np.targetTop = exp.top;
                  np.targetWidth = exp.width;
                  np.targetLogoSlotW = 152;

                  // Target position for the persistent logo is inside the left slot of the expanded navbar
                  np.targetLogoX = exp.left + 22;
                  np.targetLogoY = exp.top + 12;
                  np.targetLogoScale = 1.0;
                }

                  if (!np.initialized) {
                    np.left = np.targetLeft;
                    np.top = np.targetTop;
                    np.width = np.targetWidth;
                    np.logoSlotW = np.targetLogoSlotW;
                    np.logoX = np.targetLogoX;
                    np.logoY = np.targetLogoY;
                    np.logoScale = np.targetLogoScale;
                    np.wasEngulfed = !shouldDock;
                    np.initialized = true;
                  }
                };

                updateTargetsAndContrast();

                // Re-measure during the initial Hero 100% -> 65% entrance animation so the dock slot stays locked
                const syncTimers = [120, 350, 650, 950, 1250].map((ms) =>
                  window.setTimeout(updateTargetsAndContrast, ms)
                );

                window.addEventListener('scroll', updateTargetsAndContrast, { passive: true });
                window.addEventListener('resize', updateTargetsAndContrast, { passive: true });

                return () => {
                  syncTimers.forEach((t) => window.clearTimeout(t));
                  window.removeEventListener('scroll', updateTargetsAndContrast);
                  window.removeEventListener('resize', updateTargetsAndContrast);
                };
              }, [isHomePage, isMobile, location.pathname]);

    // Autonomous Specular Drift Loop
    useEffect(() => {
      let animId: number;
      const container = navContainerRef.current;
      if (!container) return;

      let currentX = 50;
      let currentY = 50;

      const driftLoop = () => {
        const time = performance.now() * 0.0012;
        const scrollFactor = (window.scrollY * 0.08) % 100;

        const targetX = 50 + Math.sin(time) * 35;
        const targetY = 50 + Math.cos(time * 1.4 + scrollFactor * 0.05) * 30;

        currentX += (targetX - currentX) * 0.04;
        currentY += (targetY - currentY) * 0.04;

        if (!isHovered && container) {
          container.style.setProperty('--mouse-x', `${currentX.toFixed(1)}%`);
          container.style.setProperty('--mouse-y', `${currentY.toFixed(1)}%`);
        }

        animId = requestAnimationFrame(driftLoop);
      };

      animId = requestAnimationFrame(driftLoop);
      return () => cancelAnimationFrame(animId);
    }, [isHovered]);

    // Close mobile menu on route change
    useEffect(() => {
      setMobileMenuOpen(false);
    }, [location.pathname]);

    // Track cursor on liquid glass surface with instantaneous velocity vector
    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      if (!navContainerRef.current) return;
      const rect = navContainerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const now = performance.now();
      const dt = Math.max(now - lastMouseRef.current.t, 8);
      const vx = ((x - lastMouseRef.current.x) / dt) * 16;
      const vy = ((y - lastMouseRef.current.y) / dt) * 16;

      lastMouseRef.current = { x, y, t: now };
      setMousePos({ x, y });
      setVelocity({ vx, vy });

      const wp = waterPhysicsRef.current;
      wp.targetCursorX = x;
      wp.targetCursorY = y;
      wp.cursorSpeed = Math.min(Math.hypot(vx, vy), 28);

      const xPercent = (x / rect.width) * 100;
      const yPercent = (y / rect.height) * 100;
      navContainerRef.current.style.setProperty('--mouse-x', `${xPercent.toFixed(1)}%`);
      navContainerRef.current.style.setProperty('--mouse-y', `${yPercent.toFixed(1)}%`);
    };

    // ============================================================================
    // UNIFIED 60FPS COUPLED MULTI-AXIS SPRING PHYSICS LOOP:
    // 1. Simultaneous Navbar Drop (top, scaleY) & Horizontal Pour (left, width)
    // 2. Persistent Brand Logo Physical Travel (x, y + parabolic arc, scale) & Coalescence Ripple
    // 3. Viscous Water Droplet Capsule & Dynamic SVG Optical Displacement
    // ============================================================================
    useEffect(() => {
      let rafId: number;
      let lastTime = performance.now();

      const stepWater = (now: number) => {
        const dt = Math.min((now - lastTime) / 1000, 0.032);
        lastTime = now;

        const np = navSpringRef.current;
        const wp = waterPhysicsRef.current;

        // ----------------------------------------------------------------------
        // A. COUPLED MULTI-AXIS NAVBAR POUR & PERSISTENT LOGO TRAVEL (Desktop)
        // ----------------------------------------------------------------------
        let pourSpeed = 0;
        if (!isMobile && navContainerRef.current && np.initialized) {
          // If docked in Hero at top, keep target locked to live Hero dock slot during Step 1 intro
          if (isDockedRef.current && window.scrollY <= 8) {
            const liveDock = measureHeroDockSlot();
            const liveHeroLogo = measureHeroLogoAnchor();
            np.targetLeft = liveDock.left;
            np.targetTop = liveDock.top;
            np.targetWidth = liveDock.width;
            np.targetLogoX = liveHeroLogo.x;
            np.targetLogoY = liveHeroLogo.y;
          }

          // Coupled spring constants matching our Main Navbar's exact viscosity
          const kNav = 190;
          const dNav = 18.5;

          const aNavLeft = (np.targetLeft - np.left) * kNav - np.vLeft * dNav;
          const aNavTop = (np.targetTop - np.top) * kNav - np.vTop * dNav;
          const aNavWidth = (np.targetWidth - np.width) * kNav - np.vWidth * dNav;
          const aSlotW = (np.targetLogoSlotW - np.logoSlotW) * kNav - np.vLogoSlotW * dNav;

          np.vLeft += aNavLeft * dt;
          np.vTop += aNavTop * dt;
          np.vWidth += aNavWidth * dt;
          np.vLogoSlotW += aSlotW * dt;

          np.left += np.vLeft * dt;
          np.top += np.vTop * dt;
          np.width += np.vWidth * dt;
          np.logoSlotW = Math.max(0, np.logoSlotW + np.vLogoSlotW * dt);

          pourSpeed = Math.abs(np.vLeft) + Math.abs(np.vWidth) + Math.abs(np.vTop) * 2;

          // Dynamic velocity-coupled liquid stretch (simultaneous with horizontal pour)
          const stretchY = 1.0 + Math.min(0.08, pourSpeed * 0.000032);
          const stretchX = 1.0 - Math.min(0.038, pourSpeed * 0.000015);

          const navEl = navContainerRef.current;
          navEl.style.position = 'fixed';
          navEl.style.left = `${np.left.toFixed(1)}px`;
          navEl.style.top = `${np.top.toFixed(1)}px`;
          navEl.style.width = `${np.width.toFixed(1)}px`;
          navEl.style.transform = `translate3d(0, 0, 0) scaleX(${stretchX.toFixed(4)}) scaleY(${stretchY.toFixed(4)})`;

          if (logoSlotRef.current) {
            logoSlotRef.current.style.width = `${np.logoSlotW.toFixed(1)}px`;
          }

          // Persistent Brand Logo coupled spring trajectory (x, y, scale + fluid arc)
          const kLogo = 195;
          const dLogo = 19.0;
          const aLogoX = (np.targetLogoX - np.logoX) * kLogo - np.vLogoX * dLogo;
          const aLogoY = (np.targetLogoY - np.logoY) * kLogo - np.vLogoY * dLogo;
          const aLogoS = (np.targetLogoScale - np.logoScale) * kLogo - np.vLogoScale * dLogo;

          np.vLogoX += aLogoX * dt;
          np.vLogoY += aLogoY * dt;
          np.vLogoScale += aLogoS * dt;

          np.logoX += np.vLogoX * dt;
          np.logoY += np.vLogoY * dt;
          np.logoScale += np.vLogoScale * dt;

          // Compute normalized morph progress (0 = Docked in Hero, 1 = Docked in Main Navbar)
          const morphProg = Math.max(0, Math.min(1, np.logoSlotW / 152));
          // Parabolic fluid curve arc during transit between Hero and Navbar
          const curveArcY = Math.sin(morphProg * Math.PI) * 11;
          const curveScaleBoost = Math.sin(morphProg * Math.PI) * 0.045;

          if (floatingLogoRef.current) {
            const finalLogoY = np.logoY + curveArcY;
            const finalLogoScale = np.logoScale + curveScaleBoost;
            floatingLogoRef.current.style.transform = `translate3d(${np.logoX.toFixed(1)}px, ${finalLogoY.toFixed(1)}px, 0) scale(${finalLogoScale.toFixed(3)})`;
          }

          // Droplet Coalescence Detection:
          // The exact moment the expanding left edge of the liquid glass bar engulfs the traveling logo
          const isNowEngulfed = !isDockedRef.current && np.left <= np.logoX + 140;
          if (isNowEngulfed && !np.wasEngulfed) {
            np.wasEngulfed = true;
            np.coalescencePulse = 1.0;
            morphBurstEnergyRef.current = Math.max(morphBurstEnergyRef.current, 1.75);
            setMorphTrigger((c) => c + 1);
          }

          if (np.coalescencePulse > 0.005) {
            np.coalescencePulse *= 0.91;
            if (coalescenceRippleRef.current) {
              const p = 1.0 - np.coalescencePulse;
              const rScale = 0.4 + p * 2.1;
              const rOpacity = np.coalescencePulse * 0.95;
              coalescenceRippleRef.current.style.transform = `scale(${rScale.toFixed(3)})`;
              coalescenceRippleRef.current.style.opacity = rOpacity.toFixed(3);
            }
          } else if (coalescenceRippleRef.current) {
            coalescenceRippleRef.current.style.opacity = '0';
          }

          if (pourSpeed > 8) {
            syncTargetCapsuleRef.current();
          }
        }

        // ----------------------------------------------------------------------
        // B. VISCOUS WATER DROPLET CAPSULE & SATELLITE BEAD PHYSICS
        // ----------------------------------------------------------------------
        const movingRight = wp.targetRight > wp.right + 0.5;
        const movingLeft = wp.targetLeft < wp.left - 0.5;

        const kLead = 215;
        const kTrail = 112;
        const damping = 16.5;

        const kL = movingLeft ? kLead : movingRight ? kTrail : 170;
        const kR = movingRight ? kLead : movingLeft ? kTrail : 170;

        const aLeft = (wp.targetLeft - wp.left) * kL - wp.vLeft * damping;
        const aRight = (wp.targetRight - wp.right) * kR - wp.vRight * damping;

        wp.vLeft += aLeft * dt;
        wp.vRight += aRight * dt;
        wp.left += wp.vLeft * dt;
        wp.right += wp.vRight * dt;

        wp.top += (wp.targetTop - wp.top) * 0.25;
        wp.height += (wp.targetHeight - wp.height) * 0.25;
        wp.opacity += (wp.targetOpacity - wp.opacity) * 0.2;

        const width = Math.max(24, wp.right - wp.left);
        const baseWidth = Math.max(24, wp.targetRight - wp.targetLeft);
        const stretchRatio = Math.max(0, (width - baseWidth) / baseWidth);
        const meanVel = (wp.vLeft + wp.vRight) * 0.5;

        const impactWobble = Math.sin(now * 0.022) * Math.min(Math.abs(meanVel) * 0.00035, 0.06);
        const scaleY = Math.max(0.76, Math.min(1.12, 1.0 - stretchRatio * 0.24 + impactWobble));
        const skewX = Math.max(-8, Math.min(8, meanVel * -0.0065));

        if (capsuleRef.current) {
          capsuleRef.current.style.transform = `translate3d(${wp.left.toFixed(2)}px, ${wp.top.toFixed(2)}px, 0) scaleY(${scaleY.toFixed(3)}) skewX(${skewX.toFixed(2)}deg)`;
          capsuleRef.current.style.width = `${width.toFixed(2)}px`;
          capsuleRef.current.style.height = `${wp.height.toFixed(2)}px`;
          capsuleRef.current.style.opacity = wp.opacity.toFixed(3);
        }

        // Trailing satellite water droplet (coalesces into main pill)
        const targetCenter = (wp.targetLeft + wp.targetRight) * 0.5;
        const aSat = (targetCenter - wp.satX) * 95 - wp.vSatX * 11.5;
        wp.vSatX += aSat * dt;
        wp.satX += wp.vSatX * dt;

        if (satelliteRef.current) {
          const satWidth = Math.min(48, Math.max(20, baseWidth * 0.42 + Math.abs(wp.vSatX) * 0.035));
          const satHeight = wp.height * 0.78;
          const satLeft = wp.satX - satWidth * 0.5;
          const satTop = wp.top + (wp.height - satHeight) * 0.5;
          const satOpacity = wp.opacity * Math.min(0.85, 0.2 + Math.abs(wp.vSatX) * 0.0025);
          satelliteRef.current.style.transform = `translate3d(${satLeft.toFixed(2)}px, ${satTop.toFixed(2)}px, 0)`;
          satelliteRef.current.style.width = `${satWidth.toFixed(2)}px`;
          satelliteRef.current.style.height = `${satHeight.toFixed(2)}px`;
          satelliteRef.current.style.opacity = satOpacity.toFixed(3);
        }

        // Cursor water meniscus lens inside navbar
        wp.cursorX += (wp.targetCursorX - wp.cursorX) * 0.22;
        wp.cursorY += (wp.targetCursorY - wp.cursorY) * 0.22;
        wp.cursorSpeed *= 0.9;
        morphBurstEnergyRef.current *= 0.91;

        if (cursorLensRef.current) {
          const lensScale = 1 + Math.min(wp.cursorSpeed * 0.025, 0.45);
          cursorLensRef.current.style.transform = `translate3d(${(wp.cursorX - 44).toFixed(1)}px, ${(wp.cursorY - 22).toFixed(1)}px, 0) scale(${lensScale.toFixed(3)})`;
        }

        // Modulate SVG optical water displacement based on simultaneous pour velocity, droplet velocity, & coalescence pulse
        if (displacementRef.current && turbulenceRef.current && !isMobile) {
          const fluidEnergy = Math.min(
          1.9,
            Math.abs(meanVel) * 0.0015 +
            wp.cursorSpeed * 0.035 +
            pourSpeed * 0.00055 +
            morphBurstEnergyRef.current
          );
          const dispScale = 16 + fluidEnergy * 18;
          displacementRef.current.setAttribute('scale', dispScale.toFixed(1));
          const freqX = 0.014 + Math.sin(now * 0.0018) * 0.003 + fluidEnergy * 0.007;
          const freqY = 0.022 + Math.cos(now * 0.0015) * 0.004 + fluidEnergy * 0.009;
          turbulenceRef.current.setAttribute('baseFrequency', `${freqX.toFixed(4)} ${freqY.toFixed(4)}`);
        }

        rafId = requestAnimationFrame(stepWater);
      };

      rafId = requestAnimationFrame(stepWater);
      return () => cancelAnimationFrame(rafId);
    }, [isMobile]);

    // Instant Dynamic Contrast State:
    // - When Docked in Hero (isDockedInHero = true): navbar uses dark smoked glass (.apple-liquid-glass-hero-dock) with white text,
    //   while the persistent Hero Logo on the white left sidebar uses dark ink!
    // - The exact millisecond the navbar detaches (isDockedInHero = false): both navbar and logo adapt immediately to isOverLight!
    const effectiveLightMode = !isDockedInHero && isOverLight;
    const logoUsesDarkInk = isDockedInHero ? true : effectiveLightMode;

    return (
      <>
        {/* 
        =======================================================================
        OPTICAL WATER REFRACTION ENGINE (INLINE SVG DISPLACEMENT + METABALL FILTER)
        =======================================================================
      */}
        <svg
          width="0"
          height="0"
          className="absolute pointer-events-none opacity-0 overflow-hidden"
          aria-hidden="true"
        >
          <defs>
            <filter
              id="apple-liquid-glass"
              x="-20%"
              y="-20%"
              width="140%"
              height="140%"
              colorInterpolationFilters="sRGB"
            >
              <feTurbulence
                ref={turbulenceRef}
                type="fractalNoise"
                baseFrequency="0.015 0.022"
                numOctaves={isMobile ? 1 : 2}
                seed="11"
                result="noise"
              />
              <feDisplacementMap
                ref={displacementRef}
                in="SourceGraphic"
                in2="noise"
                scale={isMobile ? '8' : '18'}
                xChannelSelector="R"
                yChannelSelector="G"
                result="displaced"
              />
              <feGaussianBlur in="displaced" stdDeviation="0.6" result="blurred" />
              <feColorMatrix
                type="matrix"
                values="
                1.18 0 0 0 0.02
                0 1.18 0 0 0.02
                0 0 1.18 0 0.02
                0 0 0 1 0"
                result="saturated"
              />
              <feBlend in="SourceGraphic" in2="saturated" mode="overlay" />
            </filter>
          </defs>
        </svg>

        {/* 
        =======================================================================
        SINGLE PERSISTENT SHARED-ELEMENT BRAND LOGO (Desktop)
        - At scrollY = 0 on '/', physically sits at #hero-logo-anchor (top-left of Hero sidebar)
        - On scroll, travels along a coupled spring fluid curve into #navbar-logo-slot
          and triggers the Droplet Coalescence Ripple upon merging with the Liquid Glass bar
        =======================================================================
      */}
        {!isMobile && (
          <Link
            id="unified-brand-logo"
            ref={floatingLogoRef}
            to="/"
            onClick={() => {
              setMobileMenuOpen(false);
              setHoveredPath(null);
              currentHighlightPathRef.current = '/';
              syncTargetCapsuleRef.current();
            }}
            aria-label="Kirunda & Co. Advocates"
            data-logo-contrast={logoUsesDarkInk ? 'dark-ink' : 'light-ink'}
            className="fixed top-0 left-0 z-[60] pointer-events-auto hidden lg:inline-flex items-center group whitespace-nowrap select-none will-change-transform origin-left"
          >
            <img
              src={
                logoUsesDarkInk
                  ? '/images/kirunda-advocates-logo-dark.png'
                  : '/images/kirunda-advocates-logo-white.png'
              }
              alt="Kirunda & Co. Advocates"
              className="h-8 lg:h-8.5 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </Link>
        )}

        <header className="fixed top-2.5 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none flex justify-center">
          <div
            id="unified-liquid-navbar"
            data-navbar-morph-state={
              isHomePage && !isMobile
                ? isDockedInHero
                  ? 'docked-hero'
                  : 'expanded-main'
                : 'standard'
            }
            data-navbar-contrast={effectiveLightMode ? 'light-surface-dark-text' : 'dark-surface-light-text'}
            ref={navContainerRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
              setIsHovered(false);
              setHoveredPath(null);
            }}
            className={`pointer-events-auto w-full lg:w-auto max-w-[96vw] xl:max-w-[1340px] overflow-hidden apple-liquid-glass will-change-transform ${mobileMenuOpen ? 'menu-expanded max-h-[85vh]' : 'max-h-[64px]'
              } ${effectiveLightMode
                ? 'apple-liquid-glass-light'
              : isDockedInHero
          ? 'apple-liquid-glass-dark apple-liquid-glass-hero-dock'
          : 'apple-liquid-glass-dark navbar-expanded-over-split'
          } flex flex-col justify-start`}
        >
          {/* Real-Time WebGL Water Wave & Optical Crown-Glass Refraction Layer */}
          <AppleLiquidGlass
            mousePos={mousePos}
            velocity={velocity}
            dropletRect={dropletRect}
            isHovered={isHovered}
            isOverLight={effectiveLightMode}
            morphTrigger={morphTrigger}
          />

          {/* Droplet Coalescence Surface-Tension Ripple Ring (Fires when Logo Merges into Left Slot) */}
          <div
            id="logo-coalescence-ripple"
            ref={coalescenceRippleRef}
            className="apple-coalescence-ripple"
          />

          {/* Interactive Cursor Water Meniscus Lens */}
          <div
            ref={cursorLensRef}
            className={`apple-water-meniscus ${isHovered ? 'is-active' : ''} ${effectiveLightMode ? 'light-mode' : ''
              }`}
          />

          {/* Primary Navbar Bar Row */}
          <div
            className={`w-full py-2 sm:py-2.5 ${isDockedInHero
                ? 'px-3 lg:px-3.5 gap-1.5 lg:gap-2'
                : 'px-3.5 sm:px-5 lg:px-6 gap-2 sm:gap-4 lg:gap-5'
              } flex items-center justify-between shrink-0 relative z-10`}
          >
            {/* Left Slot for Persistent Brand Logo on Desktop + Mobile Logo */}
            <div
              id="navbar-logo-slot"
              ref={logoSlotRef}
              className="overflow-hidden flex items-center shrink-0"
              style={!isMobile ? { width: isDockedInHero ? 0 : 152, height: 32 } : undefined}
            >
              {/* Mobile-only inline logo (Desktop uses the single persistent #unified-brand-logo) */}
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex lg:hidden items-center group whitespace-nowrap shrink-0 py-0.5 pr-2"
                aria-label="Kirunda & Co. Advocates"
              >
                <img
                  src={
                    effectiveLightMode
                      ? '/images/kirunda-advocates-logo-dark.png'
                      : '/images/kirunda-advocates-logo-white.png'
                  }
                  alt="Kirunda & Co. Advocates"
                  className="h-7 sm:h-8 w-auto object-contain"
                />
              </Link>
            </div>

            {/* Desktop Navigation Links with Viscous Water Droplet Physics */}
            <nav
              ref={navRef}
              onMouseLeave={() => {
                setHoveredPath(null);
                currentHighlightPathRef.current = activeRouteRef.current;
                syncTargetCapsuleRef.current();
              }}
              className={`relative hidden lg:flex items-center ${isDockedInHero ? 'gap-0' : 'gap-0.5 xl:gap-1.5'
                } shrink-0`}
            >
              {/* Trailing Coalescing Satellite Water Bead */}
              <div
                ref={satelliteRef}
                className={`apple-water-satellite ${effectiveLightMode ? 'scrolled' : ''}`}
              />

              {/* Primary Viscous Water Droplet Capsule */}
              <div
                id="navbar-viscous-droplet"
                ref={capsuleRef}
                className={`apple-fluid-capsule ${effectiveLightMode ? 'scrolled' : ''}`}
              />

              {navLinks.map((link) => {
                const isActive = currentHighlightPath === link.path;
                return (
                  <Link
                    key={link.path}
                    ref={(el) => (linksRef.current[link.path] = el)}
                    to={link.path}
                    onClick={() => {
                      setHoveredPath(null);
                      currentHighlightPathRef.current = link.path;
                      syncTargetCapsuleRef.current();
                    }}
                    onMouseEnter={() => setHoveredPath(link.path)}
                    className={`apple-nav-item nav-liquid-link ${
                      isDockedInHero
                        ? '!px-1.5 xl:!px-2 !py-1.5 !text-[10.5px] xl:!text-[11.5px]'
                        : 'lg:!px-2.5 xl:!px-3.5 lg:!text-[12px] xl:!text-[13px]'
                    } ${isActive ? 'active' : ''} ${
                      effectiveLightMode ? 'apple-nav-item-scrolled' : ''
                    }`}
                  >
                    <span>{link.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Right Action: "BOOK A CALL ↗" Pill CTA with Micro-Interactions & Mobile Toggle */}
            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className={`apple-glass-cta lp-pill-btn ${
                  isDockedInHero
                    ? '!pl-3.5 !pr-1 !py-1 !text-[11px]'
                    : '!pl-4 !pr-1.5 !py-1 text-[11px] sm:text-xs'
                } flex items-center gap-2 group`}
              >
              <span className="lp-pill-text">BOOK A CALL</span>
              <span className="lp-pill-circle w-6 h-6 rounded-full bg-[#171717] text-[#C6B39A] group-hover:bg-[#171717] group-hover:text-white flex items-center justify-center">
                <ArrowUpRight size={13} className="lp-pill-arrow" />
              </span>
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden min-w-[38px] min-h-[38px] flex items-center justify-center rounded-full transition-all duration-300 ${effectiveLightMode
                  ? 'text-[#171717] hover:bg-black/10'
                  : 'text-white hover:bg-white/15'
                }`}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X size={18} className="rotate-90 transition-transform duration-300" />
              ) : (
                <Menu size={18} className="transition-transform duration-300" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Fluid Menu Expansion */}
        {mobileMenuOpen && (
            <div
              className={`relative z-10 w-full px-4 pt-2 pb-5 space-y-4 border-t lg:hidden overflow-y-auto max-h-[75vh] ${
                effectiveLightMode ? 'border-black/10' : 'border-white/10'
              }`}
            >
              <nav className="space-y-1 pt-1">
                {navLinks.map((link, idx) => {
                  const isActive =
                    link.path === '/'
                      ? location.pathname === '/'
                      : link.path === '/thought-leadership'
                      ? location.pathname.startsWith('/thought-leadership') ||
                        location.pathname.startsWith('/insights')
                      : location.pathname.startsWith(link.path);
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      style={{ animationDelay: `${idx * 25}ms` }}
                      className={`block px-4 py-3 text-sm font-medium rounded-2xl transition-all ${
                        isActive
                          ? effectiveLightMode
                            ? 'bg-black/8 text-[#171717] font-semibold'
                            : 'bg-white/15 text-white font-semibold'
                          : effectiveLightMode
                          ? 'text-[#333] hover:bg-black/5'
                          : 'text-white/85 hover:bg-white/10'
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </nav>

              <div
                className={`pt-3 border-t flex items-center justify-between gap-2 px-2 ${
                  effectiveLightMode ? 'border-black/10' : 'border-white/10'
                }`}
              >
                <div
                  className={`text-xs ${
                    effectiveLightMode ? 'text-[#555]' : 'text-white/75'
                  }`}
                >
                  Direct Chambers:{' '}
                  <a
                    href="tel:+256414255656"
                    className="text-[#9A8466] font-semibold ml-1"
                  >
                    +256 41 4255656
                  </a>
                </div>
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 rounded-full bg-[#C6B39A] text-[#171717] text-xs font-bold uppercase tracking-wider"
                >
                  Book a Call
                </Link>
              </div>
            </div>
        )}
      </div >
      </header >
    </>
  );
};
