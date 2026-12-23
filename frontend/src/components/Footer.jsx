import { FiArrowUp } from 'react-icons/fi';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-10 pt-5 border-t border-[rgba(214,164,95,0.18)] flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="font-mono text-xs text-[#A5A096] tracking-wide">
        © {CURRENT_YEAR} · Made by{' '}
        <span className="text-[#D6A45F] font-semibold">Piyush</span>
      </div>

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#A5A096] hover:text-[#D6A45F] transition-colors cursor-pointer"
      >
        Back to Top
        <FiArrowUp className="w-3.5 h-3.5" />
      </button>
    </footer>
  );
}
