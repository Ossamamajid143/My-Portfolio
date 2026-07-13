import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquareCode, X, Send, Sparkles, User, Brain, ArrowDown } from 'lucide-react';
import { personalInfo } from '../data';

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: `Hello! I am Ossama Majid's AI twin, trained on his real-world resume and database records. 

Ask me anything about his technical stacks, his Full-Stack Developer work at Xnerds Solutions, or his availability!`
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const suggestedQuestions = [
    "Tell me about Ossama's projects at Xnerds.",
    "What is his main development tech stack?",
    "Is Ossama available for full-time roles?",
    "Where did he study?"
  ];

  // Auto scroll to bottom of chat
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text })
      });
      const data = await response.json();
      
      const assistantMsg: ChatMessage = { role: 'assistant', text: data.text };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error("AI Chat Error:", err);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: "I experienced a minor network interruption contacting Ossama's virtual backend. Feel free to reach out to him directly at osamamajid143@gmail.com!"
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Floating Action Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#4F8CFF] to-[#8B5CF6] text-white flex items-center justify-center shadow-xl shadow-[#4F8CFF]/20 cursor-pointer relative group border border-white/10"
      >
        <MessageSquareCode className="w-6 h-6 text-glow-accent group-hover:rotate-12 transition-transform" />
        
        {/* Glowing aura */}
        <span className="absolute -inset-1 rounded-full bg-gradient-to-tr from-[#4F8CFF] to-[#8B5CF6] opacity-30 blur-md group-hover:opacity-50 transition-opacity pointer-events-none" />
      </motion.button>

      {/* Floating Chat Window Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-18 right-0 w-[350px] md:w-[400px] h-[550px] rounded-2xl glass-panel-heavy border border-white/10 flex flex-col justify-between shadow-2xl overflow-hidden"
          >
            {/* Chat Drawer Header */}
            <div className="p-4 border-b border-white/5 bg-slate-900/50 flex justify-between items-center relative">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6]" />
              
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-[#4F8CFF]/10 border border-[#4F8CFF]/20 text-[#4F8CFF]">
                  <Brain className="w-4 h-4 text-glow-accent animate-pulse" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-white">Ossama Majid</div>
                  <div className="text-[10px] font-mono text-[#22D3EE] uppercase tracking-wider flex items-center gap-1">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22D3EE] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#22D3EE]"></span>
                    </span>
                    <span>AI Assistant Twin</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg bg-white/5 text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages Scrolling Stage */}
            <div className="flex-grow p-4 overflow-y-auto flex flex-col gap-4 bg-slate-950/20">
              {messages.map((msg, idx) => {
                const isAssistant = msg.role === 'assistant';
                return (
                  <div
                    key={idx}
                    className={`flex gap-2.5 max-w-[85%] ${isAssistant ? 'self-start' : 'self-end flex-row-reverse'}`}
                  >
                    {/* Icon indicator */}
                    <div className={`p-1.5 rounded-lg shrink-0 h-8 w-8 flex items-center justify-center text-xs ${isAssistant ? 'bg-[#8B5CF6]/10 text-[#8B5CF6]' : 'bg-[#4F8CFF]/10 text-[#4F8CFF]'}`}>
                      {isAssistant ? <Brain className="w-4 h-4" /> : <User className="w-4 h-4" />}
                    </div>

                    {/* Speech card */}
                    <div className={`p-3 rounded-xl text-xs font-sans leading-relaxed whitespace-pre-line ${isAssistant ? 'bg-slate-900/60 border border-white/5 text-gray-300' : 'bg-gradient-to-r from-[#4F8CFF] to-[#8B5CF6] text-white font-medium'}`}>
                      {msg.text}
                    </div>
                  </div>
                );
              })}

              {/* Typing simulation */}
              {isTyping && (
                <div className="flex gap-2.5 max-w-[85%] self-start">
                  <div className="p-1.5 rounded-lg shrink-0 bg-[#8B5CF6]/10 text-[#8B5CF6] h-8 w-8 flex items-center justify-center">
                    <Brain className="w-4 h-4 animate-bounce" />
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0s' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0.15s' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0.3s' }} />
                  </div>
                </div>
              )}
              
              <div ref={scrollRef} />
            </div>

            {/* Suggested quick questions */}
            {messages.length === 1 && (
              <div className="p-3 border-t border-white/5 bg-slate-900/10 flex flex-col gap-1.5">
                <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider pl-1 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#22D3EE]" /> Suggested Topics:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {suggestedQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(q)}
                      className="text-[10px] text-[#4F8CFF] hover:text-white bg-[#4F8CFF]/5 border border-[#4F8CFF]/10 px-2.5 py-1 rounded-lg text-left transition-colors duration-200"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Chat Input panel */}
            <div className="p-3 border-t border-white/5 bg-slate-900/40 flex items-center gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
                placeholder="Ask Virtual Ossama about his tech stack..."
                className="flex-grow bg-slate-950 border border-white/5 focus:border-[#4F8CFF] rounded-xl px-3 py-2 text-xs text-white focus:outline-none transition-colors"
              />
              <button
                onClick={() => handleSendMessage(inputValue)}
                className="p-2 rounded-xl bg-[#4F8CFF]/10 hover:bg-[#4F8CFF]/20 text-[#4F8CFF] border border-[#4F8CFF]/20 transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
