import React, { useEffect, useState } from 'react';

export const InitialLoader: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    // Check if user already saw the loader in this session
    const hasLoaded = sessionStorage.getItem('kirunda_loaded');
    if (hasLoaded) {
      setShouldRender(false);
      return;
    }

    const startTime = performance.now();
    const duration = 750; // Snappy 0.75-second luxury entrance

    let animationFrameId: number;

    const updateProgress = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const t = Math.min(1, elapsed / duration);
      
      // Apple-style cubic ease-out
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      const currentVal = Math.round(eased * 100);
      setProgress(currentVal);

      if (t < 1) {
        animationFrameId = requestAnimationFrame(updateProgress);
      } else {
        setProgress(100);
        setTimeout(() => {
          setIsFinished(true);
          sessionStorage.setItem('kirunda_loaded', 'true');
          // Fully unmount after fade-out transition completes
          setTimeout(() => {
            setShouldRender(false);
          }, 600);
        }, 120);
      }
    };

    animationFrameId = requestAnimationFrame(updateProgress);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (!shouldRender) return null;

  // Ring dimensions
  const radius = 88;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070707] select-none transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isFinished ? 'opacity-0 scale-[1.04] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Background subtle radial glow */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[500px] h-[500px] rounded-full bg-[#C6B39A]/5 blur-3xl" />
      </div>

      <div className="relative flex flex-col items-center justify-center">
        {/* Brand Monogram Eyebrow */}
        <div className="mb-6 flex flex-col items-center text-center space-y-1">
          <div className="font-mono text-[10px] sm:text-xs tracking-[0.28em] text-[#C6B39A] uppercase font-semibold">
            Kirunda & Co. Advocates
          </div>
          <div className="text-[11px] tracking-widest text-white/40 uppercase font-light">
            Kampala Chambers
          </div>
        </div>

        {/* Big Circular Progress Ring */}
        <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 200 200">
            {/* Background Track Ring */}
            <circle
              cx="100"
              cy="100"
              r={radius}
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="2.5"
              fill="transparent"
            />
            {/* Active Glowing Progress Ring */}
            <circle
              cx="100"
              cy="100"
              r={radius}
              stroke="#C6B39A"
              strokeWidth="3.5"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
              style={{
                transition: 'stroke-dashoffset 60ms linear',
                filter: 'drop-shadow(0 0 12px rgba(198, 179, 154, 0.75))',
              }}
            />
          </svg>

          {/* Centered Numeral Counter */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="flex items-baseline">
              <span className="font-luxury text-5xl sm:text-6xl text-white font-medium tracking-tight">
                {progress}
              </span>
              <span className="ml-1 text-sm font-mono text-[#C6B39A]/80 font-light">
                %
              </span>
            </div>
            <span className="mt-1 font-mono text-[9px] tracking-[0.2em] text-white/40 uppercase">
              Initializing
            </span>
          </div>
        </div>

        {/* Bottom Editorial Caption */}
        <div className="mt-7 text-center">
          <div className="font-luxury italic text-sm text-white/60 tracking-wider">
            Advocacy &bull; Rigor &bull; Jurisprudence
          </div>
        </div>
      </div>
    </div>
  );
};

