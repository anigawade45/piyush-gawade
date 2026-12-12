import { Compass, Briefcase, GraduationCap, Sparkles, CheckCircle2 } from 'lucide-react';

const STATS = [
  { value: '3+ YRS', label: 'Production Experience' },
  { value: 'ArchViz', label: 'Residential & Exteriors' },
  { value: 'ACEScg', label: 'Lighting & Lookdev' },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32 bg-[#0E0C0A] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Editorial Artist Statement */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#EBA487]">
            <Compass className="w-4 h-4 text-[#F5A039]" />
            About Me
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5EFE6] leading-[1.08]">
            I don&apos;t just create models.{' '}
            <span className="gradient-text-sunset">I create visual experiences.</span>
          </h2>

          <p className="text-[#9E9389] text-base sm:text-lg leading-relaxed">
            I’m <span className="text-[#F5EFE6] font-medium">Piyush Gawade</span>, a 3D Artist with{' '}
            <span className="text-[#F1DBA0]">three years of experience</span> in modeling,
            texturing, lighting, and rendering. Currently, I work at{' '}
            <span className="text-[#F5EFE6] font-medium">Pixel Image India Pvt. Ltd.</span>,
            creating architectural and property visualization assets—including residential houses
            and immersive outdoor environments.
          </p>

          <p className="text-[#9E9389] text-sm sm:text-base leading-relaxed">
            <span className="text-[#EBA487] font-medium">Creative Approach:</span> Every frame
            begins with real-world observation—how golden-hour sunlight grazes weathered plaster,
            how micro-roughness breaks up specular highlights, and how architectural proportions
            evoke mood. I combine clean, studio-ready geometry with physically calibrated shaders
            and atmospheric lighting to turn unbuilt concepts into believable visual experiences.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {[
              'Residential houses & property visualization assets',
              'Outdoor 3D environments, foliage & terrain',
              'Physically calibrated PBR texturing & materials',
              'Studio-ready topology & ACEScg lighting',
            ].map((point) => (
              <div key={point} className="flex items-start gap-2.5 text-sm text-[#F1DBA0]/90">
                <CheckCircle2 className="w-4 h-4 text-[#DE6828] mt-0.5 shrink-0" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Studio Dossier, Current Role & Training */}
        <div className="lg:col-span-5 space-y-5">
          <div className="p-7 sm:p-8 rounded-2xl bg-[#13110F] border border-[#F1DBA0]/15 sunset-border-glow space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-widest text-[#F5A039]">
                  Artist Dossier
                </div>
                <div className="font-display text-xl font-bold text-[#F5EFE6] mt-0.5">
                  Piyush Gawade
                </div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F5A039]/20 to-[#DE6828]/20 border border-[#F5A039]/40 flex items-center justify-center text-[#F1DBA0]">
                <Sparkles className="w-5 h-5" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="p-3.5 rounded-xl bg-[#1B1815]/80 border border-white/5 text-center"
                >
                  <div className="font-display text-lg sm:text-xl font-bold text-[#F1DBA0]">
                    {stat.value}
                  </div>
                  <div className="font-mono text-[10px] text-[#9E9389] mt-1 leading-tight">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Current Company */}
            <div className="p-4 rounded-xl bg-[#1B1815]/60 border border-white/10 flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-lg bg-[#DE6828]/15 border border-[#DE6828]/30 flex items-center justify-center text-[#F5A039] shrink-0">
                <Briefcase className="w-4 h-4" />
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#EBA487]">
                  Current Company
                </div>
                <div className="text-sm font-semibold text-[#F5EFE6] mt-0.5">
                  Pixel Image India Pvt. Ltd.
                </div>
                <div className="text-xs text-[#9E9389] mt-1 leading-relaxed">
                  3D Artist · Architectural &amp; property visualization assets, residential
                  houses, and outdoor environments.
                </div>
              </div>
            </div>

            {/* Education & Professional Training */}
            <div className="p-4 rounded-xl bg-[#1B1815]/60 border border-white/10 flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-lg bg-[#F1DBA0]/10 border border-[#F1DBA0]/25 flex items-center justify-center text-[#F1DBA0] shrink-0">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#F1DBA0]">
                  Education &amp; Training
                </div>
                <div className="text-sm font-semibold text-[#F5EFE6] mt-0.5">
                  3D Modeling &amp; Animation (2022–2023)
                </div>
                <div className="text-xs text-[#9E9389] mt-1 leading-relaxed">
                  Creation Multimedia Institute of Animation and VFX · B.Com, Dr. J. B. Naik Arts
                  &amp; Commerce College (2020–2021).
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
