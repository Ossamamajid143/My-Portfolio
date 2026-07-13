import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Loader({ onComplete }: { onComplete: () => void; key?: string }) {
  const [progress, setProgress] = useState(0);
  const [currentText, setCurrentText] = useState('DESIGN');
  const words = ['DESIGN', 'ARCHITECT', 'AUTHENTICATE', 'SCALE', 'OSSAMA MAJID'];

  useEffect(() => {
    // Cycle words
    let wordIdx = 0;
    const wordInterval = setInterval(() => {
      if (wordIdx < words.length - 1) {
        wordIdx++;
        setCurrentText(words[wordIdx]);
      }
    }, 450);

    // Dynamic progress tick
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          clearInterval(wordInterval);
          setTimeout(() => {
            onComplete();
          }, 600);
          return 100;
        }
        const step = Math.floor(Math.random() * 8) + 3;
        return Math.min(prev + step, 100);
      });
    }, 80);

    return () => {
      clearInterval(progressInterval);
      clearInterval(wordInterval);
    };
  }, []);

  return (
    <motion.div
      id="preloader"
      className="fixed inset-0 bg-[#050816] z-50 flex flex-col justify-between p-8 md:p-16 select-none"
      exit={{ y: '-100vh', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
    >
      {/* Top Meta Details */}
      <div className="flex justify-between items-center text-xs font-mono text-[#4F8CFF] uppercase tracking-widest">
        <div>Ossama Majid Portfolio</div>
        <div>System Online: 2026</div>
      </div>

      {/* Middle Animated Text */}
      <div className="flex flex-col justify-center items-start my-auto">
        <div className="text-xs font-mono text-gray-500 uppercase mb-4 tracking-widest">
          Init Portfolio Engine
        </div>
        <div className="h-[70px] md:h-[120px] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.h1
              key={currentText}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ duration: 0.35, ease: [0.215, 0.61, 0.355, 1] }}
              className="text-4xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight text-white uppercase"
            >
              {currentText}
            </motion.h1>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Counter Bar */}
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-end">
          <div className="text-[10px] md:text-xs font-mono text-gray-500 max-w-[200px] leading-relaxed">
            CRITICAL SYSTEMS NOMINAL. ESTABLISHING GLASSMORPHIC INTERFACES.
          </div>
          <div className="text-5xl md:text-8xl font-display font-bold tracking-tighter text-white tabular-nums">
            {progress}%
          </div>
        </div>

        {/* Real loading indicator line */}
        <div className="w-full h-[2px] bg-slate-900 overflow-hidden relative">
          <motion.div
            className="h-full bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6]"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut' }}
          />
        </div>
      </div>
    </motion.div>
  );
}
