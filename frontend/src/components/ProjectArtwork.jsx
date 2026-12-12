export default function ProjectArtwork({ project, pass = 'lit', className = '' }) {
  const isClay = pass === 'clay';
  const [c1, c2, c3, c4] = project.palette;

  const skyStart = isClay ? '#2D2A27' : c1;
  const skyMid = isClay ? '#4A4540' : c2;
  const sunColor = isClay ? '#D8D0C6' : c3;
  const fgColor = isClay ? '#1B1917' : '#0E0C0A';
  const accentColor = isClay ? '#9F968C' : c4;
  const strokeColor = isClay ? 'rgba(241,219,160,0.28)' : 'rgba(255,255,255,0.08)';

  return (
    <div className={`relative w-full h-full overflow-hidden select-none ${className}`}>
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
      >
        <defs>
          <linearGradient id={`sky-${project.id}-${pass}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={skyStart} stopOpacity={isClay ? '0.9' : '0.85'} />
            <stop offset="55%" stopColor={skyMid} stopOpacity={isClay ? '0.8' : '0.9'} />
            <stop offset="100%" stopColor={accentColor} stopOpacity="1" />
          </linearGradient>
          <radialGradient id={`sun-${project.id}-${pass}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={isClay ? '#EFE9E1' : '#FFF7E8'} stopOpacity="0.95" />
            <stop offset="45%" stopColor={sunColor} stopOpacity="0.7" />
            <stop offset="100%" stopColor={sunColor} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Backdrop Sky / Studio Sweep */}
        <rect width="800" height="500" fill={`url(#sky-${project.id}-${pass})`} />

        {/* Atmospheric Sun / Key Light Glow */}
        <circle cx="520" cy="180" r="190" fill={`url(#sun-${project.id}-${pass})`} />
        <circle
          cx="520"
          cy="180"
          r="52"
          fill={isClay ? '#DFD7CD' : '#FFF3DC'}
          opacity={isClay ? 0.6 : 0.9}
        />

        {/* Motif-specific 3D Architectural / Environment Composition */}
        {project.motif === 'arch-pavilion' && (
          <g>
            {/* Distant dunes / horizon */}
            <path d="M0 330 Q220 290 460 325 T800 310 L800 500 L0 500 Z" fill={accentColor} opacity="0.55" />
            {/* Cantilevered Roof Slab */}
            <polygon
              points="130,210 660,185 690,212 150,235"
              fill={isClay ? '#C5BDB4' : '#1E1916'}
              stroke={strokeColor}
              strokeWidth="1.5"
            />
            {/* Travertine Columns & Walls */}
            <rect x="190" y="230" width="95" height="170" fill={isClay ? '#ADA49A' : '#2C221D'} stroke={strokeColor} />
            <rect x="440" y="218" width="160" height="182" fill={isClay ? '#978E84' : '#1A1411'} stroke={strokeColor} />
            {/* Warm Interior Bounce */}
            <rect
              x="285"
              y="228"
              width="155"
              height="172"
              fill={isClay ? '#6D665E' : sunColor}
              opacity={isClay ? 0.5 : 0.35}
            />
            {/* Reflective Infinity Pool */}
            <rect x="0" y="400" width="800" height="100" fill={fgColor} opacity="0.92" />
            <ellipse cx="520" cy="438" rx="180" ry="14" fill={sunColor} opacity={isClay ? 0.15 : 0.38} />
          </g>
        )}

        {project.motif === 'monolith-canyon' && (
          <g>
            {/* Canyon Cliffs */}
            <polygon points="0,120 180,260 220,500 0,500" fill={fgColor} stroke={strokeColor} />
            <polygon points="800,90 610,250 560,500 800,500" fill={fgColor} stroke={strokeColor} />
            {/* Floating Monolith Arch */}
            <polygon
              points="340,115 460,115 495,380 430,380 415,210 385,210 370,380 305,380"
              fill={isClay ? '#B8B0A6' : '#1B1512'}
              stroke={strokeColor}
              strokeWidth="1.5"
            />
            {/* Volumetric God-ray */}
            <polygon points="520,180 260,500 440,500" fill={sunColor} opacity={isClay ? 0.08 : 0.22} />
            <rect x="0" y="380" width="800" height="120" fill={fgColor} opacity="0.85" />
          </g>
        )}

        {project.motif === 'studio-still-life' && (
          <g>
            {/* Studio Cyclorama Floor */}
            <rect x="0" y="340" width="800" height="160" fill={fgColor} opacity="0.9" />
            {/* Pedestal */}
            <rect x="270" y="305" width="260" height="145" fill={isClay ? '#ABA298' : '#1E1A17'} stroke={strokeColor} />
            {/* Glass & Brass Sphere + Ring */}
            <circle cx="400" cy="220" r="84" fill="none" stroke={isClay ? '#D8D0C6' : sunColor} strokeWidth="6" />
            <circle
              cx="400"
              cy="220"
              r="58"
              fill={isClay ? '#C5BDB4' : c1}
              opacity={isClay ? 0.9 : 0.72}
              stroke={strokeColor}
            />
            <ellipse cx="400" cy="305" rx="95" ry="10" fill="#000" opacity="0.45" />
          </g>
        )}

        {project.motif === 'brutalist-atrium' && (
          <g>
            {/* Concrete Ceiling Coffer & Oculus */}
            <polygon points="0,0 800,0 640,140 160,140" fill={fgColor} stroke={strokeColor} />
            <ellipse cx="400" cy="70" rx="135" ry="34" fill={sunColor} opacity={isClay ? 0.35 : 0.85} />
            {/* Light Shaft */}
            <polygon points="265,70 535,70 640,500 160,500" fill={sunColor} opacity={isClay ? 0.1 : 0.22} />
            {/* Stepped Concrete Walls */}
            <rect x="70" y="140" width="110" height="360" fill={isClay ? '#9F968C' : '#1A1715'} stroke={strokeColor} />
            <rect x="620" y="140" width="110" height="360" fill={isClay ? '#9F968C' : '#1A1715'} stroke={strokeColor} />
            <rect x="180" y="380" width="440" height="120" fill={fgColor} opacity="0.8" />
          </g>
        )}

        {project.motif === 'mechanical-calibre' && (
          <g>
            <rect x="0" y="0" width="800" height="500" fill={fgColor} opacity="0.72" />
            {/* Precision Concentric Rings / Gears */}
            <circle cx="400" cy="250" r="165" fill="none" stroke={sunColor} strokeWidth="2" strokeDasharray="10 8" />
            <circle cx="400" cy="250" r="130" fill={isClay ? '#9E958B' : '#1C1815'} stroke={sunColor} strokeWidth="3" />
            <circle cx="400" cy="250" r="82" fill="none" stroke={isClay ? '#D8D0C6' : c1} strokeWidth="14" strokeDasharray="18 10" />
            <circle cx="400" cy="250" r="36" fill={isClay ? '#D8D0C6' : c3} />
            <circle cx="400" cy="250" r="14" fill={fgColor} />
            {/* Bridge arm */}
            <polygon points="220,235 400,225 580,260 400,275" fill={isClay ? '#B5ACA2' : '#2E2620'} opacity="0.88" stroke={strokeColor} />
          </g>
        )}

        {project.motif === 'observatory-dome' && (
          <g>
            {/* Horizon Mist */}
            <rect x="0" y="310" width="800" height="190" fill={fgColor} opacity="0.85" />
            {/* Geodesic / Brutalist Observatory Dome */}
            <path d="M230 350 A170 170 0 0 1 570 350 Z" fill={isClay ? '#ADA49A' : '#1C1714'} stroke={strokeColor} strokeWidth="2" />
            {/* Emissive Slit */}
            <rect x="388" y="182" width="24" height="168" fill={isClay ? '#E2DAD0' : sunColor} opacity={isClay ? 0.65 : 0.95} />
            {/* Foreground Platform */}
            <polygon points="100,350 700,350 760,500 40,500" fill={fgColor} stroke={strokeColor} />
          </g>
        )}

        {/* Wireframe / Clay Topology Grid Overlay in Clay Pass */}
        {isClay && (
          <g opacity="0.22" stroke="#F1DBA0" strokeWidth="0.7">
            <line x1="0" y1="125" x2="800" y2="125" />
            <line x1="0" y1="250" x2="800" y2="250" />
            <line x1="0" y1="375" x2="800" y2="375" />
            <line x1="200" y1="0" x2="200" y2="500" />
            <line x1="400" y1="0" x2="400" y2="500" />
            <line x1="600" y1="0" x2="600" y2="500" />
            <polygon points="200,125 400,250 600,125" fill="none" />
            <polygon points="200,375 400,250 600,375" fill="none" />
          </g>
        )}
      </svg>

      {/* Subtle vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09]/80 via-transparent to-black/20 pointer-events-none" />
    </div>
  );
}
