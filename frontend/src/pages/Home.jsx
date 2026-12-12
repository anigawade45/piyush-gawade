import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '../components/Navbar';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Expertise from '../sections/Expertise';
import Portfolio from '../sections/Portfolio';
import MaterialLab from '../components/MaterialLab';
import Workflow from '../sections/Workflow';
import Experience from '../sections/Experience';
import Software from '../sections/Software';
import Contact from '../sections/Contact';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const { hash } = useLocation();
  const mainRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray('main > section:not(#hero)');
      sections.forEach((sec) => {
        gsap.from(sec, {
          y: 32,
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
    <div ref={mainRef} className="min-h-screen bg-[#11100F] text-[#F5F0E9]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Portfolio />
        <MaterialLab />
        <Workflow />
        <Experience />
        <Software />
        <Contact />
      </main>
    </div>
  );
}
