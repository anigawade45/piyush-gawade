import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import Navbar from '../components/Navbar';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0B0B0A] text-[#F4F0E8] flex flex-col">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-5 viewport-grid">
        <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#D6A45F]">
          Error 404
        </span>
        <h1 className="font-display text-5xl sm:text-7xl font-bold tracking-tight text-[#F4F0E8]">
          Page Not{' '}
          <span className="font-editorial italic font-medium gradient-text-gold">Found.</span>
        </h1>
        <p className="text-[#A5A096] max-w-md text-sm sm:text-base leading-relaxed">
          The route you requested doesn&apos;t exist. Head back to Piyush&apos;s 3D portfolio.
        </p>
        <Link
          to="/"
          className="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D6A45F] hover:bg-[#F4F0E8] text-[#0B0B0A] font-semibold text-xs uppercase tracking-wider transition-colors"
        >
          <FiArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </main>
    </div>
  );
}
