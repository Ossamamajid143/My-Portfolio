import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Cpu, Sparkles, Check, ChevronRight, ChevronLeft,
  HelpCircle, Lightbulb, Code2, Play, Database, 
  Orbit, Folder, ShoppingBag, Server, Globe, Shield, 
  Terminal, Github, ExternalLink, Star, Heart, FileCode, Layers,
  Maximize2, Minimize2, ZoomIn, ZoomOut, Rocket
} from 'lucide-react';
import { projects } from '../data';
import { Project } from '../types';
import SectionHeader from './SectionHeader';

// ==========================================
// PREMIUM HIGH-FIDELITY PROJECT SCREENSHOTS
// ==========================================
// @ts-ignore
import tradeMateImg from '../assets/images/trade_mate_mockup_1783862541568.jpg';
// @ts-ignore
import propfirmReviewsImg from '../assets/images/propfirm_reviews_mockup_1783862560322.jpg';
// @ts-ignore
import businessAiImg from '../assets/images/business_ai_mockup_1783862580017.jpg';
// @ts-ignore
import gta6PortalImg from '../assets/images/gta6_portal_mockup_1783862595605.jpg';
// @ts-ignore
import vitaloomStoreImg from '../assets/images/vitaloom_store_mockup_1783862610662.jpg';
// @ts-ignore
import hrmsConsoleImg from '../assets/images/hrms_console_mockup_1783862626070.jpg';
// @ts-ignore
import ecoEcommerceImg from '../assets/images/eco_ecommerce_mockup_1783862643932.jpg';

// ==========================================
// INTERACTIVE PREMIUM BROWSER MOCKUP WRAPPER
// ==========================================
interface BrowserMockupProps {
  src: string | string[];
  alt: string;
  url?: string;
  mode: 'card' | 'modal';
  className?: string;
}

function BrowserMockup({ src, alt, url, mode, className = "" }: BrowserMockupProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isLightbox, setIsLightbox] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);

  const images = Array.isArray(src) ? src : [src];

  // Mobile Touch Swipe Gesture State
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    
    if (isLeftSwipe && images.length > 1) {
      setActiveSlide((prev) => (prev + 1) % images.length);
    } else if (isRightSwipe && images.length > 1) {
      setActiveSlide((prev) => (prev - 1 + images.length) % images.length);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (images.length > 1) {
      setActiveSlide((prev) => (prev + 1) % images.length);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (images.length > 1) {
      setActiveSlide((prev) => (prev - 1 + images.length) % images.length);
    }
  };

  // CARD MODE: Elegant browser shell optimized for the grid layout
  if (mode === 'card') {
    return (
      <div className={`rounded-2xl border border-white/5 bg-[#050816]/95 shadow-[0_15px_35px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col relative transition-all duration-500 hover:border-[#4F8CFF]/20 group-hover:shadow-[0_20px_45px_rgba(79,140,255,0.12)] ${className}`}>
        {/* Browser Top Bar */}
        <div className="flex items-center justify-between px-3.5 py-1.5 md:py-2 bg-zinc-950/65 border-b border-white/5 select-none shrink-0">
          {/* Mac style control dots */}
          <div className="flex items-center gap-1.5 shrink-0">
            <div className="w-2 h-2 rounded-full bg-rose-500/60 group-hover/browser:bg-rose-500 transition-colors" />
            <div className="w-2 h-2 rounded-full bg-amber-500/60 group-hover/browser:bg-amber-500 transition-colors" />
            <div className="w-2 h-2 rounded-full bg-emerald-500/60 group-hover/browser:bg-emerald-500 transition-colors" />
          </div>
          {/* Mock URL block */}
          {url && (
            <div className="flex-grow max-w-[140px] sm:max-w-[180px] md:max-w-[220px] mx-2">
              <div className="flex items-center justify-center gap-1 px-2 py-0.5 bg-white/5 border border-white/5 rounded-md text-[8px] font-mono text-zinc-500 truncate">
                <Globe className="w-2 h-2 text-zinc-600 shrink-0" />
                <span className="truncate">{url.replace('https://', '')}</span>
              </div>
            </div>
          )}
          {/* Mini window settings indicator */}
          <div className="w-5 h-1 bg-white/10 rounded-full shrink-0" />
        </div>

        {/* Screenshot View Area (object-contain with zero-distortion, starts from top) */}
        <div className="flex-grow overflow-hidden relative bg-[#050816]/90 flex items-center justify-center">
          <img 
            src={images[0]} 
            alt={alt}
            className="w-full h-full object-contain object-top transition-all duration-700 ease-out filter brightness-[0.85] group-hover:brightness-100 group-hover:scale-[1.01]"
            referrerPolicy="no-referrer"
          />
          {/* Soft inner depth glow */}
          <div className="absolute inset-0 pointer-events-none shadow-[inset_0_1px_2px_rgba(255,255,255,0.06)]" />
        </div>
      </div>
    );
  }

  // MODAL MODE: Comprehensive presentation layout with carousel navigation, Touch Swipe, and Lightbox triggers
  return (
    <>
      <div className={`rounded-2xl border border-white/10 bg-[#050816] shadow-[0_25px_60px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col relative ${className}`}>
        {/* Browser Header Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-950/70 border-b border-white/5 select-none shrink-0 z-10">
          {/* Mac Dots */}
          <div className="flex items-center gap-1.5 shrink-0">
            <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          </div>

          {/* Active URL Address Panel */}
          {url && (
            <div className="flex-grow max-w-sm mx-4">
              <div className="flex items-center justify-center gap-1.5 px-3 py-1 bg-white/5 border border-white/5 rounded-md text-[10px] font-mono text-zinc-400 select-all truncate">
                <Globe className="w-3 h-3 text-zinc-500 shrink-0" />
                <span className="truncate">{url}</span>
              </div>
            </div>
          )}

          {/* Inspect Full Resolution Button */}
          <button 
            onClick={() => setIsLightbox(true)}
            className="p-1 px-2 rounded bg-white/5 border border-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-all text-[9px] font-mono uppercase flex items-center gap-1 shrink-0 cursor-pointer"
            title="Inspect Full Screen"
          >
            <Maximize2 className="w-3 h-3" />
            <span>Inspect</span>
          </button>
        </div>

        {/* Carousel Slide Area with touch swipe gestures */}
        <div 
          className="flex-grow overflow-hidden relative bg-[#050816]/90 group aspect-[16/10] flex items-center justify-center"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full h-full relative overflow-hidden flex items-center justify-center cursor-zoom-in"
              onClick={() => setIsLightbox(true)}
            >
              <img 
                src={images[activeSlide]} 
                alt={`${alt} - Slide ${activeSlide + 1}`}
                className="w-full h-full object-contain object-top transition-all duration-500"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </AnimatePresence>

          {/* Navigational Slide Arrows (Visible if multiple images exist) */}
          {images.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                className="absolute left-3 p-2 rounded-full bg-black/70 border border-white/5 text-zinc-400 hover:text-white transition-all opacity-0 group-hover:opacity-100 cursor-pointer z-10 shadow-lg"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-3 p-2 rounded-full bg-black/70 border border-white/5 text-zinc-400 hover:text-white transition-all opacity-0 group-hover:opacity-100 cursor-pointer z-10 shadow-lg"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}

          {/* Slide Indicator Label */}
          <div className="absolute top-3 left-3 px-2 py-0.5 bg-black/60 border border-white/5 rounded text-[9px] font-mono text-zinc-400 uppercase tracking-wider select-none">
            Slide {activeSlide + 1} of {images.length}
          </div>

          {/* Carousel Pagination Indicators */}
          {images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10 bg-black/40 px-2.5 py-1 rounded-full border border-white/5">
              {images.map((_, sIdx) => (
                <button
                  key={sIdx}
                  onClick={(e) => { e.stopPropagation(); setActiveSlide(sIdx); }}
                  className={`w-1.5 h-1.5 rounded-full transition-all cursor-pointer ${activeSlide === sIdx ? 'bg-[#4F8CFF] w-3.5' : 'bg-zinc-500/60 hover:bg-zinc-400'}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* LIGHTBOX BLUEPRINT FULL RESOLUTION INSPECTOR */}
      <AnimatePresence>
        {isLightbox && (
          <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-between p-4 sm:p-6">
            {/* Inspector Top Control Bar */}
            <div className="w-full max-w-6xl flex justify-between items-center pb-4 border-b border-white/5 shrink-0 select-none">
              <div className="flex flex-col">
                <h4 className="text-sm font-sans font-extrabold text-white">{alt}</h4>
                <p className="text-[10px] font-mono text-zinc-500 uppercase mt-0.5">
                  High-Fidelity Project Inspector • Scroll or Drag to explore details
                </p>
              </div>
              
              <div className="flex items-center gap-2">
                {/* Interactive Zoom Adjustment */}
                <button
                  onClick={() => setZoomLevel(prev => Math.max(1, prev - 0.25))}
                  className="p-2 rounded-xl bg-white/5 border border-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono text-zinc-400 w-12 text-center">{Math.round(zoomLevel * 100)}%</span>
                <button
                  onClick={() => setZoomLevel(prev => Math.min(3, prev + 0.25))}
                  className="p-2 rounded-xl bg-white/5 border border-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                  title="Zoom In"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                
                <button
                  onClick={() => setZoomLevel(1)}
                  className="px-2.5 py-2 rounded-xl bg-white/5 border border-white/5 text-[10px] font-mono text-zinc-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer uppercase"
                >
                  Reset
                </button>
                
                <button
                  onClick={() => { setIsLightbox(false); setZoomLevel(1); }}
                  className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:bg-rose-500 hover:text-white transition-all cursor-pointer"
                  title="Close Inspector"
                >
                  <Minimize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Canvas Screen */}
            <div className="flex-grow w-full max-w-6xl overflow-auto my-6 flex items-start justify-center rounded-2xl border border-white/10 bg-zinc-950/40 relative">
              <div 
                style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'top center' }}
                className="transition-transform duration-200 ease-out min-w-full h-auto p-4 flex justify-center"
              >
                <img 
                  src={images[activeSlide]} 
                  alt={alt}
                  className="max-w-full h-auto shadow-2xl border border-white/5 rounded-lg"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Bottom Panel Metadata */}
            <div className="w-full max-w-6xl flex justify-between items-center pt-3 border-t border-white/5 shrink-0 text-[10px] font-mono text-zinc-500 select-none">
              <span>USE WHEEL OR TAP TO PAN THROUGH COMPREHENSIVE UI LAYOUT</span>
              <button 
                onClick={() => { setIsLightbox(false); setZoomLevel(1); }}
                className="hover:text-white transition-colors cursor-pointer"
              >
                CLOSE INSPECTOR
              </button>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

// ==========================================
// REUSABLE PREMIUM PROJECT CARD COMPONENT
// ==========================================
interface ProjectCardProps {
  key?: string | number;
  project: Project;
  idx: number;
  colSpan: string;
  cardHeight: string;
  imagePosition: string;
  infoPosition: string;
  onCardClick: (proj: Project) => void;
  getProjectMockupImage: (id: string) => any;
  getTechIcon: (tech: string) => any;
}

function ProjectCard({ 
  project, 
  idx, 
  colSpan, 
  cardHeight, 
  imagePosition,
  infoPosition,
  onCardClick, 
  getProjectMockupImage,
  getTechIcon
}: ProjectCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Smooth 3D tilt effect
    const tiltX = ((centerY - y) / centerY) * 4; // max 4 degrees tilt
    const tiltY = ((x - centerX) / centerX) * 4;
    setTilt({ x: tiltX, y: tiltY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const handleLinkClick = (e: React.MouseEvent, url: string) => {
    e.stopPropagation();
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const screenshotUrl = getProjectMockupImage(project.id);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: idx * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onCardClick(project)}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 0.15s ease-out, border-color 0.3s, box-shadow 0.3s',
      }}
      className={`group relative rounded-[32px] overflow-hidden border border-white/[0.05] bg-[#0D0E12] ${cardHeight} ${colSpan} hover:border-[#4F8CFF]/25 hover:shadow-[0_30px_60px_rgba(79,140,255,0.08)] cursor-pointer`}
    >
      {/* Outer subtle glow/border highlights */}
      <div className="absolute inset-0 rounded-[32px] border border-transparent group-hover:border-[#4F8CFF]/15 transition-colors duration-500 pointer-events-none z-30" />

      {/* Grid background watermark */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.012)_1.2px,transparent_1.2px)] [background-size:24px_24px] pointer-events-none z-0" />

      {/* Glassmorphic Info Panel */}
      <div className={`${infoPosition} backdrop-blur-md bg-[#0D0E12]/85 border border-white/[0.06] p-6 rounded-2xl flex flex-col gap-4 shadow-2xl transition-all duration-500 hover:border-[#4F8CFF]/25 z-20`}>
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[9px] font-mono font-bold text-[#4F8CFF] bg-[#4F8CFF]/10 border border-[#4F8CFF]/25 px-2 py-0.5 rounded uppercase tracking-widest">
              {project.tag}
            </span>
          </div>
          <h3 className="text-xl font-display font-extrabold text-white tracking-tight leading-snug group-hover:text-[#4F8CFF] transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed font-sans line-clamp-3">
            {project.description}
          </p>
        </div>

        {/* Tech Stack Icons */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {project.tech.slice(0, 5).map((techItem, tIdx) => {
            const IconComp = getTechIcon(techItem);
            return (
              <div 
                key={tIdx} 
                className="w-8 h-8 rounded-lg bg-zinc-900/90 border border-white/5 flex items-center justify-center text-zinc-400 hover:text-[#4F8CFF] hover:border-[#4F8CFF]/20 transition-all"
                title={techItem}
              >
                <IconComp className="w-4 h-4 shrink-0" />
              </div>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 pt-1">
          {project.githubUrl && (
            <button
              onClick={(e) => handleLinkClick(e, project.githubUrl)}
              className="px-3.5 py-1.5 text-[11px] font-mono font-bold text-zinc-300 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-white/[0.15] rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-lg"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Source</span>
            </button>
          )}
          {project.mockUrl && (
            <button
              onClick={(e) => handleLinkClick(e, project.mockUrl)}
              className="px-3.5 py-1.5 text-[11px] font-mono font-bold text-white bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] hover:brightness-110 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-lg border border-[#4F8CFF]/10"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Live</span>
            </button>
          )}
        </div>
      </div>

      {/* Dynamic Interactive Mockup Showcase */}
      <div className={`${imagePosition} transition-all duration-700 ease-out translate-y-3 translate-x-3 group-hover:translate-y-1 group-hover:translate-x-1 group-hover:scale-[1.02] z-10`}>
        <img 
          src={screenshotUrl} 
          alt={`${project.title} Mockup`} 
          className="w-full h-full object-contain object-bottom-right drop-shadow-[0_25px_50px_rgba(0,0,0,0.9)] filter brightness-[0.82] group-hover:brightness-100 transition-all duration-700 ease-out"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Top indicator of interactive modal */}
      <div className="absolute top-4 right-4 z-10 px-2 py-0.5 bg-black/60 border border-white/5 rounded text-[8px] font-mono text-zinc-400 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        Click to Inspect
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [aiReview, setAiReview] = useState<string>('');
  const [loadingReview, setLoadingReview] = useState(false);

  // Trigger Gemini AI Codebase Evaluator
  const handleGenerateAIReview = async (pTitle: string, pTag: string) => {
    setLoadingReview(true);
    setAiReview('');
    try {
      const res = await fetch('/api/generate-review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firmName: pTitle, category: pTag })
      });
      const data = await res.json();
      setAiReview(data.review);
    } catch (err) {
      console.error(err);
      setAiReview('Failed to contact server-side Gemini system. Please verify backend state.');
    } finally {
      setLoadingReview(false);
    }
  };

  const handleCardClick = (proj: Project) => {
    setSelectedProject(proj);
    setAiReview('');
  };

  // Maps custom tech keys to Lucide icons dynamically inside floating panels
  const getTechIcon = (techName: string) => {
    const tech = techName.toLowerCase();
    if (tech.includes('react') || tech.includes('next')) return Orbit;
    if (tech.includes('node') || tech.includes('express') || tech.includes('api')) return Terminal;
    if (tech.includes('postgres') || tech.includes('mongo') || tech.includes('database')) return Database;
    if (tech.includes('jwt') || tech.includes('shield') || tech.includes('auth')) return Shield;
    if (tech.includes('gemini') || tech.includes('ai')) return Sparkles;
    return Code2;
  };

  const getProjectMockupImage = (projectId: string) => {
    switch (projectId) {
      case 'trade-mate': return tradeMateImg;
      case 'propfirm-reviews': return propfirmReviewsImg;
      case 'business-ai-dashboard': return businessAiImg;
      case 'gta6': return gta6PortalImg;
      case 'vitaloom-store': return vitaloomStoreImg;
      case 'hrms': return hrmsConsoleImg;
      case 'eco-ecommerce': return ecoEcommerceImg;
      default: return '';
    }
  };

  const getGridSpanAndHeight = (id: string) => {
    switch (id) {
      case 'trade-mate':
        return {
          colSpan: 'lg:col-span-5 md:col-span-12',
          height: 'h-[540px]',
          imagePosition: 'absolute bottom-0 left-6 right-6 h-[48%] md:h-[52%] lg:h-[55%] z-10',
          infoPosition: 'absolute top-10 left-6 right-6 z-20',
        };
      case 'propfirm-reviews':
        return {
          colSpan: 'lg:col-span-7 md:col-span-12',
          height: 'h-[540px]',
          imagePosition: 'absolute bottom-0 right-0 w-[95%] md:w-[60%] lg:w-[58%] h-[50%] md:h-[75%] lg:h-[80%] z-10',
          infoPosition: 'absolute top-10 left-6 right-6 md:right-auto md:max-w-[36%] lg:max-w-[38%] z-20',
        };
      case 'business-ai-dashboard':
        return {
          colSpan: 'lg:col-span-8 md:col-span-12',
          height: 'h-[500px]',
          imagePosition: 'absolute bottom-0 right-0 w-[95%] md:w-[62%] lg:w-[60%] h-[50%] md:h-[75%] lg:h-[82%] z-10',
          infoPosition: 'absolute top-10 left-6 right-6 md:right-auto md:max-w-[34%] lg:max-w-[36%] z-20',
        };
      case 'gta6':
        return {
          colSpan: 'lg:col-span-4 md:col-span-12',
          height: 'h-[500px]',
          imagePosition: 'absolute bottom-0 left-6 right-6 h-[46%] md:h-[50%] lg:h-[52%] z-10',
          infoPosition: 'absolute top-10 left-6 right-6 z-20',
        };
      case 'vitaloom-store':
        return {
          colSpan: 'lg:col-span-6 md:col-span-12',
          height: 'h-[480px]',
          imagePosition: 'absolute bottom-0 right-0 w-[95%] md:w-[58%] lg:w-[54%] h-[50%] md:h-[72%] lg:h-[78%] z-10',
          infoPosition: 'absolute top-10 left-6 right-6 md:right-auto md:max-w-[42%] lg:max-w-[44%] z-20',
        };
      case 'hrms':
        return {
          colSpan: 'lg:col-span-6 md:col-span-12',
          height: 'h-[480px]',
          imagePosition: 'absolute bottom-0 right-0 w-[95%] md:w-[58%] lg:w-[54%] h-[50%] md:h-[72%] lg:h-[78%] z-10',
          infoPosition: 'absolute top-10 left-6 right-6 md:right-auto md:max-w-[42%] lg:max-w-[44%] z-20',
        };
      case 'eco-ecommerce':
        return {
          colSpan: 'lg:col-span-12 md:col-span-12',
          height: 'h-[520px]',
          imagePosition: 'absolute bottom-0 right-0 w-[95%] md:w-[60%] lg:w-[55%] h-[50%] md:h-[80%] lg:h-[85%] z-10',
          infoPosition: 'absolute top-12 left-8 right-8 md:right-auto md:max-w-[38%] lg:max-w-[40%] z-20',
        };
      default:
        return {
          colSpan: 'lg:col-span-4 md:col-span-6',
          height: 'h-[480px]',
          imagePosition: 'absolute bottom-0 right-0 w-[90%] h-[50%] z-10',
          infoPosition: 'absolute top-10 left-6 max-w-[90%] z-20',
        };
    }
  };

  return (
    <section id="projects" className="py-24 px-4 md:px-8 relative bg-[#050816]">
      {/* Aesthetic glowing ambient lights */}
      <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-[#4F8CFF]/5 rounded-full blur-[140px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[30%] right-[5%] w-[400px] h-[400px] bg-[#8B5CF6]/5 rounded-full blur-[130px] pointer-events-none animate-pulse" />

      <div className="container max-w-7xl mx-auto">
        
        {/* Section Header */}
        <SectionHeader icon={Rocket} sectionNumber="03" eyebrowTitle="PROJECTS" heading="Projects" headingId="projects-title" />

        {/* Compact Continuous Premium Grid Gallery Redesign */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 md:gap-8 lg:gap-8">
          
          {projects.map((project, idx) => {
            const { colSpan, height, imagePosition, infoPosition } = getGridSpanAndHeight(project.id);
            return (
              <ProjectCard
                key={project.id}
                project={project}
                idx={idx}
                colSpan={colSpan}
                cardHeight={height}
                imagePosition={imagePosition}
                infoPosition={infoPosition}
                onCardClick={handleCardClick}
                getProjectMockupImage={getProjectMockupImage}
                getTechIcon={getTechIcon}
              />
            );
          })}

        </div>
      </div>

      {/* Expansion Detail Modal Lightbox */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-4xl rounded-3xl bg-[#0B1120] overflow-hidden relative border border-white/10 flex flex-col my-8 shadow-2xl"
            >
              {/* Close controls */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2.5 rounded-xl bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-all z-20 animate-pulse"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header Banner */}
              <div className="p-8 md:p-10 border-b border-white/5 bg-[#0B1120]/30 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2.5 h-full bg-gradient-to-b from-[#4F8CFF] to-[#8B5CF6] z-10" />
                
                <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#4F8CFF]/10 border border-[#4F8CFF]/20 text-[#4F8CFF] uppercase tracking-wider mb-3 inline-block relative z-10 font-bold">
                  {selectedProject.tag} Release
                </span>

                <h3 className="text-3xl md:text-4xl font-display font-extrabold text-white tracking-tight relative z-10">
                  {selectedProject.title}
                </h3>
                <div className="text-sm font-display font-semibold text-[#4F8CFF] mt-1 relative z-10">
                  {selectedProject.subtitle}
                </div>
                <p className="text-sm md:text-base text-zinc-400 mt-4 leading-relaxed max-w-3xl relative z-10 font-sans">
                  {selectedProject.description}
                </p>
              </div>

              {/* Details sections columns */}
              <div className="p-8 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 bg-black/40">
                {/* Left side details */}
                <div className="md:col-span-7 flex flex-col gap-6">
                  {/* Features */}
                  <div>
                    <h4 className="text-xs font-mono text-[#4F8CFF] uppercase tracking-widest mb-3 flex items-center gap-1.5 font-bold">
                      <Sparkles className="w-4 h-4" />
                      <span>Primary Features</span>
                    </h4>
                    <ul className="flex flex-col gap-2">
                      {selectedProject.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex gap-2 items-start text-xs md:text-sm text-zinc-400 leading-relaxed font-sans">
                          <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Contributions */}
                  <div>
                    <h4 className="text-xs font-mono text-[#8B5CF6] uppercase tracking-widest mb-3 flex items-center gap-1.5 font-bold">
                      <Cpu className="w-4 h-4" />
                      <span>Engineering Contributions</span>
                    </h4>
                    <ul className="flex flex-col gap-2">
                      {selectedProject.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx} className="flex gap-2 items-start text-xs md:text-sm text-zinc-400 leading-relaxed font-sans">
                          <ChevronRight className="w-4 h-4 text-[#8B5CF6] shrink-0 mt-0.5" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right side info specs */}
                <div className="md:col-span-5 flex flex-col gap-6">
                  {/* Mockup Preview Card - Fully responsive high-resolution showcase */}
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold">
                      Interactive Showcase
                    </span>
                    <BrowserMockup 
                      src={getProjectMockupImage(selectedProject.id)} 
                      alt={`${selectedProject.title} Preview`} 
                      url={selectedProject.mockUrl}
                      mode="modal"
                      className="w-full"
                    />
                  </div>

                  {/* Technology spec sheet */}
                  <div className="p-4 rounded-xl bg-[#0B1120]/50 border border-white/5">
                    <h4 className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-3 font-bold">
                      Technology Ecosystem
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tech.map((techItem, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[10px] font-mono bg-white/5 border border-white/5 text-[#4F8CFF] px-2.5 py-0.5 rounded-md"
                        >
                          {techItem}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Challenges block */}
                  <div className="p-4 rounded-xl bg-[#0B1120]/50 border border-white/5 flex flex-col gap-3">
                    <div>
                      <div className="text-[10px] font-mono text-rose-400 uppercase tracking-widest mb-1 flex items-center gap-1 font-bold">
                        <HelpCircle className="w-3.5 h-3.5" />
                        <span>Technical Challenge</span>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                        {selectedProject.challenges}
                      </p>
                    </div>

                    <div className="border-t border-white/5 pt-2">
                      <div className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest mb-1 flex items-center gap-1 font-bold">
                        <Lightbulb className="w-3.5 h-3.5" />
                        <span>Resolution Strategy</span>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                        {selectedProject.solutions}
                      </p>
                    </div>
                  </div>

                  {/* Interactive AI Review sandbox */}
                  <div className="p-4 rounded-xl bg-gradient-to-tr from-[#4F8CFF]/10 to-[#8B5CF6]/10 border border-[#4F8CFF]/15 flex flex-col gap-3 relative">
                    <div className="flex justify-between items-center">
                      <div className="text-[10px] font-mono text-[#4F8CFF] uppercase tracking-widest flex items-center gap-1 font-bold">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>AI Code Reviewer</span>
                      </div>
                      <span className="text-[8px] font-mono text-zinc-500">Gemini 3.5</span>
                    </div>

                    {aiReview ? (
                      <div className="text-xs text-zinc-300 font-sans leading-relaxed bg-zinc-950/40 p-3 rounded border border-white/5 max-h-[140px] overflow-y-auto whitespace-pre-line">
                        {aiReview}
                      </div>
                    ) : (
                      <p className="text-[11px] text-zinc-400 font-sans leading-relaxed">
                        Need an instant architectural review? Ask our integrated Gemini system to analyze this codebase schema.
                      </p>
                    )}

                    <button
                      onClick={() => handleGenerateAIReview(selectedProject.title, selectedProject.tag)}
                      disabled={loadingReview}
                      className="w-full py-2 rounded-lg bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] text-white font-mono text-xs font-semibold hover:opacity-90 transition-all disabled:opacity-50 cursor-pointer"
                    >
                      {loadingReview ? 'Analyzing Codebases...' : 'Generate AI Evaluation'}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
