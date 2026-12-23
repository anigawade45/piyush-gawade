import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import ThemeSwitch3D from './components/ThemeSwitch3D';
import { ThemeProvider } from './context/ThemeContext';
import Home from './pages/Home';
import SectionPage from './pages/SectionPage';
import ProjectDetails from './pages/ProjectDetails';
import ContactPage from './pages/ContactPage';
import NotFound from './pages/NotFound';
import About from './sections/About';
import Expertise from './sections/Expertise';
import Portfolio from './sections/Portfolio';
import Software from './sections/Software';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.28, ease: 'easeInOut' }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route
            path="/about"
            element={
              <SectionPage>
                <About />
              </SectionPage>
            }
          />
          <Route
            path="/expertise"
            element={
              <SectionPage>
                <Expertise />
              </SectionPage>
            }
          />
          <Route
            path="/portfolio"
            element={
              <SectionPage>
                <Portfolio />
              </SectionPage>
            }
          />
          <Route
            path="/tools"
            element={
              <SectionPage>
                <Software />
              </SectionPage>
            }
          />
          <Route path="/project/:slug" element={<ProjectDetails />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Preloader />
        <CustomCursor />
        <ThemeSwitch3D />
        <AnimatedRoutes />
      </BrowserRouter>
    </ThemeProvider>
  );
}
