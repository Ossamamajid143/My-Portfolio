import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Calendar, ExternalLink, ShieldCheck, X, Trophy } from 'lucide-react';
import { certificates } from '../data';
import { Certificate } from '../types';
import CertificatePreview from './CertificatePreview';
import SectionHeader from './SectionHeader';

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  const getIssuerIcon = (issuer: string) => {
    if (issuer.toLowerCase().includes('anthropic')) {
      return <Award className="w-5 h-5 text-[#8B5CF6]" />;
    }
    if (issuer.toLowerCase().includes('mongodb')) {
      return <ShieldCheck className="w-5 h-5 text-[#10B981]" />;
    }
    return <Award className="w-5 h-5 text-[#4F8CFF]" />;
  };

  const getIssuerGlow = (issuer: string) => {
    if (issuer.toLowerCase().includes('anthropic')) {
      return 'bg-[#8B5CF6]/10 border-[#8B5CF6]/20 shadow-[0_0_15px_rgba(139,92,246,0.15)]';
    }
    if (issuer.toLowerCase().includes('mongodb')) {
      return 'bg-[#10B981]/10 border-[#10B981]/20 shadow-[0_0_15px_rgba(16,185,129,0.15)]';
    }
    return 'bg-[#4F8CFF]/10 border-[#4F8CFF]/20 shadow-[0_0_15px_rgba(79,140,255,0.15)]';
  };

  const handleClose = () => {
    setSelectedCert(null);
    setIsZoomed(false);
  };

  return (
    <section id="certificates" className="py-24 px-4 md:px-8 relative bg-[#050816]">
      {/* Background visual glows */}
      <div className="absolute top-[20%] right-[30%] w-[250px] h-[250px] bg-[#4F8CFF]/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="container max-w-7xl mx-auto">
        {/* Section Header */}
        <SectionHeader icon={Trophy} sectionNumber="05" eyebrowTitle="CERTIFICATES" heading="Certificates" />

        {/* Certificates Grid - Responsive layout */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          {certificates.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              onClick={() => setSelectedCert(cert)}
              className="w-full sm:w-[calc(50%-8px)] md:w-[calc(50%-16px)] lg:w-[calc(33.33%-16px)] xl:w-[calc(25%-24px)] rounded-2xl glass-card-interactive overflow-hidden cursor-pointer flex flex-col justify-between md:h-[380px] h-[130px] relative group border border-white/5 hover:border-[#4F8CFF]/20"
            >
              {/* Desktop layout: Full visual preview of certificate (hidden on mobile/tablet) */}
              <div className="hidden md:flex md:flex-col h-full w-full justify-between">
                {/* Certificate Preview with Gallery Frame & Glow Accent */}
                <div className="p-4 bg-[#050816]/60 border-b border-white/5 relative overflow-hidden flex items-center justify-center h-[200px] group-hover:bg-[#050816]/30 transition-colors duration-500">
                  {/* Gallery Frame depth shade */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                  
                  {/* Certificate Wrapper (Guarantees perfect centered scaling without stretch or cutoffs) */}
                  <div className="w-full h-full max-h-[168px] aspect-[1.4/1] flex items-center justify-center transform group-hover:scale-[1.03] transition-transform duration-500 ease-out drop-shadow-[0_8px_16px_rgba(0,0,0,0.4)] group-hover:drop-shadow-[0_12px_24px_rgba(79,140,255,0.15)]">
                    <CertificatePreview 
                      id={cert.id}
                      title={cert.title}
                      issuer={cert.issuer}
                      date={cert.date}
                      mini={true}
                    />
                  </div>
                </div>

                {/* Certificate Info (Uniform padding and perfect typography alignment) */}
                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-[10px] font-mono text-[#4F8CFF] uppercase tracking-wider truncate max-w-[70%] font-semibold">
                        {cert.issuer}
                      </span>
                      <span className="text-[10px] font-mono text-zinc-500 uppercase shrink-0 font-bold">
                        ID: {cert.id.toUpperCase()}
                      </span>
                    </div>

                    <h3 className="text-sm font-sans font-bold text-white tracking-tight leading-snug group-hover:text-[#4F8CFF] transition-colors line-clamp-2">
                      {cert.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between mt-3 border-t border-white/5 pt-3">
                    <div className="flex items-center gap-1.5 text-xs text-zinc-400 font-mono">
                      <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                      <span>{cert.date}</span>
                    </div>
                    <span className="text-[10px] font-mono text-[#4F8CFF] opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0 font-bold shrink-0">
                      PREVIEW →
                    </span>
                  </div>
                </div>
              </div>

              {/* Mobile/Tablet layout: Compact credentials view (hidden on desktop) */}
              <div className="flex md:hidden items-center gap-3.5 p-3.5 h-full w-full">
                {/* Credential Badge / Icon Container with Glow Accent */}
                <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${getIssuerGlow(cert.issuer)}`}>
                  {getIssuerIcon(cert.issuer)}
                </div>

                {/* Info Column */}
                <div className="flex-grow min-w-0 flex flex-col justify-between h-full py-0.5">
                  <div>
                    <div className="flex justify-between items-center gap-2 mb-1">
                      <span className="text-[10px] font-mono text-[#4F8CFF] uppercase tracking-wider truncate font-semibold">
                        {cert.issuer}
                      </span>
                      <span className="text-[9px] font-mono text-zinc-500 uppercase shrink-0 font-medium">
                        ID: {cert.id.toUpperCase()}
                      </span>
                    </div>
                    
                    <h3 className="text-xs font-sans font-bold text-white tracking-tight leading-snug line-clamp-2">
                      {cert.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between mt-1">
                    <div className="flex items-center gap-1.5 text-[10px] text-zinc-400 font-mono">
                      <Calendar className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                      <span>{cert.date}</span>
                    </div>
                    
                    <div className="flex items-center gap-1 text-[10px] font-mono text-[#4F8CFF] font-bold shrink-0">
                      <span>VIEW</span>
                      <span className="text-xs transition-transform group-hover:translate-x-0.5">→</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Certificate Modal */}
      <AnimatePresence>
        {selectedCert && (
          <div 
            onClick={handleClose}
            className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-xl rounded-2xl glass-panel-heavy p-6 md:p-8 border border-white/10 relative text-center my-8 cursor-default"
            >
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 p-1.5 rounded-lg bg-white/5 text-gray-400 hover:text-white transition-colors z-20 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* High Fidelity Certificate Preview Display with Zoom Option */}
              <div className="mb-6 rounded-xl overflow-hidden border border-white/10 shadow-2xl relative bg-black/40">
                {/* Zoom indicator button */}
                <div className="absolute top-3 right-3 z-30 flex items-center gap-1.5">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsZoomed(!isZoomed);
                    }}
                    className="px-2 py-1 rounded bg-black/60 border border-white/10 text-white/80 hover:text-white transition-colors flex items-center gap-1 text-[10px] font-mono uppercase cursor-pointer"
                    title={isZoomed ? "Zoom Out" : "Zoom In / Inspect"}
                  >
                    <span>{isZoomed ? "Normal" : "Zoom"}</span>
                    <span className="font-bold text-xs">{isZoomed ? "−" : "+"}</span>
                  </button>
                </div>

                <div 
                  className={`w-full transition-all duration-300 ease-in-out ${isZoomed ? 'overflow-auto max-h-[300px] md:max-h-[400px] cursor-zoom-out' : 'cursor-zoom-in'}`}
                  onClick={() => setIsZoomed(!isZoomed)}
                >
                  <div className={`transition-all duration-300 ${isZoomed ? 'scale-150 w-[150%] origin-center p-4' : 'w-full'}`}>
                    <CertificatePreview 
                      id={selectedCert.id}
                      title={selectedCert.title}
                      issuer={selectedCert.issuer}
                      date={selectedCert.date}
                      mini={false}
                    />
                  </div>
                </div>
              </div>

              <span className="text-xs font-mono text-[#4F8CFF] uppercase tracking-widest mb-1 block font-bold">
                Certificate Details
              </span>
              <h3 className="text-xl md:text-2xl font-display font-bold text-white tracking-tight leading-snug">
                {selectedCert.title}
              </h3>
              <p className="text-sm font-display font-medium text-gray-300 mt-2">
                Authorized by {selectedCert.issuer}
              </p>

              {/* Sub description detailing relational validation */}
              <div className="my-5 p-4 rounded-xl bg-slate-950/60 border border-white/5 text-left text-xs text-gray-400 font-sans leading-relaxed">
                This certificate verifies that Ossama Majid has successfully demonstrated hands-on technical proficiency in {selectedCert.title}, establishing structured schema designs, processing database instances, and completing strict validation guidelines.
              </div>

              <div className="flex items-center gap-4 justify-center">
                {selectedCert.verificationUrl ? (
                  <a
                    href={selectedCert.verificationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] text-white font-mono text-xs font-medium flex items-center gap-2 hover:scale-102 transition-transform shadow-lg shadow-[#4F8CFF]/10 cursor-pointer"
                  >
                    <span>Verify Certificate</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="text-xs font-mono text-gray-500">
                    ID Ref: OM-CERT-{selectedCert.id.toUpperCase()}
                  </span>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
