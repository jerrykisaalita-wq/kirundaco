import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { LadyJustice3DHero } from '../components/LadyJustice3DHero';
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  Shield,
  Award,
  Scale,
  Compass,
  Plus,
} from '../components/ProIcons';
import { FIRM_INFO, PRACTICE_AREAS, ADVOCATES } from '../data/firmData';
import {
  THOUGHT_LEADERSHIP_PUBLICATIONS,
  Publication,
} from '../data/thoughtLeadership';
import { PublicationCard } from '../components/PublicationCard';
import { PublicationModal } from '../components/PublicationModal';

gsap.registerPlugin(ScrollTrigger);

// ============================================================================
// CUBIC-BEZIER(0.22, 1, 0.36, 1) SOLVER FOR GSAP TIMELINES
// ============================================================================
function createCubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const sampleCurveX = (t: number) =>
    ((1 - 3 * x2 + 3 * x1) * t * t + (3 * x2 - 6 * x1) * t + 3 * x1) * t;
  const sampleCurveY = (t: number) =>
    ((1 - 3 * y2 + 3 * y1) * t * t + (3 * y2 - 6 * y1) * t + 3 * y1) * t;
  const sampleCurveDerivativeX = (t: number) =>
    (3 * (1 - 3 * x2 + 3 * x1) * t + 2 * (3 * x2 - 6 * x1)) * t + 3 * x1;

  return (x: number): number => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const xEst = sampleCurveX(t) - x;
      if (Math.abs(xEst) < 1e-6) break;
      const d = sampleCurveDerivativeX(t);
      if (Math.abs(d) < 1e-6) break;
      t -= xEst / d;
    }
    return sampleCurveY(Math.max(0, Math.min(1, t)));
  };
}

const easeLegalPoint = createCubicBezier(0.22, 1, 0.36, 1);

// ============================================================================
// DATA DEFINITIONS FOR "LEGAL POINT" HOMEPAGE SECTIONS
// ============================================================================

const HERO_SERVICES = [
  {
    name: 'Corporate & Business Law',
    slug: 'advisory-kirunda',
    tag: 'M&A • Governance',
  },
  {
    name: 'Dispute Resolution & Arbitration',
    slug: 'disputes-kirunda',
    tag: 'Litigation • ADR',
  },
  {
    name: 'Tax Law & Structuring',
    slug: 'tax-law-practice-kirunda',
    tag: 'URA • Cross-Border',
  },
  {
    name: 'Projects & Infrastructure',
    slug: 'projects-infrastructure',
    tag: 'PPPs • FIDIC',
  },
];

const HERO_MANIFESTO =
  'We guide corporations, sovereign institutions, and private clients through high-stakes legal complexities—combining courtroom authority with decisive commercial strategy across East Africa.';

const MISSION_STATEMENT =
  'To stand as East Africa’s most trusted legal compass—transforming complex statutory, tax, and dispute challenges into decisive commercial advantage through unwavering integrity, courtroom mastery, and relationship-driven counsel.';

const INTERACTIVE_SERVICES = [
  {
    num: '01',
    title: 'Corporate & Business Law',
    slug: 'advisory-kirunda',
    description:
      'End-to-end transactional and corporate governance counsel—structuring cross-border mergers, acquisitions, joint ventures, foreign direct investments, and complex commercial contracts.',
    image: '/images/practice/practice-corporate-advisory.jpg',
    tilt: -4,
    tags: ['Mergers & Acquisitions', 'Corporate Governance', 'FDI Structuring'],
  },
  {
    num: '02',
    title: 'Dispute Resolution & Arbitration',
    slug: 'disputes-kirunda',
    description:
      'Strategic representation before the High Court, Court of Appeal, Supreme Court, and East African Court of Justice, alongside international commercial arbitration and mediation.',
    image: '/images/practice/practice-dispute-resolution.jpg',
    tilt: 3,
    tags: ['Commercial Litigation', 'International Arbitration', 'Appellate Advocacy'],
  },
  {
    num: '03',
    title: 'Tax Law & Transfer Pricing',
    slug: 'tax-law-practice-kirunda',
    description:
      'Comprehensive corporate tax planning, transfer pricing documentation, URA audit defense, customs & indirect tax advisory, and Tax Appeals Tribunal litigation.',
    image: '/images/practice/practice-tax-law.jpg',
    tilt: -3.5,
    tags: ['Tax Planning', 'Transfer Pricing', 'Tax Appeals Tribunal'],
  },
  {
    num: '04',
    title: 'Projects, Infrastructure & Construction',
    slug: 'construction-kirunda',
    description:
      'Advising sponsors, lenders, and contractors across the entire infrastructure lifecycle—from Public-Private Partnerships (PPPs) and energy concessions to FIDIC claims management.',
    image: '/images/practice/practice-construction-law.jpg',
    tilt: 3,
    tags: ['FIDIC Contracts', 'PPP Concessions', 'Project Finance'],
  },
  {
    num: '05',
    title: 'Science, Technology & IP Agents',
    slug: 'science-tech-kirunda',
    description:
      'Protecting innovation and digital enterprise through Data Protection & Privacy Act compliance, fintech licensing, AI governance, and trademark/patent enforcement across ARIPO.',
    image: '/images/practice/practice-science-tech.jpg',
    tilt: -4,
    tags: ['Data Privacy (DPPA)', 'Fintech & AI Law', 'ARIPO Trademarks'],
  },
];

const ADVANTAGES = [
  {
    id: '01',
    title: 'Deep expertise',
    description:
      'Seasoned partners and specialist advocates with authoritative command of Ugandan statutes, EAC treaties, and international commercial law.',
    Icon: Scale,
  },
  {
    id: '02',
    title: 'Proven effectiveness',
    description:
      'A decisive track record in landmark appellate litigation, high-value arbitral awards, and complex multi-jurisdictional corporate closings.',
    Icon: Award,
  },
  {
    id: '03',
    title: 'Individual approach',
    description:
      'Dedicated partner-led teams crafting bespoke legal strategies tailored to your enterprise’s commercial trajectory and industry risk profile.',
    Icon: Compass,
  },
  {
    id: '04',
    title: 'Transparent prices',
    description:
      'Clear, predictable engagement structures, milestone-based transaction retainers, and upfront fee transparency with zero hidden costs.',
    Icon: Shield,
  },
];

type ClientStoryItem =
  | {
    id: string;
    type: 'media';
    clientName: string;
    clientTitle: string;
    category: string;
    image: string;
    link: string;
  }
  | {
    id: string;
    type: 'quote';
    clientName: string;
    clientTitle: string;
    monogram: string;
    quote: string;
    link: string;
  };

const CLIENT_STORIES: ClientStoryItem[] = [
  {
    id: 'media-1',
    type: 'media',
    clientName: 'EverCorp Regional Holdings',
    clientTitle: 'Cross-Border Financial Services Acquisition',
    category: 'Corporate & M&A',
    image: '/images/practice/practice-corporate-advisory.jpg',
    link: '/specialties#advisory-kirunda',
  },
  {
    id: 'quote-1',
    type: 'quote',
    clientName: 'Managing Director, East African Infrastructure Consortium',
    clientTitle: 'Energy & PPP Concession Mandate',
    monogram: 'EA',
    quote:
      '“Kirunda & Co. navigated a complex multi-jurisdictional concession and regulatory structure with extraordinary precision, speed, and commercial foresight.”',
    link: '/specialties#projects-infrastructure',
  },
  {
    id: 'media-2',
    type: 'media',
    clientName: 'Nile Basin Energy Corridor',
    clientTitle: 'Sovereign PPP & FIDIC EPC Structuring',
    category: 'Projects & Energy',
    image: '/images/practice/practice-construction-law.jpg',
    link: '/specialties#construction-kirunda',
  },
  {
    id: 'quote-2',
    type: 'quote',
    clientName: 'General Counsel, Continental FinTech Group',
    clientTitle: 'Tax Appeals & Regulatory Compliance',
    monogram: 'CF',
    quote:
      '“Their tax litigation and statutory defense team turned an intricate cross-border transfer pricing dispute into a landmark appellate victory for our group.”',
    link: '/specialties#tax-law-practice-kirunda',
  },
  {
    id: 'media-3',
    type: 'media',
    clientName: 'Kampala Meridian Developments',
    clientTitle: 'Commercial Real Estate & Joint Venture',
    category: 'Real Estate & Finance',
    image: '/images/editorial/chambers-east-africa-trade.jpg',
    link: '/specialties#advisory-kirunda',
  },
];

const FAQ_ITEMS = [
  {
    q: 'How do I initiate a legal consultation or instruct Chambers?',
    a: 'You can schedule a confidential consultation directly through our "BOOK A CALL" button, email our Practice Administration at info@kirundaadvocates.com, or call our Kampala Chambers. We conduct an immediate conflict check and assign the appropriate Partner and specialist team within 24 hours.',
  },
  {
    q: 'Do you represent international corporations and foreign investors in Uganda?',
    a: 'Yes. A substantial portion of our practice involves advising multinational corporations, development finance institutions (DFIs), foreign law firms, and cross-border investors on market entry, tax structuring, Public-Private Partnerships, and international commercial arbitration.',
  },
  {
    q: 'How are your legal fees and retainer agreements structured?',
    a: 'We prioritize complete fee transparency. Depending on the nature of the mandate, we offer milestone-based fixed fees for transactions, structured monthly corporate retainers, or statutory and agreed stage-based billing for complex litigation and arbitration.',
  },
  {
    q: 'Can your Advocates handle urgent injunctions and appellate tax disputes?',
    a: 'Absolutely. Our Dispute Resolution and Tax Law teams regularly appear before the Tax Appeals Tribunal, the Commercial Division of the High Court, the Court of Appeal, and the Supreme Court for urgent interim relief, judicial review, and high-value statutory appeals.',
  },
  {
    q: 'Which industries and sectors does Kirunda & Co. specialize in?',
    a: 'Our 9 specialist practice groups cover Corporate & M&A, Tax Law, Banking & Restructuring, Infrastructure & Construction, Energy & Mining, Science & Technology (FinTech/IP/Data Privacy), Employment, Non-Profit Law, and Commercial Dispute Resolution.',
  },
];

// ============================================================================
// MAIN HOMEPAGE COMPONENT
// ============================================================================
export const Home: React.FC = () => {
  // 1. Hero Section Refs for 3-Step Master GSAP Timeline + Scroll Parallax
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroRightCardRef = useRef<HTMLDivElement>(null);
  const heroSidebarRef = useRef<HTMLDivElement>(null);
  const heroTopOverlayRef = useRef<HTMLDivElement>(null);
  const heroBottomOverlayRef = useRef<HTMLDivElement>(null);
  const heroParallaxStageRef = useRef<HTMLDivElement>(null);
  const heroTimelineRef = useRef<gsap.core.Timeline | null>(null);

  // 2. Mission & Venn Metrics Refs
  const missionStatementRef = useRef<HTMLParagraphElement>(null);
  const vennSectionRef = useRef<HTMLDivElement>(null);
  const companiesCountRef = useRef<HTMLSpanElement>(null);
  const consultationsCountRef = useRef<HTMLSpanElement>(null);
  const yearsCountRef = useRef<HTMLSpanElement>(null);

  // 3. Interactive Services Accordion Refs & State (01 to 05)
  const [activeServiceIdx, setActiveServiceIdx] = useState<number>(0);
  const servicesListRef = useRef<HTMLDivElement>(null);
  const serviceRowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const serviceBodyRefs = useRef<(HTMLDivElement | null)[]>([]);
  const floatingPreviewRef = useRef<HTMLDivElement>(null);

  // 4. Our Advantages Ref
  const advantagesGridRef = useRef<HTMLDivElement>(null);

  // 6. Client Stories Carousel Refs & Drag State
  const storiesSectionRef = useRef<HTMLElement>(null);
  const storiesTrackRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragScrollLeftRef = useRef(0);

  // 7. Thought Leadership Modal & FAQ Accordion State
  const [activePublication, setActivePublication] = useState<Publication | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);

  // --------------------------------------------------------------------------
  // MASTER GSAP TIMELINES & SCROLLTRIGGERS (Sections 1, 2, 4, 6)
  // --------------------------------------------------------------------------
  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      // ======================================================================
      // SECTION 1: HERO 3-STEP SPLIT-SCREEN REVEAL SEQUENCE + PARALLAX
      // - Step 1 (0.0s - 0.8s): Lady Justice container width: 100%, scale: 1.05
      //   -> width: 65%, scale: 1.0 with cubic-bezier(0.22, 1, 0.36, 1)
      // - Step 2 (0.5s - 1.1s): Left sidebar (35% width) opacity: 0, x: -30
      //   -> opacity: 1, x: 0 + word-by-word & list stagger: 0.04
      // - Step 3 (0.8s - 1.3s): Top overlay slides down (y: -20 -> 0, opacity: 0 -> 1)
      //   & bottom overlay slides up (y: 30 -> 0, opacity: 0 -> 1)
      // ======================================================================
      const isDesktop = window.innerWidth >= 1024;

      if (!prefersReducedMotion) {
        if (heroRightCardRef.current) {
          gsap.set(heroRightCardRef.current, {
            width: '100%',
            scale: 1.05,
            transformOrigin: 'right center',
          });
        }
        if (heroSidebarRef.current) {
          gsap.set(heroSidebarRef.current, {
            opacity: 0,
            x: -30,
          });
        }
        gsap.set('.hero-intro-word', { opacity: 0, y: 14 });
        gsap.set('.hero-service-item', { opacity: 0, y: 18 });

        if (heroTopOverlayRef.current) {
          gsap.set(heroTopOverlayRef.current, { opacity: 0, y: -20 });
        }
        if (heroBottomOverlayRef.current) {
          gsap.set(heroBottomOverlayRef.current, { opacity: 0, y: 30 });
        }

        const heroTl = gsap.timeline({
          delay: 0.15,
          onComplete: () => {
            ScrollTrigger.refresh();
          },
        });

        // Step 1 (0.0s – 0.8s): Compress Lady Justice container 100% -> 65% & scale 1.05 -> 1
        heroTl.to(
          heroRightCardRef.current,
          {
            width: isDesktop ? '65%' : '100%',
            scale: 1,
            duration: 0.8,
            ease: easeLegalPoint,
          },
          0.0
        );

        // Step 2 (0.5s – 1.1s): Reveal Left Sidebar (opacity: 0, x: -30 -> opacity: 1, x: 0)
        // + word-by-word intro paragraph & practice-area list items (stagger: 0.04)
        heroTl.to(
          heroSidebarRef.current,
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            ease: easeLegalPoint,
          },
          0.5
        );

        heroTl.to(
          '.hero-intro-word',
          {
            opacity: 1,
            y: 0,
            duration: 0.38,
            stagger: { amount: 0.42 },
            ease: 'power3.out',
          },
          0.5
        );

        heroTl.to(
          '.hero-service-item',
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.04,
            ease: 'power3.out',
          },
          0.55
        );

        // Step 3 (0.8s – 1.3s): Top nav + "BOOK A CALL" down (y: -20 -> 0)
        // & Bottom headline + scroll arrow up (y: 30 -> 0)
        heroTl.to(
          heroTopOverlayRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: easeLegalPoint,
          },
          0.8
        );

        heroTl.to(
          heroBottomOverlayRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: easeLegalPoint,
          },
          0.8
        );

        heroTimelineRef.current = heroTl;
      }

      // Hero Scroll Parallax: shift Lady Justice statue vertically (yPercent: 12) on scroll
      if (heroParallaxStageRef.current && heroSectionRef.current) {
        gsap.to(heroParallaxStageRef.current, {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // ======================================================================
      // SECTION 2A: MISSION STATEMENT WORD-BY-WORD SCROLL SCRUB
      // - Initial state: opacity: 0.2
      // - ScrollTrigger (scrub: true, start: "top 75%", end: "bottom 45%")
      //   sequentially animates each word's opacity from 0.2 to 1.0
      // ======================================================================
      if (missionStatementRef.current) {
        const wordSpans = missionStatementRef.current.querySelectorAll('.mission-scrub-word');
        gsap.set(wordSpans, { opacity: 0.2 });

        gsap.to(wordSpans, {
          opacity: 1,
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: {
            trigger: missionStatementRef.current,
            start: 'top 75%',
            end: 'bottom 45%',
            scrub: true,
          },
        });
      }

      // ======================================================================
      // SECTION 2B: VENN CIRCLES SCALE (0.85 -> 1.0, stagger 0.15s)
      // + LIVE 2-SECOND GSAP COUNTERS (0 -> 132+, 22500+, 10+)
      // ======================================================================
      if (vennSectionRef.current) {
        const circles = vennSectionRef.current.querySelectorAll('.venn-circle');
        gsap.set(circles, { scale: 0.85, opacity: 0 });

        const counterProxy = { companies: 0, consultations: 0, years: 0 };

        ScrollTrigger.create({
          trigger: vennSectionRef.current,
          start: 'top 80%',
          once: true,
          onEnter: () => {
            gsap.to(circles, {
              scale: 1,
              opacity: 1,
              duration: 0.85,
              stagger: 0.15,
              ease: 'power3.out',
            });

            gsap.to(counterProxy, {
              companies: 132,
              consultations: 22500,
              years: 10,
              duration: 2.0,
              ease: 'power2.out',
              onUpdate: () => {
                if (companiesCountRef.current) {
                  companiesCountRef.current.textContent = `${Math.round(counterProxy.companies)}`;
                }
                if (consultationsCountRef.current) {
                  consultationsCountRef.current.textContent = `${Math.round(
                    counterProxy.consultations
                  ).toLocaleString()}`;
                }
                if (yearsCountRef.current) {
                  yearsCountRef.current.textContent = `${Math.round(counterProxy.years)}`;
                }
              },
            });
          },
        });
      }

      // ======================================================================
      // SECTION 4: OUR ADVANTAGES STAGGERED ENTRANCE
      // ======================================================================
      if (advantagesGridRef.current) {
        const cards = advantagesGridRef.current.querySelectorAll('.lp-advantage-card');
        gsap.fromTo(
          cards,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: advantagesGridRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      // ======================================================================
      // SECTION 6: CLIENT STORIES STAGGERED ENTRANCE (x: 60, opacity: 0 -> x: 0, opacity: 1, stagger: 0.12)
      // ======================================================================
      if (storiesSectionRef.current) {
        const storyCards = storiesSectionRef.current.querySelectorAll('.client-story-card');
        gsap.fromTo(
          storyCards,
          { x: 60, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: storiesSectionRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }
    });

    return () => {
      ctx.revert();
    };
  }, []);

  // Warm optimized Service Preview & Client Story images in the background
  useEffect(() => {
    const urls = Array.from(
      new Set([
        ...INTERACTIVE_SERVICES.map((s) => s.image),
        '/images/editorial/chambers-law-library.jpg',
      ])
    );
    urls.forEach((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
    });
  }, []);

  // --------------------------------------------------------------------------
  // SECTION 3 CHOREOGRAPHY: Interactive Services Row Expansion (height: 0 -> "auto", 0.4s power3.out)
  // + Floating Tilted Image Preview Y-Position & Rotation Alignment
  // --------------------------------------------------------------------------
  useEffect(() => {
    // 1. Animate each row's collapsible description container via GSAP
    serviceBodyRefs.current.forEach((bodyEl, idx) => {
      if (!bodyEl) return;
      const isOpen = idx === activeServiceIdx;
      gsap.to(bodyEl, {
        height: isOpen ? 'auto' : 0,
        opacity: isOpen ? 1 : 0,
        duration: 0.4,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    });

    // 2. Smoothly animate the floating tilted image preview's vertical Y position & tilt rotation
    const updateFloatingPosition = () => {
      const activeRow = serviceRowRefs.current[activeServiceIdx];
      const listContainer = servicesListRef.current;
      const previewEl = floatingPreviewRef.current;
      if (!activeRow || !listContainer || !previewEl) return;

      const listRect = listContainer.getBoundingClientRect();
      const rowRect = activeRow.getBoundingClientRect();
      const previewHeight = previewEl.offsetHeight || 230;

      const rawCenterY = rowRect.top - listRect.top + rowRect.height / 2 - previewHeight / 2;
      const maxOffset = Math.max(0, listRect.height - previewHeight);
      const clampedY = Math.max(0, Math.min(maxOffset, rawCenterY));

      gsap.to(previewEl, {
        y: clampedY,
        rotation: INTERACTIVE_SERVICES[activeServiceIdx]?.tilt ?? -3.5,
        duration: 0.52,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    };

    updateFloatingPosition();
    const timer = window.setTimeout(updateFloatingPosition, 220);
    return () => window.clearTimeout(timer);
  }, [activeServiceIdx]);

  // Smooth anchor scrolling synced with global Lenis instance
  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(target, { offset: -20, duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Client Stories Carousel Controls + Pointer Drag Physics
  const scrollStories = (dir: 'prev' | 'next') => {
    if (!storiesTrackRef.current) return;
    const distance = 420;
    storiesTrackRef.current.scrollBy({
      left: dir === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  const handleTrackMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!storiesTrackRef.current) return;
    isDraggingRef.current = true;
    dragStartXRef.current = e.pageX - storiesTrackRef.current.offsetLeft;
    dragScrollLeftRef.current = storiesTrackRef.current.scrollLeft;
  };

  const handleTrackMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !storiesTrackRef.current) return;
    e.preventDefault();
    const x = e.pageX - storiesTrackRef.current.offsetLeft;
    const walk = (x - dragStartXRef.current) * 1.35;
    storiesTrackRef.current.scrollLeft = dragScrollLeftRef.current - walk;
  };

  const handleTrackMouseUpOrLeave = () => {
    isDraggingRef.current = false;
  };

  const heroWords = HERO_MANIFESTO.split(' ');
  const missionWords = MISSION_STATEMENT.split(' ');
  const extraServicesCount = Math.max(PRACTICE_AREAS.length - HERO_SERVICES.length, 5);
  const activeService = INTERACTIVE_SERVICES[activeServiceIdx] || INTERACTIVE_SERVICES[0];

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#171717] overflow-x-hidden">
      {/* =====================================================================
          1. HERO SECTION (3-STEP SPLIT-SCREEN EXPANSION WITH 3D LADY JUSTICE)
          - Step 1 (0.0s – 0.8s): 3D Lady Justice container compresses 100% -> 65%
            & scale 1.05 -> 1 with cubic-bezier(0.22, 1, 0.36, 1)
          - Step 2 (0.5s – 1.1s): Left sidebar (35% width) slides in (x: -30 -> 0, opacity: 0 -> 1)
            with word-by-word & practice list stagger: 0.04
          - Step 3 (0.8s – 1.3s): Top nav + "BOOK A CALL" slides down (y: -20 -> 0)
            & bottom headline ("Your compass in law") + scroll arrow slides up (y: 30 -> 0)
         ===================================================================== */}
      <section
        id="legal-point-hero"
        ref={heroSectionRef}
        className="relative w-full min-h-screen px-3 sm:px-6 pt-3 sm:pt-5 pb-6 flex items-stretch"
      >
        <div className="max-w-[1440px] w-full mx-auto relative flex flex-col-reverse lg:flex-row items-stretch justify-end gap-6 lg:gap-0">
          {/* LEFT SIDEBAR (35% Width on Desktop, Fixed Width to Prevent Text Reflow During Reveal) */}
          <div
            ref={heroSidebarRef}
            className="w-full lg:w-[35%] lg:absolute lg:inset-y-0 lg:left-0 lg:pr-8 xl:pr-10 flex flex-col justify-between z-10"
          >
            {/* Top-Left Brand Logo Anchor (Single persistent #unified-brand-logo in Header.tsx physically docks here at scrollY = 0 and travels into the expanding Liquid Glass Navbar on scroll) */}
              <div className="pt-2 sm:pt-3 flex items-center justify-start">
                <div
                  id="hero-logo-anchor"
                  className="h-9 sm:h-10 w-[165px] pointer-events-none select-none"
                  aria-hidden="true"
                />
              </div>

              {/* Middle Intro Paragraph with Word-by-Word Staggered Reveal (stagger: 0.04) */}
              <div className="my-8 lg:my-auto py-4">
                <div className="text-[11px] uppercase tracking-[0.22em] text-[#9A8466] font-bold mb-3">
                  ● Trusted. Experienced. Leading.
                </div>
                <p
                  aria-label={HERO_MANIFESTO}
                  className="font-luxury text-2xl sm:text-[26px] xl:text-[28px] text-[#171717] font-medium leading-[1.32] tracking-tight"
                >
                  {heroWords.map((word, idx) => (
                    <span
                      key={idx}
                      className="hero-intro-word inline-block mr-[0.26em] will-change-transform"
                    >
                      {word}
                    </span>
                  ))}
                </p>
              </div>

              {/* Bottom Service List with 1px Dividers, Numeric Badge (+5), and "VIEW ALL ↗" Pill */}
              <div className="pb-1">
                <div className="hero-service-item text-[10px] uppercase tracking-[0.2em] text-[#758696] font-bold pb-2.5 border-b border-[#e2e2e2]">
                  Core Practice Disciplines
                </div>

                <ul className="divide-y divide-[#e2e2e2] border-b border-[#e2e2e2]">
                  {HERO_SERVICES.map((srv) => (
                    <li key={srv.slug} className="hero-service-item will-change-transform">
                      <Link
                        to={`/specialties#${srv.slug}`}
                        className="py-3.5 flex items-center justify-between gap-3 group text-sm font-medium text-[#171717] hover:text-[#9A8466] transition-colors"
                      >
                        <span className="truncate group-hover:translate-x-1 transition-transform duration-300">
                          {srv.name}
                        </span>
                        <span className="flex items-center gap-2 shrink-0">
                          <span className="text-[10px] uppercase tracking-wider text-[#758696] group-hover:text-[#9A8466] transition-colors">
                            {srv.tag}
                          </span>
                          <ArrowUpRight
                            size={14}
                            className="text-[#9A8466] opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                          />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>

                {/* Bottom Pill Bar: Numeric Badge (+5) & "VIEW ALL ↗" Button */}
                <div className="hero-service-item pt-4 flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2">
                    <span className="inline-flex items-center justify-center px-3 py-1.5 rounded-full bg-[#f4f3ef] border border-[#dcd8ce] text-xs font-bold text-[#171717] sc-nums">
                      +{extraServicesCount}
                    </span>
                    <span className="text-xs text-[#666] font-medium">
                      Specialized practices
                    </span>
                  </div>

                  <Link
                    to="/specialties"
                    data-sc-magnet="0.2"
                    className="lp-pill-btn inline-flex items-center gap-2.5 pl-5 pr-2 py-1.5 rounded-full bg-[#171717] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#C6B39A] hover:text-[#171717] shadow-sm group"
                  >
                    <span className="lp-pill-text">VIEW ALL</span>
                    <span className="lp-pill-circle w-7 h-7 rounded-full bg-white/15 text-white group-hover:bg-[#171717] group-hover:text-[#C6B39A] flex items-center justify-center">
                      <ArrowUpRight size={14} className="lp-pill-arrow" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN (3D LADY JUSTICE CONTAINER: Starts width: 100%, scale: 1.05 -> Compresses right to width: 65%, scale: 1.0) */}
            <div
              ref={heroRightCardRef}
              className="relative w-full lg:w-[65%] ml-auto min-h-[560px] sm:min-h-[660px] lg:min-h-[calc(100vh-2.5rem)] flex flex-col justify-between p-4 sm:p-6 lg:p-8 select-none z-20 will-change-transform"
            >
              {/* 3D LADY JUSTICE WEBGL STAGE (Static Museum Framing with Subtle Interactive Mouse Parallax Tilt) */}
              <div
                ref={heroParallaxStageRef}
                className="absolute -inset-x-2 sm:-inset-x-4 inset-y-0 z-[5] flex items-center justify-center pointer-events-none will-change-transform"
              >
                <LadyJustice3DHero />
              </div>

              {/* STEP 3A — TOP OVERLAY DOCK SLOT FOR UNIFIED LIQUID GLASS NAVBAR (Header.tsx) */}
              <div
                ref={heroTopOverlayRef}
                id="hero-navbar-dock-slot"
                className="relative z-20 w-full min-h-[54px] pointer-events-none will-change-transform"
              />

              {/* STEP 3B — BOTTOM OVERLAY: Large Display Typography ("Your compass in law") + Circular Scroll-Down Indicator */}
              <div
                ref={heroBottomOverlayRef}
                className="relative z-20 flex items-end justify-between gap-6 pt-16 will-change-transform"
              >
                <div className="max-w-xl">
                    <h1 className="font-luxury text-5xl sm:text-6xl lg:text-7xl xl:text-[80px] font-bold text-[#171717] tracking-tight leading-[0.96]">
                      Your compass in law
                    </h1>
                </div>

                {/* Circular Scroll-Down Indicator Button */}
                <button
                  type="button"
                  onClick={() => scrollToSection('mission-section')}
                  aria-label="Scroll down to Our Mission"
                  data-sc-magnet="0.28"
                  className="w-13 h-13 sm:w-15 sm:h-15 rounded-full bg-[#171717] text-[#C6B39A] hover:bg-[#C6B39A] hover:text-[#171717] hover:scale-110 flex items-center justify-center shrink-0 transition-all duration-300 shadow-lg group"
                >
                  <ChevronDown
                    size={20}
                    className="transition-transform duration-300 group-hover:translate-y-1"
                  />
                </button>
              </div>
            </div>
          </div>
      </section>

      {/* =====================================================================
          2. MISSION & ANIMATED METRICS SECTION (OVERLAPPING VENN CIRCLES)
          - Top Row: Left-aligned "Our mission"; right-aligned "READ MORE ↗"
          - ScrollTrigger (scrub: true, start: "top 75%", end: "bottom 45%")
            sequentially animates each word's opacity from 0.2 to 1.0
          - Three overlapping 1px Venn circles: scale 0.85 -> 1.0 (stagger 0.15s)
            + 2-second live counters (0 -> 132+, 22,500+, 10+)
         ===================================================================== */}
      <section
        id="mission-section"
        className="py-20 sm:py-28 px-4 sm:px-6 bg-white relative z-10"
      >
        <div className="max-w-[1440px] mx-auto">
          {/* Top Row: Left-aligned "Our mission" label; Right-aligned "READ MORE ↗" link */}
          <div className="flex items-center justify-between pb-6 border-b border-[#e2e2e2] mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#171717]">
              <span className="text-[#C6B39A]">●</span>
              <span>Our mission</span>
            </div>

            <Link
              to="/about-us"
              className="lp-pill-btn inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f4f3ef] hover:bg-[#171717] text-[#171717] hover:text-white border border-[#e4e2dc] text-xs font-bold uppercase tracking-widest group"
            >
              <span className="lp-pill-text">READ MORE</span>
              <span className="lp-pill-circle w-6 h-6 rounded-full bg-[#171717] text-[#C6B39A] group-hover:bg-[#C6B39A] group-hover:text-[#171717] flex items-center justify-center">
                <ArrowUpRight size={13} className="lp-pill-arrow" />
              </span>
            </Link>
          </div>

          {/* Scroll Text Reveal: Centered-Right Editorial Statement */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 sm:mb-24">
            <div className="lg:col-span-3 text-xs text-[#758696] uppercase tracking-widest font-semibold pt-2">
              Relationship-Based Counsel • Since Establishment
            </div>
            <div className="lg:col-span-9">
              <p
                ref={missionStatementRef}
                className="font-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#171717] leading-[1.18] tracking-tight"
              >
                {missionWords.map((word, i) => (
                  <span
                    key={i}
                    className="mission-scrub-word inline-block mr-[0.26em] will-change-opacity"
                    style={{ opacity: 0.2 }}
                  >
                    {word}
                  </span>
                ))}
              </p>
            </div>
          </div>

          {/* Overlapping Venn Circles (Metrics): 132+, 22500+, 10+ */}
          <div
            ref={vennSectionRef}
            className="flex flex-col md:flex-row items-center justify-center py-4 select-none"
          >
            {/* Left Circle (Smaller): 132+ Companies we have helped */}
            <div className="venn-circle w-64 h-64 sm:w-72 sm:h-72 lg:w-[330px] lg:h-[330px] rounded-full border border-[#d6d1c7] bg-white/60 flex flex-col items-center justify-center text-center p-6 relative z-0 hover:border-[#C6B39A] hover:z-20 transition-colors will-change-transform">
              <div className="font-luxury text-5xl sm:text-6xl lg:text-7xl font-bold text-[#171717] tracking-tight sc-nums">
                <span ref={companiesCountRef}>0</span>+
              </div>
              <div className="text-xs sm:text-sm text-[#666] font-medium mt-2 max-w-[170px]">
                Companies we have helped
              </div>
            </div>

            {/* Center Circle (Larger): 22500+ Legal consultations */}
            <div className="venn-circle w-72 h-72 sm:w-80 sm:h-80 lg:w-[400px] lg:h-[400px] -my-6 md:my-0 md:-mx-8 lg:-mx-11 rounded-full border border-[#C6B39A] bg-[#faf9f5]/90 backdrop-blur-xs shadow-[0_24px_60px_-20px_rgba(198,179,154,0.3)] flex flex-col items-center justify-center text-center p-8 relative z-10 will-change-transform">
              <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#9A8466] font-bold mb-2">
                <span>● Advisory Impact</span>
              </div>
              <div className="font-luxury text-5xl sm:text-6xl lg:text-[76px] font-bold text-[#171717] tracking-tight leading-none sc-nums">
                <span ref={consultationsCountRef}>0</span>+
              </div>
              <div className="text-xs sm:text-sm text-[#444] font-semibold mt-3">
                Legal consultations
              </div>
            </div>

            {/* Right Circle (Smaller): 10+ Years of experience */}
            <div className="venn-circle w-64 h-64 sm:w-72 sm:h-72 lg:w-[330px] lg:h-[330px] rounded-full border border-[#d6d1c7] bg-white/60 flex flex-col items-center justify-center text-center p-6 relative z-0 hover:border-[#C6B39A] hover:z-20 transition-colors will-change-transform">
              <div className="font-luxury text-5xl sm:text-6xl lg:text-7xl font-bold text-[#171717] tracking-tight sc-nums">
                <span ref={yearsCountRef}>0</span>+
              </div>
              <div className="text-xs sm:text-sm text-[#666] font-medium mt-2 max-w-[170px]">
                Years of experience
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. INTERACTIVE SERVICES ACCORDION (DARK CONTRAST BLOCK)
          - Full-width rounded container (24px radius) using dark brand token (#171717)
          - Numbered services (01 to 05) separated by subtle horizontal lines
          - Smooth GSAP height expansion (height: 0 -> "auto", 0.4s power3.out)
          - Floating Tilted Image Preview Card (border-radius: 20px) on the right
            that smoothly animates its vertical Y position to align with the active row,
            rotates (-4deg to 3deg), and crossfades/scales inner image (1.08 -> 1.0)
         ===================================================================== */}
      <section id="services-section" className="px-3 sm:px-6 py-6">
        <div className="max-w-[1440px] mx-auto bg-[#171717] text-white rounded-[24px] px-5 sm:px-10 lg:px-14 py-14 sm:py-20 border border-[#2b2b2b] shadow-[0_28px_70px_-20px_rgba(0,0,0,0.4)] relative overflow-hidden">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/12 mb-4">
            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-[#C6B39A] font-bold mb-2">
                ● Practice Disciplines
              </div>
              <h2 className="font-luxury text-4xl sm:text-5xl font-bold text-white tracking-tight">
                Legal services tailored for precision
              </h2>
            </div>

            <Link
              to="/specialties"
              className="lp-pill-btn inline-flex items-center gap-2.5 pl-5 pr-2 py-1.5 rounded-full bg-white/10 hover:bg-[#C6B39A] text-white hover:text-[#171717] text-xs font-bold uppercase tracking-wider w-fit shrink-0 group"
            >
              <span className="lp-pill-text">ALL PRACTICE AREAS ({PRACTICE_AREAS.length})</span>
              <span className="lp-pill-circle w-7 h-7 rounded-full bg-[#C6B39A] text-[#171717] group-hover:bg-[#171717] group-hover:text-white flex items-center justify-center">
                <ArrowUpRight size={14} className="lp-pill-arrow" />
              </span>
            </Link>
          </div>

          {/* Accordion List + Floating Tilted Image Preview Track */}
          <div ref={servicesListRef} className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 Columns: Service Rows 01 through 05 */}
            <div className="lg:col-span-7 divide-y divide-white/12">
              {INTERACTIVE_SERVICES.map((item, idx) => {
                const isOpen = activeServiceIdx === idx;
                return (
                  <div
                    key={item.num}
                    ref={(el) => {
                      serviceRowRefs.current[idx] = el;
                    }}
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    onClick={() => setActiveServiceIdx(idx)}
                    className="py-6 sm:py-7 cursor-pointer group relative transition-colors"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span
                          className={`font-mono text-xs sm:text-sm font-bold transition-colors sc-nums ${isOpen ? 'text-[#C6B39A]' : 'text-white/40 group-hover:text-white/70'
                            }`}
                        >
                          {item.num}
                        </span>
                        <h3
                          className={`font-luxury text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight transition-colors ${isOpen ? 'text-white' : 'text-white/75 group-hover:text-white'
                            }`}
                        >
                          {item.title}
                        </h3>
                      </div>

                      {/* Row Indicator Circle */}
                      <div
                        className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${isOpen
                            ? 'bg-[#C6B39A] border-[#C6B39A] text-[#171717] rotate-45 scale-105'
                            : 'border-white/20 text-white/60 group-hover:border-white/50 group-hover:text-white'
                          }`}
                      >
                        <ArrowUpRight size={16} />
                      </div>
                    </div>

                    {/* GSAP Collapsible Description Container (height: 0 -> "auto", duration: 0.4s, ease: "power3.out") */}
                    <div
                      ref={(el) => {
                        serviceBodyRefs.current[idx] = el;
                      }}
                      style={{
                        height: idx === 0 ? 'auto' : 0,
                        opacity: idx === 0 ? 1 : 0,
                        overflow: 'hidden',
                      }}
                      className="pl-8 sm:pl-11"
                    >
                      <div className="pt-4 pb-1">
                        <p className="text-sm sm:text-base text-white/75 font-light leading-relaxed max-w-xl mb-4">
                          {item.description}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 mb-5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1 rounded-full bg-white/8 border border-white/12 text-[11px] text-[#C6B39A] font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <Link
                          to={`/specialties#${item.slug}`}
                          onClick={(e) => e.stopPropagation()}
                          className="lp-pill-btn inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C6B39A] hover:text-white group/link"
                        >
                          <span className="lp-pill-text">READ MORE</span>
                          <ArrowUpRight size={14} className="lp-pill-arrow" />
                        </Link>

                        {/* Mobile Inline Preview Card */}
                        <div className="mt-5 lg:hidden rounded-[20px] overflow-hidden border border-white/15 h-44 relative">
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-[center_20%]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                          <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-[10px] font-mono text-white/90">
                            <span>CHAMBERS PRACTICE {item.num}</span>
                            <span className="text-[#C6B39A]">KAMPALA</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right 5 Columns (Desktop): Floating Tilted Image Preview (border-radius: 20px)
                Smoothly animates vertical Y position to align with active row + rotates (-4deg to 3deg)
                + crossfades inner image (scale: 1.08 -> 1.0, opacity: 0 -> 1) */}
            <div className="hidden lg:block lg:col-span-5 relative min-h-[520px] pointer-events-none">
              <div
                ref={floatingPreviewRef}
                style={{
                  transform: `translate3d(0, 0px, 0) rotate(${activeService.tilt}deg)`,
                }}
                className="w-[360px] xl:w-[400px] h-[240px] xl:h-[260px] ml-auto rounded-[20px] overflow-hidden border border-white/25 shadow-[0_28px_60px_rgba(0,0,0,0.75)] bg-[#222] relative will-change-transform"
              >
                <AnimatePresence mode="sync">
                  <motion.img
                    key={activeService.num}
                    src={activeService.image}
                    alt={activeService.title}
                    decoding="async"
                    initial={{ scale: 1.08, opacity: 0 }}
                    animate={{ scale: 1.0, opacity: 1 }}
                    exit={{ scale: 1.04, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 w-full h-full object-cover object-[center_20%]"
                  />
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent z-10" />
                <div className="absolute bottom-3.5 left-4 right-4 z-20 flex items-center justify-between text-[11px] font-mono text-white/95">
                  <span>
                    {activeService.num} • {activeService.title}
                  </span>
                  <span className="text-[#C6B39A] font-bold">KAMPALA</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. OUR ADVANTAGES (HORIZONTAL CARDS WITH HOVER FILL & MICRO-LIFT)
          - transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1)
          - Hover: transitions to dark brand color (#171717), elevates translateY(-8px),
            rotates icon badge (rotate: 8deg, scale: 1.08) and inverts colors
         ===================================================================== */}
      <section id="advantages-section" className="py-20 sm:py-28 px-4 sm:px-6 bg-white">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-[#9A8466] font-bold mb-2">
                ● Our Advantages
              </div>
              <h2 className="font-luxury text-4xl sm:text-5xl font-bold text-[#171717] tracking-tight">
                Why leading institutions instruct us
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#666] max-w-md font-light">
              Every mandate is executed with partner-level accountability, commercial speed, and courtroom readiness.
            </p>
          </div>

          <div
            ref={advantagesGridRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
          >
            {ADVANTAGES.map(({ id, title, description, Icon }) => (
              <div
                key={id}
                className="lp-advantage-card group rounded-[20px] bg-[#f4f3ef] border border-[#e4e2dc] p-7 sm:p-8 min-h-[330px] sm:min-h-[370px] flex flex-col justify-between cursor-default"
              >
                {/* Top Row: Subtle Number on Left + Icon in Rounded Square Badge on Right */}
                <div className="flex items-start justify-between">
                  <span className="font-mono text-xs font-semibold text-[#9A8466] group-hover:text-[#C6B39A] transition-colors duration-300 sc-nums">
                    /{id}
                  </span>

                  <div className="lp-advantage-badge w-12 h-12 rounded-2xl bg-white border border-[#e2e2e2] text-[#171717] flex items-center justify-center shadow-xs">
                    <Icon size={22} />
                  </div>
                </div>

                {/* Bottom-Aligned Title & Short Description */}
                <div className="pt-12">
                  <h3 className="font-luxury text-2xl sm:text-3xl font-bold text-[#171717] group-hover:text-white transition-colors duration-300 mb-3 leading-tight">
                    {title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#555] group-hover:text-white/75 transition-colors duration-300 leading-relaxed font-light">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. FULL-WIDTH CTA BANNER
          - Wide rounded banner (24px radius) with dark overlay over subtle Lady Justice imagery
          - Centered heading ("Need legal guidance?"), subtext, and magnetic pill button
         ===================================================================== */}
      <section id="cta-banner-section" className="px-3 sm:px-6 py-4">
        <div className="max-w-[1440px] mx-auto relative rounded-[24px] overflow-hidden bg-[#141414] text-white px-6 sm:px-12 py-20 sm:py-24 text-center border border-[#2d2d2d] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.35)]">
          {/* Background Chambers Library Architecture */}
          <div
            className="absolute inset-0 opacity-25 bg-cover bg-center pointer-events-none"
            style={{
              backgroundImage: `url('/images/editorial/chambers-law-library.jpg')`,
            }}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(23, 23, 23, 0.72) 0%, rgba(15, 15, 15, 0.94) 100%)',
            }}
          />

          {/* Centered CTA Content */}
          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] uppercase tracking-[0.22em] text-[#C6B39A] font-bold mb-4">
              <span>● Confidential Case Evaluation</span>
            </div>

            <h2 className="font-luxury text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-4 leading-[1.06]">
              Need legal guidance?
            </h2>

            <p className="text-sm sm:text-base text-white/80 font-light leading-relaxed mb-9 max-w-xl">
              Schedule a direct consultation with our Partners and specialist practice counsel to safeguard your commercial transactions, tax posture, and dispute strategy.
            </p>

            <Link
              to="/contact"
              data-sc-magnet="0.28"
              className="lp-pill-btn inline-flex items-center gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-[#C6B39A] text-[#171717] text-xs sm:text-sm font-bold uppercase tracking-widest hover:bg-white shadow-[0_14px_34px_-8px_rgba(198,179,154,0.6)] group"
            >
              <span className="lp-pill-text">REQUEST A CONSULTATION</span>
              <span className="lp-pill-circle w-8 h-8 rounded-full bg-[#171717] text-[#C6B39A] group-hover:bg-[#171717] group-hover:text-white flex items-center justify-center">
                <ArrowUpRight size={15} className="lp-pill-arrow" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. CLIENT STORIES (ASYMMETRIC BENTO CAROUSEL)
          - Header: "Client stories" on left; pill-shaped "VIEW ALL ↗" button on right
          - Staggered ScrollTrigger entrance (x: 60, opacity: 0 -> x: 0, opacity: 1, stagger: 0.12)
          - Horizontal pointer drag physics + alternating Media Cards & Quote Cards
         ===================================================================== */}
      <section
        id="client-stories"
        ref={storiesSectionRef}
        className="py-20 sm:py-28 px-4 sm:px-6 bg-white"
      >
        <div className="max-w-[1440px] mx-auto">
          {/* Header Row */}
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-[#9A8466] font-bold mb-2">
                ● Proven Mandates & Testimonials
              </div>
              <h2 className="font-luxury text-4xl sm:text-5xl font-bold text-[#171717] tracking-tight">
                Client stories
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollStories('prev')}
                aria-label="Previous client story"
                className="w-10 h-10 rounded-full border border-[#dcd8ce] bg-[#f4f3ef] hover:bg-[#171717] text-[#171717] hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-105"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => scrollStories('next')}
                aria-label="Next client story"
                className="w-10 h-10 rounded-full border border-[#dcd8ce] bg-[#f4f3ef] hover:bg-[#171717] text-[#171717] hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-105"
              >
                <ArrowRight size={16} />
              </button>
              <Link
                to="/insights"
                className="lp-pill-btn inline-flex items-center gap-2.5 pl-5 pr-2 py-1.5 rounded-full bg-[#171717] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#C6B39A] hover:text-[#171717] ml-1 group"
              >
                <span className="lp-pill-text">VIEW ALL</span>
                <span className="lp-pill-circle w-7 h-7 rounded-full bg-white/15 text-white group-hover:bg-[#171717] group-hover:text-[#C6B39A] flex items-center justify-center">
                  <ArrowUpRight size={14} className="lp-pill-arrow" />
                </span>
              </Link>
            </div>
          </div>

          {/* Horizontal Alternating Bento Track with Drag-to-Scroll Physics */}
          <div
            ref={storiesTrackRef}
            onMouseDown={handleTrackMouseDown}
            onMouseMove={handleTrackMouseMove}
            onMouseUp={handleTrackMouseUpOrLeave}
            onMouseLeave={handleTrackMouseUpOrLeave}
            className="flex items-stretch gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none cursor-grab active:cursor-grabbing select-none"
          >
            {CLIENT_STORIES.map((story) => {
              if (story.type === 'media') {
                return (
                  <Link
                    key={story.id}
                    to={story.link}
                    draggable={false}
                    className="client-story-card snap-start shrink-0 w-[300px] sm:w-[340px] lg:w-[360px] min-h-[420px] rounded-[24px] overflow-hidden relative group bg-[#171717] border border-[#e2e2e2] shadow-sm block will-change-transform"
                  >
                    <img
                      src={story.image}
                      alt={story.clientName}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />

                    {/* Top Category Pill */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[10px] font-bold uppercase tracking-wider text-[#C6B39A]">
                        {story.category}
                      </span>
                      <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md text-white flex items-center justify-center group-hover:bg-[#C6B39A] group-hover:text-[#171717] group-hover:scale-110 transition-all duration-300">
                        <ArrowUpRight size={14} />
                      </span>
                    </div>

                    {/* Bottom-Left Client Name & Title Overlay */}
                    <div className="absolute bottom-5 left-5 right-5 text-white">
                      <div className="font-luxury text-2xl sm:text-3xl font-bold leading-tight mb-1">
                        {story.clientName}
                      </div>
                      <div className="text-xs text-white/75 font-light">
                        {story.clientTitle}
                      </div>
                    </div>
                  </Link>
                );
              }

              return (
                <div
                  key={story.id}
                  className="client-story-card snap-start shrink-0 w-[320px] sm:w-[380px] lg:w-[420px] min-h-[420px] rounded-[24px] bg-[#f4f3ef] border border-[#e4e2dc] p-7 sm:p-8 flex flex-col justify-between hover:border-[#C6B39A] transition-colors will-change-transform"
                >
                  {/* Top Row: Client Name/Title at Top-Left + Small Avatar at Top-Right */}
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-sm font-bold text-[#171717]">
                        {story.clientName}
                      </div>
                      <div className="text-xs text-[#758696] mt-0.5">
                        {story.clientTitle}
                      </div>
                    </div>
                    <div
                      aria-hidden="true"
                      className="w-11 h-11 rounded-full bg-[#171717] text-[#C6B39A] font-luxury font-bold text-sm flex items-center justify-center border border-[#C6B39A]/50 shrink-0"
                    >
                      {story.monogram}
                    </div>
                  </div>

                  {/* Middle: Large Editorial Quote */}
                  <blockquote className="font-luxury text-2xl sm:text-[26px] text-[#171717] font-medium leading-[1.35] my-6">
                    {story.quote}
                  </blockquote>

                  {/* Bottom: "READ MORE" Link */}
                  <div className="pt-4 border-t border-[#e2dfd7] flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-widest text-[#9A8466] font-bold">
                      Verified Chambers Mandate
                    </span>
                    <Link
                      to={story.link}
                      className="lp-pill-btn inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#171717] hover:text-[#9A8466] group"
                    >
                      <span className="lp-pill-text">READ MORE</span>
                      <ArrowUpRight size={14} className="lp-pill-arrow" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6B. THOUGHT LEADERSHIP (PUBLICATIONS & LEGAL SCHOLARSHIP PREVIEW)
         ===================================================================== */}
      <section
        id="thought-leadership-section"
        className="py-20 sm:py-28 px-4 sm:px-6 bg-white border-t border-[#eceae4]"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-[#9A8466] font-bold mb-2">
                ● Publications &amp; Legal Scholarship
              </div>
              <h2 className="font-luxury text-4xl sm:text-5xl font-bold text-[#171717] tracking-tight">
                Thought Leadership
              </h2>
              <p className="text-xs sm:text-sm text-[#666] font-light mt-2 max-w-2xl">
                Featured Chambers &amp; Partners 2026 Global Practice Guides and Uganda legal commentary authored by Kirunda &amp; Co. Advocates.
              </p>
            </div>

            <Link
              to="/thought-leadership"
              className="lp-pill-btn inline-flex items-center gap-2.5 pl-5 pr-2 py-1.5 rounded-full bg-[#171717] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#C6B39A] hover:text-[#171717] w-fit shrink-0 group"
            >
              <span className="lp-pill-text">VIEW ALL PUBLICATIONS</span>
              <span className="lp-pill-circle w-7 h-7 rounded-full bg-white/15 text-white group-hover:bg-[#171717] group-hover:text-[#C6B39A] flex items-center justify-center">
                <ArrowUpRight size={14} className="lp-pill-arrow" />
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {THOUGHT_LEADERSHIP_PUBLICATIONS.slice(0, 3).map((pub) => (
              <PublicationCard
                key={pub.id}
                publication={pub}
                layout="grid"
                onOpenModal={setActivePublication}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. FAQ ACCORDION (SPLIT LAYOUT WITH FRAMER MOTION HEIGHT + 0.35s FILL)
          - Left column (30%): Sticky heading "Frequently asked questions"
          - Right column (70%): Top-right "HELP CENTRE ↗" pill button + vertical stack of pill-shaped bars
          - Clicking a tab smoothly animates height via Framer Motion (no jump),
            transitions background color over 0.35s, and rotates the + icon 45deg
         ===================================================================== */}
      <section
        id="faq-section"
        className="py-20 sm:py-28 px-4 sm:px-6 bg-white border-t border-[#eceae4]"
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column (30% / 4 cols): Sticky Heading */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="text-xs uppercase tracking-[0.22em] text-[#9A8466] font-bold mb-2">
              ● Client Clarifications
            </div>
            <h2 className="font-luxury text-4xl sm:text-5xl font-bold text-[#171717] tracking-tight leading-[1.08] mb-4">
              Frequently asked questions
            </h2>
            <p className="text-xs sm:text-sm text-[#666] font-light leading-relaxed max-w-sm">
              Essential guidance on instructing Chambers, cross-border representation, fee transparency, and urgent dispute resolution protocols.
            </p>
          </div>

          {/* Right Column (70% / 8 cols): Top-Right "HELP CENTRE ↗" Pill + Pill-Shaped Accordion Bars */}
          <div className="lg:col-span-8">
            <div className="flex justify-start lg:justify-end mb-6">
              <Link
                to="/contact"
                className="lp-pill-btn inline-flex items-center gap-2.5 pl-5 pr-2 py-1.5 rounded-full bg-[#f4f3ef] hover:bg-[#171717] text-[#171717] hover:text-white border border-[#dcd8ce] text-xs font-bold uppercase tracking-wider group"
              >
                <span className="lp-pill-text">HELP CENTRE</span>
                <span className="lp-pill-circle w-7 h-7 rounded-full bg-[#171717] text-[#C6B39A] group-hover:bg-[#C6B39A] group-hover:text-[#171717] flex items-center justify-center">
                  <ArrowUpRight size={14} className="lp-pill-arrow" />
                </span>
              </Link>
            </div>

            <div className="space-y-3.5">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={idx}
                    style={{
                      transition:
                        'background-color 0.35s cubic-bezier(0.16, 1, 0.3, 1), color 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                    className={`rounded-[28px] border overflow-hidden ${isOpen
                        ? 'bg-[#171717] text-white border-[#171717] shadow-[0_18px_42px_-15px_rgba(23,23,23,0.35)]'
                        : 'bg-[#f4f3ef] text-[#171717] border-[#e4e2dc] hover:border-[#C6B39A]'
                      }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-luxury text-xl sm:text-2xl font-bold leading-snug">
                        {faq.q}
                      </span>
                      <span
                        style={{
                          transition:
                            'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.35s cubic-bezier(0.16, 1, 0.3, 1), color 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${isOpen
                            ? 'bg-[#C6B39A] text-[#171717] rotate-45'
                            : 'bg-white text-[#171717] border border-[#dcd8ce] rotate-0'
                          }`}
                      >
                        <Plus size={18} />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="faq-body"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            height: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                            opacity: { duration: 0.28, ease: 'easeOut' },
                          }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 sm:px-8 pb-6 sm:pb-7 pt-2 text-xs sm:text-sm text-white/80 font-light leading-relaxed max-w-3xl border-t border-white/10">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <PublicationModal
        publication={activePublication}
        onClose={() => setActivePublication(null)}
      />
    </div>
  );
};
