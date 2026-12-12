import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Contact from '../sections/Contact';

export default function ContactPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="min-h-screen bg-[#11100F] text-[#F5F0E9]">
      <header className="sticky top-0 z-40 bg-[#11100F]/90 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#EBA487] hover:text-[#F5A039] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </Link>
          <span className="font-mono text-xs uppercase tracking-widest text-[#A8A19A]">
            PIYUSH GAWADE // ENQUIRIES
          </span>
        </div>
      </header>
      <Contact />
    </div>
  );
}
