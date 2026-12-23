import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import ScrollProgress from '../components/ScrollProgress';

export default function SectionPage({ children }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0B0A] text-[#F4F0E8] pt-16 sm:pt-20">
      <ScrollProgress />
      <Navbar />
      <main>{children}</main>
    </div>
  );
}
