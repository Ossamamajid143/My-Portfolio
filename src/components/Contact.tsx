import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Loader2, Mail } from 'lucide-react';
import SectionHeader from './SectionHeader';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-4 md:px-8 relative bg-[#050816] overflow-hidden border-t border-white/5">
      {/* Background visual glow spheres */}
      <div className="absolute top-[30%] left-[5%] w-[400px] h-[400px] bg-[#4F8CFF]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[350px] h-[350px] bg-[#8B5CF6]/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="container max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Heading & Paragraphs */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <SectionHeader icon={Mail} sectionNumber="07" eyebrowTitle="CONTACT" heading="Contact" headingId="contact-title" />
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col gap-4 text-zinc-400 font-sans text-sm md:text-base md:max-w-md leading-relaxed -mt-10"
            >
              <p>
                I'm always interested in hearing about new projects and opportunities.
              </p>
              <p>
                Drop me a message!
              </p>
            </motion.div>
          </div>

          {/* Right Column: Sleek minimalist contact form */}
          <div className="lg:col-span-7 w-full">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-full"
            >
              <form id="contact-form" onSubmit={handleSubmit} className="flex flex-col gap-6">
                
                {/* Name & Email Fields row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Name field */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="form-name" className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
                      Name
                    </label>
                    <motion.input
                      whileFocus={{ scale: 1.01 }}
                      id="form-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter your name"
                      className="w-full bg-black/40 border border-zinc-800/80 focus:border-[#4F8CFF] px-4 py-3 rounded-lg text-sm text-white focus:outline-none focus:ring-1 focus:ring-[#4F8CFF] transition-all placeholder:text-zinc-600"
                    />
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="form-email" className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
                      Email
                    </label>
                    <motion.input
                      whileFocus={{ scale: 1.01 }}
                      id="form-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Enter your email"
                      className="w-full bg-black/40 border border-zinc-800/80 focus:border-[#4F8CFF] px-4 py-3 rounded-lg text-sm text-white focus:outline-none focus:ring-1 focus:ring-[#4F8CFF] transition-all placeholder:text-zinc-600"
                    />
                  </div>

                </div>

                {/* Message Field */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="form-message" className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
                    Message
                  </label>
                  <motion.textarea
                    whileFocus={{ scale: 1.01 }}
                    id="form-message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your message here"
                    className="w-full bg-black/40 border border-zinc-800/80 focus:border-[#4F8CFF] px-4 py-3 rounded-lg text-sm text-white focus:outline-none focus:ring-1 focus:ring-[#4F8CFF] transition-all resize-none placeholder:text-zinc-600"
                  />
                </div>

                {/* Submit button or status alert */}
                <div className="flex flex-col items-stretch md:items-end mt-2">
                  {submitted ? (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="w-full md:w-auto px-6 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center gap-2.5 text-xs font-mono"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Message sent successfully! Ossama Majid will get back to you shortly.</span>
                    </motion.div>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      id="submit-contact"
                      type="submit"
                      disabled={submitting}
                      className="w-full md:w-auto py-3.5 px-10 rounded-lg bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] text-white font-sans font-bold text-xs md:text-sm tracking-wider uppercase hover:opacity-90 active:scale-98 transition-all disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#4F8CFF]/15"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <span>Send Message</span>
                      )}
                    </motion.button>
                  )}
                </div>

              </form>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
