import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, ImagePlus } from 'lucide-react';
import ProjectArtwork from './ProjectArtwork';

export default function ProjectCard({ project, spanClass = 'md:col-span-6', tall = false }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className={spanClass}
    >
      <Link
        to={`/project/${project.id}`}
        className="group relative rounded-2xl overflow-hidden bg-[#1B1917] border border-white/10 hover:border-[#F5A039]/60 transition-colors duration-500 flex flex-col h-full"
      >
        <div
          className={`relative overflow-hidden bg-[#11100F] ${
            tall ? 'aspect-[16/9] md:aspect-[16/8]' : 'aspect-[16/10]'
          }`}
        >
          {project.coverImage ? (
            <img
              src={project.coverImage}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105">
              <ProjectArtwork project={project} pass="lit" />
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-[#11100F] via-[#11100F]/20 to-transparent opacity-85 group-hover:opacity-90 transition-opacity" />

          <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-3">
            <span className="px-3.5 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 font-mono text-[11px] uppercase tracking-wider text-[#F1DBA0]">
              {project.category}
            </span>

            {project.isPlaceholderSlot && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#DE6828]/20 backdrop-blur-md border border-[#DE6828]/40 font-mono text-[11px] text-[#EBA487]">
                <ImagePlus className="w-3.5 h-3.5" />
                Ready for Piyush&apos;s Render
              </span>
            )}
          </div>

          <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex items-end justify-between gap-4">
            <div className="transform transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F5F0E9] group-hover:text-[#F1DBA0] transition-colors">
                {project.title}
              </h3>

              {project.software && project.software.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.software.map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 rounded-md bg-black/70 border border-white/10 font-mono text-[11px] text-[#EBA487]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <span className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[#F5F0E9] group-hover:bg-[#F5A039] group-hover:text-[#11100F] group-hover:border-[#F5A039] flex items-center justify-center transition-all duration-300 shrink-0 group-hover:scale-110">
              <ArrowUpRight className="w-5 h-5" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
