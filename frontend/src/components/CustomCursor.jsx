import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export default function CustomCursor({ name = 'Piyush' }) {
  const [pos, setPos] = useState({ x: -120, y: -120 });
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || prefersReduced) return undefined;

    const onMove = (e) => {
      setVisible(true);
      setPos({ x: e.clientX, y: e.clientY });
      setInteractive(
        Boolean(e.target?.closest('a, button, input, textarea, [role="button"]'))
      );
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      animate={{
        x: pos.x + 2,
        y: pos.y + 2,
        scale: interactive ? 1.08 : 1,
      }}
      transition={{ type: 'spring', stiffness: 520, damping: 32, mass: 0.25 }}
      className="hidden lg:flex fixed top-0 left-0 z-[95] pointer-events-none items-start select-none"
    >
      {/* Pointer Arrow Icon (matching reference) */}
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        className="shrink-0 drop-shadow-[0_3px_8px_rgba(0,0,0,0.65)]"
      >
        <path
          d="M4.5 3.5L19.5 11.2L12.1 13.1L9.6 20.5L4.5 3.5Z"
          fill="#E5A24C"
          stroke="#0B0B0A"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>

      {/* Rounded Name-Tag Pill */}
      <span
        className={`mt-3.5 -ml-1 px-3 py-1 rounded-full font-display font-semibold text-xs leading-none tracking-tight text-[#F4F0E8] shadow-[0_6px_18px_rgba(0,0,0,0.55)] transition-colors duration-200 ${
          interactive ? 'bg-[#D6A45F] text-[#0B0B0A]' : 'bg-[#E5A24C]'
        }`}
      >
        {name}
      </span>
    </motion.div>
  );
}
