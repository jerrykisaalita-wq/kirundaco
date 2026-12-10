import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  ArrowLeft,
  CheckCircle2,
  Scale,
  Shield,
  Award,
  Compass,
  Globe,
  FileText,
  Plus,
  ProIconProps,
} from '../components/ProIcons';
import { PRACTICE_AREAS, ADVOCATES } from '../data/firmData';

gsap.registerPlugin(ScrollTrigger);

// ============================================================================
// CURATED METADATA, ACCENT AURAS, SUB-TAGS & PRECEDENTS PER PRACTICE AREA
// ============================================================================
interface PracticeAreaEnrichment {
  indexLabel: string;
  metricBadge: string;
  subTags: string;
  auraPrimary: string;
  auraSecondary: string;
  icon: React.ComponentType<ProIconProps>;
  executiveSummary: string;
  precedents: {
    docket: string;
    metric: string;
    title: string;
    outcome: string;
  }[];
  scopeDetails: string[];
}

const ENRICHMENT_BY_SLUG: Record<string, PracticeAreaEnrichment> = {
  'tax-law-practice-kirunda': {
    indexLabel: '01',
    metricBadge: '99% ★',
    subTags: 'URA • Cross-Border • Transfer Pricing',
    auraPrimary: 'rgba(198, 179, 154, 0.62)',
    auraSecondary: 'rgba(154, 132, 102, 0.42)',
    icon: Scale,
    executiveSummary:
      'Strategic tax structuring, transfer pricing defense, and high-stakes representation before the Tax Appeals Tribunal and Appellate Courts across East Africa.',
    precedents: [
      {
        docket: 'TAT / APPELLATE DOCKET 014',
        metric: '$48M+ Shielded',
        title: 'Cross-Border Double Taxation Treaty Interpretation',
        outcome:
          'Successfully overturned multi-year withholding tax assessments for a multinational telecom operator before the High Court Commercial Division.',
      },
      {
        docket: 'URA AUDIT SETTLEMENT 029',
        metric: '100% Penalty Waiver',
        title: 'Regional Manufacturing Group Restructuring',
        outcome:
          'Negotiated comprehensive voluntary disclosure and customs tariff reclassification across Uganda and Kenya operations.',
      },
      {
        docket: 'INFRASTRUCTURE TAX 041',
        metric: '15-Yr Exemption',
        title: 'Renewable Energy Concession VAT & Duty Structuring',
        outcome:
          'Secured statutory VAT deferrals and capital equipment import exemptions for a 120MW hydroelectric project.',
      },
    ],
    scopeDetails: [
      'Structuring tax-efficient holding companies, joint ventures, and cross-border M&A reorganizations.',
      'End-to-end representation during URA comprehensive audits, customs Post-Clearance Audits, and transfer pricing inquiries.',
      'Litigating landmark VAT, income tax, and excise duty appeals before the Tax Appeals Tribunal, High Court, and Court of Appeal.',
    ],
  },
  'science-tech-kirunda': {
    indexLabel: '02',
    metricBadge: '98% ★',
    subTags: 'FinTech • Data Privacy • AI & Cloud',
    auraPrimary: 'rgba(142, 168, 196, 0.52)',
    auraSecondary: 'rgba(198, 179, 154, 0.40)',
    icon: Compass,
    executiveSummary:
      'Regulatory architecture for payment service providers, cloud platforms, data controllers, and emerging AI ventures under Uganda’s National Payment Systems Act and DPPA.',
    precedents: [
      {
        docket: 'BOU FINTECH LICENSE 008',
        metric: 'Tier-1 Approval',
        title: 'Pan-African Payment Gateway & E-Money Licensing',
        outcome:
          'Secured Bank of Uganda Payment System Operator and Issuer licenses in record time with full AML/CFT compliance architecture.',
      },
      {
        docket: 'PDPO DATA PRIVACY 019',
        metric: 'Zero Breaches',
        title: 'Cross-Border Cloud & Biometric Data Transfer Framework',
        outcome:
          'Architected GDPR and Uganda DPPA compliant cross-border data sovereignty protocols for a regional digital banking group.',
      },
      {
        docket: 'TECH M&A DOCKET 033',
        metric: '$22M Series B',
        title: 'Enterprise SaaS IP & Licensing Consolidation',
        outcome:
          'Structured IP assignment, enterprise SLA templates, and regulatory clearances for a multi-jurisdictional venture round.',
      },
    ],
    scopeDetails: [
      'Registration and audit defense before the Personal Data Protection Office (PDPO) and GDPR supervisory authorities.',
      'Bank of Uganda National Payment Systems (NPS) licensing, sandbox approvals, and mobile money interoperability contracts.',
      'Drafting enterprise SaaS agreements, AI governance policies, cybersecurity incident protocols, and telecom licensing.',
    ],
  },
  'disputes-kirunda': {
    indexLabel: '03',
    metricBadge: '97% ★',
    subTags: 'Litigation • Arbitration • Appellate',
    auraPrimary: 'rgba(184, 142, 98, 0.58)',
    auraSecondary: 'rgba(120, 95, 70, 0.45)',
    icon: Shield,
    executiveSummary:
      'Formidable courtroom advocacy and international commercial arbitration—protecting sovereign, institutional, and corporate balance sheets in high-value contentious proceedings.',
    precedents: [
      {
        docket: 'COMMERCIAL COURT 112',
        metric: '$64M Claim Defeated',
        title: 'Syndicated Banking & Sovereign Guarantee Litigation',
        outcome:
          'Obtained summary dismissal and appellate affirmation in a complex multi-lender project finance enforcement suit.',
      },
      {
        docket: 'LCIA / CADER ARBITRATION 054',
        metric: 'Full Award Enforced',
        title: 'International Energy Concession Arbitration',
        outcome:
          'Successfully prosecuted arbitral claims and enforced foreign arbitral award against offshore counter-parties.',
      },
      {
        docket: 'SUPREME COURT APPEAL 017',
        metric: 'Landmark Precedent',
        title: 'Constitutional & Statutory Regulatory Review',
        outcome:
          'Established binding appellate precedent on administrative fairness and statutory tribunal jurisdiction.',
      },
    ],
    scopeDetails: [
      'Lead trial and appellate counsel before the High Court Commercial Division, Court of Appeal, and Supreme Court of Uganda.',
      'Domestic and international commercial arbitration under UNCITRAL, ICC, LCIA, CADER, and KIAC rules.',
      'Emergency injunctions, asset-freezing Mareva orders, and cross-border judgment enforcement.',
    ],
  },
  'ip-agents-kirunda': {
    indexLabel: '04',
    metricBadge: '100% ★',
    subTags: 'Trademarks • Patents • ARIPO',
    auraPrimary: 'rgba(198, 179, 154, 0.56)',
    auraSecondary: 'rgba(148, 128, 168, 0.38)',
    icon: Award,
    executiveSummary:
      'Registered Intellectual Property Agents safeguarding global and regional brand portfolios, patents, industrial designs, and anti-counterfeiting enforcement across URSB and ARIPO.',
    precedents: [
      {
        docket: 'ARIPO / URSB OPPOSITION 088',
        metric: '42 Marks Protected',
        title: 'Multinational Consumer Brand Anti-Counterfeiting Sweep',
        outcome:
          'Executed coordinated Uganda Customs border seizures and High Court injunctions eliminating counterfeit imports.',
      },
      {
        docket: 'PATENT & TECH TRANSFER 021',
        metric: '14 Jurisdictions',
        title: 'Biotech & Agritech Regional Patent Filing',
        outcome:
          'Secured ARIPO Harare Protocol patent grants and structured exclusive regional commercialization licenses.',
      },
      {
        docket: 'COPYRIGHT & MEDIA 063',
        metric: '100% Recovery',
        title: 'Digital Broadcasting & Software Piracy Enforcement',
        outcome:
          'Enforced statutory copyright remedies and negotiated multi-year enterprise licensing settlements.',
      },
    ],
    scopeDetails: [
      'Full-lifecycle trademark clearance, registration, renewal, and opposition proceedings before URSB and ARIPO.',
      'Patent specification drafting, utility model registration, and industrial design protection across East Africa.',
      'Customs recordation, anti-counterfeiting raids, trade secret protection, and franchise licensing.',
    ],
  },
  'advisory-kirunda': {
    indexLabel: '05',
    metricBadge: '99% ★',
    subTags: 'M&A • Contracts • Governance',
    auraPrimary: 'rgba(212, 188, 148, 0.60)',
    auraSecondary: 'rgba(154, 132, 102, 0.42)',
    icon: Shield,
    executiveSummary:
      'Boardroom-level corporate advisory—structuring cross-border mergers, acquisitions, joint ventures, foreign direct investments, and institutional governance frameworks.',
    precedents: [
      {
        docket: 'CROSS-BORDER M&A 077',
        metric: '$115M Transaction',
        title: 'Regional Financial Services Acquisition & Amalgamation',
        outcome:
          'Led legal due diligence, share purchase agreements, and central bank regulatory approvals across three EAC states.',
      },
      {
        docket: 'FDI & JOINT VENTURE 049',
        metric: '$80M Greenfield',
        title: 'Industrial Park & Agro-Processing Joint Venture',
        outcome:
          'Structured shareholders agreements, UIA investment incentives, and syndicated debt facilities.',
      },
      {
        docket: 'BOARD GOVERNANCE 092',
        metric: '18 Statutory Boards',
        title: 'Corporate Governance & ESG Charter Overhaul',
        outcome:
          'Redesigned board charters, fiduciary risk matrices, and executive compliance protocols for leading institutions.',
      },
    ],
    scopeDetails: [
      'Buy-side and sell-side M&A execution, legal due diligence, share purchase agreements, and competition filings.',
      'Corporate restructuring, shareholder agreements, corporate secretarial governance, and director fiduciary advisory.',
      'Foreign Direct Investment (FDI) licensing, Uganda Investment Authority incentives, and commercial supply chain contracts.',
    ],
  },
  'construction-kirunda': {
    indexLabel: '06',
    metricBadge: '98% ★',
    subTags: 'FIDIC • EPC • Claims & Delay',
    auraPrimary: 'rgba(186, 152, 112, 0.58)',
    auraSecondary: 'rgba(117, 134, 150, 0.42)',
    icon: Compass,
    executiveSummary:
      'End-to-end construction and engineering law—advising employers, EPC contractors, and lenders on FIDIC contracts, PPDA procurement, variation claims, and Dispute Adjudication Boards.',
    precedents: [
      {
        docket: 'FIDIC SILVER BOOK 031',
        metric: '$210M EPC Contract',
        title: 'National Transmission Grid & Substation Turnkey Project',
        outcome:
          'Drafted bespoke FIDIC Particular Conditions, performance securities, and interface agreements for international EPC consortium.',
      },
      {
        docket: 'DAB & ARBITRATION 067',
        metric: '$19M Claim Resolved',
        title: 'Highway Corridor Extension of Time & Prolongation Dispute',
        outcome:
          'Successfully defended employer againstquantum and delay claims before a three-member Dispute Adjudication Board.',
      },
      {
        docket: 'PPDA REVIEW 044',
        metric: 'Award Upheld',
        title: 'Public Infrastructure Tender Administrative Review',
        outcome:
          'Represented winning consortium before the PPDA Appeals Tribunal and High Court, securing contract execution.',
      },
    ],
    scopeDetails: [
      'Drafting and negotiating FIDIC Red, Yellow, Silver, and Gold Book contracts, subcontracts, and collateral warranties.',
      'Extension of Time (EoT), disruption, and quantum claim preparation and defense before Dispute Adjudication Boards (DABs).',
      'PPDA public procurement compliance, bid protests, environmental (NEMA) approvals, and performance bond enforcement.',
    ],
  },
  'projects-infrastructure': {
    indexLabel: '07',
    metricBadge: '99% ★',
    subTags: 'PPPs • Energy • Concessions',
    auraPrimary: 'rgba(198, 179, 154, 0.62)',
    auraSecondary: 'rgba(110, 148, 138, 0.40)',
    icon: Globe,
    executiveSummary:
      'Bankable project finance and Public-Private Partnership (PPP) structuring across renewable energy, transport corridors, water utilities, and social infrastructure concessions.',
    precedents: [
      {
        docket: 'PPP CONCESSION 012',
        metric: '$340M Project Value',
        title: 'Regional Toll Transport & Logistics Concession',
        outcome:
          'Structured 25-year concession agreement, direct lender agreements, and sovereign risk guarantees under the PPP Act.',
      },
      {
        docket: 'ENERGY PPA DOCKET 058',
        metric: '85MW Solar & Hydro',
        title: 'Independent Power Producer (IPP) PPA & Grid Connection',
        outcome:
          'Advised DFI lenders and sponsors on ERA generation licensing, Power Purchase Agreements, and sovereign put-call options.',
      },
      {
        docket: 'SOCIAL INFRASTRUCTURE 073',
        metric: 'Multi-Lateral Funded',
        title: 'National Healthcare & Cold-Chain Infrastructure Rollout',
        outcome:
          'Coordinated sovereign financing conditions precedent, EPC-F contracts, and O&M operator agreements.',
      },
    ],
    scopeDetails: [
      'Structuring Public-Private Partnerships (PPPs), build-operate-transfer (BOT) concessions, and government support agreements.',
      'Power Purchase Agreements (PPAs), ERA regulatory licensing, and renewable energy project finance documentation.',
      'Multi-lateral development bank (MDB) and DFI financing conditions precedent, security packages, and escrow arrangements.',
    ],
  },
  'regional-integration': {
    indexLabel: '08',
    metricBadge: '98% ★',
    subTags: 'EAC Treaty • Customs • Cross-Border',
    auraPrimary: 'rgba(164, 148, 122, 0.58)',
    auraSecondary: 'rgba(117, 134, 150, 0.44)',
    icon: Globe,
    executiveSummary:
      'Navigating the East African Community (EAC) Common Market, Customs Union, AfCFTA rules of origin, regional competition filings, and litigation before the East African Court of Justice.',
    precedents: [
      {
        docket: 'EACJ FIRST INSTANCE 019',
        metric: 'Non-Tariff Barrier Struck',
        title: 'Cross-Border Excise & Rules of Origin Treaty Challenge',
        outcome:
          'Obtained declaratory orders before the East African Court of Justice eliminating discriminatory cross-border trade levies.',
      },
      {
        docket: 'EAC COMPETITION 037',
        metric: '5-State Clearance',
        title: 'Regional Cement & Logistics Merger Notification',
        outcome:
          'Secured unconditional merger clearance from the EAC Competition Authority and national regulators.',
      },
      {
        docket: 'AFCFTA TRADE ADVISORY 081',
        metric: 'Tariff-Free Access',
        title: 'Regional Agro-Export Rules of Origin Certification',
        outcome:
          'Structured supply-chain value-addition compliance for preferential tariff treatment across COMESA and EAC.',
      },
    ],
    scopeDetails: [
      'Litigation and advisory opinions before the East African Court of Justice (EACJ) on Treaty compliance.',
      'EAC Customs Management Act advisory, rules of origin verification, and elimination of Non-Tariff Barriers (NTBs).',
      'Cross-border competition/antitrust filings, capital movement compliance, and multi-jurisdictional expansion.',
    ],
  },
  mediation: {
    indexLabel: '09',
    metricBadge: '99% ★',
    subTags: 'ADR • Conciliation • Restorative',
    auraPrimary: 'rgba(198, 179, 154, 0.58)',
    auraSecondary: 'rgba(168, 142, 118, 0.42)',
    icon: FileText,
    executiveSummary:
      'Confidential, interest-based commercial mediation, multi-party institutional settlement facilitation, and certified mediation training rooted in dialogue and commercial continuity.',
    precedents: [
      {
        docket: 'COMMERCIAL MEDIATION 024',
        metric: '14-Day Settlement',
        title: 'Family Conglomerate & Shareholder Deadlock Resolution',
        outcome:
          'Facilitated confidential binding settlement preserving a $90M manufacturing enterprise without courtroom disruption.',
      },
      {
        docket: 'COURT-ANNEXED ADR 061',
        metric: '88% Time Saved',
        title: 'Multi-Contractor Infrastructure Consortium Settlement',
        outcome:
          'Resolved complex inter-contractor delay and payment disputes via structured 5-day mediation protocol.',
      },
      {
        docket: 'CAPACITY BUILDING 095',
        metric: '250+ Executives Trained',
        title: 'Institutional Dispute Prevention & ADR Certification',
        outcome:
          'Designed internal grievance and commercial dispute prevention frameworks for statutory authorities and banks.',
      },
    ],
    scopeDetails: [
      'Private and court-annexed commercial mediation for shareholder, joint venture, banking, and real estate disputes.',
      'Drafting binding settlement deeds, consent judgments, and multi-tiered dispute escalation clauses.',
      'Executive mediation certification workshops and institutional conflict-resolution system design.',
    ],
  },
};

const mod = (n: number, m: number) => ((n % m) + m) % m;

// Compute shortest circular signed float offset in [-total/2, +total/2]
const getCircularOffset = (index: number, activePos: number, total: number) => {
  let diff = index - activePos;
  const half = total / 2;
  while (diff > half) diff -= total;
  while (diff < -half) diff += total;
  return diff;
};

export const Specialties: React.FC = () => {
  const location = useLocation();
  const totalCards = PRACTICE_AREAS.length;

  // Single Source of Truth: activeIndex & viewMode ('carousel' | 'expanded')
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'carousel' | 'expanded'>('carousel');
  const [openScopeIdx, setOpenScopeIdx] = useState<number>(0);
  const [allowSharedLayout, setAllowSharedLayout] = useState<boolean>(true);

  // Direct DOM refs for 60/120fps GPU-composited carousel & return stage (Zero React re-renders during scroll/drag)
  const carouselCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const returnCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Continuous 60/120fps Spring-Physics State for the 3D Carousel
  const carouselSpringRef = useRef({
    pos: 0,
    targetPos: 0,
    vel: 0,
    isDragging: false,
    dragStartPos: 0,
    dragStartX: 0,
    lastDragX: 0,
    lastDragTime: 0,
    dragVelX: 0,
    snapTimer: 0 as number,
  });

  const activeIndexRef = useRef<number>(0);
  const recedeRef = useRef({ v: 0, target: 0 });
  const portalHiddenIdxRef = useRef<number>(-1);
  const isPortalOpeningRef = useRef<boolean>(false);
  const portalArrivedRef = useRef<boolean>(false);
  const [portal, setPortal] = useState<{
    idx: number;
    from: { left: number; top: number; width: number; height: number };
    to: { left: number; top: number; width: number; height: number };
  } | null>(null);
  const lastWheelNotchTimeRef = useRef<number>(0);
  const loopCooldownUntilRef = useRef<number>(0);
  const didDragRef = useRef<boolean>(false);

  const overviewTextRef = useRef<HTMLParagraphElement>(null);
  const timeLoopSectionRef = useRef<HTMLElement>(null);
  const isLoopResettingRef = useRef<boolean>(false);

  // Sync activeIndex state + continuous spring target
  const selectCardIndex = useCallback(
    (targetIdx: number, immediate = false) => {
      const wrapped = mod(Math.round(targetIdx), totalCards);
      const cs = carouselSpringRef.current;
      const diff = getCircularOffset(wrapped, mod(cs.targetPos, totalCards), totalCards);
      cs.targetPos = Math.round(cs.targetPos + diff);
      if (immediate) {
        cs.pos = cs.targetPos;
        cs.vel = 0;
      }
      activeIndexRef.current = wrapped;
      setActiveIndex(wrapped);
    },
    [totalCards]
  );

  // Step carousel by delta (+1 or -1) with infinite modulo wrapping
  const stepCarousel = useCallback(
    (delta: number) => {
      const cs = carouselSpringRef.current;
      cs.targetPos = Math.round(cs.targetPos) + delta;
      const wrapped = mod(cs.targetPos, totalCards);
      activeIndexRef.current = wrapped;
      setActiveIndex(wrapped);
    },
    [totalCards]
  );

  // Sync URL hash if user navigated to /specialties#slug
  useEffect(() => {
    if (location.hash) {
      const hashSlug = location.hash.replace('#', '');
      const idx = PRACTICE_AREAS.findIndex((pa) => pa.slug === hashSlug);
      if (idx !== -1) {
        selectCardIndex(idx, true);
      }
    }
  }, [location.hash, selectCardIndex]);

  const instantResetScrollToTop = useCallback(() => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true, force: true });
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  // Open a card into Phase 2 (Shared-Element Portal Expansion)
  const expandCard = useCallback(
    (index: number) => {
      const wrapped = mod(index, totalCards);
      const cs = carouselSpringRef.current;
      cs.pos = wrapped;
      cs.targetPos = wrapped;
      cs.vel = 0;
      activeIndexRef.current = wrapped;
      setAllowSharedLayout(true);
      setActiveIndex(wrapped);
      setOpenScopeIdx(0);
      isLoopResettingRef.current = false;
      setViewMode('expanded');
      instantResetScrollToTop();
    },
    [instantResetScrollToTop, totalCards]
  );

  // Escape Hatch: Return to Phase 1 3D Carousel early (via ESC or Back Arrow button)
  const closeToCarousel = useCallback(() => {
    const cs = carouselSpringRef.current;
    cs.pos = activeIndexRef.current;
    cs.targetPos = activeIndexRef.current;
    cs.vel = 0;
    isLoopResettingRef.current = false;
    setViewMode('carousel');
    instantResetScrollToTop();
    window.setTimeout(() => setAllowSharedLayout(true), 350);
  }, [instantResetScrollToTop]);

  // Lock body scroll at top in 'carousel' mode
  useEffect(() => {
    if (viewMode === 'carousel') {
      instantResetScrollToTop();
    }
  }, [viewMode, instantResetScrollToTop]);

  // ==========================================================================
  // CARD → HERO PORTAL EXPANSION (manual FLIP: card rect morphs into the expanded hero frame)
  // ==========================================================================
  const beginExpand = useCallback(
    (index: number, sourceEl?: HTMLElement | null) => {
      if (isPortalOpeningRef.current) return;
      const wrapped = mod(index, totalCards);
      const el = sourceEl || carouselCardRefs.current[wrapped];
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!el || prefersReduced) {
        expandCard(wrapped);
        return;
      }

      const r = el.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const padX = vw >= 640 ? 24 : 12;
      const toWidth = Math.min(vw - padX * 2, 1440);
      const to = {
        left: (vw - toWidth) / 2,
        top: vw >= 640 ? 112 : 96,
        width: toWidth,
        height: vw >= 1024 ? vh * 0.75 : vh * 0.72,
      };

      isPortalOpeningRef.current = true;
      portalArrivedRef.current = false;
      // Snap the spring onto the clicked card so the carousel underneath is stable
      const cs = carouselSpringRef.current;
      const diff = getCircularOffset(wrapped, mod(cs.targetPos, totalCards), totalCards);
      cs.targetPos = Math.round(cs.targetPos + diff);
      activeIndexRef.current = wrapped;
      setActiveIndex(wrapped);

      portalHiddenIdxRef.current = wrapped;
      recedeRef.current.target = 1;
      setPortal({
        idx: wrapped,
        from: { left: r.left, top: r.top, width: r.width, height: r.height },
        to,
      });
    },
    [expandCard, totalCards]
  );

  const handlePortalArrived = useCallback(() => {
    if (!portal || !isPortalOpeningRef.current || portalArrivedRef.current) return;
    portalArrivedRef.current = true;
    expandCard(portal.idx);
    // Hold the overlay for two frames so the real hero paints beneath it, then dissolve it
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setPortal(null);
        isPortalOpeningRef.current = false;
      })
    );
  }, [portal, expandCard]);

  // ==========================================================================
  // 60/120FPS DIRECT-DOM GPU COVER-FLOW SPRING ENGINE (Zero React Re-Renders)
  // ==========================================================================
  useEffect(() => {
    if (viewMode !== 'carousel') return;

    let rafId = 0;
    let lastTime = performance.now();

    const applyCardTransforms = (pos: number) => {
      for (let idx = 0; idx < totalCards; idx++) {
        const el = carouselCardRefs.current[idx];
        if (!el) continue;

        const offset = getCircularOffset(idx, pos, totalCards);
        const absOffset = Math.abs(offset);

        let xPercent = 0;
        let scale = 1;
        let opacity = 1;
        let rotateY = 0;

        if (absOffset <= 1) {
          xPercent = offset * 85;
          scale = 1.0 - absOffset * 0.18;
          opacity = 1.0 - absOffset * 0.56;
          rotateY = offset * -12;
        } else if (absOffset <= 2) {
          const t = absOffset - 1;
          xPercent = Math.sign(offset) * (85 + t * 70);
          scale = 0.82 - t * 0.14;
          opacity = 0.44 - t * 0.26;
          rotateY = Math.sign(offset) * (-12 - t * 8);
        } else {
          const t = Math.min(1, absOffset - 2);
          xPercent = Math.sign(offset) * (155 + t * 60);
          scale = 0.68 - t * 0.18;
          opacity = Math.max(0, 0.18 * (1 - t));
          rotateY = Math.sign(offset) * -22;
        }

        const zIndex = Math.max(0, Math.round(20 - absOffset * 6));
        const isCenter = absOffset < 0.45;

        // Portal recede: neighbours sink back & fade while the clicked card expands into the hero
        const recede = recedeRef.current.v;
        if (recede > 0.001 && !isCenter) {
          opacity *= 1 - recede;
          scale *= 1 - 0.14 * recede;
          xPercent *= 1 + 0.35 * recede;
        }
        const hideForPortal = portalHiddenIdxRef.current === idx;

        el.style.zIndex = String(zIndex);
        el.style.opacity = hideForPortal ? '0' : opacity.toFixed(3);
        el.style.pointerEvents = absOffset <= 2.1 ? 'auto' : 'none';
        el.style.borderColor = isCenter
          ? 'rgba(255, 255, 255, 0.28)'
          : 'rgba(255, 255, 255, 0.11)';
        el.style.transform = `translate3d(${xPercent.toFixed(2)}%, 0, 0) scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1) rotateY(${rotateY.toFixed(2)}deg)`;

        // Keep data-carousel-offset synced on nearest integer card for accessibility & testing
        const roundedOffset = Math.round(getCircularOffset(idx, Math.round(pos), totalCards));
        if (el.getAttribute('data-carousel-offset') !== String(roundedOffset)) {
          el.setAttribute('data-carousel-offset', String(roundedOffset));
        }
      }
    };

    // Apply immediately on mount so frame 0 has exact geometry
    recedeRef.current.v = 0;
    recedeRef.current.target = 0;
    portalHiddenIdxRef.current = -1;
    applyCardTransforms(carouselSpringRef.current.pos);

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.032);
      lastTime = now;

      const rc = recedeRef.current;
      rc.v += (rc.target - rc.v) * Math.min(1, dt * 7.5);

      const cs = carouselSpringRef.current;
      // Critically damped spring for silky-smooth cover-flow glide
      const stiffness = cs.isDragging ? 260 : 145;
      const damping = cs.isDragging ? 26 : 21;

      const accel = (cs.targetPos - cs.pos) * stiffness - cs.vel * damping;
      cs.vel += accel * dt;
      cs.pos += cs.vel * dt;

      if (!cs.isDragging && Math.abs(cs.targetPos - cs.pos) < 0.0008 && Math.abs(cs.vel) < 0.002) {
        cs.pos = cs.targetPos;
        cs.vel = 0;
      }

      applyCardTransforms(cs.pos);

      const nearestIdx = mod(Math.round(cs.pos), totalCards);
      if (nearestIdx !== activeIndexRef.current && !cs.isDragging) {
        activeIndexRef.current = nearestIdx;
        setActiveIndex(nearestIdx);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [viewMode, totalCards]);

  // Keyboard navigation (ArrowLeft, ArrowRight, Enter, Escape)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (viewMode === 'carousel') {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          stepCarousel(1);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          stepCarousel(-1);
        } else if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          beginExpand(activeIndexRef.current);
        }
      } else if (viewMode === 'expanded') {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeToCarousel();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, stepCarousel, beginExpand, closeToCarousel]);

  // Ultra-Smooth Continuous Wheel & Trackpad Rotation in Phase 1 3D Carousel
  const handleCarouselWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (viewMode !== 'carousel') return;
    e.preventDefault();

    const now = performance.now();
    if (now < loopCooldownUntilRef.current) return;

    const cs = carouselSpringRef.current;
    const dominantDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;

    // Discrete mouse-wheel notch vs smooth trackpad stream
    if (Math.abs(dominantDelta) >= 48 && now - lastWheelNotchTimeRef.current > 125) {
      lastWheelNotchTimeRef.current = now;
      const dir = dominantDelta > 0 ? 1 : -1;
      cs.targetPos = Math.round(cs.targetPos) + dir;
      const wrapped = mod(cs.targetPos, totalCards);
      activeIndexRef.current = wrapped;
      setActiveIndex(wrapped);
    } else {
      cs.targetPos += dominantDelta * 0.0055;
      window.clearTimeout(cs.snapTimer);
      cs.snapTimer = window.setTimeout(() => {
        cs.targetPos = Math.round(cs.targetPos);
        const wrapped = mod(cs.targetPos, totalCards);
        activeIndexRef.current = wrapped;
        setActiveIndex(wrapped);
      }, 110);
    }
  };

  // Mouse Pointer Drag Gestures inside the Phase 1 3D Carousel (PC)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (viewMode !== 'carousel' || e.pointerType === 'touch') return;
    const cs = carouselSpringRef.current;
    cs.isDragging = true;
    cs.dragStartPos = cs.pos;
    cs.dragStartX = e.clientX;
    cs.lastDragX = e.clientX;
    cs.lastDragTime = performance.now();
    cs.dragVelX = 0;
    didDragRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const cs = carouselSpringRef.current;
    if (viewMode !== 'carousel' || e.pointerType === 'touch' || !cs.isDragging) return;
    const now = performance.now();
    const dt = Math.max(4, now - cs.lastDragTime);
    const dx = e.clientX - cs.dragStartX;
    cs.dragVelX = (e.clientX - cs.lastDragX) / dt;
    cs.lastDragX = e.clientX;
    cs.lastDragTime = now;

    if (Math.abs(dx) > 8) {
      didDragRef.current = true;
    }
    cs.targetPos = cs.dragStartPos - dx / 270;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const cs = carouselSpringRef.current;
    if (viewMode !== 'carousel' || e.pointerType === 'touch' || !cs.isDragging) return;
    cs.isDragging = false;
    const dx = e.clientX - cs.dragStartX;
    const flickCards = Math.max(-1.5, Math.min(1.5, -cs.dragVelX * 0.35));

    if (Math.abs(dx) > 32 && Math.round(cs.targetPos + flickCards) === Math.round(cs.dragStartPos)) {
      cs.targetPos = Math.round(cs.dragStartPos) + (dx < 0 ? 1 : -1);
    } else {
      cs.targetPos = Math.round(cs.targetPos + flickCards);
    }
    const wrapped = mod(cs.targetPos, totalCards);
    activeIndexRef.current = wrapped;
    setActiveIndex(wrapped);
  };

  // Native 120fps Finger Touch-Swipe & Continuous Drag Gestures for Mobile
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (viewMode !== 'carousel' || e.touches.length === 0) return;
    e.stopPropagation();
    const cs = carouselSpringRef.current;
    const x = e.touches[0].clientX;
    cs.isDragging = true;
    cs.dragStartPos = cs.pos;
    cs.dragStartX = x;
    cs.lastDragX = x;
    cs.lastDragTime = performance.now();
    cs.dragVelX = 0;
    didDragRef.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const cs = carouselSpringRef.current;
    if (viewMode !== 'carousel' || !cs.isDragging || e.touches.length === 0) return;
    e.stopPropagation();
    const now = performance.now();
    const dt = Math.max(4, now - cs.lastDragTime);
    const x = e.touches[0].clientX;
    const dx = x - cs.dragStartX;
    cs.dragVelX = (x - cs.lastDragX) / dt;
    cs.lastDragX = x;
    cs.lastDragTime = now;

    if (Math.abs(dx) > 7) {
      didDragRef.current = true;
    }
    cs.targetPos = cs.dragStartPos - dx / 220;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const cs = carouselSpringRef.current;
    if (viewMode !== 'carousel' || !cs.isDragging) return;
    e.stopPropagation();
    cs.isDragging = false;
    const dx = cs.lastDragX - cs.dragStartX;
    const flickCards = Math.max(-1.5, Math.min(1.5, -cs.dragVelX * 0.32));

    if (Math.abs(dx) > 26 && Math.round(cs.targetPos + flickCards) === Math.round(cs.dragStartPos)) {
      cs.targetPos = Math.round(cs.dragStartPos) + (dx < 0 ? 1 : -1);
    } else {
      cs.targetPos = Math.round(cs.targetPos + flickCards);
    }
    const wrapped = mod(cs.targetPos, totalCards);
    activeIndexRef.current = wrapped;
    setActiveIndex(wrapped);
  };

  // Phase 3 Word-by-Word Scroll Scrub & Phase 4 Direct-DOM Seamless Pop-Out + Auto-Next Return
  useEffect(() => {
    if (viewMode !== 'expanded') return;

    const ctx = gsap.context(() => {
      if (overviewTextRef.current) {
        const words = overviewTextRef.current.querySelectorAll('.pa-scrub-word');
        gsap.set(words, { opacity: 0.25 });
        gsap.to(words, {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: overviewTextRef.current,
            start: 'top 80%',
            end: 'bottom 45%',
            scrub: true,
          },
        });
      }
    });

    const updateReturnCardsDOM = (popProgress: number) => {
      for (let idx = 0; idx < totalCards; idx++) {
        const el = returnCardRefs.current[idx];
        if (!el) continue;

        const offset = getCircularOffset(idx, activeIndex, totalCards);
        const absOffset = Math.abs(offset);
        if (absOffset > 2) continue;

        if (offset === 0) {
          el.style.transform = 'translate3d(0%, 0, 0) scale3d(1, 1, 1) rotateY(0deg)';
          el.style.opacity = '1';
        } else {
          const targetX = absOffset === 1 ? offset * 85 : offset * 155;
          const targetScale = absOffset === 1 ? 0.82 : 0.68;
          const targetOpacity = absOffset === 1 ? 0.44 : 0.18;
          const targetRotateY = absOffset === 1 ? offset * -12 : offset * -20;

          const curX = targetX * popProgress;
          const curScale = 0.78 + (targetScale - 0.78) * popProgress;
          const curOpacity = targetOpacity * popProgress;
          const curRotateY = targetRotateY * popProgress;

          el.style.transform = `translate3d(${curX.toFixed(2)}%, 0, 0) scale3d(${curScale.toFixed(4)}, ${curScale.toFixed(4)}, 1) rotateY(${curRotateY.toFixed(2)}deg)`;
          el.style.opacity = curOpacity.toFixed(3);
        }
      }
    };

    updateReturnCardsDOM(0);

    const handleExpandedScroll = () => {
      if (window.scrollY > 140) {
        setAllowSharedLayout(false);
      }

      if (!timeLoopSectionRef.current || isLoopResettingRef.current) return;
      const rect = timeLoopSectionRef.current.getBoundingClientRect();
      const vh = window.innerHeight;

      // Only compute and update DOM when #time-loop-portal-zone is near/inside viewport (Zero React setState!)
      if (rect.top <= vh * 1.1) {
        const rawPop = Math.max(0, Math.min(1, (vh * 0.68 - rect.top) / Math.max(1, vh * 0.64)));
        const easedPop = 1 - Math.pow(1 - rawPop, 3);
        updateReturnCardsDOM(easedPop);
      }

      // Zero-Stutter Handoff & Immediate Spring Glide to Next Card:
      if (rect.top <= 18 && !isLoopResettingRef.current) {
        isLoopResettingRef.current = true;
        loopCooldownUntilRef.current = performance.now() + 750;
        const nextIdx = mod(activeIndex + 1, totalCards);

        // Start the carousel spring at activeIndex (exact current visual frame) and set targetPos to activeIndex + 1
        // so frame 0 of 'carousel' has 0px jump and immediately glides smoothly to nextIdx!
        const cs = carouselSpringRef.current;
        cs.pos = activeIndex;
        cs.targetPos = activeIndex + 1;
        cs.vel = 0;
        activeIndexRef.current = nextIdx;

        setActiveIndex(nextIdx);
        setViewMode('carousel');
        instantResetScrollToTop();

        window.setTimeout(() => {
          setAllowSharedLayout(true);
        }, 550);
      }
    };

    window.addEventListener('scroll', handleExpandedScroll, { passive: true });
    return () => {
      ctx.revert();
      window.removeEventListener('scroll', handleExpandedScroll);
    };
  }, [viewMode, activeIndex, totalCards, instantResetScrollToTop]);

  const currentArea = PRACTICE_AREAS[activeIndex] || PRACTICE_AREAS[0];
  const currentMeta =
    ENRICHMENT_BY_SLUG[currentArea.slug] || ENRICHMENT_BY_SLUG['tax-law-practice-kirunda'];
  const nextIndex = mod(activeIndex + 1, totalCards);
  const nextArea = PRACTICE_AREAS[nextIndex] || PRACTICE_AREAS[0];
  const nextMeta =
    ENRICHMENT_BY_SLUG[nextArea.slug] || ENRICHMENT_BY_SLUG['tax-law-practice-kirunda'];

  const overviewWords = `${currentArea.description} ${currentMeta.executiveSummary}`.split(' ');

  return (
    <div className="min-h-screen bg-[#0c0c0e] text-white selection:bg-[#C6B39A]/30 selection:text-white">
      {/* =====================================================================
          CARD → HERO PORTAL: the clicked card lifts out of the carousel and
          morphs (position, size, radius) into the expanded hero frame, with a
          slow image settle and a single soft champagne sheen. Neighbours sink back.
         ===================================================================== */}
      <AnimatePresence>
        {portal &&
          (() => {
            const pArea = PRACTICE_AREAS[portal.idx] || PRACTICE_AREAS[0];
            return (
              <motion.div
                key={`portal-${pArea.slug}`}
                id="practice-portal-overlay"
                className="fixed z-40 overflow-hidden bg-[#171717] border border-white/20 pointer-events-none shadow-[0_40px_120px_-20px_rgba(0,0,0,0.8)]"
                initial={{
                  left: portal.from.left,
                  top: portal.from.top,
                  width: portal.from.width,
                  height: portal.from.height,
                  borderRadius: 24,
                }}
                animate={{
                  left: portal.to.left,
                  top: portal.to.top,
                  width: portal.to.width,
                  height: portal.to.height,
                  borderRadius: 28,
                }}
                exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeOut' } }}
                transition={{ duration: 0.8, ease: [0.65, 0, 0.15, 1] }}
                onAnimationComplete={handlePortalArrived}
              >
                <motion.img
                  src={pArea.heroImage}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  initial={{ scale: 1.14 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                />
                {/* Card gradient → hero gradient crossfade */}
                <motion.div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(10,10,12,0.58) 0%, rgba(10,10,12,0.18) 42%, rgba(10,10,12,0.88) 82%, rgba(10,10,12,0.96) 100%)',
                  }}
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: 'easeInOut' }}
                />
                <motion.div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(12,12,14,0.65) 0%, rgba(12,12,14,0.30) 40%, rgba(12,12,14,0.88) 80%, rgba(12,12,14,0.96) 100%)',
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, ease: 'easeInOut' }}
                />
                {/* Single soft champagne light sweep */}
                <motion.div
                  className="absolute inset-y-0 -inset-x-1/2"
                  style={{
                    background:
                      'linear-gradient(105deg, transparent 38%, rgba(198,179,154,0.16) 50%, transparent 62%)',
                  }}
                  initial={{ x: '-60%' }}
                  animate={{ x: '60%' }}
                  transition={{ duration: 0.95, ease: [0.4, 0, 0.2, 1] }}
                />
                {/* Card title lifts and dissolves as the frame opens */}
                <motion.div
                  className="absolute left-6 right-6 bottom-6 sm:left-7 sm:bottom-7"
                  initial={{ opacity: 1, y: 0 }}
                  animate={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.32, ease: 'easeOut' }}
                >
                  <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C6B39A] mb-2">
                    {pArea.tagline}
                  </div>
                  <div className="font-luxury text-2xl sm:text-3xl font-bold text-white leading-[1.08] tracking-tight">
                    {pArea.title}
                  </div>
                </motion.div>
              </motion.div>
            );
          })()}
      </AnimatePresence>
      {/* =====================================================================
          PHASE 1: THE 3D AMBIENT PRACTICE AREA CAROUSEL (MENU STATE)
         ===================================================================== */}
      {viewMode === 'carousel' && (
        <section
          id="specialties-3d-carousel-stage"
          data-lenis-prevent
          data-lenis-prevent-wheel
          data-lenis-prevent-touch
          onWheel={handleCarouselWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          className="relative w-full h-screen overflow-hidden flex flex-col justify-between pt-24 pb-8 px-4 sm:px-8 select-none cursor-grab active:cursor-grabbing"
          style={{ perspective: '1400px', touchAction: 'none' }}
        >
          {/* Dynamic Ambient Backlight (Pure GPU Multi-Stop Radial Gradient — Zero Blur Filter Stall) */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden z-0">
            <div
              className="w-[82vw] h-[82vh] rounded-full transition-all duration-500 will-change-transform"
              style={{
                opacity: 0.62,
                background: `radial-gradient(circle at 50% 50%, ${currentMeta.auraPrimary} 0%, ${currentMeta.auraSecondary} 32%, rgba(12,12,14,0) 68%)`,
              }}
            />
          </div>

          {/* Top Editorial Header Bar (Arrows Removed on Both Mobile & PC) */}
          <div className={`relative z-20 max-w-[1440px] w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-3 pt-2 transition-all duration-300 ease-out ${portal ? 'opacity-0 -translate-y-3' : ''}`}>
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.07] border border-white/15 text-[10px] font-bold uppercase tracking-[0.22em] text-[#C6B39A] mb-2">
                <span>● Interactive 3D Practice Matrix • {activeIndex + 1} of {totalCards}</span>
              </div>
              <h1 className="font-luxury text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                Practice Areas & Disciplines
              </h1>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] sm:text-xs text-white/60">
                Swipe or scroll to explore • Tap card to enter
              </span>
            </div>
          </div>

          {/* 3D Cover-Flow Perspective Card Stage (Driven at 60/120fps via Direct-DOM Spring Engine) */}
          <div className="relative z-10 flex-1 w-full max-w-[1440px] mx-auto flex items-center justify-center my-auto">
            {PRACTICE_AREAS.map((area, idx) => {
              const offset = getCircularOffset(idx, activeIndex, totalCards);
              const meta =
                ENRICHMENT_BY_SLUG[area.slug] || ENRICHMENT_BY_SLUG['tax-law-practice-kirunda'];
              const IconComp = meta.icon;

              return (
                <div
                  key={area.slug}
                  ref={(el) => {
                    carouselCardRefs.current[idx] = el;
                  }}
                  data-carousel-card-index={idx}
                  data-carousel-offset={offset}
                  onClick={(e) => {
                    if (didDragRef.current) return;
                    const curOffset = Math.round(
                      getCircularOffset(idx, Math.round(carouselSpringRef.current.targetPos), totalCards)
                    );
                    if (curOffset === 0) {
                      beginExpand(idx, e.currentTarget);
                    } else {
                      selectCardIndex(idx);
                    }
                  }}
                  style={{
                    border: '1px solid rgba(255, 255, 255, 0.16)',
                  }}
                  className="absolute w-[275px] xs:w-[300px] sm:w-[350px] lg:w-[375px] aspect-[3/4] rounded-[24px] overflow-hidden bg-[#171717] shadow-[0_24px_56px_-12px_rgba(0,0,0,0.72)] flex flex-col justify-between p-5 sm:p-7 cursor-pointer group will-change-transform"
                >
                  {/* Card Artwork Layer */}
                  <img
                    src={area.heroImage}
                    alt={area.title}
                    draggable={false}
                    className="absolute inset-0 w-full h-full object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-105 pointer-events-none"
                  />

                  {/* Multi-Stop Chiaroscuro Gradient Mask */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(10,10,12,0.58) 0%, rgba(10,10,12,0.18) 42%, rgba(10,10,12,0.88) 82%, rgba(10,10,12,0.96) 100%)',
                    }}
                  />

                  {/* Top Row: Top-Left Rounded Square Icon Badge + Top-Right Index & Metric */}
                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-[#1a1a1e]/85 border border-white/25 flex items-center justify-center text-[#C6B39A] shadow-sm">
                      <IconComp size={20} />
                    </div>

                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#121215]/85 border border-white/20 text-xs font-bold tracking-wider text-white">
                      <span className="text-[#C6B39A]">{meta.indexLabel} ✦</span>
                      <span className="text-white/90">{meta.metricBadge}</span>
                    </div>
                  </div>

                  {/* Bottom Overlay: Bold Practice Area Title + Sub-Tags Metadata Row */}
                  <div className="relative z-10 pt-10 sm:pt-12">
                    <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C6B39A] mb-2">
                      {area.tagline}
                    </div>
                    <h2 className="font-luxury text-2xl sm:text-3xl font-bold text-white leading-[1.08] tracking-tight mb-3 group-hover:text-[#C6B39A] transition-colors">
                      {area.title}
                    </h2>
                    <div className="pt-3 border-t border-white/15 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-white/80 tracking-wide truncate">
                        {meta.subTags}
                      </span>
                      <span className="w-7 h-7 rounded-full bg-[#C6B39A] text-[#171717] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Carousel Progress Pill Strip & Enter CTA */}
          <div className={`relative z-20 max-w-[1440px] w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 transition-all duration-300 ease-out ${portal ? 'opacity-0 translate-y-3' : ''}`}>
            <div className="flex items-center gap-1.5">
              {PRACTICE_AREAS.map((pa, idx) => (
                <button
                  key={pa.slug}
                  type="button"
                  onClick={() => selectCardIndex(idx)}
                  aria-label={`Select ${pa.title}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? 'w-8 bg-[#C6B39A]'
                      : 'w-2 bg-white/25 hover:bg-white/45'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => beginExpand(activeIndex)}
              id="enter-practice-area-btn"
              className="lp-pill-btn inline-flex items-center gap-2.5 pl-5 pr-2 py-1.5 rounded-full bg-[#C6B39A] text-[#171717] text-xs font-bold uppercase tracking-wider hover:bg-white shadow-lg group"
            >
              <span className="lp-pill-text">Explore {currentArea.title}</span>
              <span className="lp-pill-circle w-7 h-7 rounded-full bg-[#171717] text-[#C6B39A] flex items-center justify-center">
                <ArrowUpRight size={14} className="lp-pill-arrow" />
              </span>
            </button>
          </div>
        </section>
      )}

      {/* =====================================================================
          PHASE 2 & PHASE 3: SHARED-ELEMENT EXPANDED HERO + DEEP-DIVE CONTENT
          + PHASE 4: SEAMLESS POP-OUT & AUTO-NEXT INFINITE SCROLL RETURN
         ===================================================================== */}
      {viewMode === 'expanded' && (
        <div className="relative bg-white text-[#171717]">
          {/* Escape Hatch: Floating Icon-Only Back Arrow Button */}
          <div className="fixed bottom-6 left-6 z-40">
            <button
              type="button"
              id="escape-to-carousel-btn"
              onClick={closeToCarousel}
              aria-label="Back to Practice Areas"
              className="w-11 h-11 rounded-full bg-[#171717]/90 hover:bg-[#171717] text-[#C6B39A] hover:text-white backdrop-blur-xl border border-white/20 flex items-center justify-center shadow-[0_14px_34px_-8px_rgba(0,0,0,0.45)] transition-all hover:scale-105 group"
            >
              <ArrowLeft
                size={18}
                className="transition-transform group-hover:-translate-x-0.5"
              />
            </button>
          </div>

          {/* PHASE 2: EXPANDED HERO HEADER (width: calc(100vw - 48px), height: 75vh, border-radius: 28px) */}
          <section id="specialties-expanded-hero" className="pt-24 sm:pt-28 pb-12 px-3 sm:px-6 bg-[#0c0c0e]">
            <motion.div
              className="max-w-[1440px] w-full mx-auto min-h-[72vh] lg:h-[75vh] rounded-[28px] overflow-hidden relative flex flex-col justify-between p-6 sm:p-10 lg:p-14 border border-white/20 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.65)]"
            >
              <img
                src={currentArea.heroImage}
                alt={currentArea.title}
                loading="eager"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-[center_20%]"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(12,12,14,0.65) 0%, rgba(12,12,14,0.30) 40%, rgba(12,12,14,0.88) 80%, rgba(12,12,14,0.96) 100%)',
                }}
              />

              {/* Top Row inside Expanded Hero: Metadata Pill + Icon-Only Back Arrow */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-white/12 backdrop-blur-md border border-white/20 text-xs font-bold uppercase tracking-[0.2em] text-[#C6B39A]">
                  <span>Practice Area {currentMeta.indexLabel}</span>
                  <span className="text-white/40">•</span>
                  <span className="text-white">{currentMeta.subTags}</span>
                </div>

                <button
                  type="button"
                  id="hero-back-arrow-btn"
                  onClick={closeToCarousel}
                  aria-label="Back to Practice Areas"
                  className="w-11 h-11 rounded-full bg-white/12 hover:bg-[#C6B39A] text-white hover:text-[#171717] backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-300 hover:scale-105 group"
                >
                  <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-0.5" />
                </button>
              </div>

                                  {/* Bottom Executive Summary Reveal */}
              <motion.div
                                  initial={{ opacity: 0, y: 24 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: 0.22, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                                  className="relative z-10 max-w-4xl pt-12"
                                >
                                <div className="text-xs sm:text-sm font-bold uppercase tracking-[0.24em] text-[#C6B39A] mb-3">
                                  ● {currentArea.tagline}
                                </div>
                                <h1 className="font-luxury text-4xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[0.98] mb-5">
                                  {currentArea.title}
                                </h1>
                                <p className="text-base sm:text-lg lg:text-xl text-white/85 font-light leading-relaxed max-w-3xl">
                                  {currentMeta.executiveSummary}
                                </p>
                              </motion.div>
                            </motion.div>
          </section>

                                  {/* =================================================================
              PHASE 3: DEEP-DIVE PRACTICE AREA CONTENT (SCROLL SEQUENCE)
             ================================================================= */}

                                  {/* 3.1 OVERVIEW & CORE CAPABILITIES (Split-Column Editorial + Expandable Sub-Service Accordions) */}
                                  <section className="py-20 sm:py-28 px-4 sm:px-6 bg-white">
                                    <div className="max-w-[1440px] mx-auto">
                                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                                        {/* Left Column: Scroll-Scrubbed Editorial Statement */}
                                        <div className="lg:col-span-5 lg:sticky lg:top-28">
                                          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#9A8466] mb-4">
                                            <span>● 01 / Practice Mandate & Scope</span>
                                          </div>
                                          <p
                                            ref={overviewTextRef}
                                            className="font-luxury text-2xl sm:text-3xl lg:text-4xl font-bold text-[#171717] leading-[1.22] tracking-tight mb-8"
                                          >
                                            {overviewWords.map((word, idx) => (
                                              <span
                                                key={idx}
                                                className="pa-scrub-word inline-block mr-[0.25em] will-change-opacity"
                                              >
                                                {word}
                                              </span>
                                            ))}
                                          </p>

                                          <div className="p-6 rounded-2xl bg-[#f4f3ef] border border-[#e4e2dc] space-y-3">
                                            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9A8466]">
                                              Strategic Pillar Highlights
                                            </div>
                                            {currentMeta.scopeDetails.map((detail, idx) => (
                                              <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#333]">
                                                <CheckCircle2 size={16} className="text-[#9A8466] shrink-0 mt-0.5" />
                                                <span>{detail}</span>
                                              </div>
                                            ))}
                                          </div>
                                        </div>

                                        {/* Right Column: Expandable Sub-Service Accordions */}
                                        <div className="lg:col-span-7">
                                          <div className="text-xs font-bold uppercase tracking-[0.22em] text-[#758696] pb-4 border-b border-[#e2e2e2] mb-2">
                                            Core Capabilities & Deliverables ({currentArea.focusAreas.length} Specialised Mandates)
                                          </div>

                                          <div className="divide-y divide-[#e2e2e2] border-b border-[#e2e2e2]">
                                            {currentArea.focusAreas.map((focusTitle, idx) => {
                                              const isOpen = openScopeIdx === idx;
                                              return (
                                                <div key={idx} className="py-5">
                                                  <button
                                                    type="button"
                                                    onClick={() => setOpenScopeIdx(isOpen ? -1 : idx)}
                                                    className="w-full flex items-center justify-between gap-4 text-left group"
                                                  >
                                                    <div className="flex items-center gap-4">
                                                      <span className="text-xs font-bold text-[#9A8466] sc-nums">
                                                        0{idx + 1}
                                                      </span>
                                                      <span className="font-luxury text-xl sm:text-2xl font-bold text-[#171717] group-hover:text-[#9A8466] transition-colors">
                                                        {focusTitle}
                                                      </span>
                                                    </div>
                                                    <span
                                                      className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300 ${isOpen
                                                          ? 'bg-[#171717] text-[#C6B39A] border-[#171717] rotate-45'
                                                          : 'bg-[#f4f3ef] text-[#171717] border-[#dcd8ce] group-hover:border-[#171717]'
                                                        }`}
                                                    >
                                                      <Plus size={16} />
                                                    </span>
                                                  </button>

                                                  <AnimatePresence initial={false}>
                                                    {isOpen && (
                                                      <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                                                        className="overflow-hidden"
                                                      >
                                                        <div className="pt-4 pl-9 pr-4 text-sm sm:text-base text-[#555] leading-relaxed">
                                                          Our {currentArea.title} team provides partner-led execution on{' '}
                                                          <strong className="text-[#171717] font-semibold">
                                                            {focusTitle.toLowerCase()}
                                                          </strong>
                                                          —combining deep statutory mastery under Ugandan and EAC law with proactive commercial risk mitigation, regulatory engagement, and decisive advocacy.
                                                        </div>
                                                      </motion.div>
                                                    )}
                                                  </AnimatePresence>
                                                </div>
                                              );
                                            })}
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </section>

                                      {/* 3.2 KEY LEGAL PRECEDENTS / CASE HIGHLIGHTS (Horizontal Bento Cards) */}
                                      <section className="py-20 sm:py-24 px-4 sm:px-6 bg-[#f4f3ef] border-y border-[#e5e2da]">
                                        <div className="max-w-[1440px] mx-auto">
                                          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
                                            <div>
                                              <div className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A8466] mb-2">
                                                ● 02 / Proven Track Record
                                              </div>
                                              <h2 className="font-luxury text-3xl sm:text-5xl font-bold text-[#171717] tracking-tight">
                                                Key Legal Precedents & Case Highlights
                                              </h2>
                                            </div>
                                              <div className="text-xs uppercase tracking-widest text-[#758696] font-semibold">
                                                Representative Chambers Mandates
                                              </div>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                              {currentMeta.precedents.map((item, idx) => (
                                                <div
                                                  key={idx}
                                                  className="rounded-[24px] bg-white border border-[#e2e0d8] p-7 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group"
                                                >
                                                  <div>
                                                    <div className="flex items-center justify-between gap-2 mb-6">
                                                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#758696] px-3 py-1 rounded-full bg-[#f4f3ef]">
                                                        {item.docket}
                                                      </span>
                                                      <span className="text-xs font-bold text-[#9A8466]">
                                                        {item.metric}
                                                      </span>
                                                    </div>

                                                    <h3 className="font-luxury text-2xl font-bold text-[#171717] mb-3 group-hover:text-[#9A8466] transition-colors">
                                                      {item.title}
                                                    </h3>

                                                    <p className="text-sm text-[#555] leading-relaxed">
                                                      {item.outcome}
                                                    </p>
                                                  </div>

                                                  <div className="pt-6 mt-8 border-t border-[#eceae4] flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#171717]">
                                                    <span>Verified Outcome</span>
                                                    <span className="text-[#9A8466]">✦ {currentArea.title}</span>
                                                  </div>
                                                </div>
                                              ))}
                                            </div>
                                          </div>
                                      </section>

                                      {/* 3.3 DEDICATED PRACTICE LEAD / ATTORNEYS & LIQUID-GLASS DIRECT CONSULTATION CTA */}
                                      <section className="py-20 sm:py-28 px-4 sm:px-6 bg-white">
                                        <div className="max-w-[1440px] mx-auto space-y-16">
                                          <div>
                                            <div className="text-xs font-bold uppercase tracking-[0.22em] text-[#9A8466] mb-2">
                                              ● 03 / Dedicated Practice Leadership
                                            </div>
                                            <h2 className="font-luxury text-3xl sm:text-5xl font-bold text-[#171717] tracking-tight mb-8">
                                              Lead Advocates for {currentArea.title}
                                            </h2>

                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                              {currentArea.leadContacts.map((leadName, idx) => {
                    const advocate = ADVOCATES.find(
                                                  (a) => a.name.toLowerCase() === leadName.toLowerCase()
                                                );
                                                return (
                                                    <Link
                        key={idx}
                                                    to={advocate ? `/barristers/${advocate.slug}` : '/barristers'}
                                                    className="p-6 rounded-[24px] bg-[#f4f3ef] hover:bg-[#171717] text-[#171717] hover:text-white border border-[#e4e2dc] transition-all duration-300 flex items-center justify-between gap-4 group"
                                                  >
                                                        <div className="flex items-center gap-4">
                                                          {advocate ? (
                                                            <img
                                                              src={advocate.image}
                                                              alt={leadName}
                                                              className="w-16 h-16 rounded-2xl object-cover object-top border border-[#C6B39A]"
                                                            />
                                                          ) : (
                                                              <div className="w-16 h-16 rounded-2xl bg-[#171717] text-[#C6B39A] flex items-center justify-center font-luxury text-xl font-bold">
                                                                {leadName.charAt(0)}
                                                              </div>
                          )}
                                                              <div>
                                                                  <div className="font-luxury text-xl font-bold group-hover:text-[#C6B39A] transition-colors">
                                                                    {leadName}
                                                                  </div>
                                                                    <div className="text-xs text-[#758696] group-hover:text-white/75">
                                                                      {advocate?.role || 'Practice Lead & Counsel'}
                                                                    </div>
                                                                  </div>
                                                                </div>

                                                              <span className="w-10 h-10 rounded-full bg-white group-hover:bg-[#C6B39A] text-[#171717] flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                                                                <ArrowUpRight size={16} />
                                                              </span>
                                                            </Link>
                                                          );
                  })}
                                                        </div>
              </div>

                                                      {/* Liquid-Glass Direct Consultation CTA Banner */}
                                                      <div className="relative rounded-[28px] overflow-hidden bg-[#141416] text-white p-8 sm:p-14 border border-[#2d2d2d] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.35)] flex flex-col lg:flex-row items-center justify-between gap-8">
                                                        <div className="max-w-2xl">
                                                          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold uppercase tracking-[0.22em] text-[#C6B39A] mb-3">
                                                            <span>● Direct Chambers Instruction • {currentArea.title}</span>
                                                          </div>
                                                          <h3 className="font-luxury text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3">
                                                            Instruct our {currentArea.title} team
                                                          </h3>
                                                          <p className="text-sm sm:text-base text-white/75 font-light leading-relaxed">
                                                            Schedule a confidential partner consultation or keep scrolling downward to loop seamlessly into the next Practice Area ({nextArea.title}).
                                                          </p>
                                                        </div>

                                                        <div className="flex flex-wrap items-center gap-4 shrink-0">
                                                          <Link
                                                            to={`/specialties/${currentArea.slug}`}
                                                            className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-2"
                                                          >
                                                            <span>Full Practice Guide</span>
                                                            <ArrowUpRight size={14} />
                                                          </Link>
                                                          <Link
                                                            to="/contact"
                                                            className="lp-pill-btn inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#C6B39A] text-[#171717] text-xs font-bold uppercase tracking-wider hover:bg-white shadow-lg group"
                                                          >
                                                            <span className="lp-pill-text">BOOK A CONSULTATION</span>
                                                            <span className="lp-pill-circle w-8 h-8 rounded-full bg-[#171717] text-[#C6B39A] flex items-center justify-center">
                                                              <ArrowUpRight size={15} className="lp-pill-arrow" />
                                                            </span>
                                                          </Link>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </section>

          {/* =================================================================
              PHASE 4: SEAMLESS POP-OUT & AUTO-NEXT INFINITE SCROLL RETURN
              - No zoom effect: scrolls naturally down to the picked card (scale: 1.0)
              - Flanking neighbor cards (±1, ±2) pop out from behind the picked card to the sides in the back
              - Invisibly locks into 'carousel' at scrollY = 0 with 0px stutter and auto-scrolls to the next card
             ================================================================= */}
          <section
            ref={timeLoopSectionRef}
            id="time-loop-portal-zone"
            className="relative w-full h-screen overflow-hidden flex flex-col justify-between pt-24 pb-8 px-4 sm:px-8 bg-[#0c0c0e] select-none"
            style={{ perspective: '1400px' }}
          >
            {/* Dynamic Ambient Backlight Matching Phase 1 (Zero Blur Filter Stall) */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden z-0">
              <div
                className="w-[82vw] h-[82vh] rounded-full will-change-transform"
                style={{
                  opacity: 0.62,
                  background: `radial-gradient(circle at 50% 50%, ${currentMeta.auraPrimary} 0%, ${currentMeta.auraSecondary} 32%, rgba(12,12,14,0) 68%)`,
                }}
              />
            </div>

            {/* Top Editorial Header Bar (Identical to Phase 1 so Handoff has 0px Seam) */}
            <div className={`relative z-20 max-w-[1440px] w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-3 pt-2 transition-all duration-300 ease-out ${portal ? 'opacity-0 -translate-y-3' : ''}`}>
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.07] border border-white/15 text-[10px] font-bold uppercase tracking-[0.22em] text-[#C6B39A] mb-2">
                  <span>● Interactive 3D Practice Matrix • {activeIndex + 1} of {totalCards}</span>
                </div>
                <h2 className="font-luxury text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                  Practice Areas & Disciplines
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11px] sm:text-xs text-white/60">
                  Swipe or scroll to explore • Tap card to enter
                </span>
              </div>
            </div>

            {/* 3D Card Stage: Picked Card in Center (No Zoom), Neighbors Pop Out of Sides in the Back via Direct-DOM Refs */}
            <div className="relative z-10 flex-1 w-full max-w-[1440px] mx-auto flex items-center justify-center my-auto">
              {PRACTICE_AREAS.map((area, idx) => {
                const offset = getCircularOffset(idx, activeIndex, totalCards);
                const absOffset = Math.abs(offset);
                const meta =
                  ENRICHMENT_BY_SLUG[area.slug] ||
                  ENRICHMENT_BY_SLUG['tax-law-practice-kirunda'];
                const IconComp = meta.icon;

                if (absOffset > 2) return null;

                const zIndex = Math.max(0, Math.round(20 - absOffset * 6));
                const isPickedCard = offset === 0;

                return (
                  <div
                    key={area.slug}
                    ref={(el) => {
                      returnCardRefs.current[idx] = el;
                    }}
                    style={{
                      zIndex,
                      transform: isPickedCard
                        ? 'translate3d(0%, 0, 0) scale3d(1, 1, 1) rotateY(0deg)'
                        : 'translate3d(0%, 0, 0) scale3d(0.78, 0.78, 1) rotateY(0deg)',
                      opacity: isPickedCard ? 1 : 0,
                      border: isPickedCard
                        ? '1px solid rgba(255, 255, 255, 0.28)'
                        : '1px solid rgba(255, 255, 255, 0.11)',
                    }}
                    className="absolute w-[275px] xs:w-[300px] sm:w-[350px] lg:w-[375px] aspect-[3/4] rounded-[24px] overflow-hidden bg-[#171717] shadow-[0_24px_56px_-12px_rgba(0,0,0,0.72)] flex flex-col justify-between p-5 sm:p-7 will-change-transform"
                  >
                    <img
                      src={area.heroImage}
                      alt={area.title}
                      loading="eager"
                      decoding="async"
                      draggable={false}
                      className="absolute inset-0 w-full h-full object-cover object-[center_20%] pointer-events-none"
                    />
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(10,10,12,0.58) 0%, rgba(10,10,12,0.18) 42%, rgba(10,10,12,0.88) 82%, rgba(10,10,12,0.96) 100%)',
                      }}
                    />

                    <div className="relative z-10 flex items-center justify-between gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-[#1a1a1e]/85 border border-white/25 flex items-center justify-center text-[#C6B39A] shadow-sm">
                        <IconComp size={20} />
                      </div>
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#121215]/85 border border-white/20 text-xs font-bold tracking-wider text-white">
                        <span className="text-[#C6B39A]">{meta.indexLabel} ✦</span>
                        <span className="text-white/90">{meta.metricBadge}</span>
                      </div>
                    </div>

                    <div className="relative z-10 pt-10 sm:pt-12">
                      <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C6B39A] mb-2">
                        {area.tagline}
                      </div>
                      <h3 className="font-luxury text-2xl sm:text-3xl font-bold text-white leading-[1.08] tracking-tight mb-3">
                        {area.title}
                      </h3>
                      <div className="pt-3 border-t border-white/15 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-medium text-white/80 tracking-wide truncate">
                          {meta.subTags}
                        </span>
                        <span className="w-7 h-7 rounded-full bg-[#C6B39A] text-[#171717] flex items-center justify-center shrink-0">
                          <ArrowUpRight size={14} />
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Carousel Progress Pill Strip & Enter CTA (Identical to Phase 1) */}
            <div className={`relative z-20 max-w-[1440px] w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 transition-all duration-300 ease-out ${portal ? 'opacity-0 translate-y-3' : ''}`}>
              <div className="flex items-center gap-1.5">
                {PRACTICE_AREAS.map((pa, idx) => (
                  <span
                    key={pa.slug}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === activeIndex ? 'w-8 bg-[#C6B39A]' : 'w-2 bg-white/25'
                    }`}
                  />
                ))}
              </div>

              <div className="lp-pill-btn inline-flex items-center gap-2.5 pl-5 pr-2 py-1.5 rounded-full bg-[#C6B39A] text-[#171717] text-xs font-bold uppercase tracking-wider shadow-lg">
                <span className="lp-pill-text">Explore {currentArea.title}</span>
                <span className="lp-pill-circle w-7 h-7 rounded-full bg-[#171717] text-[#C6B39A] flex items-center justify-center">
                  <ArrowUpRight size={14} className="lp-pill-arrow" />
                </span>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
