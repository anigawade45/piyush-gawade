import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return undefined;

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target;
      setActive(Boolean(target?.closest('a, button, input, textarea, [role="button"]')));
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <motion.div
      aria-hidden="true"
      animate={{
        x: pos.x - (active ? 18 : 10),
        y: pos.y - (active ? 18 : 10),
        width: active ? 36 : 20,
        height: active ? 36 : 20,
      }}
      transition={{ type: 'spring', stiffness: 450, damping: 28, mass: 0.3 }}
      className="hidden lg:block fixed top-0 left-0 z-[90] rounded-full border border-[#F5A039]/70 bg-[#F5A039]/10 pointer-events-none mix-blend-screen"
    />
  );
}
