import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, ChevronRight, ArrowUpRight } from './ProIcons';
import { FIRM_INFO } from '../data/firmData';

export const Header: React.FC = () => {
  const [isOverLight, setIsOverLight] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const [capsuleStyle, setCapsuleStyle] = useState({ left: 0, top: 0, width: 0, height: 0, opacity: 0 });
  const [isMobile, setIsMobile] = useState(false);

  const navContainerRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const linksRef = useRef<{ [key: string]: HTMLAnchorElement | null }>({});
  const location = useLocation();

  // Detect screen size for adaptive SVG filter scale and layout
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Update contrast against page hero vs scrolled body
  useEffect(() => {
    let observer: IntersectionObserver | null = null;

    const updateContrast = () => {
      const heroTrack = document.getElementById('museum-scrollytelling');
      if (heroTrack) {
        const rect = heroTrack.getBoundingClientRect();
        setIsOverLight(rect.bottom <= 64);
        return;
      }

      const firstSection = document.querySelector('main section, section');
      if (firstSection) {
        const rect = firstSection.getBoundingClientRect();
        setIsOverLight(rect.bottom <= 64);
      } else {
        setIsOverLight(window.scrollY > 80);
      }
    };

    const attachObserver = () => {
      const target = document.getElementById('museum-scrollytelling') || document.querySelector('main section, section');
      if (target && 'IntersectionObserver' in window) {
        if (observer) observer.disconnect();
        observer = new IntersectionObserver(() => {
          updateContrast();
        }, {
          rootMargin: '-64px 0px 0px 0px',
          threshold: [0, 0.05, 0.1, 0.5, 1.0]
        });
        observer.observe(target);
      }
    };

    window.addEventListener('scroll', updateContrast, { passive: true });
    window.addEventListener('resize', updateContrast);

    updateContrast();
    attachObserver();

    const timer = setTimeout(() => {
      updateContrast();
      attachObserver();
    }, 60);

    return () => {
      window.removeEventListener('scroll', updateContrast);
      window.removeEventListener('resize', updateContrast);
      clearTimeout(timer);
      if (observer) observer.disconnect();
    };
  }, [location.pathname]);

  // Autonomous Specular Drift on mobile or when cursor is idle
  useEffect(() => {
    let animId: number;
    const container = navContainerRef.current;
    if (!container) return;

    let targetX = 50;
    let targetY = 50;
    let currentX = 50;
    let currentY = 50;

    const driftLoop = () => {
      const time = performance.now() * 0.0012;
      const scrollFactor = (window.scrollY * 0.08) % 100;

      // Subtle sinusoidal drift across the curved lens
      targetX = 50 + Math.sin(time) * 35;
      targetY = 50 + Math.cos(time * 1.4 + scrollFactor * 0.05) * 30;

      // Smooth lerp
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

  // Track cursor on liquid glass surface
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!navContainerRef.current) return;
    const rect = navContainerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });

    const pctX = (x / rect.width) * 100;
    const pctY = (y / rect.height) * 100;
    navContainerRef.current.style.setProperty('--mouse-x', `${pctX.toFixed(1)}%`);
    navContainerRef.current.style.setProperty('--mouse-y', `${pctY.toFixed(1)}%`);
  };

  // 8 Core Navigation Sections
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about-us' },
    { name: 'Advocates', path: '/barristers' },
    { name: 'Practice Areas', path: '/specialties' },
    { name: 'International', path: '/international' },
    { name: 'Administration', path: '/clerk' },
    { name: 'Careers', path: '/readership' },
    { name: 'Insights', path: '/insights' },
  ];

  const activePath = navLinks.find(
    (l) => location.pathname === l.path || (l.path !== '/' && location.pathname.startsWith(l.path))
  )?.path || (location.pathname === '/' ? '/' : '');

  const currentHighlightPath = hoveredPath || activePath;

  // Smoothly reposition the sliding liquid glass capsule behind active/hovered link
  const updateCapsulePosition = () => {
    const targetLink = linksRef.current[currentHighlightPath];
    if (targetLink && navRef.current) {
      const navRect = navRef.current.getBoundingClientRect();
      const itemRect = targetLink.getBoundingClientRect();
      setCapsuleStyle({
        left: itemRect.left - navRect.left,
        top: itemRect.top - navRect.top,
        width: itemRect.width,
        height: itemRect.height,
        opacity: 1,
      });
    } else {
      setCapsuleStyle((prev) => ({ ...prev, opacity: 0 }));
    }
  };

  useEffect(() => {
    const timer = setTimeout(updateCapsulePosition, 50);
    window.addEventListener('resize', updateCapsulePosition);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateCapsulePosition);
    };
  }, [currentHighlightPath, location.pathname]);

  return (
    <>
      {/* 
        =======================================================================
        OPTICAL REFRACTION ENGINE (INLINE SVG DISPLACEMENT FILTER)
        - Apple Liquid Glass iOS 26 / visionOS specification
        - feTurbulence + feDisplacementMap + feGaussianBlur + feColorMatrix
        - Dynamic scale: 18 on desktop, 8 on mobile GPU guardrails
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
              type="fractalNoise"
              baseFrequency="0.015 0.015"
              numOctaves="2"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={isMobile ? '8' : '18'}
              xChannelSelector="R"
              yChannelSelector="G"
              result="displaced"
            />
            <feGaussianBlur in="displaced" stdDeviation="0.8" result="blurred" />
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

      <header className="fixed top-2.5 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none flex justify-center">
        {/*
          AUTHENTIC APPLE LIQUID GLASS FLOATING CAPSULE
          - On mobile (< 1024px), expands smoothly with spring physics (border-radius: 28px)
          - Contains WebGL refraction + CSS Volumetric Bevels + Specular Glint
        */}
        <div
          ref={navContainerRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={`pointer-events-auto w-full sm:w-fit max-w-[96vw] lg:max-w-7xl xl:max-w-[1320px] mx-auto transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden apple-liquid-glass ${
            mobileMenuOpen ? 'menu-expanded max-h-[85vh]' : 'max-h-[64px]'
          } ${
            isOverLight ? 'apple-liquid-glass-light' : 'apple-liquid-glass-dark'
          } flex flex-col justify-start`}
        >
          {/* Primary Navbar Bar Row */}
          <div className="w-full py-2 sm:py-2.5 px-4 sm:px-6 lg:px-7 flex items-center justify-between gap-3 sm:gap-6 lg:gap-8 xl:gap-10 shrink-0 relative z-10">
            {/* Chambers Official Brand Logo Lockup */}
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center group whitespace-nowrap shrink-0 py-0.5"
              aria-label="Kirunda & Co. Advocates"
            >
              <img
                src={isOverLight ? "/images/kirunda-advocates-logo-dark.png" : "/images/kirunda-advocates-logo-white.png"}
                alt="Kirunda & Co. Advocates"
                className="h-7 sm:h-8 lg:h-8.5 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </Link>

            {/* Desktop Navigation Links with Fluid Liquid Glass Capsule */}
            <nav
              ref={navRef}
              onMouseLeave={() => setHoveredPath(null)}
              className="relative hidden lg:flex items-center gap-1.5 xl:gap-2.5 shrink-0"
            >
              {/* Dynamic Apple Sliding Liquid Glass Capsule */}
              <div
                className={`apple-fluid-capsule ${isOverLight ? 'scrolled' : ''}`}
                style={{
                  transform: `translate3d(${capsuleStyle.left}px, ${capsuleStyle.top}px, 0)`,
                  width: `${capsuleStyle.width}px`,
                  height: `${capsuleStyle.height}px`,
                  opacity: capsuleStyle.opacity,
                }}
              />

              {navLinks.map((link) => {
                const isActive = currentHighlightPath === link.path;
                return (
                  <Link
                    key={link.path}
                    ref={(el) => (linksRef.current[link.path] = el)}
                    to={link.path}
                    onMouseEnter={() => setHoveredPath(link.path)}
                    className={`apple-nav-item ${isActive ? 'active' : ''} ${
                      isOverLight ? 'apple-nav-item-scrolled' : ''
                    }`}
                  >
                    <span>{link.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Right Action: Champagne Contact Pill & Mobile Toggle */}
            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="apple-glass-cta py-1 px-3 sm:px-4 text-[11px] sm:text-xs"
              >
                <span>Contact</span>
              </Link>

              {/* Tactile 2-Line Glass Menu Toggle Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`lg:hidden p-1.5 rounded-full transition-all duration-300 ${
                  isOverLight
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

          {/* 
            ===================================================================
            FLUID LIQUID GLASS EXPANSION (NO DETACHED DRAWERS)
            Reveals directly inside the physical curved refractive liquid container!
            ===================================================================
          */}
          {mobileMenuOpen && (
            <div className="relative z-10 w-full px-4 pt-2 pb-5 space-y-4 border-t border-white/10 lg:hidden overflow-y-auto max-h-[75vh]">
              {/* Navigation Links inside Liquid Glass */}
              <nav className="space-y-1 pt-1">
                {navLinks.map((link, idx) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      style={{ animationDelay: `${idx * 40}ms` }}
                      className={`flex items-center justify-between py-2 px-3 rounded-xl text-xs sm:text-sm transition-all duration-200 ${
                        isActive
                          ? 'bg-white/20 text-white font-bold shadow-sm'
                          : isOverLight
                          ? 'text-[#272727] hover:bg-black/5 font-medium'
                          : 'text-white/85 hover:bg-white/10 font-medium'
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronRight
                        size={14}
                        className={isActive ? 'text-[#C6B39A]' : 'opacity-40'}
                      />
                    </Link>
                  );
                })}
              </nav>

              {/* Direct Practice Administration Contact */}
              <div className="pt-3 border-t border-white/10 space-y-2 text-[11px] text-white/70">
                <div className="flex items-center gap-2">
                  <Phone size={13} className="text-[#C6B39A]" />
                  <a
                    href={`tel:${FIRM_INFO.phone}`}
                    className="font-medium hover:text-white transition-colors"
                  >
                    {FIRM_INFO.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={13} className="text-[#C6B39A]" />
                  <a
                    href={`mailto:${FIRM_INFO.email}`}
                    className="font-medium hover:text-white transition-colors"
                  >
                    {FIRM_INFO.email}
                  </a>
                </div>
                <div className="pt-2">
                  <Link
                    to="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-2.5 bg-[#C6B39A] text-[#171717] text-xs font-bold uppercase tracking-wider rounded-full flex items-center justify-center gap-2 shadow-lg hover:bg-white transition-colors"
                  >
                    <span>Submit Electronic Brief</span>
                    <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
};
