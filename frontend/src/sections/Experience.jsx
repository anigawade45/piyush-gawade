import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, GraduationCap } from 'lucide-react';
import { EXPERIENCE_ITEMS, EDUCATION_ITEMS } from '../data/skills';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.timeline-card', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-28 lg:py-36 bg-[#0B0B0A] border-t border-[rgba(214,164,95,0.20)]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-16">
        <div className="max-w-2xl">
          <div className="font-mono text-xs uppercase tracking-[0.24em] text-[#D6A45F] mb-3">
            05 // Professional Experience
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F4F0E8] leading-[1.04]">
            Experience &amp;{' '}
            <span className="font-editorial italic font-semibold gradient-text-gold">
              Journey.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Work Experience */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#D6A45F]">
              <Briefcase className="w-4 h-4 text-[#B9784D]" />
              Work Experience
            </div>

            <div className="relative space-y-6 before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-px before:bg-gradient-to-b before:from-[#D6A45F] before:via-[#B9784D]/50 before:to-transparent">
              {EXPERIENCE_ITEMS.map((item) => (
                <div key={item.period} className="timeline-card relative pl-14">
                  <div className="absolute left-0 top-7 w-10 h-10 rounded-full bg-[#141310] border border-[#D6A45F]/70 flex items-center justify-center text-[#D6A45F]">
                    <Briefcase className="w-4 h-4" />
                  </div>

                  <div className="studio-card p-6 sm:p-7 rounded-2xl hover:-translate-y-0.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-xs text-[#D6A45F] tracking-wider">
                        {item.period}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[#1C1A16] border border-[rgba(214,164,95,0.20)] font-mono text-[11px] text-[#B9784D]">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F4F0E8]">
                      {item.position}
                    </h3>
                    <div className="font-mono text-xs text-[#D6A45F]/90 mt-1 mb-3">
                      {item.organization}
                    </div>
                    <p className="text-sm text-[#A5A096] leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#D6A45F]">
              <GraduationCap className="w-4 h-4 text-[#B9784D]" />
              Education
            </div>

            <div className="relative space-y-5 before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-px before:bg-gradient-to-b before:from-[#B9784D] before:via-[#D6A45F]/40 before:to-transparent">
              {EDUCATION_ITEMS.map((edu) => (
                <div key={edu.period} className="timeline-card relative pl-14">
                  <div className="absolute left-0 top-6 w-10 h-10 rounded-full bg-[#141310] border border-[#B9784D]/70 flex items-center justify-center text-[#B9784D]">
                    <GraduationCap className="w-4 h-4" />
                  </div>

                  <div className="studio-card p-6 rounded-2xl hover:-translate-y-0.5">
                    <span className="font-mono text-xs text-[#B9784D] tracking-wider">
                      {edu.period}
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#F4F0E8] mt-1.5">
                      {edu.qualification}
                    </h3>
                    <div className="text-xs font-medium text-[#D6A45F]/90 mt-1">
                      {edu.institution}
                    </div>
                    <p className="text-xs text-[#A5A096] mt-2 leading-relaxed">{edu.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
