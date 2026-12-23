const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Concept',
    detail: 'Understanding the idea, visual direction, and requirements.',
  },
  {
    step: '02',
    title: 'Modeling',
    detail: 'Building the geometry, forms, and structure.',
  },
  {
    step: '03',
    title: 'Materials & Texturing',
    detail: 'Creating surface details and realistic material properties.',
  },
  {
    step: '04',
    title: 'Lighting',
    detail: 'Establishing atmosphere, depth, and visual composition.',
  },
  {
    step: '05',
    title: 'Rendering',
    detail: 'Producing polished final visual output.',
  },
];

export default function Workflow() {
  return (
    <section
      id="workflow"
      className="relative py-28 lg:py-36 bg-[#141310] border-t border-[rgba(214,164,95,0.20)]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
        <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
          <div className="font-mono text-xs uppercase tracking-[0.24em] text-[#D6A45F]">
            04 // Creative Workflow
          </div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F4F0E8] leading-[1.04]">
            From Concept{' '}
            <span className="font-editorial italic font-semibold gradient-text-gold">
              to Creation.
            </span>
          </h2>
          <p className="text-[#A5A096] leading-relaxed text-sm sm:text-base">
            A structured, art-directed process that moves from initial brief and form exploration
            to physically accurate surfaces, atmospheric light, and final high-resolution output.
          </p>
        </div>

        <div className="lg:col-span-7 relative space-y-4 before:hidden sm:before:block before:absolute before:left-[23px] before:top-6 before:bottom-6 before:w-px before:bg-gradient-to-b before:from-[#D6A45F] before:via-[#B9784D]/50 before:to-transparent">
          {WORKFLOW_STEPS.map((item) => (
            <div key={item.step} className="relative sm:pl-14">
              <div className="hidden sm:flex absolute left-0 top-6 w-12 h-12 rounded-full bg-[#1C1A16] border border-[rgba(214,164,95,0.35)] items-center justify-center font-mono text-xs font-bold text-[#D6A45F]">
                {item.step}
              </div>

              <div className="studio-card p-6 sm:p-7 rounded-2xl hover:-translate-y-0.5">
                <div className="font-mono text-xs text-[#B9784D] mb-1 sm:hidden">{item.step}</div>
                <h3 className="font-display text-xl font-bold text-[#F4F0E8]">
                  {item.step} — {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#A5A096] leading-relaxed">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
