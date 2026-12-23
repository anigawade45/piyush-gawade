import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, Box, Grid, Sparkles, Sun, CloudRain, Snowflake } from 'lucide-react';
import MagneticButton from '../components/MagneticButton';
import CalendarRoleFlip from '../components/CalendarRoleFlip';

const HeroScene = lazy(() => import('../three/HeroScene'));

const VIEWPORT_MODES = [
  { id: 'lit', label: 'Lit Render', icon: Sparkles },
  { id: 'clay', label: 'Clay', icon: Box },
  { id: 'wireframe', label: 'Wireframe', icon: Grid },
];

const SEASONS = [
  { id: 'summer', label: 'Summer', icon: Sun },
  { id: 'rainy', label: 'Rainy', icon: CloudRain },
  { id: 'winter', label: 'Winter', icon: Snowflake },
];

const SPECIALTIES = [
  '3D Modeling',
  '3D Visualization',
  'Lighting and Rendering',
  'Texturing and Materials',
  'Architectural Visualization',
  '3D Environment Creation',
];

export default function Hero() {
  const [viewMode, setViewMode] = useState('wireframe');
  const [season, setSeason] = useState('summer');
  const contentRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, contentRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] lg:h-screen lg:min-h-[640px] flex flex-col justify-between pt-20 sm:pt-22 pb-0 overflow-hidden bg-[#0B0B0A]"
    >
      {/* Lazy-Loaded Real-Time 3D WebGL Viewport */}
      <Suspense fallback={<div className="absolute inset-0 bg-[#0B0B0A]" />}>
        <HeroScene viewMode={viewMode} season={season} />
      </Suspense>

      {/* Soft studio key-light ambient glow & readability gradient */}
      <div className="absolute inset-0 studio-ambient-glow pointer-events-none z-[1]" />
      <div className="hero-readability-gradient absolute inset-0 bg-gradient-to-r from-[#0B0B0A]/94 via-[#0B0B0A]/62 to-transparent pointer-events-none z-[1]" />
      <div className="hero-bottom-gradient absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#141310] via-[#0B0B0A]/80 to-transparent pointer-events-none z-[1]" />

      {/* Top Right Compact Mode & Season Switchers */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-6 lg:px-10 flex flex-wrap items-center justify-center sm:justify-end gap-2">
        {/* Season Environment Switcher */}
        <div className="hero-stagger flex items-center gap-0.5 p-1 rounded-full bg-[#141310]/88 backdrop-blur-md border border-[rgba(214,164,95,0.20)]">
          {SEASONS.map((s) => {
            const Icon = s.icon;
            const active = season === s.id;
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSeason(s.id)}
                className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full font-mono text-[10px] sm:text-[11px] transition-all cursor-pointer ${
                  active
                    ? 'bg-[#D6A45F] text-[#0B0B0A] font-semibold'
                    : 'text-[#A5A096] hover:text-[#F4F0E8]'
                }`}
              >
                <Icon className="w-3 h-3" />
                {s.label}
              </button>
            );
          })}
        </div>

        {/* Render Mode Switcher */}
        <div className="hero-stagger flex items-center gap-0.5 p-1 rounded-full bg-[#141310]/88 backdrop-blur-md border border-[rgba(214,164,95,0.20)]">
          {VIEWPORT_MODES.map((mode) => {
            const Icon = mode.icon;
            const active = viewMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                aria-pressed={active}
                onClick={() => setViewMode(mode.id)}
                className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full font-mono text-[10px] sm:text-[11px] transition-all cursor-pointer ${
                  active
                    ? 'bg-[#D6A45F] text-[#0B0B0A] font-semibold'
                    : 'text-[#A5A096] hover:text-[#F4F0E8]'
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
      <div
        ref={contentRef}
        className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 my-auto py-8 sm:py-6"
      >
        <div className="max-w-[580px] flex flex-col items-start">
          {/* Role Label */}
          <div className="hero-stagger flex items-center gap-3 mb-3.5">
            <span className="w-8 h-px bg-[#B9784D]" />
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#D6A45F]">
              3D Visualization Artist
            </span>
          </div>

          {/* Greeting Heading */}
          <h1 className="hero-stagger font-display font-bold text-[clamp(2.5rem,4.8vw,4.1rem)] leading-[1.0] tracking-[-0.04em] text-[#F4F0E8]">
            Hi, I&apos;m Piyush.
            <span className="block mt-0.5 font-editorial italic font-medium text-[#A5A096] tracking-[-0.015em]">
              I am a
            </span>
          </h1>

          {/* Spiral-Bound Calendar Flipping Roles */}
          <div className="hero-stagger mt-4 w-full">
            <CalendarRoleFlip />
          </div>

          {/* Description */}
          <p className="hero-stagger mt-6 max-w-[470px] text-sm sm:text-[15px] leading-[1.7] text-[#A5A096]">
            Transforming creative ideas into immersive visual experiences through precision
            modeling, cinematic lighting, and photorealistic rendering.
          </p>

          {/* CTA Buttons */}
          <div className="hero-stagger flex flex-wrap items-center gap-3 mt-6">
            <MagneticButton
              href="#portfolio"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-full bg-gradient-to-r from-[#D6A45F] to-[#B9784D] text-[#0B0B0A] font-semibold text-xs tracking-wider uppercase hover:brightness-110 transition-all duration-300"
            >
              Explore My Work
              <ArrowDownRight className="w-4 h-4" />
            </MagneticButton>
            <MagneticButton
              href="#contact"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-full border border-white/15 bg-white/[0.025] text-[#F4F0E8] font-medium text-xs tracking-wider uppercase hover:border-[#D6A45F]/60 hover:text-[#D6A45F] transition-all duration-300"
            >
              Let&apos;s Connect
            </MagneticButton>
          </div>

          {/* Social Links */}
          <div className="hero-stagger flex items-center gap-6 mt-5 pt-4 border-t border-white/[0.08] w-full max-w-[260px]">
            <a
              href="https://www.linkedin.com/in/piyush-gawade-78164b266/"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[11px] text-[#A5A096] hover:text-[#D6A45F] transition-colors"
            >
              LinkedIn ↗
            </a>
            <a
              href="mailto:gawadepiyush07@gmail.com"
              className="font-mono text-[11px] text-[#A5A096] hover:text-[#D6A45F] transition-colors"
            >
              Email ↗
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Specialization Marquee (Subtle & Reduced-Motion Safe) */}
      <div className="relative z-10 border-t border-[rgba(214,164,95,0.16)] bg-[#0B0B0A]/80 backdrop-blur-md py-2.5 overflow-hidden">
        <div className="animate-marquee font-mono text-[11px] uppercase tracking-[0.18em] text-[#A5A096]/85 flex items-center gap-8">
          {[...SPECIALTIES, ...SPECIALTIES, ...SPECIALTIES].map((spec, idx) => (
            <span key={idx} className="flex items-center gap-8 whitespace-nowrap">
              <span className="hover:text-[#D6A45F] transition-colors">{spec}</span>
              <span className="w-1 h-1 rounded-full bg-[#B9784D]/80" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
