import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Terminal, Mail, Github, Linkedin } from 'lucide-react';
import { personalInfo } from '../data';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Timeline' },
    { id: 'projects', label: 'Productions' },
    { id: 'tech-stack', label: 'Tech stack' },
    { id: 'certificates', label: 'Licenses' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      // Simple intersection observer approximation for active states
      const scrollPos = window.scrollY + 250;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled ? 'py-4 bg-[#050816]/75 backdrop-blur-md border-b border-white/5 shadow-xl' : 'py-6 bg-transparent'
      }`}
    >
      <div className="container max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Animated Brand Logo */}
        <a href="#hero" className="flex items-center gap-2 group">
          <div className="p-1.5 rounded-lg bg-gradient-to-tr from-[#4F8CFF] to-[#8B5CF6] text-white">
            <Terminal className="w-4 h-4 text-glow-accent group-hover:rotate-12 transition-transform" />
          </div>
          <span className="font-display font-extrabold text-sm md:text-base text-white tracking-wider group-hover:text-[#4F8CFF] transition-colors">
            OM.DEV
          </span>
        </a>

        {/* Dynamic Nav link Items */}
        <nav className="hidden lg:flex items-center gap-1.5 bg-slate-900/40 border border-white/5 px-2 py-1 rounded-full backdrop-blur-md relative">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative px-4 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-wider transition-colors duration-300 z-10 ${
                  isActive ? 'text-[#4F8CFF] font-semibold' : 'text-gray-400 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activePill"
                    className="absolute inset-0 bg-[#4F8CFF]/15 border border-[#4F8CFF]/10 rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Header CTA action buttons */}
        <div className="flex items-center gap-3">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors hidden md:block"
            title="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-[#4F8CFF] transition-colors hidden md:block"
            title="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>

          <a
            href="#contact"
            className="px-4.5 py-2 rounded-xl bg-[#4F8CFF]/10 text-[#4F8CFF] border border-[#4F8CFF]/20 font-display font-medium text-xs flex items-center gap-2 hover:bg-[#4F8CFF]/15 transition-all duration-300"
          >
            <Mail className="w-3.5 h-3.5 text-glow-accent animate-pulse" />
            <span>Secure Connection</span>
          </a>
        </div>
      </div>
    </motion.header>
  );
}
