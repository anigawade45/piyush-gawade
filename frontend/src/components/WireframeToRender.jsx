import { useState, useEffect } from 'react';
import { SlidersHorizontal, Play, Pause } from 'lucide-react';
import ProjectArtwork from './ProjectArtwork';
import { PROJECTS } from '../data/projects';

export default function WireframeToRender() {
  const [split, setSplit] = useState(50);
  const [autoSweep, setAutoSweep] = useState(true);

  useEffect(() => {
    if (!autoSweep) return undefined;
    let rafId;
    const start = performance.now();
    const tick = (now) => {
      const elapsed = (now - start) / 1000;
      const pct = 50 + Math.sin(elapsed * 0.9) * 38;
      setSplit(pct);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoSweep]);

  const sampleProject = PROJECTS[0];

  return (
    <div className="mb-16 rounded-2xl overflow-hidden bg-[#13110F] border border-[#F1DBA0]/15 sunset-border-glow">
      <div className="px-6 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-[#F1DBA0]">
          <SlidersHorizontal className="w-4 h-4 text-[#F5A039]" />
          Wireframe Geometry → Final Textured Visualization
        </div>
        <button
          type="button"
          onClick={() => setAutoSweep((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1B1815] border border-white/10 hover:border-[#F5A039]/50 font-mono text-[11px] text-[#EBA487] cursor-pointer"
        >
          {autoSweep ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          {autoSweep ? 'Auto-Sweep Active' : 'Resume Sweep'}
        </button>
      </div>

      <div className="relative aspect-[16/7] min-h-[260px] w-full bg-[#0B0A09] select-none">
        {/* Final Textured Architectural Visualization */}
        <div className="absolute inset-0">
          <ProjectArtwork project={sampleProject} pass="lit" />
        </div>

        {/* Wireframe / Clay Geometry Pass */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <ProjectArtwork project={sampleProject} pass="clay" />
        </div>

        {/* Sweep Divider */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-[#F1DBA0] shadow-[0_0_16px_rgba(245,160,57,0.85)] pointer-events-none"
          style={{ left: `${split}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#0B0A09] border-2 border-[#F1DBA0] flex items-center justify-center shadow-lg">
            <SlidersHorizontal className="w-4 h-4 text-[#F5A039]" />
          </div>
        </div>

        <span className="absolute bottom-3 left-4 px-2.5 py-1 rounded bg-black/75 backdrop-blur-sm font-mono text-[11px] text-[#F1DBA0] border border-white/10 pointer-events-none">
          WIREFRAME / CLAY GEOMETRY
        </span>
        <span className="absolute bottom-3 right-4 px-2.5 py-1 rounded bg-black/75 backdrop-blur-sm font-mono text-[11px] text-[#EBA487] border border-white/10 pointer-events-none">
          FINAL LIT VISUALIZATION
        </span>

        <input
          type="range"
          min="5"
          max="95"
          value={split}
          onChange={(e) => {
            setAutoSweep(false);
            setSplit(Number(e.target.value));
          }}
          aria-label="Scrub wireframe to final render transition"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
        />
      </div>
    </div>
  );
}
