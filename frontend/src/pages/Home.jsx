import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '../components/Navbar';
import ScrollProgress from '../components/ScrollProgress';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Expertise from '../sections/Expertise';
import Portfolio from '../sections/Portfolio';
import Software from '../sections/Software';
import Contact from '../sections/Contact';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const { hash } = useLocation();
  const mainRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lenis = new Lenis({
      duration: prefersReduced ? 0 : 1.1,
      smoothWheel: !prefersReduced,
    });

    lenis.on('scroll', ScrollTrigger.update);

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const ctx = gsap.context(() => {
      if (prefersReduced) return;
      const sections = gsap.utils.toArray('main > section:not(#hero)');
      sections.forEach((sec) => {
        gsap.from(sec, {
          y: 28,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sec,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, mainRef);

    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 80);
      }
    }

    return () => {
      ctx.revert();
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [hash]);

  return (
    <div ref={mainRef} className="min-h-screen bg-[#0B0B0A] text-[#F4F0E8]">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Portfolio />
        <Software />
        <Contact />
      </main>
    </div>
  );
}
