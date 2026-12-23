import { motion } from 'motion/react';
import { useTheme } from '../hooks/useTheme';
import { playSwitchSound } from '../utils/switchSound';

function ScrewHead({ isLight }) {
  return (
    <div
      aria-hidden="true"
      className="w-3.5 h-3.5 rounded-full flex items-center justify-center"
      style={{
        background: isLight
          ? 'radial-gradient(circle at 35% 35%, #d6d0c6 0%, #aba499 70%, #8a8378 100%)'
          : 'radial-gradient(circle at 35% 35%, #4a453d 0%, #24211d 70%, #141310 100%)',
        boxShadow: isLight
          ? 'inset 0 1px 2px rgba(0,0,0,0.45), 0 1px 0 rgba(255,255,255,0.85)'
          : 'inset 0 1px 2px rgba(0,0,0,0.85), 0 1px 0 rgba(214,164,95,0.2)',
      }}
    >
      <div className="relative w-2 h-2">
        <span
          className={`absolute left-1/2 top-0 -translate-x-1/2 w-[1.5px] h-full rounded-full ${
            isLight ? 'bg-[#3b3732]' : 'bg-[#0b0b0a]'
          }`}
        />
        <span
          className={`absolute top-1/2 left-0 -translate-y-1/2 h-[1.5px] w-full rounded-full ${
            isLight ? 'bg-[#3b3732]' : 'bg-[#0b0b0a]'
          }`}
        />
      </div>
    </div>
  );
}

export default function ThemeSwitch3D() {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === 'light';
  // High-contrast physical finish: white switch on dark wall, dark switch on light wall
  const whiteFinish = !isLight;

  const handleToggle = () => {
    playSwitchSound(!isLight);
    toggleTheme();
  };

  return (
    <div className="fixed right-2.5 sm:right-5 bottom-4 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 z-50 flex flex-col items-center gap-1 select-none scale-[0.76] sm:scale-100 origin-bottom-right sm:origin-center">
      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={isLight}
        aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
        title={isLight ? 'Lights ON (Click for Dark)' : 'Lights OFF (Click for Light)'}
        className="group relative flex flex-col items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A45F] rounded-md"
      >
        {/* Top Mounting Flange + Screw Hole */}
        <div
          className="w-8 h-4 rounded-t-[3px] flex items-center justify-center transition-all duration-300"
          style={{
            background: whiteFinish
              ? 'linear-gradient(180deg, #faf8f4 0%, #e6e0d6 100%)'
              : 'linear-gradient(180deg, #2e2a25 0%, #1c1a16 100%)',
            boxShadow: whiteFinish
              ? 'inset 0 1px 0 rgba(255,255,255,0.95), -2px 2px 6px rgba(0,0,0,0.22), 2px 2px 6px rgba(0,0,0,0.16)'
              : 'inset 0 1px 0 rgba(214,164,95,0.22), 0 4px 12px rgba(0,0,0,0.35)',
          }}
        >
          <ScrewHead isLight={whiteFinish} />
        </div>

        {/* Main 3D Switch Bezel Housing */}
        <div
          className="relative w-11 h-20 rounded-[4px] p-[5px] transition-all duration-300"
          style={{
            perspective: '340px',
            background: whiteFinish
              ? 'linear-gradient(145deg, #ffffff 0%, #eae5dc 65%, #d6cfc3 100%)'
              : 'linear-gradient(145deg, #322e28 0%, #1e1c18 65%, #12110e 100%)',
            boxShadow: whiteFinish
              ? 'inset 0 1px 0 rgba(255,255,255,1), inset -1px -1px 2px rgba(0,0,0,0.14), 0 14px 32px rgba(0,0,0,0.65)'
              : 'inset 0 1px 0 rgba(214,164,95,0.25), inset -1px -1px 2px rgba(0,0,0,0.7), 0 12px 28px rgba(0,0,0,0.28)',
          }}
        >
          {/* Deep Inner Recess Cavity */}
          <div
            className="w-full h-full rounded-[2px] p-[1.5px] overflow-hidden"
            style={{
              background: whiteFinish ? '#b8b1a5' : '#090908',
              boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.55)',
            }}
          >
            {/* Physical 3D Tilting Rocker Paddle */}
            <motion.div
              animate={{
                rotateX: isLight ? -16 : 16,
              }}
              transition={{ type: 'spring', stiffness: 420, damping: 24, mass: 0.6 }}
              style={{
                transformStyle: 'preserve-3d',
                background: whiteFinish
                  ? 'linear-gradient(180deg, #e9e4da 0%, #f9f7f3 48%, #ffffff 100%)'
                  : 'linear-gradient(180deg, #36312b 0%, #26231e 52%, #191714 100%)',
                boxShadow: whiteFinish
                  ? '0 4px 7px rgba(0,0,0,0.28), inset 0 -2px 3px rgba(255,255,255,0.95)'
                  : '0 -4px 8px rgba(0,0,0,0.55), inset 0 2px 3px rgba(214,164,95,0.18)',
              }}
              className="w-full h-full rounded-[2px] flex flex-col items-center justify-between py-2"
            >
              {/* Top tactile ridge / ON indicator */}
              <span
                className={`w-3.5 h-[2px] rounded-full transition-all duration-300 ${
                  isLight
                    ? 'bg-[#D6A45F] shadow-[0_0_6px_rgba(214,164,95,0.95)]'
                    : whiteFinish
                      ? 'bg-black/25'
                      : 'bg-[#A5A096]/35'
                }`}
              />
              {/* Center subtle bevel line */}
              <span
                className={`w-5 h-px transition-colors ${
                  whiteFinish ? 'bg-black/12' : 'bg-white/8'
                }`}
              />
              {/* Bottom tactile OFF dot */}
              <span
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  !isLight ? 'bg-[#D6A45F] shadow-[0_0_6px_rgba(214,164,95,0.8)]' : 'bg-white/20'
                }`}
              />
            </motion.div>
          </div>
        </div>

        {/* Bottom Mounting Flange + Screw Hole */}
        <div
          className="w-8 h-4 rounded-b-[3px] flex items-center justify-center transition-all duration-300"
          style={{
            background: whiteFinish
              ? 'linear-gradient(180deg, #ddd7cc 0%, #cbc4b8 100%)'
              : 'linear-gradient(180deg, #1b1915 0%, #11100d 100%)',
            boxShadow: whiteFinish
              ? 'inset 0 -1px 0 rgba(0,0,0,0.14), 0 6px 14px rgba(0,0,0,0.55)'
              : 'inset 0 -1px 0 rgba(0,0,0,0.85), 0 6px 14px rgba(0,0,0,0.28)',
          }}
        >
          <ScrewHead isLight={whiteFinish} />
        </div>
      </button>

      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#A5A096]">
        {isLight ? 'LIGHT' : 'DARK'}
      </span>
    </div>
  );
}
