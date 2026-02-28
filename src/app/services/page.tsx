"use client";

import Spline from '@splinetool/react-spline';
import { motion } from 'framer-motion';
import { ArrowDown, Layers, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useEffect } from 'react';
import Link from 'next/link';

export default function Services() {
  // Enables smooth scrolling for the arrow button
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <main className="bg-black text-white w-full font-sans selection:bg-[#00E559] selection:text-black">
      
      {/* =========================================
          1. SERVICES HERO SECTION
          ========================================= */}
      {/* flex-col on mobile stacks items. md:block on desktop restores normal background behavior */}
      <section id="services-hero" className="relative w-full min-h-screen md:h-screen overflow-hidden bg-black z-20 flex flex-col md:block pt-24 pb-8 md:p-0">

        {/* 3D Animation (Middle on Mobile, Full Background on Desktop) */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          // order-2 puts this in the middle of the text on mobile!
          className="order-2 relative z-0 w-full flex-1 min-h-[40vh] md:min-h-0 md:absolute md:inset-0 pointer-events-none overflow-hidden my-4 md:my-0"
        >
          {/* We keep the slight crop on mobile so the nodes are centered beautifully */}
          <div className="absolute top-0 bottom-0 right-[-15%] w-[180%] md:inset-0 md:w-full md:right-0 transition-all duration-700">
            <Spline scene="/services.splinecode" className="w-full h-full" />
          </div>
        </motion.div>

        {/* Text Overlay Wrapper */}
        {/* 'contents' on mobile strips the wrapper so items stack. 'md:flex' restores desktop boundaries */}
        <div className="contents md:flex md:relative md:z-10 md:w-full md:h-full md:max-w-[1400px] md:mx-auto md:flex-col md:justify-between px-6 md:px-12 xl:px-20 md:pt-32 md:pb-24 pointer-events-none">
          
          {/* TOP TEXT (Title & Paragraph) */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            // order-1 puts this at the top on mobile
            className="order-1 w-full max-w-2xl pointer-events-auto px-6 md:px-0 z-10"
          >
            <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 mb-6 rounded-full border border-[#00E559]/30 bg-[#00E559]/10 text-[#00E559] text-sm font-semibold tracking-wide backdrop-blur-md">
              <Layers size={16} /> What We Do
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter drop-shadow-2xl mb-6 leading-tight">
              Intelligent <br />
              <span className="text-[#00E559]">Digital Solutions</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 font-light max-w-lg leading-relaxed md:drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]">
              From intuitive mobile apps to powerful enterprise workflows, we craft tailored software that simplifies your processes and boosts productivity.
            </p>
          </motion.div>

          {/* BOTTOM TEXT (Buttons & Bullets) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            // order-3 puts this below the 3D canvas on mobile
            className="order-3 w-full max-w-2xl pointer-events-auto px-6 md:px-0 z-10"
          >
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link href="/contact" className="flex items-center justify-center gap-2 px-8 py-4 bg-[#00E559]/10 border border-[#00E559]/40 text-[#00E559] hover:bg-[#00E559]/20 hover:border-[#00E559]/60 hover:shadow-[0_0_20px_rgba(0,229,89,0.3)] rounded-full font-semibold transition-all duration-300 w-full sm:w-auto text-sm md:text-base backdrop-blur-md">
                 Start a Project <ArrowRight strokeWidth={2} size={18} />
              </Link>
              <a href="#service-list" className="flex items-center justify-center gap-2 px-8 py-4 bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20 rounded-full font-semibold transition-all duration-300 w-full sm:w-auto text-sm md:text-base backdrop-blur-md">
                 View All Services <ArrowDown strokeWidth={2} size={18} />
              </a>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 text-gray-200 font-medium">
                <CheckCircle2 size={20} className="text-[#00E559]" /> End-to-end App Development
              </div>
              <div className="flex items-center gap-3 text-gray-200 font-medium">
                <CheckCircle2 size={20} className="text-[#00E559]" /> AI Workflow Automation
              </div>
              <div className="flex items-center gap-3 text-gray-200 font-medium">
                <CheckCircle2 size={20} className="text-[#00E559]" /> UI/UX Cybernetic Design
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* =========================================
          2. SERVICES LIST SECTION (Placeholder)
          ========================================= */}
      <section id="service-list" className="w-full min-h-screen bg-[#050505] flex flex-col items-center justify-center py-24 px-6 border-t border-white/5 relative z-20">
         <div className="max-w-4xl mx-auto text-center">
             <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">Our Expertise</h2>
             <p className="text-gray-400 text-lg">
                 This is where your detailed list of services, pricing cards, or deeper technical explanations will go below the animated hero section!
             </p>
         </div>
      </section>

    </main>
  );
}