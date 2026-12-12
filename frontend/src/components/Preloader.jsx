import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const overlayRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setVisible(false),
      });

      tl.fromTo(
        barRef.current,
        { scaleX: 0, transformOrigin: 'left center' },
        { scaleX: 1, duration: 0.75, ease: 'power3.out' }
      ).to(overlayRef.current, {
        opacity: 0,
        duration: 0.45,
        ease: 'power2.inOut',
        delay: 0.1,
      });
    }, overlayRef);

    return () => ctx.revert();
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] bg-[#11100F] flex flex-col items-center justify-center gap-5 pointer-events-none"
    >
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#F1DBA0] via-[#F5A039] to-[#DE6828] p-[1px]">
        <div className="w-full h-full rounded-[11px] bg-[#11100F] flex items-center justify-center font-display font-bold text-base text-[#F1DBA0]">
          PG
        </div>
      </div>
      <div className="space-y-2 text-center">
        <div className="font-mono text-xs tracking-[0.28em] uppercase text-[#F1DBA0]">
          PIYUSH GAWADE · 3D STUDIO
        </div>
        <div className="w-44 h-[2px] bg-white/10 rounded-full overflow-hidden mx-auto">
          <div
            ref={barRef}
            className="w-full h-full bg-gradient-to-r from-[#F5A039] to-[#DE6828]"
          />
        </div>
      </div>
    </div>
  );
}
