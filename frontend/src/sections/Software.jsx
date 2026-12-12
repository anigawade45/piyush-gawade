import { Layers, MessageSquare, Users, Lightbulb, Award, Box, Languages } from 'lucide-react';
import { SOFTWARE_LIST, CAPABILITIES, LANGUAGES } from '../data/skills';

const CAPABILITY_ICONS = {
  '3D Modeling': Box,
  Communication: MessageSquare,
  Teamwork: Users,
  'Creative Thinking': Lightbulb,
  Leadership: Award,
};

export default function Software() {
  return (
    <section id="tools" className="relative py-24 lg:py-32 bg-[#0B0A09] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#F5A039] mb-3">
              Section 07 // Software &amp; Tools
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5EFE6]">
              Production <span className="gradient-text-sunset">Toolkit</span>
            </h2>
          </div>
          <p className="text-[#9E9389] max-w-md text-sm sm:text-base leading-relaxed">
            Industry-standard 3D modeling, texturing, sculpting, and post-production tools paired
            with studio collaboration skills.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {SOFTWARE_LIST.map((tool) => (
            <div
              key={tool.name}
              className="group relative p-6 rounded-2xl bg-[#13110F] border border-white/10 hover:border-[#F5A039]/55 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-6"
            >
              <div className="flex items-center justify-between">
                <div
                  className="w-11 h-11 rounded-xl bg-[#1B1815] border border-white/10 flex items-center justify-center font-display font-bold text-lg group-hover:scale-110 transition-transform"
                  style={{ color: tool.accent }}
                >
                  {tool.name.charAt(0)}
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#1B1815] text-[#9E9389] group-hover:text-[#F1DBA0] transition-colors">
                  {tool.badge}
                </span>
              </div>

              <div>
                <h3 className="font-display text-lg font-bold text-[#F5EFE6] group-hover:text-[#F1DBA0] transition-colors">
                  {tool.name}
                </h3>
                <p className="font-mono text-[11px] text-[#9E9389] mt-1.5 leading-relaxed">
                  {tool.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 p-7 rounded-2xl bg-[#13110F] border border-white/10 space-y-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F1DBA0]">
              <Layers className="w-4 h-4 text-[#F5A039]" />
              Core Capabilities &amp; Studio Skills
            </div>
            <div className="flex flex-wrap gap-3">
              {CAPABILITIES.map((label) => {
                const Icon = CAPABILITY_ICONS[label] || Box;
                return (
                  <div
                    key={label}
                    className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#1B1815] border border-white/10 hover:border-[#EBA487]/40 transition-colors"
                  >
                    <Icon className="w-4 h-4 text-[#EBA487]" />
                    <span className="text-sm font-medium text-[#F5EFE6]">{label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4 p-7 rounded-2xl bg-[#13110F] border border-white/10 flex flex-col justify-between gap-4">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#EBA487]">
              <Languages className="w-4 h-4 text-[#DE6828]" />
              Languages
            </div>
            <div className="flex flex-wrap gap-2.5">
              {LANGUAGES.map((lang) => (
                <span
                  key={lang}
                  className="px-4 py-2 rounded-xl bg-[#1B1815] border border-[#F1DBA0]/15 font-mono text-xs text-[#F1DBA0]"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
