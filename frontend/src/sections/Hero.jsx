import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, Box, Eye, Grid, Sparkles, Mail } from 'lucide-react';
import HeroScene from '../three/HeroScene';
import MagneticButton from '../components/MagneticButton';

const VIEWPORT_MODES = [
  { id: 'lit', label: 'Lit Render', icon: Sparkles },
  { id: 'clay', label: 'Clay', icon: Box },
  { id: 'wireframe', label: 'Wireframe', icon: Grid },
];

const SPECIALTIES = [
  '3D Modeling',
  '3D Visualization',
  'Architectural Visualization',
  'Lighting & Rendering',
  'Texturing & Materials',
  '3D Environment Creation',
];

export default function Hero() {
  const [viewMode, setViewMode] = useState('lit');
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 30,
        opacity: 0,
        duration: 0.95,
        stagger: 0.09,
        ease: 'power3.out',
      });
    }, contentRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-8 overflow-hidden bg-[#0B0A09]"
    >
      {/* Real-time 3D WebGL Viewport */}
      <HeroScene viewMode={viewMode} />

      {/* Subtle radial readability gradient on the left side & smooth bottom dissolve into About */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B0A09]/92 via-[#0B0A09]/60 to-transparent pointer-events-none z-[1]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0E0C0A] via-[#0B0A09]/80 to-transparent pointer-events-none z-[1]" />

      {/* Top HUD Telemetry Bar */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 lg:px-10 flex flex-wrap items-center justify-between gap-4">
        <div className="hero-stagger inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#141210]/85 backdrop-blur-md border border-[#F1DBA0]/20 font-mono text-[11px] text-[#F1DBA0] tracking-wider">
          <span className="w-2 h-2 rounded-full bg-[#F5A039] animate-pulse" />
          AVAILABLE FOR SELECT PROJECTS
        </div>

        {/* Interactive 3D Viewport Shading Switcher */}
        <div className="hero-stagger flex items-center gap-1 p-1 rounded-full bg-[#141210]/85 backdrop-blur-md border border-white/10">
          <span className="hidden sm:inline-flex items-center gap-1.5 pl-2.5 pr-1 font-mono text-[10px] text-[#9E9389] uppercase">
            <Eye className="w-3 h-3 text-[#F5A039]" />
            Viewport
          </span>
          {VIEWPORT_MODES.map((mode) => {
            const Icon = mode.icon;
            const active = viewMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setViewMode(mode.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-[11px] transition-all cursor-pointer ${
                  active
                    ? 'bg-[#F5A039] text-[#0B0A09] font-semibold'
                    : 'text-[#9E9389] hover:text-[#F5EFE6]'
                }`}
              >
                <Icon className="w-3 h-3" />
                {mode.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Hero Editorial Content */}
      <div ref={contentRef} className="relative z-10 max-w-7xl w-full mx-auto px-6 lg:px-10 my-auto py-10">
        <div className="max-w-2xl space-y-5">
          <div className="hero-stagger inline-flex items-center gap-3 font-mono text-xs sm:text-sm uppercase tracking-[0.26em] text-[#EBA487]">
            <span className="w-8 h-[1px] bg-[#DE6828]" />
            PIYUSH GAWADE
          </div>

          <h1 className="hero-stagger font-display text-5xl sm:text-6xl lg:text-[5rem] font-bold leading-[0.98] tracking-tight text-[#F5F0E9]">
            Crafting Worlds{' '}
            <span className="font-editorial italic font-semibold gradient-text-sunset">
              Through 3D
            </span>
          </h1>

          <p className="hero-stagger text-base sm:text-lg text-[#A8A19A] leading-relaxed max-w-xl">
            3D Visualization Artist specializing in modeling, lighting and photorealistic rendering.
          </p>

          {/* Primary Actions with Magnetic Cursor Physics */}
          <div className="hero-stagger flex flex-wrap items-center gap-4 pt-3">
            <MagneticButton
              href="#portfolio"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#F5A039] to-[#DE6828] text-[#0B0A09] font-semibold text-xs sm:text-sm tracking-wider uppercase hover:brightness-110 transition-all shadow-[0_10px_35px_-10px_rgba(222,104,40,0.65)]"
            >
              Explore My Work
              <ArrowDownRight className="w-4 h-4" />
            </MagneticButton>
            <MagneticButton
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#141210]/85 backdrop-blur-md border border-[#F1DBA0]/25 text-[#F5EFE6] hover:border-[#F5A039] hover:text-[#F1DBA0] font-semibold text-xs sm:text-sm tracking-wider uppercase transition-all"
            >
              Let&apos;s Connect
            </MagneticButton>
          </div>

          {/* Social Links */}
          <div className="hero-stagger flex flex-wrap items-center gap-5 pt-4">
            <a
              href="https://www.linkedin.com/in/piyush-gawade-78164b266/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs text-[#9E9389] hover:text-[#F1DBA0] transition-colors"
            >
              <svg className="w-4 h-4 text-[#EBA487]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              LinkedIn
            </a>
            <a
              href="mailto:gawadepiyush07@gmail.com"
              className="inline-flex items-center gap-2 font-mono text-xs text-[#9E9389] hover:text-[#F1DBA0] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#F5A039]" />
              Email
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs text-[#9E9389] hover:text-[#F1DBA0] transition-colors"
            >
              <svg className="w-4 h-4 text-[#DE6828]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              Instagram
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Specialization Marquee */}
      <div className="relative z-10 border-y border-white/10 bg-[#0B0A09]/70 backdrop-blur-md py-3 overflow-hidden">
        <div className="animate-marquee font-mono text-xs uppercase tracking-[0.22em] text-[#9E9389] flex items-center gap-8">
          {[...SPECIALTIES, ...SPECIALTIES, ...SPECIALTIES].map((spec, idx) => (
            <span key={idx} className="flex items-center gap-8 whitespace-nowrap">
              <span className="hover:text-[#F1DBA0] transition-colors">{spec}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#DE6828]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
