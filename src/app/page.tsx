"use client";

import Spline from '@splinetool/react-spline';
import { motion } from 'framer-motion';
import { ChevronRight, ArrowDown, Zap, ArrowRight, ArrowUpRight, Globe, LineChart, Send } from 'lucide-react';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function Home() {
  // State for the Luni AI chat box
  const [chatInput, setChatInput] = useState('');
  const [showError, setShowError] = useState(false);

  // Enables smooth scrolling for the arrow buttons
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  // Handle Luni AI message submission
  const handleAiSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (chatInput.trim() === '') return;
    
    // Trigger the error response
    setShowError(true);
    
    // Auto-hide the error after 4 seconds
    setTimeout(() => {
      setShowError(false);
    }, 4000);
  };

  return (
    <main className="bg-black text-white w-full font-sans selection:bg-[#00E559] selection:text-black">
      
      {/* =========================================
          1. HERO SECTION
          ========================================= */}
      <section id="hero" className="relative w-full h-screen flex flex-col overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center z-10 px-6 pt-24 md:pt-32 shrink-0 pointer-events-auto w-full max-w-3xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold mb-4 tracking-tighter">
            Ai for future
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light mb-8">
            A creative AI studio for future companies.
          </p>

          {/* Luni AI Message Box */}
          <div className="w-full max-w-xl mx-auto relative">
            <form 
              onSubmit={handleAiSubmit}
              className="relative flex items-center bg-[#0a0a0a] border border-white/10 rounded-full p-1.5 pl-6 shadow-2xl transition-colors hover:border-white/20"
            >
              <input 
                type="text" 
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask me anything..." 
                className="flex-1 bg-transparent text-white placeholder:text-gray-500 outline-none text-sm md:text-base"
              />
              <button 
                type="submit" 
                className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-[#1e3a8a] hover:bg-[#2563eb] rounded-full transition-colors shrink-0 ml-4"
              >
                <Send size={18} className="text-gray-300 -ml-1" strokeWidth={1.5} />
              </button>
            </form>
            
            {/* AI Error Response */}
            {showError && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-full left-0 w-full mt-4 p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-2xl backdrop-blur-md"
              >
                Luni AI is currently being configured for this portfolio. Please try again later!
              </motion.div>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative flex-1 w-full"
        >
          <div className="absolute inset-0">
            <Spline scene="/hero.splinecode" className="w-full h-full" />
          </div>
        </motion.div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
          <a href="#ai-future" className="flex items-center justify-center w-12 h-12 rounded-full border border-white/20 hover:bg-white/10 transition animate-bounce backdrop-blur-md">
            <ArrowDown size={20} className="text-white" />
          </a>
        </div>
      </section>

      {/* =========================================
          2. AI FUTURE SECTION (Cubes)
          ========================================= */}
      <section id="ai-future" className="relative w-full h-screen flex flex-col md:flex-row overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 flex flex-col justify-center px-6 md:px-12 xl:px-20 pt-20 md:pt-0 z-10 shrink-0 pointer-events-auto"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 tracking-tight">
            Build an AI Driven Future for Your Business
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-lg mb-8 font-light">
            Bring custom AI practice to any of your business processes, on premises.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="flex items-center justify-center gap-2 px-8 py-4 bg-[#00E559]/10 border border-[#00E559]/40 text-[#00E559] hover:bg-[#00E559]/20 hover:border-[#00E559]/60 hover:shadow-[0_0_20px_rgba(0,229,89,0.3)] rounded-full font-semibold transition-all duration-300 w-full sm:w-auto text-sm md:text-base backdrop-blur-md">
              Get it for your business <ChevronRight strokeWidth={2} size={18} />
            </button>
            <Link href="/about" className="flex items-center justify-center gap-2 px-8 py-4 bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20 rounded-full font-semibold transition-all duration-300 w-full sm:w-auto text-sm md:text-base backdrop-blur-md">
              Discover more <ChevronRight strokeWidth={2} size={18} />
            </Link>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex-1 w-full md:w-1/2 md:h-full"
        >
          <div className="absolute inset-0">
            <Spline scene="/cubes.splinecode" className="w-full h-full" />
          </div>
        </motion.div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
          <a href="#neural-networks" className="flex items-center justify-center w-12 h-12 rounded-full border border-white/20 hover:bg-white/10 transition animate-bounce backdrop-blur-md">
            <ArrowDown size={20} className="text-white" />
          </a>
        </div>
      </section>

      {/* =========================================
          3. NEURAL NETWORKS SECTION
          ========================================= */}
      <section id="neural-networks" className="relative w-full h-screen flex flex-col md:flex-row overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 flex flex-col justify-center px-6 md:px-12 xl:px-20 pt-20 md:pt-0 z-10 shrink-0 pointer-events-auto"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 tracking-tight">
            Connect the Dots with <span className="text-[#00E559]">Neural Intelligence</span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-lg mb-8 font-light">
            We architect deep learning models that evolve, adapt, and scale. Unlock cognitive capabilities that push the boundaries of what your data can do.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/services" className="flex items-center justify-center gap-2 px-8 py-4 bg-[#00E559]/10 border border-[#00E559]/40 text-[#00E559] hover:bg-[#00E559]/20 hover:border-[#00E559]/60 hover:shadow-[0_0_20px_rgba(0,229,89,0.3)] rounded-full font-semibold transition-all duration-300 w-full sm:w-auto text-sm md:text-base backdrop-blur-md">
              <Zap strokeWidth={2} size={18} /> View Our Tech
            </Link>
            <Link href="/about" className="flex items-center justify-center gap-2 px-8 py-4 bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20 rounded-full font-semibold transition-all duration-300 w-full sm:w-auto text-sm md:text-base backdrop-blur-md">
              Learn more <ArrowRight strokeWidth={2} size={18} />
            </Link>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex-1 w-full md:w-1/2 md:h-full"
        >
          <div className="absolute inset-0">
            <Spline scene="/neurons.splinecode" className="w-full h-full" />
          </div>
        </motion.div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
          <a href="#cybernetic" className="flex items-center justify-center w-12 h-12 rounded-full border border-white/20 hover:bg-white/10 transition animate-bounce backdrop-blur-md">
            <ArrowDown size={20} className="text-white" />
          </a>
        </div>
      </section>

      {/* =========================================
          4. CYBERNETIC HUMAN SECTION
          ========================================= */}
      <section id="cybernetic" className="relative w-full h-screen flex flex-col md:flex-row overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 md:h-full flex flex-col justify-center px-6 md:px-12 xl:px-20 pt-20 md:pt-0 z-10 shrink-0 pointer-events-none"
        >
          <div className="pointer-events-auto">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 tracking-tight drop-shadow-2xl">
              Augmenting <span className="text-[#00E559]">Humanity</span>
            </h2>
            <p className="text-gray-300 text-lg md:text-xl max-w-lg mb-8 font-light drop-shadow-md">
              We build AI that empowers rather than replaces. Enhance your workforce's capabilities with cybernetic precision and intuitive machine learning interfaces.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/mission" className="flex items-center justify-center gap-2 px-8 py-4 bg-[#00E559]/10 border border-[#00E559]/40 text-[#00E559] hover:bg-[#00E559]/20 hover:border-[#00E559]/60 hover:shadow-[0_0_20px_rgba(0,229,89,0.3)] rounded-full font-semibold transition-all duration-300 w-full sm:w-auto text-sm md:text-base backdrop-blur-md">
                Discover Our Vision <ArrowUpRight strokeWidth={2} size={18} />
              </Link>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative flex-1 w-full md:absolute md:inset-0 md:h-full md:w-full md:z-0"
        >
          <div className="absolute inset-0">
            <Spline scene="/cybernetic.splinecode" className="w-full h-full" />
          </div>
        </motion.div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
          <a href="#topography" className="flex items-center justify-center w-12 h-12 rounded-full border border-white/20 hover:bg-white/10 transition animate-bounce backdrop-blur-md">
            <ArrowDown size={20} className="text-white" />
          </a>
        </div>
      </section>

      {/* =========================================
          5. DATA LANDSCAPE SECTION
          ========================================= */}
      <section id="topography" className="relative w-full h-screen flex flex-col md:flex-row-reverse overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 flex flex-col justify-center px-6 md:px-12 xl:px-20 pt-20 md:pt-0 z-10 shrink-0 pointer-events-auto"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 tracking-tight">
            Navigate the Data <span className="text-[#00E559]">Landscape</span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-lg mb-8 font-light">
            Transform complex data points into clear, actionable topography. We map out your business ecosystem to reveal hidden opportunities and drive strategic growth.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/services" className="flex items-center justify-center gap-2 px-8 py-4 bg-[#00E559]/10 border border-[#00E559]/40 text-[#00E559] hover:bg-[#00E559]/20 hover:border-[#00E559]/60 hover:shadow-[0_0_20px_rgba(0,229,89,0.3)] rounded-full font-semibold transition-all duration-300 w-full sm:w-auto text-sm md:text-base backdrop-blur-md">
              <LineChart strokeWidth={2} size={18} /> Explore Solutions
            </Link>
            <Link href="/projects" className="flex items-center justify-center gap-2 px-8 py-4 bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20 rounded-full font-semibold transition-all duration-300 w-full sm:w-auto text-sm md:text-base backdrop-blur-md">
              <Globe strokeWidth={2} size={18} /> View Case Studies
            </Link>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex-1 w-full md:w-1/2 md:h-full"
        >
          <div className="absolute inset-0">
            <Spline scene="/topography.splinecode" className="w-full h-full" />
          </div>
        </motion.div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
          <a href="#earth-cta" className="flex items-center justify-center w-12 h-12 rounded-full border border-white/20 hover:bg-white/10 transition animate-bounce backdrop-blur-md">
            <ArrowDown size={20} className="text-white" />
          </a>
        </div>
      </section>

      {/* =========================================
          6. EARTH CTA SECTION 
          ========================================= */}
      <section id="earth-cta" className="relative w-full h-screen flex flex-col items-center overflow-hidden">
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 w-full h-full z-0"
        >
          <Spline scene="/earth.splinecode" className="w-full h-full" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative z-10 flex flex-col items-center text-center w-full px-6 pt-24 md:pt-32 pointer-events-none"
        >
          <div className="pointer-events-auto max-w-3xl">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 tracking-tight drop-shadow-2xl">
              Ready to Shape Your <span className="text-[#00E559]">Global Impact?</span>
            </h2>
            <p className="text-gray-300 text-lg md:text-xl mb-10 font-light drop-shadow-md">
              Let’s build scalable, intelligent AI solutions tailored for your enterprise. Reach out today and start the conversation.
            </p>
            
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-[#00E559] text-black hover:bg-[#00E559]/90 hover:shadow-[0_0_30px_rgba(0,229,89,0.5)] rounded-full font-bold text-lg transition-all duration-300 backdrop-blur-md">
              <Send strokeWidth={2} size={20} /> Contact Us
            </Link>
          </div>
        </motion.div>
      </section>

    </main>
  );
}