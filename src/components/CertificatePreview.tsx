import { Award, CheckCircle } from 'lucide-react';

interface CertificatePreviewProps {
  id: string;
  title: string;
  issuer: string;
  date: string;
  mini?: boolean;
}

export default function CertificatePreview({ id, title, issuer, date, mini = false }: CertificatePreviewProps) {
  // Determine certificate style based on issuer and title
  const isAnthropic = issuer.toLowerCase().includes('anthropic');
  const isMongoDB = issuer.toLowerCase().includes('mongodb');
  const isIBM = issuer.toLowerCase().includes('ibm') || issuer.toLowerCase().includes('cognitive class');

  // Specific Anthropic color variations
  let anthropicBg = 'bg-[#7d8c6b]'; // Default sage green
  let anthropicText = 'text-[#1a1c15]';
  if (title.toLowerCase().includes('context protocol')) {
    anthropicBg = 'bg-[#b1b2cb]'; // Lavender grey
  } else if (title.toLowerCase().includes('claude 101')) {
    anthropicBg = 'bg-[#e3dbca]'; // Beige/sand
  }

  if (isAnthropic) {
    return (
      <div 
        id={`preview-anthropic-${id}`}
        className={`${anthropicBg} ${anthropicText} w-full rounded-xl border border-black/10 flex flex-col items-center justify-between relative overflow-hidden font-sans select-none shadow-md transition-all duration-300`}
        style={{ aspectRatio: '1.4 / 1' }}
      >
        {/* Top Header Badge */}
        <div className={`mt-4 md:mt-6 px-3 py-1.5 rounded-full border border-black/80 flex items-center gap-1.5 ${mini ? 'scale-75 origin-top' : ''}`}>
          <div className="w-4 h-4 rounded-full bg-black/5 flex items-center justify-center border border-black/80">
            <span className="text-[9px] md:text-[10px] font-bold">✓</span>
          </div>
          <span className="text-[9px] md:text-[11px] font-mono font-bold tracking-widest uppercase">
            Certificate of Completion
          </span>
        </div>

        {/* Certificate Body */}
        <div className="text-center flex flex-col items-center w-full px-4 md:px-8 my-auto">
          {/* Recipient Name */}
          <h4 className={`font-serif tracking-tight text-[#1a1c15] ${mini ? 'text-lg' : 'text-3xl md:text-4xl'} font-medium`}>
            ossama majid
          </h4>
          
          <span className={`text-[9px] md:text-xs text-black/60 font-serif my-0.5 md:my-1.5`}>
            has completed
          </span>

          {/* Certificate Title */}
          <h3 className={`font-sans font-bold text-[#1a1c15] leading-tight max-w-[85%] ${mini ? 'text-sm mb-1 line-clamp-2' : 'text-xl md:text-2xl lg:text-3xl mb-2'}`}>
            {title}
          </h3>
        </div>

        {/* Bottom Bar / Footer */}
        <div className="w-full pb-4 md:pb-6 flex flex-col items-center gap-1.5">
          <div className="text-[10px] md:text-[13px] font-bold tracking-[0.25em] font-sans text-black/80 uppercase">
            ANTHROP\C
          </div>
          
          {!mini && (
            <div className="flex gap-4 md:gap-6 items-center mt-2 scale-75 md:scale-90 opacity-40">
              <span className="text-[8px] font-mono uppercase tracking-widest">UCC</span>
              <span className="text-[8px] font-mono uppercase tracking-widest">Ringling College</span>
              <span className="text-[8px] font-mono uppercase tracking-widest">HEA</span>
              <span className="text-[8px] font-mono uppercase tracking-widest">National Forum</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (isMongoDB) {
    return (
      <div 
        id={`preview-mongodb-${id}`}
        className="bg-white text-[#001e2b] w-full rounded-xl border border-zinc-200 flex relative overflow-hidden font-sans select-none shadow-md"
        style={{ aspectRatio: '1.4 / 1' }}
      >
        {/* Deep Green Abstract Curves on Right using Tailwind borders & absolute circles */}
        <div className="absolute right-0 top-0 h-full w-[40%] bg-[#001e2b] overflow-hidden pointer-events-none">
          <div className="absolute -left-20 top-[-40px] w-48 h-48 rounded-full border-[15px] border-[#00684a] opacity-35" />
          <div className="absolute right-[-30px] bottom-[-30px] w-56 h-56 rounded-full bg-[#00684a]/40 blur-xl" />
          
          {/* Swoooping white border separator */}
          <div className="absolute left-0 top-0 h-full w-[2px] bg-gradient-to-b from-[#00ecb0] via-[#00684a] to-transparent" />
          
          {/* Logo container bottom right */}
          <div className="absolute bottom-4 right-4 flex items-center gap-1 text-white scale-75 md:scale-95 origin-bottom-right">
            <span className="font-bold text-xs tracking-tight">MongoDB</span>
            <div className="w-3.5 h-3.5 bg-[#00ecb0] rounded-sm flex items-center justify-center">
              <span className="text-[8px] text-black">🍃</span>
            </div>
          </div>
        </div>

        {/* Content Area (Left side) */}
        <div className="w-[60%] h-full p-4 md:p-6 flex flex-col justify-between z-10 text-left">
          {/* Header */}
          <div className="flex flex-col">
            <h3 className={`font-serif font-semibold text-[#00684a] leading-tight tracking-tight ${mini ? 'text-xs' : 'text-lg md:text-xl'}`}>
              Proof of Completion
            </h3>
            <span className="text-[7px] md:text-[9px] text-zinc-400 font-mono tracking-widest mt-0.5 uppercase">
              CREDENTIAL ID: MDBm32s3twqpo
            </span>
          </div>

          {/* Certificate Title */}
          <div className="my-auto flex flex-col py-1 md:py-2">
            <span className="text-[8px] md:text-[10px] text-zinc-500 uppercase tracking-wider">Congratulations to</span>
            <h4 className={`font-sans font-bold text-zinc-900 tracking-tight leading-tight mt-0.5 ${mini ? 'text-sm' : 'text-lg md:text-xl'}`}>
              ossama majid
            </h4>
            
            <span className="text-[7px] md:text-[9px] text-zinc-500 mt-1 md:mt-2">For successfully completing</span>
            <h5 className={`font-sans font-black text-[#001e2b] leading-tight mt-0.5 text-glow-accent ${mini ? 'text-[11px] line-clamp-2' : 'text-sm md:text-base'}`}>
              {title}
            </h5>
          </div>

          {/* Signature / Date footer */}
          <div className="flex justify-between items-end border-t border-zinc-100 pt-2 scale-90 md:scale-100 origin-bottom-left">
            <div className="flex flex-col">
              <span className="text-[6px] md:text-[8px] text-zinc-400 uppercase font-mono">Completed On</span>
              <span className="text-[8px] md:text-[10px] font-bold text-zinc-800 font-mono mt-0.5">{date}</span>
            </div>
            
            {!mini && (
              <div className="flex flex-col items-end">
                <span className="font-serif italic text-[10px] text-zinc-800 tracking-wide font-medium">Raghu Viswanathan</span>
                <span className="text-[5px] text-zinc-400 text-right uppercase">VP, Education, MongoDB</span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Fallback to IBM Skills Network style
  return (
    <div 
      id={`preview-ibm-${id}`}
      className="bg-white text-[#0f172a] w-full rounded-xl border-4 border-double border-zinc-200 flex flex-col justify-between relative overflow-hidden font-sans select-none shadow-md p-4 md:p-6"
      style={{ aspectRatio: '1.4 / 1' }}
    >
      {/* Background soft server net overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:12px_12px] opacity-45 pointer-events-none" />

      {/* Header with CognitiveClass and QR */}
      <div className="flex justify-between items-center relative z-10 border-b border-zinc-100 pb-2 md:pb-3">
        <div className="flex items-center gap-1.5 scale-75 md:scale-95 origin-left">
          <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-[8px] shadow-sm">
            CC
          </div>
          <span className="font-sans font-extrabold text-xs text-slate-800 tracking-tight">
            CognitiveClass<span className="text-blue-500">.ai</span>
          </span>
        </div>

        {/* Simulated mini QR code */}
        <div className="w-6 h-6 border border-zinc-200 p-0.5 rounded bg-white flex flex-wrap content-start shrink-0 pointer-events-none opacity-60">
          <div className="w-1.5 h-1.5 bg-zinc-800 m-[1px] rounded-sm" />
          <div className="w-1.5 h-1.5 bg-zinc-800 m-[1px] rounded-sm" />
          <div className="w-1.5 h-1.5 bg-transparent m-[1px]" />
          <div className="w-1.5 h-1.5 bg-zinc-800 m-[1px] rounded-sm" />
          <div className="w-1.5 h-1.5 bg-transparent m-[1px]" />
          <div className="w-1.5 h-1.5 bg-zinc-800 m-[1px] rounded-sm" />
          <div className="w-1.5 h-1.5 bg-zinc-800 m-[1px] rounded-sm" />
          <div className="w-1.5 h-1.5 bg-zinc-800 m-[1px] rounded-sm" />
        </div>
      </div>

      {/* Body content */}
      <div className="text-center flex flex-col items-center justify-center my-auto px-1 relative z-10">
        <span className="text-[6px] md:text-[8px] text-zinc-400 font-mono uppercase tracking-widest">This is to certify that</span>
        
        {/* Name matches the PDF exactly "Ossama majid" */}
        <h4 className={`font-sans font-bold text-slate-900 tracking-tight my-0.5 ${mini ? 'text-base' : 'text-xl md:text-2xl'}`}>
          Ossama majid
        </h4>

        <span className="text-[6px] md:text-[8px] text-zinc-400 font-mono uppercase tracking-wider mb-0.5">
          successfully completed and received a passing grade in
        </span>

        {/* Certificate Title */}
        <h3 className={`font-sans font-black text-blue-600 leading-tight max-w-[90%] ${mini ? 'text-xs line-clamp-2' : 'text-sm md:text-base lg:text-lg'}`}>
          {title}
        </h3>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-end border-t border-zinc-100 pt-2 relative z-10 scale-90 md:scale-100 origin-bottom">
        <div className="flex flex-col text-left">
          <span className="text-[5px] md:text-[7px] text-zinc-400 uppercase tracking-widest font-mono">Issued by</span>
          <span className="text-[7px] md:text-[9px] font-bold text-slate-700 leading-tight font-sans">Cognitive Class</span>
          <span className="text-[5px] md:text-[7px] text-zinc-400 font-mono mt-0.5">IBM Skills Network</span>
        </div>

        <div className="flex flex-col items-end">
          <span className="text-[5px] md:text-[7px] text-zinc-400 uppercase tracking-widest font-mono">Completed on</span>
          <span className="text-[7px] md:text-[9px] font-bold text-slate-800 font-mono">{date}</span>
        </div>
      </div>
    </div>
  );
}
