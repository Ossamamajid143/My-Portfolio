import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { 
  Briefcase, 
  Award, 
  Code2, 
  Zap, 
  Globe, 
  Mail, 
  Download, 
  MapPin, 
  Cpu, 
  Sparkles,
  User
} from 'lucide-react';
import SectionHeader from './SectionHeader';

// CountUp component using IntersectionObserver and requestAnimationFrame
function CountUp({ end, duration = 1500 }: { end: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const isStarted = useRef(false);

  useEffect(() => {
    // Extract numbers and non-digit suffix/prefix
    const endNum = parseInt(end.replace(/\D/g, ''), 10);
    if (isNaN(endNum)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isStarted.current) {
          isStarted.current = true;
          let startTime: number | null = null;

          const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            setCount(Math.floor(progress * endNum));

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(endNum);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [end, duration]);

  const hasNumbers = /\d/.test(end);
  if (!hasNumbers) {
    return <span>{end}</span>;
  }

  const suffix = end.replace(/\d/g, '');
  return (
    <span ref={elementRef} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const technologies = [
    { name: 'React.js', dotColor: 'bg-cyan-400', glowColor: 'rgba(34,211,238,0.25)' },
    { name: 'Next.js', dotColor: 'bg-slate-300', glowColor: 'rgba(255,255,255,0.2)' },
    { name: 'TypeScript', dotColor: 'bg-blue-500', glowColor: 'rgba(59,130,246,0.25)' },
    { name: 'JavaScript', dotColor: 'bg-yellow-400', glowColor: 'rgba(250,204,21,0.25)' },
    { name: 'Node.js', dotColor: 'bg-emerald-500', glowColor: 'rgba(16,185,129,0.25)' },
    { name: 'Express.js', dotColor: 'bg-gray-400', glowColor: 'rgba(156,163,175,0.2)' },
    { name: 'PostgreSQL', dotColor: 'bg-indigo-500', glowColor: 'rgba(99,102,241,0.25)' },
    { name: 'MongoDB', dotColor: 'bg-green-600', glowColor: 'rgba(22,163,74,0.25)' },
    { name: 'Prisma', dotColor: 'bg-teal-400', glowColor: 'rgba(45,212,191,0.25)' },
    { name: 'Tailwind CSS', dotColor: 'bg-sky-400', glowColor: 'rgba(56,189,248,0.25)' },
    { name: 'AWS', dotColor: 'bg-orange-500', glowColor: 'rgba(249,115,22,0.25)' },
    { name: 'Git', dotColor: 'bg-orange-600', glowColor: 'rgba(234,88,12,0.25)' },
    { name: 'GitHub', dotColor: 'bg-neutral-200', glowColor: 'rgba(255,255,255,0.15)' },
  ];

  const achievements = [
    {
      icon: Briefcase,
      value: '2+',
      label: 'Years Experience',
      description: 'Enterprise MERN & AWS structures',
      iconColor: 'text-[#10b981]',
      bgColor: 'bg-[#10b981]/10 border-[#10b981]/20',
      glowColor: 'rgba(16,185,129,0.15)'
    },
    {
      icon: Award,
      value: '20+',
      label: 'Completed Projects',
      description: 'SaaS, AI-powered portals & hubs',
      iconColor: 'text-[#4f8cff]',
      bgColor: 'bg-[#4f8cff]/10 border-[#4f8cff]/20',
      glowColor: 'rgba(79,140,255,0.15)'
    },
    {
      icon: Code2,
      value: '10+',
      label: 'Core Technologies',
      description: 'Languages, DBs & framework suites',
      iconColor: 'text-[#22d3ee]',
      bgColor: 'bg-[#22d3ee]/10 border-[#22d3ee]/20',
      glowColor: 'rgba(34,211,238,0.15)'
    },
    {
      icon: Globe,
      value: 'Remote',
      label: 'Worldwide Remote',
      description: 'Available for global collaborations',
      iconColor: 'text-[#f59e0b]',
      bgColor: 'bg-[#f59e0b]/10 border-[#f59e0b]/20',
      glowColor: 'rgba(245,158,11,0.15)'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" }
    }
  };

  return (
    <section id="about" className="py-24 px-4 md:px-8 relative bg-[#050816] overflow-hidden">
      {/* Interactive aesthetic background blur nodes */}
      <div className="absolute top-[20%] left-[5%] w-[400px] h-[400px] bg-[#22D3EE]/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[5%] w-[350px] h-[350px] bg-[#4F8CFF]/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="container max-w-7xl mx-auto">
        {/* Section Header */}
        <SectionHeader icon={Zap} sectionNumber="01" eyebrowTitle="ABOUT ME" heading="About Me" />

        {/* Dynamic Developer Dashboard Layout */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12"
        >
          {/* COLUMN 1: Developer Identity Card */}
          <motion.div 
            variants={itemVariants}
            className="lg:col-span-5 rounded-2xl bg-slate-950/60 backdrop-blur-xl border border-white/10 p-6 md:p-8 relative overflow-hidden flex flex-col justify-between group hover:border-[#22D3EE]/30 transition-all duration-500 shadow-2xl shadow-black/40"
            style={{ boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.05)' }}
          >
            {/* Soft inner color beam */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyan-500/0 via-cyan-500/30 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="absolute -right-24 -top-24 w-48 h-48 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-cyan-500/10 transition-colors duration-700" />

            <div className="flex flex-col gap-6">
              {/* Card Title & Pulsing Status */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#22D3EE] uppercase tracking-widest font-bold flex items-center gap-1.5 bg-cyan-950/40 border border-cyan-800/30 px-3 py-1 rounded-full">
                  <Sparkles className="w-3 h-3 text-cyan-400" /> SYSTEM ID CARD
                </span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-800/30 px-3 py-1 rounded-full flex items-center gap-1.5 select-none">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  AVAILABLE FOR OPPORTUNITIES
                </span>
              </div>

              {/* Developer Profile Header */}
              <div className="flex items-center gap-5 mt-2">
                {/* Profile Photo Frame */}
                <div className="relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur opacity-25 group-hover:opacity-40 transition duration-1000" />
                  <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-white/10 bg-slate-900 flex items-center justify-center">
                    <img 
                      src="https://github.com/Ossamamajid143.png" 
                      alt="Ossama Majid" 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover select-none"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                        const parent = (e.target as HTMLImageElement).parentElement;
                        if (parent) {
                          const fallback = document.createElement('div');
                          fallback.className = "w-full h-full flex items-center justify-center bg-slate-950 text-cyan-400";
                          fallback.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;
                          parent.appendChild(fallback);
                        }
                      }}
                    />
                  </div>
                </div>

                <div className="flex flex-col">
                  <h3 className="text-2xl font-display font-bold text-white tracking-tight leading-none">
                    Ossama Majid
                  </h3>
                  <span className="text-sm font-mono text-[#22D3EE] mt-1.5 font-semibold">
                    Full-Stack Developer
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-gray-400 font-mono mt-2">
                    <MapPin className="w-3.5 h-3.5 text-red-500" />
                    <span>Lahore, Pakistan</span>
                  </div>
                </div>
              </div>

              {/* Short professional summary */}
              <div className="w-full h-[1px] bg-white/5 my-2" />

              <p className="text-gray-300 font-sans leading-relaxed text-sm">
                Specializing in crafting premium MERN-stack applications, high-fidelity React/Next.js interfaces, and robust server-side infrastructures with a deep focus on performance metrics, clean software paradigms, and low-latency API integration.
              </p>
            </div>

            {/* Premium Button Actions */}
            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <motion.a
                href="mailto:osamamajid143@gmail.com"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-[#4F8CFF] text-white font-mono text-xs font-bold tracking-wider uppercase transition-all duration-300 shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/35 relative overflow-hidden group/btn"
              >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-[#4F8CFF] to-cyan-500 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500" />
                <span className="relative z-10 flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email Me
                </span>
              </motion.a>

              <motion.a
                href="/api/resume/download"
                target="_blank"
                download="Ossama_Majid_Resume.pdf"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 border border-white/10 text-white font-mono text-xs font-bold tracking-wider uppercase transition-all duration-300 hover:border-[#22D3EE]/30 hover:bg-slate-950 group/res"
              >
                <Download className="w-4 h-4 text-[#22D3EE] group-hover/res:text-white group-hover/res:scale-110 transition-all duration-300" />
                Get Resume
              </motion.a>
            </div>
          </motion.div>

          {/* COLUMN 2: Double-Stacked Dashboard Workspace */}
          <div className="lg:col-span-7 flex flex-col gap-6 justify-between">
            {/* Top Workspace Card: Core Specialization */}
            <motion.div 
              variants={itemVariants}
              className="rounded-2xl bg-slate-950/40 backdrop-blur-lg border border-white/5 p-6 md:p-8 relative overflow-hidden flex-1 group hover:border-[#4F8CFF]/25 transition-colors duration-300"
              style={{ boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.03)' }}
            >
              <div className="absolute right-0 top-0 w-24 h-24 bg-[#4F8CFF]/5 rounded-full blur-2xl pointer-events-none" />
              <div className="flex flex-col gap-4">
                <span className="text-[10px] font-mono text-[#4F8CFF] uppercase tracking-widest font-bold">
                  // SPECIALIZATION PHILOSOPHY
                </span>
                <h4 className="text-lg md:text-xl font-display font-semibold text-white leading-snug">
                  Transforming layout blueprints into robust, scalable digital assets.
                </h4>
                <p className="text-gray-400 font-sans text-sm leading-relaxed">
                  My architecture principles emphasize high maintainability, bulletproof role-based authorizations, and optimized schemas. Whether constructing corporate-grade HRMS portals with sub-50ms index query response bounds or designing live finance ticker streams, I combine pixel-perfect visual fidelity with rigorous server structures.
                </p>
              </div>
            </motion.div>

            {/* Bottom Workspace Card: Core Technologies Grid */}
            <motion.div 
              variants={itemVariants}
              className="rounded-2xl bg-slate-950/60 backdrop-blur-xl border border-white/10 p-6 md:p-8 relative overflow-hidden group hover:border-[#22D3EE]/25 transition-all duration-300"
              style={{ boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.05)' }}
            >
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <span className="text-[10px] font-mono text-[#22D3EE] uppercase tracking-widest font-bold flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-cyan-400 animate-pulse" /> CORE STACK REGISTRY
                  </span>
                  <span className="text-[9px] font-mono text-gray-500">
                    13 UTILITIES ACTIVE
                  </span>
                </div>

                {/* Badges container wrapping naturally */}
                <div className="flex flex-wrap gap-2.5">
                  {technologies.map((tech, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ 
                        scale: 1.05, 
                        y: -3, 
                        boxShadow: `0 8px 20px -4px ${tech.glowColor}`,
                        borderColor: 'rgba(255,255,255,0.2)' 
                      }}
                      className="px-3.5 py-2 rounded-xl bg-slate-900/60 border border-white/5 text-gray-200 text-xs font-mono flex items-center gap-2 select-none cursor-default transition-colors duration-300 hover:text-white"
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${tech.dotColor} shadow-sm`} />
                      {tech.name}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* BOTTOM METRIC DISPLAY: Achievement Cards */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {achievements.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{
                  y: -6,
                  scale: 1.02,
                  boxShadow: `0 20px 40px -15px ${item.glowColor}`,
                  borderColor: 'rgba(255,255,255,0.15)'
                }}
                className="p-6 rounded-2xl bg-slate-950/50 backdrop-blur-xl border border-white/10 relative overflow-hidden group flex flex-col justify-between h-44 transition-all duration-500 shadow-xl"
                style={{ boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.05)' }}
              >
                {/* Floating graphic overlay */}
                <div className={`absolute -right-6 -bottom-6 w-24 h-24 rounded-full blur-2xl opacity-10 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none ${item.iconColor === 'text-[#10b981]' ? 'bg-[#10b981]' : item.iconColor === 'text-[#4f8cff]' ? 'bg-[#4f8cff]' : item.iconColor === 'text-[#22d3ee]' ? 'bg-[#22d3ee]' : 'bg-[#f59e0b]'}`} />

                {/* Top Section: Icon & Category Label */}
                <div className="flex items-center justify-between">
                  <div className={`p-2 rounded-xl border ${item.bgColor} ${item.iconColor}`}>
                    <motion.div
                      animate={{ y: [0, -2, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: idx * 0.3 }}
                    >
                      <Icon className="w-5 h-5" />
                    </motion.div>
                  </div>
                  <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">
                    {item.label}
                  </span>
                </div>

                {/* Bottom Section: Giant Stat Counter & Description */}
                <div className="flex flex-col gap-0.5 mt-4">
                  <h5 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight group-hover:text-white transition-colors duration-300">
                    <CountUp end={item.value} />
                  </h5>
                  <p className="text-[11px] font-mono text-gray-400 leading-normal mt-1 truncate">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}


