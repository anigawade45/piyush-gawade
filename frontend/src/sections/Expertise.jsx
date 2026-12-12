import { Box, Sun, Palette, Building2, Trees, Clapperboard } from 'lucide-react';

const DISCIPLINES = [
  {
    number: '01',
    title: '3D Modeling',
    icon: Box,
    accent: '#F1DBA0',
    description: 'Detailed architectural and object modeling.',
    deliverables: ['Wireframe Topology', 'Hard-Surface Assets', 'Architectural Structures'],
    visual: 'wireframe-villa',
  },
  {
    number: '02',
    title: 'Lighting & Rendering',
    icon: Sun,
    accent: '#F5A039',
    description: 'Realistic lighting and professional rendering.',
    deliverables: ['Daylight & Golden Hour', 'Cycles / Corona / Octane', 'ACEScg Pipeline'],
    visual: 'lighting-panorama',
  },
  {
    number: '03',
    title: 'Texturing & Materials',
    icon: Palette,
    accent: '#EBA487',
    description: 'Realistic materials and surface details.',
    deliverables: ['Substance 3D Painter', 'PBR Roughness & Bump', 'Micro-Surface Wear'],
    visual: 'material-sphere',
  },
  {
    number: '04',
    title: 'Architectural Visualization',
    icon: Building2,
    accent: '#DE6828',
    description: 'Residential and property visualization.',
    deliverables: ['Hillside & Luxury Villas', 'Interior & Exterior', 'CAD-to-Render'],
    visual: 'hillside-villa',
  },
  {
    number: '05',
    title: 'Environment Design',
    icon: Trees,
    accent: '#F1DBA0',
    description: 'Hardscape, softscape and outdoor environments.',
    deliverables: ['Hardscape & Pathways', 'Foliage & Softscape', 'Terrain & Courtyards'],
    visual: 'outdoor-env',
  },
  {
    number: '06',
    title: '3D Scene Creation',
    icon: Clapperboard,
    accent: '#F5A039',
    description: 'Composition, atmosphere and visual storytelling.',
    deliverables: ['Camera Framing', 'Volumetric Atmosphere', 'Cinematic Mood'],
    visual: 'scene-story',
  },
];

function CardVisual({ type, accent }) {
  return (
    <div className="relative h-36 w-full overflow-hidden rounded-xl bg-[#0B0A09] border border-white/10">
      <svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
        <defs>
          <linearGradient id={`grad-${type}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0B0A09" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <rect width="400" height="160" fill={`url(#grad-${type})`} />

        {type === 'wireframe-villa' && (
          <g stroke={accent} strokeWidth="1" fill="none" opacity="0.8">
            <polygon points="70,120 70,65 185,40 320,65 320,120" />
            <polyline points="70,65 185,90 320,65" />
            <line x1="185" y1="40" x2="185" y2="120" />
            <rect x="110" y="85" width="45" height="35" opacity="0.65" />
            <rect x="225" y="80" width="60" height="40" opacity="0.65" />
            <line x1="20" y1="120" x2="380" y2="120" strokeOpacity="0.35" />
          </g>
        )}

        {type === 'lighting-panorama' && (
          <g>
            <circle cx="290" cy="48" r="34" fill={accent} opacity="0.45" />
            <circle cx="290" cy="48" r="16" fill="#FFF3DC" opacity="0.9" />
            <polygon points="290,48 90,160 220,160" fill={accent} opacity="0.16" />
            <rect x="0" y="118" width="400" height="42" fill="#13110F" />
            <rect x="85" y="75" width="75" height="43" fill="#1B1815" stroke={accent} strokeOpacity="0.4" />
          </g>
        )}

        {type === 'material-sphere' && (
          <g>
            <circle cx="200" cy="80" r="46" fill="#1B1815" stroke={accent} strokeWidth="1.5" />
            <ellipse cx="184" cy="64" rx="16" ry="10" fill={accent} opacity="0.4" transform="rotate(-25 184 64)" />
            <path d="M158 92 Q200 112 242 86" fill="none" stroke={accent} strokeWidth="1" opacity="0.55" />
            <line x1="60" y1="130" x2="340" y2="130" stroke={accent} strokeOpacity="0.25" />
          </g>
        )}

        {type === 'hillside-villa' && (
          <g>
            <path d="M0 125 Q130 95 250 118 T400 105 L400 160 L0 160 Z" fill="#181411" />
            <rect x="115" y="58" width="170" height="14" fill={accent} opacity="0.85" />
            <rect x="135" y="72" width="130" height="42" fill="#1F1A16" stroke={accent} strokeOpacity="0.4" />
            <rect x="155" y="80" width="52" height="26" fill={accent} opacity="0.35" />
          </g>
        )}

        {type === 'outdoor-env' && (
          <g>
            <path d="M0 115 Q180 85 400 115 L400 160 L0 160 Z" fill="#171411" />
            <polygon points="150,160 250,160 225,110 175,110" fill={accent} opacity="0.3" />
            <circle cx="95" cy="95" r="22" fill={accent} opacity="0.22" stroke={accent} strokeOpacity="0.45" />
            <circle cx="305" cy="90" r="26" fill={accent} opacity="0.22" stroke={accent} strokeOpacity="0.45" />
            <rect x="180" y="76" width="40" height="34" fill="#1F1A16" stroke={accent} strokeOpacity="0.5" />
          </g>
        )}

        {type === 'scene-story' && (
          <g>
            <rect x="40" y="24" width="320" height="112" fill="none" stroke={accent} strokeOpacity="0.3" strokeDasharray="6 4" />
            <circle cx="255" cy="62" r="24" fill={accent} opacity="0.35" />
            <polygon points="90,136 145,62 195,136" fill="#1D1814" stroke={accent} strokeOpacity="0.45" />
            <polygon points="180,136 228,78 280,136" fill="#14110F" stroke={accent} strokeOpacity="0.3" />
          </g>
        )}
      </svg>
    </div>
  );
}

export default function Specializations() {
  return (
    <section
      id="expertise"
      className="relative py-24 lg:py-32 bg-[#0E0C0A] border-t border-white/5 viewport-grid"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#EBA487] mb-3">
            Expertise &amp; Services
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5EFE6]">
            Six Pillars of <span className="gradient-text-sunset">3D Craft</span>
          </h2>
          <p className="mt-4 text-[#9E9389] text-sm sm:text-base leading-relaxed">
            Built for architectural visualization studios, animation teams, and creative agencies
            seeking reliable, art-directed 3D execution from blockout to final grade.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DISCIPLINES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.number}
                className="group relative p-6 rounded-2xl bg-[#13110F]/95 border border-white/10 hover:border-[#F5A039]/50 transition-all duration-300 flex flex-col justify-between gap-5 hover:-translate-y-1"
              >
                <div className="space-y-4">
                  <CardVisual type={item.visual} accent={item.accent} />

                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#1B1815] border border-white/10 group-hover:scale-105 transition-transform"
                        style={{ color: item.accent }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#F5EFE6]">
                        {item.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-[#9E9389] group-hover:text-[#F1DBA0] transition-colors">
                      /{item.number}
                    </span>
                  </div>

                  <p className="text-sm text-[#9E9389] leading-relaxed">{item.description}</p>
                </div>

                <div className="pt-4 border-t border-white/5 flex flex-wrap gap-2">
                  {item.deliverables.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-[#1B1815] font-mono text-[11px] text-[#F1DBA0]/85"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
