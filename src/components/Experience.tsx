import { motion } from 'motion/react';
import { Calendar, Check, Briefcase } from 'lucide-react';
import { experiences } from '../data';
import SectionHeader from './SectionHeader';

export default function Experience() {
  // Mapping the user's authentic experiences from data.ts to the visual style of the images
  const enrichedExperiences = experiences.map((exp, idx) => {
    if (idx === 0) {
      return {
        ...exp,
        periodDisplay: "2026\n(Present)",
        topDescription: "Currently working as a Full-Stack Developer for Xnerds Solutions, developing comprehensive, highly secure applications to enhance enterprise operations and customer experience.",
        bottomDescription: "Leading the development of modern web systems with PostgreSQL and Drizzle ORM, ensuring fine-grained authorization policies andJWT-based session authentication with token rotation. Integrated robust workflows and configured automated container structures for high availability.",
        images: [
          "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80", // Modern codebase on editor
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80"  // Analytics dashboard design
        ],
        bullets: []
      };
    } else if (idx === 1) {
      return {
        ...exp,
        periodDisplay: "Mid\n2025",
        topDescription: "Served as a Web Developer at Xnerds Solutions. A period of significant technical achievements, creating responsive search-optimized web applications and full-stack utilities.",
        bottomDescription: "Completed complex enterprise structures and responsive dashboards focusing on low latency and fluid state sync. Configured hybrid mobile components and verified visual assets across varying aspect ratios.",
        images: [
          "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80"  // Responsive web design workspace
        ],
        bullets: [
          "Engineered interactive, responsive, and search-optimized web experiences using React, Next.js, and Tailwind CSS.",
          "Created hybrid mobile views and tested components using React Native and Expo.",
          "Integrated complex third-party REST APIs for inventory management and automated business insights."
        ]
      };
    } else {
      return {
        ...exp,
        periodDisplay: "Early\n2025",
        topDescription: "Completed MERN Stack Internship at IFFA Tech, initiating technical journey by engineering reusable frontend layouts and modular REST API backends.",
        bottomDescription: "Assisted in implementing scalable client-side states with React Router and Context APIs. Participated in team sprint planning, code reviews, and structured database schema designs.",
        images: [
          "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=600&q=80"  // Coding station
        ],
        bullets: []
      };
    }
  });

  return (
    <section id="experience" className="py-24 px-4 md:px-8 relative bg-slate-950/20 overflow-hidden">
      {/* Ambient background decoration */}
      <div className="absolute top-[30%] right-[5%] w-[350px] h-[350px] bg-[#22D3EE]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container max-w-6xl mx-auto">
        {/* Section Header */}
        <SectionHeader icon={Briefcase} sectionNumber="02" eyebrowTitle="EXPERIENCE" heading="Experience" />

        {/* Timeline Layout */}
        <div className="relative pl-8 md:pl-16 border-l-2 border-slate-800 flex flex-col gap-24">
          
          {enrichedExperiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative md:grid md:grid-cols-12 md:gap-8 items-start group"
            >
              {/* Timeline Bullet Node */}
              <motion.div 
                whileInView={{ scale: [1, 1.25, 1] }}
                viewport={{ once: true }}
                className="absolute -left-[41px] md:-left-[73px] top-2.5 w-[18px] h-[18px] rounded-full bg-slate-950 border-4 border-slate-500 group-hover:border-[#22D3EE] group-hover:shadow-[0_0_15px_rgba(34,211,238,0.8)] transition-all duration-300 z-10"
              />

              {/* Left Column: Huge, Bold Time Period */}
              <div className="col-span-12 md:col-span-4 mb-4 md:mb-0">
                <div className="text-3xl md:text-5xl font-display font-black text-slate-500/80 leading-none tracking-tight whitespace-pre-line select-none group-hover:text-slate-300 transition-colors duration-300">
                  {exp.periodDisplay}
                </div>
                <div className="text-xs font-mono text-gray-500 mt-2 uppercase tracking-widest flex items-center gap-1.5">
                  <Calendar className="w-3 h-3 text-[#22D3EE]" />
                  <span>{exp.company}</span>
                </div>
              </div>

              {/* Right Column: Descriptions, Mockups, bullet points */}
              <div className="col-span-12 md:col-span-8 flex flex-col">
                {/* Title Line */}
                <h3 className="text-xl md:text-2xl font-display font-semibold text-white/95 tracking-tight mb-4">
                  {exp.role} <span className="text-slate-500 font-normal">at</span> <span className="text-[#22D3EE]">{exp.company}</span>
                </h3>

                {/* Top Description */}
                <p className="text-gray-400 font-sans leading-relaxed text-sm md:text-base">
                  {exp.topDescription}
                </p>

                {/* Images Showcase */}
                {exp.images && exp.images.length > 0 && (
                  <div className={`grid ${exp.images.length > 1 ? 'grid-cols-1 md:grid-cols-5' : 'grid-cols-1'} gap-4 my-6`}>
                    {exp.images.map((imgUrl, imgIdx) => (
                      <motion.div 
                        key={imgIdx} 
                        whileHover={{ y: -6, scale: 1.01 }}
                        className={`rounded-xl border border-white/10 overflow-hidden shadow-2xl bg-slate-900/50 hover:border-white/20 transition-all duration-300 ${
                          exp.images.length > 1 ? (imgIdx === 0 ? 'md:col-span-3' : 'md:col-span-2') : ''
                        }`}
                      >
                        <motion.img 
                          whileHover={{ scale: 1.06 }}
                          transition={{ duration: 0.4 }}
                          src={imgUrl} 
                          alt={`${exp.company} Project`} 
                          className="w-full h-auto object-cover max-h-[300px] transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                      </motion.div>
                    ))}
                  </div>
                )}

                {/* Bullets List (Checkmarks) */}
                {exp.bullets && exp.bullets.length > 0 && (
                  <div className="flex flex-col gap-3 my-4">
                    {exp.bullets.map((bullet, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-3 text-gray-400 text-sm md:text-base leading-relaxed font-sans">
                        <div className="p-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Bottom Description */}
                <p className="text-gray-400 font-sans leading-relaxed text-sm md:text-base mt-2">
                  {exp.bottomDescription}
                </p>
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}
