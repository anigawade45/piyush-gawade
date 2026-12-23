import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', to: '/about', hash: '#about', id: 'about' },
  { label: 'Expertise', to: '/expertise', hash: '#expertise', id: 'expertise' },
  { label: 'Portfolio', to: '/portfolio', hash: '#portfolio', id: 'portfolio' },
  { label: 'Contact', to: '/contact', hash: '#contact', id: 'contact' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHome = pathname === '/';

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('about');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    NAV_LINKS.forEach((link) => {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHome]);

  const routeActiveId = pathname.startsWith('/project/')
    ? 'portfolio'
    : NAV_LINKS.find((link) => pathname.startsWith(link.to))?.id || '';

  const currentActiveId = isHome ? activeId : routeActiveId;

  const handleNavClick = (e, link) => {
    setMobileOpen(false);
    setActiveId(link.id);

    if (isHome) {
      e.preventDefault();
      const target = document.getElementById(link.id);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      else navigate(link.to);
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 flex justify-center pointer-events-none px-4 sm:px-6 transition-all duration-500">
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 280, damping: 30, mass: 0.8 }}
        className={`pointer-events-auto flex items-center justify-between transition-all duration-500 ${
          scrolled || !isHome
            ? 'mt-4 w-full max-w-3xl px-3 py-2 rounded-full bg-[#141310]/88 backdrop-blur-xl border border-[rgba(214,164,95,0.28)] shadow-[0_18px_48px_-12px_rgba(0,0,0,0.75)]'
            : 'mt-0 w-full max-w-7xl px-2 lg:px-4 py-5 bg-transparent border border-transparent'
        }`}
      >
        {/* Left: Monogram + Brand */}
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#D6A45F] to-[#B9784D] p-[1px]">
            <div className="w-full h-full rounded-full bg-[#0B0B0A] flex items-center justify-center font-display font-bold text-xs text-[#D6A45F] group-hover:text-[#F4F0E8] transition-colors">
              PG
            </div>
          </div>
          <div
            className={`leading-tight overflow-hidden transition-all duration-300 ${
              scrolled || !isHome ? 'hidden sm:block max-w-0 opacity-0' : 'max-w-[220px] opacity-100'
            }`}
          >
            <div className="font-display font-bold text-sm tracking-tight text-[#F4F0E8] whitespace-nowrap">
              PIYUSH GAWADE
            </div>
            <div className="font-mono text-[10px] tracking-[0.2em] text-[#A5A096] uppercase whitespace-nowrap">
              3D ARTIST &amp; VISUALIZATION
            </div>
          </div>
        </Link>

        {/* Center: Pill Links with Animated Scroll-Spy / Route Indicator */}
        <nav
          aria-label="Primary"
          className={`hidden md:flex items-center gap-1 rounded-full p-1 transition-colors duration-300 ${
            scrolled || !isHome
              ? 'bg-[#0B0B0A]/60 border border-white/5'
              : 'bg-[#141310]/70 backdrop-blur-md border border-[rgba(214,164,95,0.18)]'
          }`}
        >
          {NAV_LINKS.map((link) => {
            const isActive = currentActiveId === link.id;
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={(e) => handleNavClick(e, link)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-colors ${
                  isActive ? 'text-[#0B0B0A] font-semibold' : 'text-[#A5A096] hover:text-[#F4F0E8]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-scroll-spy-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#D6A45F] -z-10"
                  />
                )}
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Hire / Book CTA */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          {!scrolled && isHome && (
            <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#141310] border border-[rgba(214,164,95,0.20)] font-mono text-[11px] text-[#D6A45F]">
              <span className="w-2 h-2 rounded-full bg-[#D6A45F] animate-pulse" />
              Available
            </div>
          )}
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D6A45F] hover:bg-[#F4F0E8] text-[#0B0B0A] font-semibold text-xs transition-colors whitespace-nowrap"
          >
            Hire / Book
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded-full bg-[#141310] border border-[rgba(214,164,95,0.20)] text-[#F4F0E8]"
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </motion.div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto md:hidden fixed top-20 inset-x-4 p-4 rounded-2xl bg-[#141310]/95 backdrop-blur-xl border border-[rgba(214,164,95,0.24)] space-y-2 shadow-2xl"
          >
            {NAV_LINKS.map((link) => {
              const isActive = currentActiveId === link.id;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`flex items-center justify-between px-4 py-2.5 rounded-xl font-mono text-xs uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'bg-[#D6A45F]/15 text-[#D6A45F] border border-[rgba(214,164,95,0.3)]'
                      : 'text-[#F4F0E8] hover:bg-white/5'
                  }`}
                >
                  {link.label}
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#D6A45F]" />}
                </Link>
              );
            })}
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 block w-full text-center py-2.5 rounded-full bg-[#D6A45F] text-[#0B0B0A] font-semibold text-xs uppercase tracking-wider"
            >
              Hire / Book
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
