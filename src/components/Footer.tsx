import { motion } from 'motion/react';
import { Github, Linkedin, Twitter, ArrowUp } from 'lucide-react';
import { personalInfo } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050816] border-t border-zinc-900 pt-16 pb-8 px-4 md:px-8 relative overflow-hidden select-none">
      <div className="container max-w-7xl mx-auto relative z-10">
        
        {/* 4-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 md:gap-12 pb-12">
          
          {/* Column 1: About Me */}
          <div className="lg:col-span-3 flex flex-col gap-4 items-center text-center">
            <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider">
              About Me
            </h3>
            <p className="text-xs md:text-sm text-zinc-400 font-sans leading-relaxed max-w-xs">
              A passionate full-stack developer and AI systems designer focused on creating high-performance digital products and elegant user experiences.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3 flex flex-col gap-4 items-center text-center">
            <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5 text-xs md:text-sm text-zinc-400 font-sans">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-white transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-white transition-colors">
                  Experience
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Skills */}
          <div className="lg:col-span-3 flex flex-col gap-4 items-center text-center">
            <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider">
              Skills
            </h3>
            <ul className="flex flex-col gap-2.5 text-xs md:text-sm text-zinc-400 font-sans">
              <li>Full Stack Development</li>
              <li>AI & Machine Learning</li>
              <li>UI/UX Design</li>
              <li>Project Management</li>
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div className="lg:col-span-3 flex flex-col gap-4 items-center text-center">
            <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider">
              Connect
            </h3>
            <div className="flex items-center gap-4 text-zinc-400">
              <a 
                href={personalInfo.github} 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-white transition-colors"
                title="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href={personalInfo.linkedin} 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-white transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href={personalInfo.twitter} 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-white transition-colors"
                title="X / Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-zinc-900/60 pt-8 grid grid-cols-1 md:grid-cols-3 items-center gap-4">
          <div className="hidden md:block" /> {/* Left spacing placeholder to balance the center text */}
          
          <p className="text-xs text-zinc-500 font-sans text-center">
            © {currentYear} Ossama Majid. All rights reserved.
          </p>

          {/* Back to Top button */}
          <div className="flex justify-center md:justify-end">
            <button
              onClick={handleScrollTop}
              className="p-2 rounded-lg bg-zinc-950/60 border border-zinc-900 text-zinc-400 hover:text-white hover:border-[#4F8CFF]/20 transition-all duration-300 group flex items-center justify-center cursor-pointer"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

      </div>

      {/* Aesthetic bottom subtle background reflection */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[350px] h-[80px] bg-gradient-to-t from-[#4F8CFF]/5 to-transparent rounded-t-full blur-2xl pointer-events-none" />
    </footer>
  );
}
