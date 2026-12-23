import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TIMELINE = [
  {
    period: '2025 – Present',
    tag: 'Work · Current',
    title: '3D Artist',
    organization: 'Pixel Image India Pvt. Ltd.',
    description:
      'Creating high-quality 3D assets for architectural and property visualization projects. Modeling residential houses, developing hardscape and softscape elements, detailed outdoor environments, lighting setup, and rendering.',
    isCurrent: true,
  },
  {
    period: '2023 – 2025',
    tag: 'Work Experience',
    title: '3D Visualization Artist',
    organization: 'Animation Studio',
    description:
      'Specialized in 3D modeling, lighting, and rendering. Created detailed 3D models and visually appealing scenes, applied realistic materials and lighting setups, and produced high-quality renders.',
  },
  {
    period: '2022 – 2023',
    tag: 'Training',
    title: 'Professional Qualification in 3D Modeling & Animation',
    organization: 'Creation Multimedia Institute of Animation and VFX',
    description: 'Professional training in 3D modeling and animation.',
  },
  {
    period: '2020 – 2021',
    tag: 'Education',
    title: 'Bachelor of Commerce (B.Com)',
    organization: 'Dr. J. B. Naik Arts and Commerce College, Sawantwadi',
    description: 'Graduation in Commerce.',
  },
];

const SOFTWARE = ['Blender', 'Autodesk Maya', 'Substance Painter', 'Adobe Photoshop', 'ZBrush'];
const LANGUAGES = ['English', 'Hindi', 'Marathi'];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.about-timeline-item', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-16 sm:py-24 lg:py-28 bg-[#141310] border-t border-[rgba(214,164,95,0.18)] overflow-x-clip"
    >
      {/* Subtle architectural blueprint grid */}
      <div className="absolute inset-0 viewport-grid opacity-70 pointer-events-none" />

      {/* Oversized low-opacity background watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-10 left-1/2 -translate-x-1/2 font-display font-bold text-[clamp(6rem,18vw,16rem)] leading-none tracking-[-0.06em] text-[#D6A45F]/[0.028] whitespace-nowrap"
      >
        PIYUSH
      </div>

      {/* Soft gold ambient radial lighting behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[6%] top-40 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(214,164,95,0.1)_0%,rgba(185,120,77,0.03)_42%,transparent_72%)]"
      />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left Column — Editorial Intro + Resume Timeline */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <h2 className="about-timeline-item font-display font-bold text-4xl sm:text-5xl lg:text-[3.5rem] leading-[0.98] tracking-[-0.04em] text-[#F4F0E8]">
              Experience &amp;
              <span className="block mt-1 font-editorial italic font-medium gradient-text-gold tracking-[-0.02em]">
                Journey.
              </span>
            </h2>

            <p className="about-timeline-item text-[#A5A096] text-sm sm:text-[15px] leading-[1.78] max-w-[560px]">
              A passionate 3D Artist with{' '}
              <span className="text-[#F4F0E8] font-semibold">3.5 years of experience</span> in 3D
              modeling, texturing, lighting, and rendering. Creative and detail-oriented, focused
              on transforming ideas into realistic and visually engaging 3D artwork.
            </p>
          </div>

          {/* Vertical Resume Timeline */}
          <div className="relative pl-7 sm:pl-9 space-y-5 before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-[#D6A45F] before:via-[#B9784D]/55 before:to-transparent">
            {TIMELINE.map((item) => (
              <div
                key={`${item.period}-${item.title}`}
                className="about-timeline-item relative pb-5 border-b border-[rgba(214,164,95,0.14)] last:border-b-0 last:pb-0"
              >
                {/* Timeline node dot */}
                <span
                  className={`absolute -left-7 sm:-left-9 top-1.5 w-[15px] h-[15px] rounded-full border-2 flex items-center justify-center ${
                    item.isCurrent
                      ? 'border-[#D6A45F] bg-[#D6A45F]/25 shadow-[0_0_12px_rgba(214,164,95,0.55)]'
                      : 'border-[#B9784D]/80 bg-[#141310]'
                  }`}
                >
                  {item.isCurrent && <span className="w-1.5 h-1.5 rounded-full bg-[#D6A45F]" />}
                </span>

                <div className="flex flex-wrap items-center gap-3 mb-1.5">
                  <span className="font-mono text-xs text-[#D6A45F] tracking-wider">
                    {item.period}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A5A096] px-2.5 py-0.5 rounded-full border border-[rgba(214,164,95,0.20)] bg-[#1C1A16]/70">
                    {item.tag}
                  </span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-[#F4F0E8] leading-snug">
                  {item.title}
                </h3>
                <div className="font-editorial italic text-base text-[#D6A45F] mt-0.5">
                  {item.organization}
                </div>
                <p className="mt-2 text-xs sm:text-sm text-[#A5A096] leading-relaxed max-w-[540px]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Resume Quick Summary: Software & Languages */}
          <div className="about-timeline-item pt-4 border-t border-[rgba(214,164,95,0.18)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D6A45F]">
                Softwares Known
              </div>
              <div className="text-xs text-[#F4F0E8]/85">{SOFTWARE.join(' · ')}</div>
            </div>
            <div className="space-y-1.5 sm:text-right shrink-0">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B9784D]">
                Languages
              </div>
              <div className="text-xs text-[#F4F0E8]/85">{LANGUAGES.join(' · ')}</div>
            </div>
          </div>
        </div>

        {/* Right Column — Stable / Sticky Layered Portrait */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 self-start flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[320px] sm:max-w-[380px]">
            {/* Large transparent PG monogram behind the portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute -top-10 -left-9 font-editorial italic text-[7.5rem] leading-none text-[#D6A45F]/[0.08] z-0"
            >
              PG
            </div>

            {/* Subtle offset decorative outline frame */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-3.5 -right-3.5 inset-0 border border-[rgba(214,164,95,0.22)] pointer-events-none z-0"
            />

            {/* Vertical studio label along the outer right edge */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -right-8 top-8 font-mono text-[10px] tracking-[0.26em] uppercase text-[#A5A096]/70 [writing-mode:vertical-rl]"
            >
              3D ARTIST / INDIA
            </div>

            {/* Stable Primary Portrait Frame */}
            <div className="relative z-10 aspect-[4/4.6] max-h-[calc(100vh-8.5rem)] w-full overflow-hidden border border-[rgba(214,164,95,0.34)] bg-[#0B0B0A]">
              <img
                src="/images/Profile.jpeg"
                alt="Piyush Gawade — 3D Artist"
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />

              {/* Cinematic bottom gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/92 via-[#0B0B0A]/12 to-black/20 pointer-events-none" />

              {/* Top location tag */}
              <div className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#D6A45F] bg-[#0B0B0A]/65 backdrop-blur-sm px-3 py-1 border border-[rgba(214,164,95,0.25)]">
                Pune, Maharashtra
              </div>

              {/* Image Footer */}
              <div className="absolute bottom-5 left-6 right-6 border-t border-[rgba(214,164,95,0.25)] pt-3.5">
                <div className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#F4F0E8]">
                  Piyush Gawade
                </div>
                <div className="font-editorial italic text-base text-[#D6A45F]">
                  3D Visualization Artist
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
