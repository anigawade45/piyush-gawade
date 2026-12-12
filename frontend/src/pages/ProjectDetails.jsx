import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Box,
  Palette,
  Sun,
  Image as ImageIcon,
  Layers,
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import ProjectArtwork from '../components/ProjectArtwork';
import CameraFlyThrough from '../three/CameraFlyThrough';

export default function ProjectDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const projectIndex = PROJECTS.findIndex((p) => p.id === slug);
  const project = PROJECTS[projectIndex];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#0B0A09] text-[#F5EFE6] flex flex-col items-center justify-center px-6 text-center space-y-6">
        <div className="font-mono text-xs uppercase tracking-widest text-[#EBA487]">
          404 // Project Not Found
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold">
          This Project Case Study Doesn&apos;t Exist
        </h1>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F5A039] text-[#0B0A09] font-semibold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Return to Portfolio
        </Link>
      </div>
    );
  }

  const prevProject = PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <div className="min-h-screen bg-[#0B0A09] text-[#F5EFE6]">
      {/* Sticky Case Study Header */}
      <header className="sticky top-0 z-40 bg-[#0B0A09]/90 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('/#portfolio')}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F1DBA0] hover:text-[#F5A039] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Selected Works
          </button>

          <span className="px-3 py-1 rounded-full bg-[#DE6828]/20 border border-[#DE6828]/40 font-mono text-xs text-[#EBA487]">
            {project.category}
          </span>

          <Link
            to="/#contact"
            className="px-4 py-2 rounded-full bg-[#F5A039] hover:bg-[#F1DBA0] text-[#0B0A09] font-semibold text-xs transition-colors"
          >
            Enquire About Similar Work
          </Link>
        </div>
      </header>

      {/* 1. Full-Screen Cover Render */}
      <section className="relative h-[78vh] min-h-[480px] w-full overflow-hidden border-b border-white/10">
        {project.coverImage ? (
          <img
            src={project.coverImage}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <ProjectArtwork project={project} pass="lit" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-[#0B0A09]/35 to-black/30" />

        <div className="absolute bottom-0 inset-x-0 max-w-7xl mx-auto px-6 lg:px-10 pb-12 sm:pb-16 space-y-4">
          <div className="font-mono text-xs uppercase tracking-[0.24em] text-[#EBA487]">
            {project.category}
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F5EFE6]">
            {project.title}
          </h1>
          {project.software && project.software.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {project.software.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1.5 rounded-lg bg-black/70 backdrop-blur-md border border-white/15 font-mono text-xs text-[#F1DBA0]"
                >
                  {tool}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-24 space-y-20">
        {/* 2. Project Overview & 3. Creative Objective */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 p-8 rounded-2xl bg-[#13110F] border border-white/10 space-y-3">
            <div className="font-mono text-xs uppercase tracking-wider text-[#F5A039]">
              Project Overview
            </div>
            <p className="text-[#F5EFE6]/90 text-base sm:text-lg leading-relaxed">
              {project.overview}
            </p>
          </div>

          <div className="lg:col-span-5 p-8 rounded-2xl bg-[#13110F] border border-white/10 space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#EBA487]">
              <Compass className="w-4 h-4 text-[#F5A039]" />
              Creative Objective
            </div>
            <p className="text-[#9E9389] text-sm sm:text-base leading-relaxed">
              {project.creativeObjective}
            </p>
          </div>
        </section>

        {/* 4. Modeling Process, 5. Material & Texturing Details, 6. Lighting Setup */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-7 rounded-2xl bg-[#13110F] border border-white/10 space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F1DBA0]">
              <Box className="w-4 h-4 text-[#F5A039]" />
              Modeling Process
            </div>
            <p className="text-sm text-[#9E9389] leading-relaxed">{project.modelingProcess}</p>
          </div>

          <div className="p-7 rounded-2xl bg-[#13110F] border border-white/10 space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#EBA487]">
              <Palette className="w-4 h-4 text-[#DE6828]" />
              Material &amp; Texturing Details
            </div>
            <p className="text-sm text-[#9E9389] leading-relaxed">{project.materialTexturing}</p>
          </div>

          <div className="p-7 rounded-2xl bg-[#13110F] border border-white/10 space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F5A039]">
              <Sun className="w-4 h-4 text-[#F1DBA0]" />
              Lighting Setup
            </div>
            <p className="text-sm text-[#9E9389] leading-relaxed">{project.lightingSetup}</p>
          </div>
        </section>

        {/* 7. Final Renders */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F1DBA0]">
            <ImageIcon className="w-4 h-4 text-[#F5A039]" />
            Final Renders
          </div>
          {project.finalRenders && project.finalRenders.length > 0 ? (
            <div className="grid grid-cols-1 gap-6">
              {project.finalRenders.map((src, idx) => (
                <div
                  key={src}
                  className="rounded-2xl overflow-hidden border border-white/10 bg-[#13110F]"
                >
                  <img
                    src={src}
                    alt={`${project.title} final render ${idx + 1}`}
                    className="w-full h-auto object-cover"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl overflow-hidden border border-dashed border-[#F1DBA0]/25 bg-[#13110F] p-10 text-center space-y-2">
              <div className="font-mono text-xs uppercase tracking-wider text-[#EBA487]">
                Final Renders Slot
              </div>
              <p className="text-sm text-[#9E9389] max-w-lg mx-auto">
                Add Piyush&apos;s high-resolution final renders to{' '}
                <code className="text-[#F1DBA0]">frontend/public/renders/</code> and link them in{' '}
                <code className="text-[#F1DBA0]">projects.js</code>.
              </p>
            </div>
          )}
        </section>

        {/* 8. Additional Angles & Breakdown Images */}
        <section className="space-y-8">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#EBA487]">
            <Layers className="w-4 h-4 text-[#DE6828]" />
            Additional Angles, Camera Fly-Through &amp; Breakdown Images
          </div>

          <CameraFlyThrough palette={project.palette} />
          {project.breakdownImages && project.breakdownImages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.breakdownImages.map((src, idx) => (
                <div
                  key={src}
                  className="rounded-2xl overflow-hidden border border-white/10 bg-[#13110F]"
                >
                  <img
                    src={src}
                    alt={`${project.title} breakdown ${idx + 1}`}
                    className="w-full h-auto object-cover"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#13110F]">
                <div className="aspect-[16/10]">
                  <ProjectArtwork project={project} pass="clay" />
                </div>
                <div className="px-5 py-3 border-t border-white/10 font-mono text-xs text-[#9E9389]">
                  BREAKDOWN SLOT // WIREFRAME &amp; CLAY PASS
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#13110F]">
                <div className="aspect-[16/10]">
                  <ProjectArtwork project={project} pass="lit" />
                </div>
                <div className="px-5 py-3 border-t border-white/10 font-mono text-xs text-[#F1DBA0]">
                  BREAKDOWN SLOT // ADDITIONAL CAMERA ANGLE
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Next / Previous Project Navigation */}
        <nav className="pt-10 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            to={`/project/${prevProject.id}`}
            className="p-6 rounded-2xl bg-[#1B1917] border border-white/10 hover:border-[#F5A039]/50 transition-all group"
          >
            <div className="font-mono text-xs text-[#9E9389] flex items-center gap-2 mb-1">
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
              Previous Project
            </div>
            <div className="font-display text-lg font-bold text-[#F5EFE6] group-hover:text-[#F1DBA0]">
              {prevProject.title}
            </div>
          </Link>

          <Link
            to={`/project/${nextProject.id}`}
            className="p-6 rounded-2xl bg-[#1B1917] border border-white/10 hover:border-[#F5A039]/50 transition-all text-right group"
          >
            <div className="font-mono text-xs text-[#9E9389] flex items-center justify-end gap-2 mb-1">
              Next Project
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="font-display text-lg font-bold text-[#F5EFE6] group-hover:text-[#F1DBA0]">
              {nextProject.title}
            </div>
          </Link>
        </nav>
      </main>
    </div>
  );
}
