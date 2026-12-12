import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Experience', href: '#experience' },
  { label: 'Tools', href: '#tools' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B0A09]/85 backdrop-blur-xl border-b border-white/10 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">
        {/* Brand Mark */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#F1DBA0] via-[#F5A039] to-[#DE6828] p-[1px]">
            <div className="w-full h-full rounded-[7px] bg-[#0B0A09] flex items-center justify-center font-display font-bold text-sm text-[#F1DBA0] group-hover:text-[#F5A039] transition-colors">
              PG
            </div>
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold text-sm sm:text-base tracking-tight text-[#F5EFE6]">
              PIYUSH GAWADE
            </div>
            <div className="font-mono text-[10px] tracking-[0.2em] text-[#9E9389] uppercase">
              3D Artist &amp; Visualization
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-mono uppercase tracking-wider text-[#9E9389] hover:text-[#F1DBA0] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Availability + CTA */}
        <div className="hidden md:flex items-center gap-4">
          <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#141210] border border-white/10 font-mono text-[11px] text-[#F1DBA0]">
            <span className="w-2 h-2 rounded-full bg-[#F5A039] animate-pulse" />
            Available for Commissions
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5A039] hover:bg-[#F1DBA0] text-[#0B0A09] font-semibold text-xs transition-colors"
          >
            Hire / Book
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded-lg bg-[#141210] border border-white/10 text-[#F5EFE6]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden mt-2 mx-4 p-5 rounded-2xl bg-[#13110F]/95 backdrop-blur-xl border border-white/10 space-y-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block font-mono text-sm uppercase tracking-wider text-[#F5EFE6] hover:text-[#EB9B3A]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="block w-full text-center py-2.5 rounded-full bg-[#EB9B3A] text-[#0B0A09] font-semibold text-sm"
          >
            Commission a Project
          </a>
        </div>
      )}
    </header>
  );
}
