"use client";

import Spline from '@splinetool/react-spline';
import { motion } from 'framer-motion';
import { ArrowDown, Cpu, Flag, Terminal, Rocket } from 'lucide-react';
import { useEffect } from 'react';

export default function About() {
  // Enables smooth scrolling for the arrow button
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <main className="bg-black text-white w-full font-sans selection:bg-[#00E559] selection:text-black">
      
      {/* =========================================
          1. ABOUT HERO SECTION
          ========================================= */}
      <section id="about-hero" className="relative w-full h-screen flex flex-col overflow-hidden bg-black z-20">
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 w-full h-full z-0"
        >
          <Spline scene="/chip.splinecode" className="w-full h-full" />
        </motion.div>

        <div className="relative z-10 w-full h-full flex flex-col justify-between items-center px-6 pt-32 pb-12 pointer-events-none">
          
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center pointer-events-auto"
          >
            <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 mb-6 rounded-full border border-[#00E559]/30 bg-[#00E559]/10 text-[#00E559] text-sm font-semibold tracking-wide backdrop-blur-md">
              <Cpu size={16} /> Our Core
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter drop-shadow-2xl">
              The Brains Behind <span className="text-[#00E559]">Lunitech</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col items-center text-center pointer-events-auto max-w-2xl"
          >
            <p className="text-xl md:text-2xl text-gray-300 font-light mb-4 drop-shadow-md">
              We are a collective of engineers, designers, and AI architects.
            </p>
            <p className="text-base md:text-lg text-gray-500 mb-8 drop-shadow-md">
              Building intelligent, scalable solutions from the ground up to power the future of your business.
            </p>
            
            <a href="#our-story" className="flex items-center justify-center w-12 h-12 rounded-full border border-[#00E559]/30 bg-black/50 hover:bg-[#00E559]/20 hover:border-[#00E559]/60 transition-all animate-bounce backdrop-blur-md text-[#00E559]">
              <ArrowDown size={20} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =========================================
          2. OUR STORY & TIMELINE SECTION
          ========================================= */}
      <section id="our-story" className="relative w-full min-h-[150vh] bg-black">
        
        {/* Sticky Background */}
        <div className="sticky top-0 w-full h-screen z-0 pointer-events-none overflow-hidden">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="w-full h-full opacity-60"
          >
            <Spline scene="/wave.splinecode" className="w-full h-full" />
          </motion.div>
        </div>

        {/* Scrolling Content Overlay */}
        <div className="relative z-10 w-full px-6 md:px-12 xl:px-24 -mt-[100vh] pb-32 pt-24">
          <div className="max-w-[1400px] mx-auto flex flex-col items-center">
            
            {/* Giant Typography Statement */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-5xl mb-32 pointer-events-auto mt-20"
            >
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-tight tracking-tighter drop-shadow-2xl">
                We don't just adapt to the future. <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E559] to-blue-500">
                  We write its code.
                </span>
              </h2>
            </motion.div>

            {/* Vertical Timeline Design */}
            <div className="w-full max-w-4xl relative pointer-events-auto">
              {/* Vertical connecting line */}
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#00E559]/50 via-white/10 to-transparent -translate-x-1/2 z-0"></div>

              {/* Timeline Item 1 */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6 }}
                className="relative z-10 flex flex-col md:flex-row items-start md:items-center w-full mb-24"
              >
                <div className="md:w-1/2 md:pr-12 md:text-right order-2 md:order-1 pl-20 md:pl-0 mt-6 md:mt-0">
                  <h3 className="text-3xl font-bold text-[#00E559] mb-2 tracking-tight">Founded in 2023</h3>
                  <p className="text-gray-400 text-lg font-light leading-relaxed">
                    Officially registered in 2024, Lunitech was born out of a desire to bridge the gap between raw data and actionable human intelligence. We are a pioneering app development company dedicated to enhancing lives and productivity through cutting-edge software solutions.
                  </p>
                </div>
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 flex items-center justify-center w-16 h-16 rounded-full bg-black border-2 border-[#00E559] shadow-[0_0_20px_rgba(0,229,89,0.3)] order-1 md:order-2">
                  <Flag className="text-[#00E559]" size={24} />
                </div>
                <div className="hidden md:block md:w-1/2 order-3"></div>
              </motion.div>

              {/* Timeline Item 2 */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative z-10 flex flex-col md:flex-row items-start md:items-center w-full mb-24"
              >
                <div className="hidden md:block md:w-1/2 md:pr-12 order-1"></div>
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 flex items-center justify-center w-16 h-16 rounded-full bg-black border border-white/20 hover:border-[#00E559] transition-colors backdrop-blur-md order-2">
                  <Terminal className="text-white" size={24} />
                </div>
                <div className="md:w-1/2 md:pl-12 order-3 pl-20 md:pl-0 mt-6 md:mt-0">
                  <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">Innovation & Infrastructure</h3>
                  <p className="text-gray-400 text-lg font-light leading-relaxed">
                    Innovation is the heartbeat of our company. From proprietary machine learning algorithms to stunning frontend interfaces, our dedicated team of developers, designers, and visionaries handle end-to-end digital architecture. Our portfolio spans across various domains—from task management to health and wellness—ensuring meticulously crafted tools that foster a balanced and efficient lifestyle.
                  </p>
                </div>
              </motion.div>

              {/* Timeline Item 3 */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="relative z-10 flex flex-col md:flex-row items-start md:items-center w-full"
              >
                <div className="md:w-1/2 md:pr-12 md:text-right order-2 md:order-1 pl-20 md:pl-0 mt-6 md:mt-0">
                  <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">Empowering Simplicity, Enhancing Lives</h3>
                  <p className="text-gray-400 text-lg font-light leading-relaxed">
                    Join us in embracing the future of productivity and convenience. Today, we are pioneering cybernetic systems and data landscapes that allow companies to visualize and automate their workflows like never before. Experience the transformative power of Luni Labs as we redefine how technology can be a force for good.
                  </p>
                </div>
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 flex items-center justify-center w-16 h-16 rounded-full bg-black border border-white/20 hover:border-[#00E559] transition-colors backdrop-blur-md order-1 md:order-2">
                  <Rocket className="text-white" size={24} />
                </div>
                <div className="hidden md:block md:w-1/2 order-3"></div>
              </motion.div>

            </div>
          </div>
        </div>
      </section>

    </main>
  );
}