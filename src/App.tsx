import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Loader from './components/Loader';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import TechStack from './components/TechStack';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChatbot from './components/AIChatbot';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Detect mobile touch support to avoid redundant custom cursor paints
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);

    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    if (!isTouchDevice) {
      window.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isTouchDevice]);

  return (
    <div className="relative min-h-screen bg-[#050816] text-white selection:bg-[#4F8CFF] selection:text-black overflow-x-hidden antialiased">
      {/* Cinematic Static Noise Overlay */}
      <div className="noise-overlay" />

      {/* Dynamic Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-slate-950 z-50 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#4F8CFF] via-[#8B5CF6] to-[#22D3EE] transition-all duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Cinematic Custom Mouse follow Glow (Disabled on touchscreen mobile) */}
      {!isTouchDevice && !loading && (
        <div
          className="pointer-events-none fixed -translate-x-1/2 -translate-y-1/2 rounded-full z-40 transition-all duration-150 ease-out"
          style={{
            left: `${mousePos.x}px`,
            top: `${mousePos.y}px`,
            width: '28px',
            height: '28px',
            border: '1.5px solid #4F8CFF',
            boxShadow: '0 0 15px rgba(79, 140, 255, 0.4)',
            backgroundColor: 'rgba(79, 140, 255, 0.05)',
          }}
        />
      )}

      {/* Loader reveal */}
      <AnimatePresence mode="wait">
        {loading ? (
          <Loader key="loader" onComplete={() => setLoading(false)} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col min-h-screen relative"
          >
            {/* Navigation Header */}
            <Header />

            {/* Main Portfolio Sections Flow */}
            <main className="flex-grow">
              <Hero />
              <About />
              <Experience />
              <Projects />
              <TechStack />
              <Certificates />
              <Contact />
            </main>

            {/* AI Assistant Chat twin */}
            <AIChatbot />

            {/* Footer */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

