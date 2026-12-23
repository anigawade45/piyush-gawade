import { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import ProjectArtwork from './ProjectArtwork';

const RING_COUNT = 12;
const RING_DEPTH = 260;
const TUNNEL_LENGTH = RING_COUNT * RING_DEPTH;
const HALF_W = 540;
const HALF_H = 260;

function getTileType(wall, ringIdx, slotIdx) {
  const hash = (wall * 37 + ringIdx * 17 + slotIdx * 13) % 11;
  if (hash === 0 || hash === 3 || hash === 6 || hash === 9) return 'image';
  if (hash === 2 || hash === 7) return 'accent';
  return 'empty';
}

function TunnelTile({ type, project, wall, ringIdx, slotIdx, onOpen }) {
  const isAccent = type === 'accent';
  const isImage = type === 'image';
  const isAltAccent = (wall + ringIdx + slotIdx) % 2 === 0;

  return (
    <div className="relative p-1.5 h-full w-full">
      {isImage && project ? (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpen();
          }}
          aria-label={`View ${project.title}`}
          className="group relative w-full h-full rounded-[14px] overflow-hidden border border-[#F4F0E8]/25 bg-[#141310] cursor-pointer block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A45F]"
        >
          {project.coverImage ? (
            <img
              src={project.coverImage}
              alt={project.title}
              draggable={false}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <ProjectArtwork project={project} pass="lit" />
          )}
          <div className="absolute inset-0 bg-[#D6A45F]/0 group-hover:bg-[#D6A45F]/18 transition-colors" />
        </button>
      ) : isAccent ? (
        <div
          className="w-full h-full rounded-[14px] border border-[#F4F0E8]/25"
          style={{
            background: isAltAccent
              ? 'linear-gradient(135deg, #D6A45F 0%, #B9784D 100%)'
              : 'linear-gradient(135deg, #E2B87A 0%, #C98B56 100%)',
            boxShadow: 'inset 0 0 24px rgba(244,240,232,0.18)',
          }}
        />
      ) : (
        <div className="w-full h-full rounded-[4px] border border-white/[0.08] bg-[#0B0B0A]/90" />
      )}
    </div>
  );
}

export default function PassageGallery({ items = [] }) {
  const [autoGlide, setAutoGlide] = useState(true);
  const [zOffset, setZOffset] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const targetZRef = useRef(0);
  const currentZRef = useRef(0);
  const dragYRef = useRef(null);
  const hoveredRef = useRef(false);

  const rings = useMemo(() => Array.from({ length: RING_COUNT }, (_, i) => i), []);
  const floorCols = useMemo(() => [0, 1, 2, 3], []);
  const sideRows = useMemo(() => [0, 1], []);

  const selectedProject = selectedIdx !== null ? items[selectedIdx] : null;

  useEffect(() => {
    if (selectedIdx === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIdx(null);
      if (e.key === 'ArrowRight') setSelectedIdx((prev) => (prev + 1) % items.length);
      if (e.key === 'ArrowLeft') setSelectedIdx((prev) => (prev - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIdx, items.length]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId;
    let last = performance.now();

    const animate = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (autoGlide && !hoveredRef.current && selectedIdx === null && !prefersReduced) {
        targetZRef.current += dt * 115;
      }

      const diff = targetZRef.current - currentZRef.current;
      currentZRef.current += diff * 0.1;

      const wrapped =
        ((currentZRef.current % TUNNEL_LENGTH) + TUNNEL_LENGTH) % TUNNEL_LENGTH;
      setZOffset(wrapped);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [autoGlide, selectedIdx]);

  const handleWheel = (e) => {
    if (selectedIdx !== null) return;
    e.preventDefault();
    targetZRef.current += e.deltaY * 1.4;
  };

  const handlePointerDown = (e) => {
    if (selectedIdx !== null) return;
    dragYRef.current = e.clientY;
  };

  const handlePointerMove = (e) => {
    if (dragYRef.current === null) return;
    const dy = dragYRef.current - e.clientY;
    dragYRef.current = e.clientY;
    targetZRef.current += dy * 3.2;
  };

  const handlePointerUp = () => {
    dragYRef.current = null;
  };

  const getProjectIndex = (wall, ringIdx, slotIdx) => {
    if (!items.length) return 0;
    return (wall * 3 + ringIdx + slotIdx) % items.length;
  };

  const getProject = (wall, ringIdx, slotIdx) => {
    if (!items.length) return null;
    return items[getProjectIndex(wall, ringIdx, slotIdx)];
  };

  return (
    <div className="h-full w-full">
      <div
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={() => {
          handlePointerUp();
          hoveredRef.current = false;
        }}
        onMouseEnter={() => {
          hoveredRef.current = true;
        }}
        onMouseLeave={() => {
          hoveredRef.current = false;
        }}
        className="relative h-full min-h-[380px] sm:min-h-[480px] w-full overflow-hidden bg-[#070706] border-y border-[rgba(214,164,95,0.20)] select-none cursor-grab active:cursor-grabbing"
        style={{ perspective: '420px', perspectiveOrigin: '50% 50%' }}
      >
        {/* 4-Wall Rectangular 3D Tunnel (responsive scale for mobile/tablet) */}
        <div
          className="absolute left-1/2 top-1/2 scale-[0.58] sm:scale-[0.82] lg:scale-100"
          style={{
            width: 0,
            height: 0,
            transformStyle: 'preserve-3d',
          }}
        >
          {rings.map((ringIdx) => {
            let z = zOffset - ringIdx * RING_DEPTH;
            while (z > RING_DEPTH * 1.1) z -= TUNNEL_LENGTH;
            while (z < -TUNNEL_LENGTH + RING_DEPTH * 1.1) z += TUNNEL_LENGTH;

            return (
              <div
                key={ringIdx}
                style={{
                  transformStyle: 'preserve-3d',
                  transform: `translateZ(${z}px)`,
                }}
              >
                {/* CEILING WALL */}
                <div
                  className="absolute grid grid-cols-4 border-b border-white/[0.08]"
                  style={{
                    width: `${HALF_W * 2}px`,
                    height: `${RING_DEPTH}px`,
                    left: `${-HALF_W}px`,
                    top: `${-RING_DEPTH / 2}px`,
                    transform: `translateY(${-HALF_H}px) rotateX(-90deg)`,
                    backfaceVisibility: 'hidden',
                  }}
                >
                  {floorCols.map((col) => (
                    <TunnelTile
                      key={`c-${ringIdx}-${col}`}
                      type={getTileType(0, ringIdx, col)}
                      project={getProject(0, ringIdx, col)}
                      wall={0}
                      ringIdx={ringIdx}
                      slotIdx={col}
                      onOpen={() => setSelectedIdx(getProjectIndex(0, ringIdx, col))}
                    />
                  ))}
                </div>

                {/* FLOOR WALL */}
                <div
                  className="absolute grid grid-cols-4 border-b border-white/[0.08]"
                  style={{
                    width: `${HALF_W * 2}px`,
                    height: `${RING_DEPTH}px`,
                    left: `${-HALF_W}px`,
                    top: `${-RING_DEPTH / 2}px`,
                    transform: `translateY(${HALF_H}px) rotateX(90deg)`,
                    backfaceVisibility: 'hidden',
                  }}
                >
                  {floorCols.map((col) => (
                    <TunnelTile
                      key={`f-${ringIdx}-${col}`}
                      type={getTileType(1, ringIdx, col)}
                      project={getProject(1, ringIdx, col)}
                      wall={1}
                      ringIdx={ringIdx}
                      slotIdx={col}
                      onOpen={() => setSelectedIdx(getProjectIndex(1, ringIdx, col))}
                    />
                  ))}
                </div>

                {/* LEFT WALL */}
                <div
                  className="absolute grid grid-rows-2 border-r border-white/[0.08]"
                  style={{
                    width: `${RING_DEPTH}px`,
                    height: `${HALF_H * 2}px`,
                    left: `${-RING_DEPTH / 2}px`,
                    top: `${-HALF_H}px`,
                    transform: `translateX(${-HALF_W}px) rotateY(90deg)`,
                    backfaceVisibility: 'hidden',
                  }}
                >
                  {sideRows.map((row) => (
                    <TunnelTile
                      key={`l-${ringIdx}-${row}`}
                      type={getTileType(2, ringIdx, row)}
                      project={getProject(2, ringIdx, row)}
                      wall={2}
                      ringIdx={ringIdx}
                      slotIdx={row}
                      onOpen={() => setSelectedIdx(getProjectIndex(2, ringIdx, row))}
                    />
                  ))}
                </div>

                {/* RIGHT WALL */}
                <div
                  className="absolute grid grid-rows-2 border-l border-white/[0.08]"
                  style={{
                    width: `${RING_DEPTH}px`,
                    height: `${HALF_H * 2}px`,
                    left: `${-RING_DEPTH / 2}px`,
                    top: `${-HALF_H}px`,
                    transform: `translateX(${HALF_W}px) rotateY(-90deg)`,
                    backfaceVisibility: 'hidden',
                  }}
                >
                  {sideRows.map((row) => (
                    <TunnelTile
                      key={`r-${ringIdx}-${row}`}
                      type={getTileType(3, ringIdx, row)}
                      project={getProject(3, ringIdx, row)}
                      wall={3}
                      ringIdx={ringIdx}
                      slotIdx={row}
                      onOpen={() => setSelectedIdx(getProjectIndex(3, ringIdx, row))}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Deep vanishing-point black fog in the center */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 36% 32% at 50% 50%, #050504 0%, rgba(7,7,6,0.78) 42%, rgba(7,7,6,0) 78%)',
          }}
        />

        {/* Subtle Floating Controls */}
        <div className="absolute bottom-3.5 left-4 right-4 sm:left-5 sm:right-5 flex items-center justify-between gap-3 pointer-events-none">
          <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#A5A096]/80 truncate">
            <span className="hidden sm:inline">Scroll or Drag to Glide · </span>Tap Any Frame to View
          </span>
          <button
            type="button"
            onClick={() => setAutoGlide((prev) => !prev)}
            className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0B0B0A]/80 backdrop-blur-md border border-[rgba(214,164,95,0.28)] font-mono text-[10px] uppercase tracking-wider text-[#D6A45F] hover:border-[#D6A45F] cursor-pointer"
          >
            {autoGlide ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            {autoGlide ? 'Pause' : 'Glide'}
          </button>
        </div>

        {/* Clean Floating Photo Preview Inside the Tunnel */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.24 }}
              onClick={() => setSelectedIdx(null)}
              onPointerDown={(e) => e.stopPropagation()}
              className="absolute inset-0 z-30 bg-[#050504]/72 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 sm:p-10 cursor-pointer"
            >
              <motion.div
                initial={{ scale: 0.84, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 290, damping: 28 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-[92%] sm:w-[68%] max-w-[680px] aspect-[16/10] rounded-xl overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.88)] cursor-default bg-[#141310]"
              >
                {selectedProject.coverImage ? (
                  <img
                    src={selectedProject.coverImage}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ProjectArtwork project={selectedProject} pass="lit" />
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ delay: 0.05, duration: 0.2 }}
                className="mt-4 text-center space-y-0.5 pointer-events-none"
              >
                <div className="font-display text-sm sm:text-base font-semibold text-[#F4F0E8]">
                  {selectedProject.title}
                </div>
                <div className="font-mono text-[11px] text-[#A5A096] tracking-wider">
                  {String(selectedIdx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
