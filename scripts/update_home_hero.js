import fs from 'fs';

let content = fs.readFileSync('src/pages/Home.tsx', 'utf8');

// Replace hero background with #280B0F (Italian Roast)
content = content.replace(
  '<section ref={scrollStageRef} className="relative h-[400vh] bg-[#0c0d0f] text-white">',
  '<section ref={scrollStageRef} className="relative h-[400vh] bg-[#280B0F] text-white">'
);

// Replace radial gradients
content = content.replace(
  'rgba(206,172,138,0.10)_0%,rgba(12,13,15,0.70)_55%,#0c0d0f_100%',
  'rgba(198,179,154,0.12)_0%,rgba(59,19,25,0.70)_55%,#280B0F_100%'
);
content = content.replace(
  'from-[#0c0d0f] via-transparent to-[#0c0d0f]/80',
  'from-[#280B0F] via-transparent to-[#280B0F]/80'
);

// Add Awwwards drop-in classes
// 1. Stepper
content = content.replace(
  'className="mb-6 flex items-center gap-2 pointer-events-auto"',
  'className="mb-6 flex items-center gap-2 pointer-events-auto hero-drop-in hero-drop-delay-1"'
);

// 2. Stepper active indicator color: Rubine #8D3A3C
content = content.replace(
  "w-10 sm:w-14 bg-[#C6B39A] shadow-[0_0_10px_rgba(206,172,138,0.6)]",
  "w-10 sm:w-14 bg-[#8D3A3C] shadow-[0_0_12px_rgba(141,58,60,0.8)]"
);

// 3. Headline & Subtitle container
content = content.replace(
  'className="min-h-[140px] sm:min-h-[160px] flex flex-col justify-start"',
  'className="min-h-[140px] sm:min-h-[160px] flex flex-col justify-start hero-drop-in hero-drop-delay-2"'
);

// 4. Description body
content = content.replace(
  'className="text-xs sm:text-sm lg:text-base text-white/80 font-light leading-relaxed"',
  'className="text-xs sm:text-sm lg:text-base text-white/85 font-light leading-relaxed hero-drop-in hero-drop-delay-3"'
);

// 5. Highlight badge
content = content.replace(
  'className="p-3.5 bg-white/5 border border-white/10 rounded-xl text-xs text-[#C6B39A] flex items-center gap-2.5"',
  'className="p-3.5 bg-[#3B1319]/80 border border-[#7B694E]/40 rounded-xl text-xs text-[#C6B39A] flex items-center gap-2.5 hero-drop-in hero-drop-delay-4 shadow-lg backdrop-blur-md"'
);

// 6. Action buttons container
content = content.replace(
  'className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4 pointer-events-auto"',
  'className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4 pointer-events-auto hero-drop-in hero-drop-delay-5"'
);

// 7. Explore Advocates button styling (Rubine #8D3A3C)
content = content.replace(
  'className="px-6 py-3 bg-[#C6B39A] text-[#272727] text-xs font-bold uppercase tracking-wider rounded-full hover:bg-white transition-all duration-300 flex items-center gap-2 shadow-lg"',
  'className="px-6 py-3 bg-[#8D3A3C] text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-[#C6B39A] hover:text-[#280B0F] transition-all duration-300 flex items-center gap-2 shadow-[0_4px_16px_rgba(141,58,60,0.45)]"'
);

// 8. Chambers Specialties button styling (Tamarind & Boho border)
content = content.replace(
  'className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-wider rounded-full border border-white/20 backdrop-blur-md transition-all duration-300"',
  'className="px-6 py-3 bg-white/10 hover:bg-[#3B1319]/80 text-white text-xs font-semibold uppercase tracking-wider rounded-full border border-white/20 hover:border-[#7B694E] backdrop-blur-md transition-all duration-300"'
);

fs.writeFileSync('src/pages/Home.tsx', content, 'utf8');
console.log('Successfully updated Home.tsx with Italian Roast, Rubine, Tamarind, Boho, and Awwwards drop-in motion!');

