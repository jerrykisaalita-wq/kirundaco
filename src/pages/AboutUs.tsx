import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Shield,
  Users,
  Award,
  Scale,
  Globe,
  MapPin,
  Phone,
  Mail,
  Quote,
  BookOpen,
  GraduationCap,
  Compass,
} from '../components/ProIcons';
import { FIRM_INFO, ADVOCATES } from '../data/firmData';
import { FancyHeadline } from '../components/KineticTypography';

interface VisionPillar {
  number: string;
  title: string;
  description: string;
}

interface CoreServicePillar {
  title: string;
  tagline: string;
  description: string;
  icon: 'shield' | 'scale' | 'compass' | 'award';
}

interface UgandaStat {
  value: string;
  label: string;
  detail: string;
}

interface TeamRosterMember {
  name: string;
  role: string;
  slug: string;
}

const VISION_PILLARS: VisionPillar[] = [
  {
    number: '01',
    title: 'The Practice of Law is an Honourable Profession',
    description:
      'We are continually aware of our dual obligation to vigorously represent our clients and maintain the honour and dignity of our justice system. We are committed to building a profession where members of the Bar serve as trusted confidantes whose first interest is the personal and financial well-being of their clients.',
  },
  {
    number: '02',
    title: 'Responsible Capitalism Benefits Society',
    description:
      'We are committed to using the law and our justice system to create an environment in which the health and creativity of individuals and entities can thrive. We believe in the balance our laws strike between marketplace competition, intellectual property rights, and the protection of the public.',
  },
  {
    number: '03',
    title: 'Always Negotiate Win-Win Deals',
    description:
      'Our commitment to our clients is that every agreement they enter into should be a sound deal for all involved. This prevents breakdowns later and reflects sound business practice. When others struggle to see the forest for the trees, we keep our eye on the forest.',
  },
  {
    number: '04',
    title: 'People Should Do What They Love',
    description:
      'Our greatest pleasure is being of service. Through efficient, economic, intelligent counsel and a wealth of relevant experience, we help our clients exceed their goals while focusing on what they do best. We do what we do so that you are secure and free to do what you love.',
  },
];

const CORE_SERVICE_PILLARS: CoreServicePillar[] = [
  {
    title: 'Advisory',
    tagline: 'Governance, Transactions & Strategy',
    description:
      'Whether resolving complex shareholder disputes or streamlining corporate governance, we pair sharp business acumen with legal acuity. We have counseled some of the largest and fastest-growing enterprises in the market on navigating commercial transformation.',
    icon: 'shield',
  },
  {
    title: 'Disputes',
    tagline: 'Litigation, Arbitration & Pro Bono',
    description:
      'We approach complex disputes with innovative strategies built on experience, efficiency, and competitive legal costs—always aligned with the client’s strategic objectives. While deeply committed to amicable resolution and ADR, especially arbitration, we also maintain an active pro bono practice to give back to society.',
    icon: 'scale',
  },
  {
    title: 'Law, Science & Technology',
    tagline: 'IP, Biotech, Software & Emerging Ventures',
    description:
      'From intellectual property strategies and software licensing, development contracts, and SLAs to patenting, licensing, and regulatory compliance across biotechnology, pharmaceuticals, and medical innovations, we also champion young innovation businesses from incorporation to global market penetration.',
    icon: 'compass',
  },
  {
    title: 'Tax',
    tagline: 'Compliance, Planning & Cross-Border Regimes',
    description:
      'We deliver comprehensive tax compliance, strategic tax planning, and clear advisory across local, regional, and international tax regimes—enabling organizations and individuals to structure operations effectively and maximize lawful tax-related benefits.',
    icon: 'award',
  },
];

const UGANDA_STATS: UgandaStat[] = [
  {
    value: '~7%',
    label: 'Resilient Economic Growth',
    detail: 'Sustained reform-driven expansion across the past decade despite global and regional headwinds.',
  },
  {
    value: '41.65%',
    label: 'Services Sector Share of GDP',
    detail: 'Reflecting Uganda’s structural evolution into a diversified, services-led regional economy.',
  },
  {
    value: '24%',
    label: 'Agriculture Share of GDP (2022)',
    detail: 'Transformed from 56% in 1986, complemented by fertile soils, copper, cobalt, and energy reserves.',
  },
];

const TEAM_ROSTER_2026: TeamRosterMember[] = [
  { name: 'Olga Karungi', role: 'Advocate, Senior Associate', slug: 'olga-karungi' },
  { name: 'Moses Muziki', role: 'Advocate, Senior Associate', slug: 'muziki-moses' },
  { name: 'Sheilagh Watuwa Nakityo Kirunda', role: 'Advocate, Special Counsel', slug: 'sheilagh-watuwa-nakityo-kirunda' },
  { name: 'Lillian Drabo', role: 'Advocate, Special Counsel', slug: 'lillian-drabo' },
  { name: 'Victoria Kirunda Kobel', role: 'Advocate, Special Counsel', slug: 'victoria-kirunda-kobel' },
  { name: 'Daniel Ntende', role: 'Advocate, Legal Associate', slug: 'ntende-j-daniel' },
  { name: 'Okello Owiny David', role: 'Advocate, Legal Associate', slug: 'david-okello-owiny' },
  { name: 'Mawanda Michelle Grace', role: 'Advocate, Legal Associate', slug: 'mawanda-michelle' },
  { name: 'Mwondha Dean Micheal', role: 'Advocate, Legal Associate', slug: 'mwondha-dean-micheal' },
  { name: 'Muhamed Kamanyire', role: 'Legal Clerk', slug: 'kamanyire-muhamad' },
  { name: 'Bridget Paaya', role: 'Administrator', slug: 'bridget-paaya' },
  { name: 'Robert Makoha Wanjere', role: 'Accountant', slug: 'robert-makoha-wanjere' },
];

const renderPillarIcon = (icon: CoreServicePillar['icon']) => {
  switch (icon) {
    case 'shield':
      return <Shield size={20} className="text-[#C6B39A]" />;
    case 'scale':
      return <Scale size={20} className="text-[#C6B39A]" />;
    case 'compass':
      return <Compass size={20} className="text-[#C6B39A]" />;
    case 'award':
      return <Award size={20} className="text-[#C6B39A]" />;
  }
};

export const AboutUs: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* 1. About Chambers Hero: Pure Matching Obsidian-Black (#08090d) + Right-Aligned Team Collage */}
      <section className="relative bg-[#08090d] text-white pt-32 sm:pt-36 lg:pt-40 pb-14 lg:pb-20 px-6 overflow-hidden border-b border-[#1c1d22]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center" data-sc-in>
          <div className="lg:col-span-6 relative z-10">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-4">
              ● About Chambers — African Roots, Global Perspective
            </div>
            <FancyHeadline
              text={`${ADVOCATES.length} Specialized Advocates & Counsel`}
              className="font-luxury text-4xl sm:text-6xl font-bold tracking-tight text-white mb-4 leading-tight"
              accentWords={['Advocates', 'Counsel']}
              delay={0.08}
            />
            <p className="text-lg text-white/80 font-light leading-relaxed mb-8">
              Kirunda &amp; Co. Advocates brings together a wealth of expertise in the practice of law to serve alongside clients as a trusted adviser—delivering timely, cost-effective counsel across Disputes, Advisory, Law, Science &amp; Technology, and Tax.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/barristers"
                data-sc-magnet="0.22"
                className="px-7 py-3.5 bg-[#C6B39A] text-[#272727] text-xs font-bold uppercase tracking-wider rounded-full hover:bg-white transition-all duration-300 shadow"
              >
                View Current Members
              </Link>
              <Link
                to="/contact"
                data-sc-magnet="0.18"
                className="px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-wider rounded-full border border-white/20 backdrop-blur-xl transition-all duration-300 flex items-center gap-2"
              >
                <span className="text-[#C6B39A]">●</span>
                <span>Contact Chambers</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[500px] lg:max-w-[560px]">
              <img
                src="/images/firm/kirunda-about-team-hero.jpg"
                alt="Kirunda & Co. Advocates Leadership and Practice Team"
                loading="eager"
                decoding="async"
                className="w-full h-auto object-contain block select-none"
              />
              {/* Soft edge gradients to melt the portrait collage seamlessly into #08090d */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08090d] via-transparent to-transparent w-16" />
              <div className="pointer-events-none absolute inset-y-0 right-0 bg-gradient-to-l from-[#08090d] via-transparent to-transparent w-14" />
              <div className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-[#08090d] via-transparent to-transparent h-12" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08090d] via-transparent to-transparent h-16" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Brief Corporate Background & Identity */}
      <section className="py-24 bg-white border-b border-[#e2e2e2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left sticky column */}
            <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-6" data-sc-in>
              <div>
                <div className="text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-2">
                  ● Firm Heritage
                </div>
                <h2
                  className="font-luxury text-3xl sm:text-4xl font-bold text-[#272727] tracking-tight leading-snug"
                  data-sc-kinetic="lines"
                >
                  Independent advocacy rooted in technical excellence.
                </h2>
              </div>

              <div
                className="p-7 bg-[#fafafa] border border-[#e2e2e2] rounded-2xl shadow-sm card-hover-effect"
                data-sc-spotlight
                data-sc-spine
              >
                <div className="text-xs font-bold uppercase tracking-wider text-[#272727] mb-2">
                  Instruction &amp; Briefing
                </div>
                <p className="text-xs text-[#555] leading-relaxed mb-4 font-light">
                  Briefs are accepted from solicitors&apos; firms, in-house counsel, and international practices. Enquiries regarding our Advocates&apos; availability and fee arrangements should be directed to our Practice Administrator.
                </p>
                <Link
                  to="/contact"
                  className="text-xs font-bold text-[#C6B39A] hover:underline flex items-center gap-1.5"
                >
                  <span>Contact Chambers</span>
                  <ArrowRight size={13} />
                </Link>
              </div>

              <div className="p-6 bg-[#08090d] text-white rounded-2xl border border-[#1c1d22]">
                <div className="text-[11px] uppercase tracking-luxury text-[#C6B39A] font-bold mb-2">
                  Corporate Ethos
                </div>
                <p className="font-luxury text-lg font-semibold text-white mb-2">
                  African Roots, Global Perspective
                </p>
                <p className="text-xs text-white/75 font-light leading-relaxed">
                  We guarantee quality of service and client satisfaction—walking with you every step of the way to meet your overarching objectives.
                </p>
              </div>
            </div>

            {/* Right detailed story */}
            <div className="lg:col-span-8 space-y-10 text-[#444] text-base leading-relaxed font-light">
              <div data-sc-in>
                <h3 className="font-luxury text-2xl font-bold text-[#272727] mb-4 pb-2 border-b border-[#ececec]" data-sc-rule>
                  Brief Corporate Background
                </h3>

                <blockquote className="my-6 pl-5 border-l-2 border-[#C6B39A] bg-[#fafafa] py-4 pr-5 rounded-r-xl">
                  <p className="font-luxury text-lg sm:text-xl text-[#272727] italic leading-relaxed">
                    &ldquo;Our goal is to work alongside our clients as a trusted adviser, providing the support they need to thrive in this dynamic economic environment.&rdquo;
                  </p>
                </blockquote>

                <p className="mb-4 text-[#272727] font-normal leading-relaxed" data-sc-scrub-text>
                  Bringing together a wealth of expertise in the practice of law, Kirunda &amp; Co. Advocates provides a comprehensive suite of legal services for entities and individuals. While our roots are East African, we work alongside our clients as trusted advisers to provide the support they need to thrive in an ever-changing global landscape.
                </p>
                <p className="mb-4">
                  Our team works closely with clients to understand their objectives and tailor legal solutions that meet their specific needs. We pride ourselves on delivering excellent legal advice in a timely and cost-effective manner, staying alive to emerging sector trends and our clients&apos; need to maximize the opportunities these changes present.
                </p>
                <p>
                  We do not offer just legal services; rather, we walk with our clients every step of the way to meet their overarching objectives. Our culture and the hallmark of our practice is quality service and excellence—anchored in a specialized focus on Disputes, Advisory, Law, Science and Technology, and Tax.
                </p>
              </div>

              {/* Architectural Graphic Accent */}
              <div
                className="rounded-2xl overflow-hidden border border-[#e2e2e2] shadow-sm"
                data-sc-reveal="frame"
              >
                <img
                  src="/images/editorial/chambers-kampala-reception.jpg"
                  alt="Kirunda & Co. Advocates Kampala Chambers"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-80 sm:h-96 object-cover object-center sc-reveal-media"
                />
                <div className="p-3 bg-[#fafafa] text-[11px] text-[#758696] text-right font-medium">
                  Kirunda &amp; Co. Advocates • Kampala Chambers
                </div>
              </div>

              <div data-sc-in>
                <h3 className="font-luxury text-2xl font-bold text-[#272727] mb-3 pb-2 border-b border-[#ececec]" data-sc-rule>
                  A Culture of Dialogue, Resolution &amp; Pro Bono
                </h3>
                <p className="mb-4">
                  While our litigators are formidable advocates in complex commercial and constitutional disputes, our philosophy strongly favours amicable resolution and alternative dispute resolution mechanisms, especially arbitration. We believe the strongest legal outcomes resolve complexity efficiently while preserving commercial relationships.
                </p>
                <p>
                  Alongside commercial advocacy, we maintain an active pro bono commitment—using our time and legal training to give back meaningfully to society and advance access to justice across Uganda and the region.
                </p>
              </div>

              <div data-sc-in>
                <h3 className="font-luxury text-2xl font-bold text-[#272727] mb-3 pb-2 border-b border-[#ececec]" data-sc-rule>
                  Commitment to Professional Standards
                </h3>
                <p className="mb-4">
                  Kirunda &amp; Co. is firmly committed to equal opportunity, ethical transparency, and continuous professional development. We strictly adhere to the guidelines of the Uganda Law Society, the East Africa Law Society, and the Chartered Institute of Arbitrators.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6" data-sc-stagger="80">
                  <div className="flex items-start gap-3 p-5 bg-[#fafafa] border border-[#e2e2e2] rounded-xl card-hover-effect" data-sc-spotlight>
                    <CheckCircle2 size={18} className="text-[#C6B39A] shrink-0 mt-0.5" />
                    <div className="text-xs text-[#555]">
                      <strong className="text-[#272727] block mb-1 text-sm font-semibold">Ethical Fee Transparency</strong>
                      Clear, upfront fee arrangements, competitive legal costs, and task-based budgets.
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-5 bg-[#fafafa] border border-[#e2e2e2] rounded-xl card-hover-effect" data-sc-spotlight>
                    <CheckCircle2 size={18} className="text-[#C6B39A] shrink-0 mt-0.5" />
                    <div className="text-xs text-[#555]">
                      <strong className="text-[#272727] block mb-1 text-sm font-semibold">Equitable Briefing Policy</strong>
                      Fostering diversity, merit, and equal opportunity at the Bar.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Vision (4-Pillar Grid + Dual Obligation Banner) */}
      <section className="py-24 bg-[#fafafa] border-b border-[#e2e2e2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-12" data-sc-in>
            <div className="text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-2">
              ● Our Vision
            </div>
            <h2
              className="font-luxury text-3xl sm:text-5xl font-bold text-[#272727] tracking-tight leading-tight mb-4"
              data-sc-kinetic="lines"
            >
              Principled Counsel Built for Enduring Impact
            </h2>
            <p className="text-base text-[#555] font-light leading-relaxed">
              The superior quality, service, and ultimate success of Kirunda &amp; Co. Advocates can be directly attributed to our vision for the future and four foundational convictions that govern our chambers.
            </p>
          </div>

          {/* Featured Dual Obligation Banner */}
          <div
            className="bg-[#08090d] text-white rounded-3xl p-8 sm:p-10 mb-10 border border-[#1c1d22] relative overflow-hidden"
            data-sc-in
          >
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="w-12 h-12 rounded-2xl bg-[#C6B39A]/15 border border-[#C6B39A]/30 flex items-center justify-center shrink-0">
                <Quote size={22} className="text-[#C6B39A]" />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-luxury text-[#C6B39A] font-bold mb-2">
                  Dual Obligation at the Bar
                </div>
                <p className="font-luxury text-xl sm:text-2xl text-white font-medium leading-relaxed">
                  &ldquo;We are continually aware of our dual obligation to vigorously represent our clients, and maintain the honour and dignity of our justice system.&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* 2x2 Vision Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-sc-stagger="80">
            {VISION_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="p-8 bg-white border border-[#e2e2e2] rounded-2xl shadow-sm card-hover-effect flex flex-col justify-between"
                data-sc-spotlight
              >
                <div>
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#efefef]">
                    <span className="font-luxury text-2xl font-bold text-[#C6B39A]">
                      {pillar.number}
                    </span>
                    <span className="text-[11px] uppercase tracking-wider text-[#758696] font-semibold">
                      Guiding Principle
                    </span>
                  </div>
                  <h3 className="font-luxury text-xl font-bold text-[#272727] mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#555] font-light leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Service Range */}
      <section className="py-24 bg-white border-b border-[#e2e2e2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12" data-sc-in>
            <div className="lg:col-span-7">
              <div className="text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-2">
                ● Our Service Range
              </div>
              <h2
                className="font-luxury text-3xl sm:text-5xl font-bold text-[#272727] tracking-tight leading-tight"
                data-sc-kinetic="lines"
              >
                African Roots, Global Perspective
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm text-[#555] font-light leading-relaxed">
                Many of our clients seek to maximize opportunities across emerging economies. Our practical business-oriented approach focuses first on your growth needs and second on sustaining that growth—treating every legal challenge as our own to resolve, not merely a task to complete.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12" data-sc-stagger="80">
            {CORE_SERVICE_PILLARS.map((service) => (
              <div
                key={service.title}
                className="p-8 bg-[#fafafa] border border-[#e2e2e2] rounded-2xl shadow-sm card-hover-effect"
                data-sc-spotlight
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-[#08090d] flex items-center justify-center shrink-0">
                    {renderPillarIcon(service.icon)}
                  </div>
                  <div>
                    <h3 className="font-luxury text-xl font-bold text-[#272727]">
                      {service.title}
                    </h3>
                    <div className="text-xs text-[#8f795b] font-medium">
                      {service.tagline}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-[#555] font-light leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="flex justify-center" data-sc-in>
            <Link
              to="/specialties"
              data-sc-magnet="0.22"
              className="px-8 py-4 bg-[#272727] text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-[#C6B39A] hover:text-[#272727] transition-all duration-300 flex items-center gap-2 shadow"
            >
              <BookOpen size={15} />
              <span>Explore All Practice Areas</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Where We Are — Kampala & East African Economic Context */}
      <section className="py-24 bg-[#08090d] text-white border-b border-[#1c1d22]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6" data-sc-in>
              <div className="text-xs uppercase tracking-luxury text-[#C6B39A] font-bold">
                ● Where We Are
              </div>
              <h2
                className="font-luxury text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight"
                data-sc-kinetic="lines"
              >
                Kololo, Kampala — Gateway to East Africa
              </h2>
              <p className="text-base text-white/80 font-light leading-relaxed">
                Kirunda &amp; Co. Advocates is headquartered in Kololo, an upscale commercial and diplomatic neighborhood within Kampala city&apos;s Central Business District, the capital city of the Republic of Uganda.
              </p>
              <p className="text-sm text-white/70 font-light leading-relaxed">
                Positioned across the Equator in East Africa, Uganda borders Kenya to the east, South Sudan to the north, the Democratic Republic of the Congo to the west, Rwanda to the southwest, and Tanzania to the south—encompassing a substantial portion of Lake Victoria, the source of the River Nile.
              </p>
              <p className="text-sm text-white/70 font-light leading-relaxed">
                Driven by sustained Government economic reforms, Uganda has transformed from a predominantly agricultural economy in 1986 into a dynamic, services-led regional market backed by fertile soils, copper, cobalt, and untapped crude oil and natural gas reserves—creating deep opportunities for domestic and cross-border investment.
              </p>

              {/* 3 Stat Callouts */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                {UGANDA_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="p-5 rounded-2xl bg-white/5 border border-white/10"
                  >
                    <div className="font-luxury text-3xl font-bold text-[#C6B39A] mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs font-semibold text-white mb-1.5">
                      {stat.label}
                    </div>
                    <p className="text-[11px] text-white/65 font-light leading-relaxed">
                      {stat.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Chambers Coordinates Card */}
            <div className="lg:col-span-5" data-sc-in>
              <div className="p-8 rounded-3xl bg-white/[0.04] border border-white/15 backdrop-blur-sm space-y-6">
                <div>
                  <div className="text-[11px] uppercase tracking-luxury text-[#C6B39A] font-bold mb-2">
                    Chambers Coordinates
                  </div>
                  <h3 className="font-luxury text-2xl font-bold text-white">
                    {FIRM_INFO.name}
                  </h3>
                  <p className="text-xs text-white/60 mt-1">
                    Kololo Chambers, Kampala, Uganda
                  </p>
                </div>

                <div className="space-y-4 text-sm text-white/80 font-light border-t border-white/10 pt-5">
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="text-[#C6B39A] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-white font-medium">Head Office</div>
                      <div>Suite 5, Plots 5-7, Coral Crescent, Kololo</div>
                      <div className="text-white/60">Kampala, Uganda</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone size={18} className="text-[#C6B39A] shrink-0" />
                    <a href="tel:+256414255656" className="hover:text-[#C6B39A] transition-colors">
                      +256 414 255 656
                    </a>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail size={18} className="text-[#C6B39A] shrink-0" />
                    <a href={`mailto:${FIRM_INFO.email}`} className="hover:text-[#C6B39A] transition-colors">
                      {FIRM_INFO.email}
                    </a>
                  </div>

                  <div className="flex items-center gap-3">
                    <Globe size={18} className="text-[#C6B39A] shrink-0" />
                    <span>www.kirundaco.com</span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    to="/contact"
                    data-sc-magnet="0.2"
                    className="w-full py-3.5 px-6 bg-[#C6B39A] text-[#272727] text-xs font-bold uppercase tracking-wider rounded-full hover:bg-white transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <span>Schedule a Consultation</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Managing Partner Spotlight & 2026 Practice Team */}
      <section className="py-24 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Managing Partner Bio Card (from Profile Page 12, text-forward, no PDF images) */}
          <div
            className="bg-white border border-[#e2e2e2] rounded-3xl p-8 sm:p-10 mb-20 shadow-sm"
            data-sc-in
          >
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 pb-8 border-b border-[#ececec]">
              <div>
                <div className="text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-2">
                  ● Founding &amp; Managing Partner
                </div>
                <h2 className="font-luxury text-3xl sm:text-4xl font-bold text-[#272727] tracking-tight mb-2">
                  Robert Kirunda
                </h2>
                <p className="text-xs sm:text-sm text-[#758696] font-medium">
                  LL.B (Hons), Mak • LL.M, Stanford Law School • LL.M (Cum Laude), UWC • Dip. L.P, LDC • Ph.D. Commercial Law Studies, UCT
                </p>
              </div>
              <Link
                to="/barristers/robert-kirunda"
                data-sc-magnet="0.2"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#272727] text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-[#C6B39A] hover:text-[#272727] transition-all duration-300 shrink-0 self-start"
              >
                <span>View Full Profile</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <p className="text-sm sm:text-base text-[#444] font-light leading-relaxed my-6">
              Robert Kirunda is the Founding and Managing Partner of Kirunda &amp; Co. Advocates, bringing nearly two decades of advisory experience on complex, multi-sectoral domestic and international transactions, constitutional litigation, and cross-border dispute resolution.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-6 rounded-2xl bg-[#fafafa] border border-[#e2e2e2]">
                <div className="flex items-center gap-2.5 text-[#272727] font-semibold text-sm mb-2">
                  <Compass size={17} className="text-[#C6B39A] shrink-0" />
                  <span>Emerging Tech &amp; IP Policy</span>
                </div>
                <p className="text-xs text-[#555] font-light leading-relaxed">
                  Contributed to developing Uganda&apos;s National 4IR Strategy, led the legal and policy audit of the Science, Technology &amp; Innovation sector, and serves as a recognized IP agent of ARIPO.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#fafafa] border border-[#e2e2e2]">
                <div className="flex items-center gap-2.5 text-[#272727] font-semibold text-sm mb-2">
                  <Scale size={17} className="text-[#C6B39A] shrink-0" />
                  <span>Disputes &amp; Arbitration</span>
                </div>
                <p className="text-xs text-[#555] font-light leading-relaxed">
                  Advocate of the Courts of Judicature in Uganda, accredited CIArb arbitrator, counsel and arbitrator in multimillion-dollar disputes, and co-head of the Uganda Law Society Arbitration Law cluster.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#fafafa] border border-[#e2e2e2]">
                <div className="flex items-center gap-2.5 text-[#272727] font-semibold text-sm mb-2">
                  <GraduationCap size={17} className="text-[#C6B39A] shrink-0" />
                  <span>Academic Leadership</span>
                </div>
                <p className="text-xs text-[#555] font-light leading-relaxed">
                  Lectures at Makerere University School of Law and serves as Convener of the Centre for Law and Emerging Technologies (CLET), alongside advanced research across Stanford, UWC, and UCT.
                </p>
              </div>
            </div>
          </div>

          {/* Practice Team Roster Callout */}
          <div data-sc-in>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-2">
                <Users size={14} className="text-[#C6B39A]" />
                <span>The Practice Team</span>
              </div>
              <h2
                className="font-luxury text-4xl font-bold text-[#272727] tracking-tight"
                data-sc-kinetic="lines"
              >
                The Wind Beneath Our Wings
              </h2>
              <p className="text-sm text-[#555] mt-3 font-light">
                We guarantee quality of service and client satisfaction—backed by dedicated Special Counsel, Senior Associates, Legal Associates, clerking, and chambers administration.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-5xl mx-auto mb-12 overflow-visible">
              {TEAM_ROSTER_2026.map((member) => {
                const matchedAdvocate = ADVOCATES.find((a) => a.slug === member.slug);
                const portraitSrc = matchedAdvocate?.image;

                return (
                  <Link
                    key={member.slug}
                    to={`/barristers/${member.slug}`}
                    className="group relative z-10 hover:z-50 focus-visible:z-50 bg-white border border-[#e2e2e2] hover:border-[#C6B39A] hover:shadow-md rounded-xl px-4 py-3.5 flex items-center justify-between gap-3 shadow-xs transition-all duration-300"
                  >
                    {/* Floating Portrait Reveal Above Card on Hover / Focus */}
                    {portraitSrc && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none hidden sm:block absolute bottom-full left-1/2 -translate-x-1/2 mb-3 z-50 w-36 opacity-0 scale-95 translate-y-2 group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:scale-100 group-focus-visible:translate-y-0 transition-all duration-300 ease-out"
                      >
                        <div className="bg-white rounded-2xl overflow-hidden border border-[#e2e2e2] shadow-[0_22px_48px_-12px_rgba(0,0,0,0.28)]">
                          <div className="aspect-[3/4] bg-white overflow-hidden">
                            <img
                              src={portraitSrc}
                              alt={member.name}
                              loading="eager"
                              decoding="async"
                              className="w-full h-full object-cover object-top"
                            />
                          </div>
                          <div className="px-2.5 py-2 bg-[#fafafa] border-t border-[#efefef] text-center">
                            <div className="font-luxury text-xs font-bold text-[#272727] truncate">
                              {member.name}
                            </div>
                            <div className="text-[10px] uppercase tracking-wider text-[#9A8466] font-semibold">
                              View Profile &rarr;
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="min-w-0">
                      <div className="font-luxury text-sm font-bold text-[#272727] group-hover:text-[#9A8466] transition-colors truncate">
                        {member.name}
                      </div>
                      <div className="text-xs text-[#758696] font-light truncate">
                        {member.role}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <ArrowRight
                        size={14}
                        className="text-[#C6B39A] opacity-70 sm:opacity-0 sm:-translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-300"
                      />
                      <span className="w-2 h-2 rounded-full bg-[#C6B39A] group-hover:scale-125 transition-transform" />
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="flex justify-center">
              <Link
                to="/barristers"
                data-sc-magnet="0.24"
                className="px-8 py-4 bg-[#272727] text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-[#C6B39A] hover:text-[#272727] transition-all duration-300 flex items-center gap-2 shadow"
              >
                <span>Explore All Advocate Profiles</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
