import { SOFTWARE_LIST, CAPABILITIES, LANGUAGES } from '../data/skills';

export default function Software() {
  return (
    <section
      id="tools"
      className="relative py-16 sm:py-24 lg:py-36 bg-[#141310] border-t border-[rgba(214,164,95,0.20)]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 space-y-10 sm:space-y-14">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F4F0E8] leading-[1.04]">
            The Digital{' '}
            <span className="font-editorial italic font-semibold gradient-text-gold">
              Toolkit.
            </span>
          </h2>
        </div>

        {/* Minimal Confirmed Software Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {SOFTWARE_LIST.map((tool) => (
            <div
              key={tool.name}
              className="studio-card group p-6 rounded-2xl hover:-translate-y-1 flex flex-col justify-between gap-6"
            >
              <div className="flex items-center justify-between">
                <img
                  src={tool.icon}
                  alt={`${tool.name} icon`}
                  className="w-12 h-12 rounded-xl group-hover:scale-105 transition-transform"
                />
                <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#0B0B0A] text-[#A5A096] group-hover:text-[#D6A45F] transition-colors">
                  {tool.badge}
                </span>
              </div>

              <div>
                <h3 className="font-display text-lg font-bold text-[#F4F0E8] group-hover:text-[#D6A45F] transition-colors">
                  {tool.name}
                </h3>
                <p className="font-mono text-[11px] text-[#A5A096] mt-1.5 leading-relaxed">
                  {tool.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Capabilities & Languages */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 p-7 rounded-2xl bg-[#1C1A16] border border-[rgba(214,164,95,0.20)] space-y-4">
            <div className="font-mono text-xs uppercase tracking-wider text-[#D6A45F]">
              Core Capabilities
            </div>
            <div className="flex flex-wrap gap-2.5">
              {CAPABILITIES.map((label) => (
                <span
                  key={label}
                  className="px-4 py-2 rounded-xl bg-[#0B0B0A] border border-[rgba(214,164,95,0.20)] text-sm text-[#F4F0E8]"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 p-7 rounded-2xl bg-[#1C1A16] border border-[rgba(214,164,95,0.20)] space-y-4">
            <div className="font-mono text-xs uppercase tracking-wider text-[#B9784D]">
              Languages
            </div>
            <div className="flex flex-wrap gap-2.5">
              {LANGUAGES.map((lang) => (
                <span
                  key={lang}
                  className="px-4 py-2 rounded-xl bg-[#0B0B0A] border border-[rgba(214,164,95,0.20)] font-mono text-xs text-[#D6A45F]"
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
