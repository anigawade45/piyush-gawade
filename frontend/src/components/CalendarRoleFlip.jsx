import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const ROLES = [
  '3D Visualization Artist',
  '3D Modeler',
  'ArchViz Specialist',
  'Lighting & Render Artist',
  'Environment Designer',
];

const RINGS = Array.from({ length: 10 }, (_, i) => i);

export default function CalendarRoleFlip() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ROLES.length);
    }, 2600);

    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % ROLES.length);
  };

  const formattedIndex = `${String(index + 1).padStart(2, '0')} / ${String(ROLES.length).padStart(2, '0')}`;

  return (
    <button
      type="button"
      onClick={handleNext}
      aria-label={`Current role: ${ROLES[index]}. Click to flip to next role.`}
      className="group relative w-full max-w-[490px] text-left -rotate-[1.2deg] sm:-rotate-[1.8deg] hover:-rotate-[0.6deg] transition-transform duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A45F] rounded-2xl pt-3"
      style={{ perspective: '1200px' }}
    >
      {/* Spiral wire binding rings across top edge */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-5 z-30 flex items-center justify-between pointer-events-none"
      >
        {RINGS.map((ring) => (
          <div key={ring} className="flex flex-col items-center">
            <span className="w-2.5 h-6 rounded-full border-2 border-[#D6A45F] bg-transparent shadow-[0_2px_4px_rgba(0,0,0,0.65)]" />
          </div>
        ))}
      </div>

      {/* Stacked backing paper sheets for physical depth */}
      <div
        aria-hidden="true"
        className="calendar-flip-sheet-back-1 absolute inset-x-2.5 -bottom-2.5 top-6 rounded-2xl bg-[#CFC7B9] shadow-2xl transition-colors duration-300"
      />
      <div
        aria-hidden="true"
        className="calendar-flip-sheet-back-2 absolute inset-x-1.5 -bottom-1.5 top-5 rounded-2xl bg-[#E1DACB] transition-colors duration-300"
      />

      {/* Active Flipping Calendar Page */}
      <div className="calendar-flip-card relative z-10 h-[78px] sm:h-[104px] rounded-2xl overflow-hidden bg-[#F4F0E8] shadow-[0_18px_40px_-10px_rgba(0,0,0,0.8)] border border-black/10 transition-colors duration-300">
        {/* Punched spiral holes */}
        <div
          aria-hidden="true"
          className="absolute top-2.5 inset-x-5 z-20 flex items-center justify-between pointer-events-none"
        >
          {RINGS.map((ring) => (
            <span
              key={ring}
              className="calendar-flip-hole w-2.5 h-2.5 rounded-full bg-[#141310] shadow-inner transition-colors duration-300"
            />
          ))}
        </div>

        {/* Subtle crease line under binding */}
        <div
          aria-hidden="true"
          className="absolute top-6 inset-x-0 h-px bg-black/[0.06] z-10"
        />

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={index}
            initial={{ rotateX: -88, opacity: 0.4 }}
            animate={{ rotateX: 0, opacity: 1 }}
            exit={{ rotateX: 88, opacity: 0 }}
            transition={{
              duration: 0.52,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              transformOrigin: 'top center',
              backfaceVisibility: 'hidden',
            }}
            className="calendar-flip-page absolute inset-0 flex flex-col justify-center px-4 sm:px-7 pt-5 bg-gradient-to-b from-[#FAF7F2] via-[#F4F0E8] to-[#EAE3D5]"
          >
            <span className="calendar-flip-title font-display font-bold text-[clamp(1.18rem,4.6vw,2.15rem)] leading-tight tracking-[-0.03em] text-[#0B0B0A] whitespace-nowrap truncate">
              {ROLES[index]}
            </span>

            <span className="calendar-flip-counter absolute bottom-2.5 right-4 font-mono text-[10px] tracking-wider text-[#6E675E]">
              {formattedIndex}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
    </button>
  );
}
