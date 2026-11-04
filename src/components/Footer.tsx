import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Linkedin, Twitter, ArrowUpRight } from './ProIcons';
import { FIRM_INFO, PRACTICE_AREAS } from '../data/firmData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#272727] text-white pt-16 pb-12 border-t border-[#383838]">
      {/* Top Acknowledgement Bar */}
      <div className="max-w-7xl mx-auto px-6 pb-12 border-b border-[#383838]">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img 
              src={FIRM_INFO.logo} 
              alt={FIRM_INFO.name} 
              className="h-12 w-auto object-contain brightness-0 invert opacity-90"
            />
            <div>
              <h2 className="text-xl font-bold tracking-tight text-white">{FIRM_INFO.name}</h2>
              <p className="text-xs uppercase tracking-widest text-[#C6B39A]">
                Commercial Law Firm & Dispute Counsel • Kampala, Uganda
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <a
              href={FIRM_INFO.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-[#C6B39A] hover:bg-[#C6B39A]/10 transition-all duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={FIRM_INFO.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:text-white hover:border-[#C6B39A] hover:bg-[#C6B39A]/10 transition-all duration-200"
              aria-label="Twitter / X"
            >
              <Twitter size={18} />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-[#C6B39A] text-[#272727] rounded hover:bg-white transition-colors"
            >
              <span>Brief Chambers</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* 4-Column Directory Grid */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-[#383838]">
        {/* Column 1: Chambers Heritage */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#C6B39A] mb-5">
            About Chambers
          </h3>
          <p className="text-sm text-[#aaadb0] leading-relaxed mb-4">
            Kirunda & Co. Advocates delivers trusted legal counsel and exceptional advocacy across high-value disputes, tax law, emerging technology, and infrastructure development.
          </p>
          <div className="text-xs text-[#C6B39A] font-medium tracking-wide">
            "What we do best — We move with you!"
          </div>
        </div>

        {/* Column 2: Navigation Links */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#C6B39A] mb-5">
            Directory
          </h3>
          <ul className="space-y-2.5 text-sm text-[#aaadb0]">
            <li>
              <Link to="/about-us" className="hover:text-white transition-colors">About Us</Link>
            </li>
            <li>
              <Link to="/barristers" className="hover:text-white transition-colors">Advocates & Counsel</Link>
            </li>
            <li>
              <Link to="/specialties" className="hover:text-white transition-colors">Practice Areas</Link>
            </li>
            <li>
              <Link to="/international" className="hover:text-white transition-colors">EAC Regional Integration</Link>
            </li>
            <li>
              <Link to="/clerk" className="hover:text-white transition-colors">Practice Administration</Link>
            </li>
            <li>
              <Link to="/readership" className="hover:text-white transition-colors">Pupillage & Careers</Link>
            </li>
            <li>
              <Link to="/insights" className="hover:text-white transition-colors">Insights & Legal Digests</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white transition-colors">Contact Registry</Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Core Disciplines */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#C6B39A] mb-5">
            Practice Disciplines
          </h3>
          <ul className="space-y-2.5 text-sm text-[#aaadb0]">
            {PRACTICE_AREAS.slice(0, 6).map((pa) => (
              <li key={pa.slug}>
                <Link to={`/specialties#${pa.slug}`} className="hover:text-white transition-colors line-clamp-1">
                  {pa.title}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/specialties" className="text-[#C6B39A] hover:underline text-xs flex items-center gap-1 pt-1">
                <span>View all 9 practice areas</span>
                <span>→</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact & Registry */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#C6B39A] mb-5">
            Kampala Chambers
          </h3>
          <div className="space-y-3.5 text-sm text-[#aaadb0]">
            <div className="flex items-start gap-3">
              <MapPin size={16} className="text-[#C6B39A] mt-1 shrink-0" />
              <span>{FIRM_INFO.address}</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={16} className="text-[#C6B39A] shrink-0" />
              <a href={`tel:${FIRM_INFO.phone}`} className="hover:text-white">
                {FIRM_INFO.phone}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Mail size={16} className="text-[#C6B39A] shrink-0" />
              <a href={`mailto:${FIRM_INFO.email}`} className="hover:text-white">
                {FIRM_INFO.email}
              </a>
            </div>
            <div className="pt-2 text-xs text-[#758696]">
              Office Hours: Monday – Friday, 8:30 AM – 5:30 PM (EAT)
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Attribution Bar */}
      <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-[#758696] gap-4">
        <div>
          © {new Date().getFullYear()} {FIRM_INFO.name}. Regulated by the Uganda Law Society.
        </div>
        <div className="flex items-center space-x-6">
          <Link to="/privacy-statement" className="hover:text-white transition-colors">
            Privacy Statement
          </Link>
          <Link to="/readership" className="hover:text-white transition-colors">
            Reader Application
          </Link>
          <Link to="/contact" className="hover:text-white transition-colors">
            Chambers Map
          </Link>
        </div>
      </div>
    </footer>
  );
};

