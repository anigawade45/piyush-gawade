import { useState } from 'react';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import WireframeToRender from '../components/WireframeToRender';

function getAsymmetricSpan(index, isAll) {
  if (!isAll) return { spanClass: 'md:col-span-6', tall: false };
  if (index === 0) return { spanClass: 'md:col-span-12', tall: true };
  if (index === 1) return { spanClass: 'md:col-span-7', tall: false };
  if (index === 2) return { spanClass: 'md:col-span-5', tall: false };
  if (index === 3) return { spanClass: 'md:col-span-5', tall: false };
  return { spanClass: 'md:col-span-7', tall: false };
}

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All Projects');

  const isAll = activeCategory === 'All Projects';
  const filtered = isAll ? PROJECTS : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="portfolio"
      className="relative py-32 lg:py-44 bg-[#11100F] border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-16">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.24em] text-[#F5A039] mb-4">
              Section 04 // Selected Works
            </div>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#F5F0E9] leading-[0.98]">
              Selected{' '}
              <span className="font-editorial italic font-semibold gradient-text-sunset">
                Works
              </span>
            </h2>
            <p className="mt-5 text-[#A8A19A] max-w-xl text-sm sm:text-base leading-relaxed">
              Architectural visualizations, interiors, residential exteriors, 3D modeling, and
              outdoor environments. Select any project to open its full case study.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2.5 rounded-full font-mono text-xs transition-all cursor-pointer ${
                    active
                      ? 'bg-[#F5A039] text-[#11100F] font-semibold shadow-[0_0_24px_rgba(245,160,57,0.35)]'
                      : 'bg-[#1B1917] text-[#A8A19A] border border-white/10 hover:border-[#EBA487]/50 hover:text-[#F5F0E9]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <WireframeToRender />

        {/* Asymmetric Editorial 12-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 lg:gap-8">
          {filtered.map((project, index) => {
            const { spanClass, tall } = getAsymmetricSpan(index, isAll);
            return (
              <ProjectCard
                key={project.id}
                project={project}
                spanClass={spanClass}
                tall={tall}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
