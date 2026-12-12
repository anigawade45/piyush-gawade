import { Compass, Box, Palette, Sun, Sparkles, CheckCircle2 } from 'lucide-react';

const PIPELINE_STEPS = [
  {
    step: '01',
    title: 'Concept & Reference',
    detail: 'Understanding the brief, references, and visual direction.',
    icon: Compass,
    accent: '#EBA487',
  },
  {
    step: '02',
    title: '3D Modeling',
    detail: 'Building accurate geometry and architectural structures.',
    icon: Box,
    accent: '#F1DBA0',
  },
  {
    step: '03',
    title: 'Materials & Texturing',
    detail: 'Adding realistic materials, surfaces, and textures.',
    icon: Palette,
    accent: '#F5A039',
  },
  {
    step: '04',
    title: 'Lighting & Composition',
    detail: 'Creating atmosphere through lighting and camera placement.',
    icon: Sun,
    accent: '#DE6828',
  },
  {
    step: '05',
    title: 'Final Rendering',
    detail: 'Delivering polished, high-quality visualizations.',
    icon: Sparkles,
    accent: '#F1DBA0',
  },
];

export default function AboutPipeline() {
  return (
    <section id="workflow" className="relative py-24 lg:py-32 bg-[#0B0A09] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
        {/* Left: Workflow Overview */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#F5A039]">
            Section 05 // Creative Workflow
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5EFE6] leading-[1.08]">
            From concept to <span className="gradient-text-sunset">final render</span>
          </h2>
          <p className="text-[#9E9389] leading-relaxed text-sm sm:text-base">
            Every visualization follows a structured five-stage pipeline—ensuring architectural
            accuracy, tactile surface realism, and atmospheric storytelling from initial brief to
            final delivery.
          </p>

          <div className="space-y-3 pt-2">
            {[
              'Organized scene hierarchies & real-world scale',
              'Physically calibrated PBR surface response',
              'Camera-first composition & natural lighting',
            ].map((point) => (
              <div key={point} className="flex items-center gap-3 text-sm text-[#F1DBA0]">
                <CheckCircle2 className="w-4 h-4 text-[#DE6828] shrink-0" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: 5-Stage Production Workflow */}
        <div className="lg:col-span-7 space-y-4">
          {PIPELINE_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="group p-6 sm:p-7 rounded-2xl bg-[#13110F] border border-white/10 hover:border-[#F5A039]/50 transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
              >
                <div className="flex items-start sm:items-center gap-5">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#F5A039]/20 to-[#DE6828]/20 border border-[#F5A039]/30 flex items-center justify-center font-mono text-sm font-bold text-[#F1DBA0] shrink-0 group-hover:scale-105 transition-transform">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#F5EFE6] group-hover:text-[#F1DBA0] transition-colors">
                      {item.step} — {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#9E9389] leading-relaxed">{item.detail}</p>
                  </div>
                </div>

                <div
                  className="w-10 h-10 rounded-lg bg-[#1B1815] border border-white/10 flex items-center justify-center shrink-0 self-end sm:self-center"
                  style={{ color: item.accent }}
                >
                  <Icon className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
