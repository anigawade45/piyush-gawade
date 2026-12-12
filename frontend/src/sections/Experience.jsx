import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, GraduationCap, Wrench } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCE_ITEMS = [
  {
    period: '2025 – Present',
    organization: 'Pixel Image India Pvt. Ltd.',
    position: '3D Artist',
    badge: 'Current Role',
    description:
      'Working as a 3D Artist specializing in creating high-quality 3D assets for architectural and property visualization projects. Experienced in modeling residential houses, developing hardscape and softscape elements, creating detailed outdoor environments, and setting up lighting and rendering for architectural presentations.',
    tags: ['Residential Houses', 'Hardscape & Softscape', 'Outdoor Environments', 'Lighting & Rendering'],
  },
  {
    period: '2023 – 2025',
    organization: 'Animation Studio',
    position: '3D Visualization Artist',
    badge: '2 Years',
    description:
      'Specialized in 3D modeling, lighting, and rendering. Created detailed 3D models and visually appealing scenes, applied realistic materials and lighting setups, and produced high-quality renders according to project requirements.',
    tags: ['3D Modeling', 'Realistic Materials', 'Lighting Setups', 'High-Quality Renders'],
  },
];

const EDUCATION_ITEMS = [
  {
    period: '2022 – 2023',
    institution: 'Creation Multimedia Institute of Animation and VFX',
    qualification: 'Professional Qualification in 3D Modeling and Animation',
    detail: 'Professional training in 3D Modeling and Animation.',
  },
  {
    period: '2020 – 2021',
    institution: 'Dr. J. B. Naik Arts and Commerce College, Sawantwadi',
    qualification: 'Bachelor of Commerce (B.Com)',
    detail: 'Graduation in Commerce.',
  },
];

const CONFIRMED_SOFTWARE = [
  'Blender',
  'Autodesk Maya',
  'Substance Painter',
  'Adobe Photoshop',
  'ZBrush',
];

export default function Experience() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.timeline-card', {
        y: 28,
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
      className="relative py-24 lg:py-32 bg-[#0E0C0A] border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#EBA487] mb-3">
              Section 06 // Career &amp; Training
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5EFE6]">
              Experience &amp; <span className="gradient-text-sunset">Education</span>
            </h2>
          </div>
          <p className="text-[#9E9389] max-w-md text-sm sm:text-base leading-relaxed">
            Three years of production experience across visualization and architectural asset
            creation, grounded in formal 3D modeling and animation training.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Vertical Animated Work Experience Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F1DBA0]">
              <Briefcase className="w-4 h-4 text-[#F5A039]" />
              Work Experience
            </div>

            <div className="relative space-y-6 before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-px before:bg-gradient-to-b before:from-[#F5A039] before:via-[#DE6828]/60 before:to-transparent">
              {EXPERIENCE_ITEMS.map((item) => (
                <div key={item.period} className="timeline-card relative pl-14">
                  <div className="absolute left-0 top-7 w-10 h-10 rounded-full bg-[#13110F] border border-[#F5A039]/70 flex items-center justify-center text-[#F5A039] shadow-[0_0_20px_rgba(245,160,57,0.25)]">
                    <Briefcase className="w-4 h-4" />
                  </div>

                  <div className="p-6 sm:p-7 rounded-2xl bg-[#13110F] border border-white/10 hover:border-[#F5A039]/45 transition-all">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-xs text-[#F5A039] tracking-wider">
                        {item.period}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[#DE6828]/15 border border-[#DE6828]/35 font-mono text-[11px] text-[#EBA487]">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F5EFE6]">
                      {item.position}
                    </h3>
                    <div className="font-mono text-xs text-[#F1DBA0]/85 mt-1 mb-3">
                      {item.organization}
                    </div>

                    <p className="text-sm text-[#9E9389] leading-relaxed">{item.description}</p>

                    <div className="mt-4 pt-4 border-t border-white/5 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md bg-[#1B1815] font-mono text-[11px] text-[#F1DBA0]/90"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Vertical Education Timeline + Confirmed Software */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F1DBA0]">
                <GraduationCap className="w-4 h-4 text-[#EBA487]" />
                Education
              </div>

              <div className="relative space-y-5 before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-px before:bg-gradient-to-b before:from-[#EBA487] before:via-[#F1DBA0]/40 before:to-transparent">
                {EDUCATION_ITEMS.map((edu) => (
                  <div key={edu.period} className="timeline-card relative pl-14">
                    <div className="absolute left-0 top-6 w-10 h-10 rounded-full bg-[#13110F] border border-[#EBA487]/60 flex items-center justify-center text-[#EBA487]">
                      <GraduationCap className="w-4 h-4" />
                    </div>

                    <div className="p-6 rounded-2xl bg-[#13110F] border border-white/10 hover:border-[#EBA487]/40 transition-all">
                      <span className="font-mono text-xs text-[#EBA487] tracking-wider">
                        {edu.period}
                      </span>
                      <h3 className="font-display text-lg font-bold text-[#F5EFE6] mt-1.5">
                        {edu.qualification}
                      </h3>
                      <div className="text-xs font-medium text-[#F1DBA0]/85 mt-1">
                        {edu.institution}
                      </div>
                      <p className="text-xs text-[#9E9389] mt-2 leading-relaxed">{edu.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Confirmed Software Known from Resume */}
            <div className="timeline-card p-6 rounded-2xl bg-[#13110F] border border-white/10 space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F1DBA0]">
                <Wrench className="w-4 h-4 text-[#F5A039]" />
                Software Known
              </div>
              <div className="flex flex-wrap gap-2">
                {CONFIRMED_SOFTWARE.map((tool) => (
                  <span
                    key={tool}
                    className="px-3.5 py-2 rounded-xl bg-[#1B1815] border border-[#F1DBA0]/15 font-mono text-xs text-[#F5EFE6]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
