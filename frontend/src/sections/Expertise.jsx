const SERVICES = [
  {
    number: '01',
    title: '3D Modeling',
    description:
      'Creating detailed three-dimensional objects and assets with precision and attention to form.',
    accent: '#D6A45F',
    visual: 'wireframe-villa',
  },
  {
    number: '02',
    title: 'Architectural Visualization',
    description:
      'Visualizing architectural concepts and spaces through compelling 3D compositions.',
    accent: '#B9784D',
    visual: 'hillside-villa',
  },
  {
    number: '03',
    title: 'Lighting & Rendering',
    description:
      'Creating realistic lighting setups and high-quality renders with cinematic depth.',
    accent: '#D6A45F',
    visual: 'lighting-panorama',
  },
  {
    number: '04',
    title: 'Texturing & Materials',
    description:
      'Building realistic material surfaces with attention to detail, texture, and physical properties.',
    accent: '#B9784D',
    visual: 'material-sphere',
  },
  {
    number: '05',
    title: '3D Environment Creation',
    description: 'Designing immersive environments and visually engaging scenes.',
    accent: '#D6A45F',
    visual: 'outdoor-env',
  },
];

function ArtworkPreview({ type, accent }) {
  return (
    <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#0B0B0A] border border-[rgba(214,164,95,0.16)]">
      <svg
        viewBox="0 0 400 180"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
      >
        <defs>
          <linearGradient id={`svc-${type}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0B0B0A" stopOpacity="0.96" />
          </linearGradient>
        </defs>
        <rect width="400" height="180" fill={`url(#svc-${type})`} />

        {type === 'wireframe-villa' && (
          <g stroke={accent} strokeWidth="1" fill="none" opacity="0.82">
            <polygon points="70,135 70,70 190,42 330,70 330,135" />
            <polyline points="70,70 190,98 330,70" />
            <line x1="190" y1="42" x2="190" y2="135" />
            <rect x="110" y="94" width="46" height="41" opacity="0.65" />
            <rect x="230" y="88" width="64" height="47" opacity="0.65" />
          </g>
        )}

        {type === 'hillside-villa' && (
          <g>
            <path d="M0 138 Q135 104 255 128 T400 116 L400 180 L0 180 Z" fill="#1C1A16" />
            <rect x="110" y="64" width="180" height="14" fill={accent} opacity="0.88" />
            <rect x="132" y="78" width="136" height="48" fill="#141310" stroke={accent} strokeOpacity="0.4" />
            <rect x="155" y="88" width="56" height="28" fill={accent} opacity="0.35" />
          </g>
        )}

        {type === 'lighting-panorama' && (
          <g>
            <circle cx="290" cy="54" r="38" fill={accent} opacity="0.42" />
            <circle cx="290" cy="54" r="16" fill="#F4F0E8" opacity="0.92" />
            <polygon points="290,54 85,180 230,180" fill={accent} opacity="0.16" />
            <rect x="0" y="132" width="400" height="48" fill="#141310" />
            <rect x="85" y="84" width="80" height="48" fill="#1C1A16" stroke={accent} strokeOpacity="0.4" />
          </g>
        )}

        {type === 'material-sphere' && (
          <g>
            <circle cx="200" cy="90" r="52" fill="#1C1A16" stroke={accent} strokeWidth="1.5" />
            <ellipse cx="182" cy="70" rx="18" ry="11" fill={accent} opacity="0.42" transform="rotate(-25 182 70)" />
            <path d="M154 102 Q200 124 246 96" fill="none" stroke={accent} strokeWidth="1" opacity="0.55" />
          </g>
        )}

        {type === 'outdoor-env' && (
          <g>
            <path d="M0 126 Q180 94 400 126 L400 180 L0 180 Z" fill="#1C1A16" />
            <polygon points="145,180 255,180 228,120 172,120" fill={accent} opacity="0.3" />
            <circle cx="95" cy="105" r="24" fill={accent} opacity="0.22" stroke={accent} strokeOpacity="0.45" />
            <circle cx="305" cy="100" r="28" fill={accent} opacity="0.22" stroke={accent} strokeOpacity="0.45" />
            <rect x="180" y="84" width="40" height="36" fill="#141310" stroke={accent} strokeOpacity="0.5" />
          </g>
        )}
      </svg>
    </div>
  );
}

export default function Expertise() {
  return (
    <section
      id="expertise"
      className="relative py-16 sm:py-24 lg:py-36 bg-[#0B0B0A] border-t border-[rgba(214,164,95,0.20)] viewport-grid"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F4F0E8] leading-[1.04]">
            Where Art Meets{' '}
            <span className="font-editorial italic font-semibold gradient-text-gold">
              Precision.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {SERVICES.map((service, index) => (
            <article
              key={service.number}
              className={`studio-card group p-6 rounded-2xl hover:-translate-y-1 flex flex-col justify-between gap-5 ${
                index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
              }`}
            >
              <div className="space-y-4">
                <ArtworkPreview type={service.visual} accent={service.accent} />

                <div className="flex items-center justify-between pt-1">
                  <h3 className="font-display text-xl font-bold text-[#F4F0E8] group-hover:text-[#D6A45F] transition-colors">
                    {service.title}
                  </h3>
                  <span className="font-mono text-xs text-[#D6A45F]">{service.number}.</span>
                </div>

                <p className="text-sm text-[#A5A096] leading-relaxed">{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
