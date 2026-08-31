import React from 'react';
import { motion } from 'framer-motion';
import { MdLocationOn, MdEmail, MdPhone } from 'react-icons/md';
import { FaReact, FaNodeJs, FaBriefcase, FaCode, FaUsers, FaRocket, FaArrowRight } from 'react-icons/fa';
import { SiMongodb } from 'react-icons/si';
import meenaImg from '../assets/meena.jpg';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen pt-28 pb-16 flex flex-col justify-between bg-black text-white relative overflow-hidden">
      {/* Decorative Blur Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[100px]"></div>
      </div>

      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e1b4b_1px,transparent_1px)] [background-size:32px_32px] opacity-15 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 flex flex-col justify-center flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & Call to Actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Wave Emoji Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/60 border border-purple-500/30 text-xs sm:text-sm text-purple-300 backdrop-blur-sm shadow-[0_0_15px_rgba(168,85,247,0.15)] mb-6"
            >
              <span>👋 Hello, I'm</span>
            </motion.div>

            {/* Name with Split Gradient */}
            <motion.h1
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-4 flex flex-wrap items-center"
            >
              <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
                Meena
              </span>
              <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 bg-clip-text text-transparent ml-3 sm:ml-4">
                S
              </span>
            </motion.h1>

            {/* Subtitle / Role */}
            <motion.h2
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-200 tracking-wide mb-6"
            >
              MERN Stack Developer — Frontend Developer
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mb-8"
            >
              MERN Stack Developer with 2+ years of professional experience building scalable,
              responsive web applications. Strong expertise in React.js, JavaScript, HTML, CSS, and growing hands-on
              experience with Node.js, Express.js, and MongoDB.
            </motion.p>

            {/* Contact Details Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-gray-400 text-xs sm:text-sm border-t border-zinc-800/60 pt-6 mb-8 w-full"
            >
              <div className="flex items-center gap-2">
                <MdLocationOn className="text-blue-400 text-lg" />
                <span>Chennai</span>
              </div>
              <div className="hidden sm:block text-zinc-700">|</div>
              <div className="flex items-center gap-2">
                <MdEmail className="text-purple-400 text-lg" />
                <a href="mailto:meenasethuraman30@gmail.com" className="hover:text-white transition-colors">
                  meenasethuraman30@gmail.com
                </a>
              </div>
              <div className="hidden sm:block text-zinc-700">|</div>
              <div className="flex items-center gap-2">
                <MdPhone className="text-pink-400 text-lg" />
                <span>+91 9384594455</span>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold rounded-xl shadow-[0_0_20px_rgba(99,102,241,0.25)] hover:shadow-[0_0_30px_rgba(99,102,241,0.45)] transition-all duration-300 group"
              >
                <span>View Portfolio</span>
                <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-200 text-sm" />
              </a>
              <a
                href="#contact"
                className="px-6 py-3 border border-zinc-800 bg-zinc-950/40 hover:bg-zinc-900/60 hover:border-zinc-700 text-zinc-300 hover:text-white font-semibold rounded-xl transition-all duration-300"
              >
                Get In Touch
              </a>
            </motion.div>
          </div>

          {/* Right Column: Profile Picture & Floating Badges */}
          <div className="lg:col-span-5 flex justify-center items-center relative py-12 lg:py-0 order-first lg:order-none">
            <div className="relative w-full max-w-[280px] sm:max-w-[360px] aspect-square flex items-center justify-center">
              
              {/* Concentric Rotating Background Rings */}
              <div className="absolute w-[115%] h-[115%] rounded-full border border-blue-500/10 animate-[spin_60s_linear_infinite] pointer-events-none"></div>
              <div className="absolute w-[100%] h-[100%] rounded-full border border-purple-500/10 animate-[spin_40s_linear_infinite_reverse] pointer-events-none"></div>
              <div className="absolute w-[85%] h-[85%] rounded-full border-2 border-dashed border-indigo-500/20 animate-[spin_35s_linear_infinite] pointer-events-none"></div>
              <div className="absolute w-[70%] h-[70%] rounded-full bg-gradient-to-tr from-purple-600/20 to-blue-600/20 blur-2xl pointer-events-none"></div>

              {/* Decorative Dot Patterns behind picture */}
              <div className="absolute left-[-20px] top-[10%] w-24 h-24 text-zinc-800/35 opacity-40 z-0 hidden sm:block pointer-events-none">
                <svg fill="currentColor" viewBox="0 0 100 100" className="w-full h-full">
                  <defs>
                    <pattern id="dot-pattern-avatar" width="16" height="16" patternUnits="userSpaceOnUse">
                      <circle cx="2" cy="2" r="1.5" />
                    </pattern>
                  </defs>
                  <rect width="100" height="100" fill="url(#dot-pattern-avatar)" />
                </svg>
              </div>
              
              <div className="absolute right-[-20px] bottom-[15%] w-24 h-24 text-zinc-800/35 opacity-40 z-0 hidden sm:block pointer-events-none">
                <svg fill="currentColor" viewBox="0 0 100 100" className="w-full h-full">
                  <rect width="100" height="100" fill="url(#dot-pattern-avatar)" />
                </svg>
              </div>

              {/* Image Frame with Glow */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, type: "spring", stiffness: 80 }}
                className="relative w-[210px] h-[210px] sm:w-[280px] sm:h-[280px] rounded-full overflow-hidden border-[5px] border-zinc-950/80 shadow-[0_0_50px_rgba(99,102,241,0.25)] z-10"
              >
                <img
                  src={meenaImg}
                  alt="Meena S"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700 ease-out"
                />
              </motion.div>

              {/* FLOATING BADGES */}
              
              {/* Top Left: Frontend Developer */}
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.6, type: "spring" }}
                className="absolute left-[-25px] sm:left-[-45px] top-[15%] z-20 flex items-center gap-3 px-3 py-2 bg-zinc-950/80 border border-blue-500/30 rounded-xl shadow-lg backdrop-blur-md hover:border-blue-400 hover:scale-105 transition-all duration-300"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/20 text-blue-400 shrink-0">
                  <FaCode className="text-base" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider leading-none">Frontend</span>
                  <span className="text-xs sm:text-sm text-white font-bold mt-0.5">Developer</span>
                </div>
              </motion.div>

              {/* Bottom Left: React.js Expert */}
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.8, type: "spring" }}
                className="absolute left-[-25px] sm:left-[-45px] bottom-[15%] z-20 flex items-center gap-3 px-3 py-2 bg-zinc-950/80 border border-cyan-500/30 rounded-xl shadow-lg backdrop-blur-md hover:border-cyan-400 hover:scale-105 transition-all duration-300"
              >
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 text-cyan-400 shrink-0">
                  <FaReact className="text-base animate-[spin_12s_linear_infinite]" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider leading-none">React.js</span>
                  <span className="text-xs sm:text-sm text-white font-bold mt-0.5">Expert</span>
                </div>
              </motion.div>

              {/* Top Right: MongoDB Explorer */}
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.7, type: "spring" }}
                className="absolute right-[-25px] sm:right-[-45px] top-[20%] z-20 flex items-center gap-3 px-3 py-2 bg-zinc-950/80 border border-emerald-500/30 rounded-xl shadow-lg backdrop-blur-md hover:border-emerald-400 hover:scale-105 transition-all duration-300"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 text-emerald-400 shrink-0">
                  <SiMongodb className="text-base" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider leading-none">MongoDB</span>
                  <span className="text-xs sm:text-sm text-white font-bold mt-0.5">Explorer</span>
                </div>
              </motion.div>

              {/* Bottom Right: Node.js Developer */}
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.9, type: "spring" }}
                className="absolute right-[-25px] sm:right-[-45px] bottom-[20%] z-20 flex items-center gap-3 px-3 py-2 bg-zinc-950/80 border border-green-500/30 rounded-xl shadow-lg backdrop-blur-md hover:border-green-400 hover:scale-105 transition-all duration-300"
              >
                <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center border border-green-500/20 text-green-400 shrink-0">
                  <FaNodeJs className="text-base" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider leading-none">Node.js</span>
                  <span className="text-xs sm:text-sm text-white font-bold mt-0.5">Developer</span>
                </div>
              </motion.div>
            </div>
          </div>

        </div>

        {/* Bottom Banner (Stats Section) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="w-full max-w-6xl mx-auto bg-zinc-950/50 backdrop-blur-md border border-zinc-800/80 rounded-2xl p-6 sm:p-8 mt-16 sm:mt-24 shadow-[0_0_30px_rgba(0,0,0,0.5)] z-10"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 divide-y sm:divide-y-0 lg:divide-x divide-zinc-800/50">
            {/* Stat 1: Experience */}
            <div className="flex items-center gap-4 pl-0 lg:pl-6 first:pl-0 pt-4 sm:pt-0 first:pt-0">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-purple-500/10 border border-purple-500/20 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.15)] shrink-0">
                <FaBriefcase className="text-lg" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">2</span>
                <span className="text-xs sm:text-sm text-gray-400 font-medium">Years Experience</span>
              </div>
            </div>

            {/* Stat 2: Projects */}
            <div className="flex items-center gap-4 pl-0 lg:pl-6 pt-4 sm:pt-0">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-500/10 border border-blue-500/20 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.15)] shrink-0">
                <FaCode className="text-lg" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">10+</span>
                <span className="text-xs sm:text-sm text-gray-400 font-medium">Projects Completed</span>
              </div>
            </div>

            {/* Stat 3: Satisfaction */}
            <div className="flex items-center gap-4 pl-0 lg:pl-6 pt-4 sm:pt-0">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-pink-500/10 border border-pink-500/20 text-pink-400 shadow-[0_0_15px_rgba(236,72,153,0.15)] shrink-0">
                <FaUsers className="text-lg" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">100%</span>
                <span className="text-xs sm:text-sm text-gray-400 font-medium">Client Satisfaction</span>
              </div>
            </div>

            {/* Stat 4: Learning */}
            <div className="flex items-center gap-4 pl-0 lg:pl-6 pt-4 sm:pt-0">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.15)] shrink-0">
                <FaRocket className="text-lg" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">Continuous</span>
                <span className="text-xs sm:text-sm text-gray-400 font-medium">Learning</span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
