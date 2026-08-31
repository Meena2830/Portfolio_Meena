import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCalendarAlt, FaBookOpen, FaPaperPlane, FaShieldAlt } from 'react-icons/fa';
import { MdLocationOn } from 'react-icons/md';
import collegeImg from '../assets/college.jpg';

// Custom-styled SVG shield logo for Kingston College to match the design
const KingstonLogo = () => (
  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#091b33] border border-blue-800/30 flex flex-col items-center justify-center p-1 shrink-0 text-white shadow-[0_0_15px_rgba(30,64,175,0.2)]">
    <span className="text-[7.5px] font-extrabold tracking-widest text-blue-300 leading-none uppercase mb-1">Kingston</span>
    <svg className="w-7 h-7 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.168.477 4 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4 1.253" />
    </svg>
  </div>
);

const Education = () => {
  return (
    <section id="education" className="py-24 bg-black text-white relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] left-[-15%] w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[20%] right-[-15%] w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-2">
            <div className="w-10 h-[2px] bg-gradient-to-r from-blue-500 to-transparent"></div>
            <span className="text-xs sm:text-sm font-bold tracking-widest text-gray-400 uppercase">
              My Journey
            </span>
            <div className="w-10 h-[2px] bg-gradient-to-l from-purple-500 to-transparent"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mt-1 mb-4 tracking-tight">
            Edu<span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">cation</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base mt-4 max-w-md mx-auto">
            Building a strong foundation for a better tomorrow
          </p>
        </motion.div>

        {/* Main Card */}
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-zinc-950/40 border border-zinc-800/80 rounded-3xl p-6 sm:p-8 lg:p-10 backdrop-blur-md shadow-2xl relative"
          >
            
            {/* Split layout: Image and content */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-8">
              
              {/* College Campus Photo Column */}
              <div className="lg:col-span-5 relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-zinc-800/60 z-10">
                <img
                  src={collegeImg}
                  alt="Kingston Engineering College"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Location Badge overlay */}
                <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/75 border border-zinc-800/50 text-xs text-gray-300 backdrop-blur-sm shadow-lg">
                  <MdLocationOn className="text-blue-400 text-sm" />
                  <span>Vellore, Tamil Nadu</span>
                </div>
              </div>

              {/* College Information Column */}
              <div className="lg:col-span-7 flex flex-col items-start text-left">
                
                {/* Degree Tag */}
                <div className="px-3.5 py-1.5 rounded-xl bg-purple-950/30 border border-purple-800/40 text-purple-300 text-xs font-semibold mb-4 shrink-0">
                  B.E. Degree
                </div>

                {/* Degree Title */}
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white leading-tight mb-6">
                  Bachelor of Engineering in Computer Science Engineering
                </h3>

                {/* Institution Block */}
                <div className="flex items-center gap-4 mb-8">
                  <KingstonLogo />
                  <div className="flex flex-col text-left">
                    <h4 className="text-base sm:text-lg font-bold text-white leading-tight">
                      Kingston Engineering College
                    </h4>
                    <span className="text-[11px] sm:text-xs text-gray-400 font-medium tracking-wide mt-1">
                      Knowledge &nbsp;|&nbsp; Character &nbsp;|&nbsp; Progress
                    </span>
                  </div>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                  
                  {/* Stat 1: Duration */}
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-900/20 border border-zinc-800/50">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-500/10 border border-blue-500/20 text-blue-400 shrink-0">
                      <FaCalendarAlt className="text-lg" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-gray-400 font-medium leading-none mb-1.5">Duration</span>
                      <span className="text-sm sm:text-base font-bold text-white">2019 – 2023</span>
                    </div>
                  </div>

                  {/* Stat 2: CGPA */}
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-900/20 border border-zinc-800/50">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-500/10 border border-blue-500/20 text-blue-400 shrink-0">
                      <FaGraduationCap className="text-lg" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-gray-400 font-medium leading-none mb-1.5">CGPA</span>
                      <span className="text-sm sm:text-base font-bold text-white">8.6 / 10</span>
                    </div>
                  </div>

                </div>

              </div>

            </div>

            {/* Bottom highlights container */}
            <div className="w-full bg-zinc-900/20 border border-zinc-850 rounded-2xl p-6 mt-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-zinc-800/40">
                
                {/* Column 1: CS */}
                <div className="flex items-center gap-4 pt-0">
                  <div className="w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
                    <FaBookOpen className="text-base" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-sm sm:text-base font-bold text-white">Computer Science</span>
                    <span className="text-xs text-gray-400 mt-0.5">Specialized in software engineering</span>
                  </div>
                </div>

                {/* Column 2: Achiever */}
                <div className="flex items-center gap-4 pt-4 md:pt-0 pl-0 md:pl-6">
                  <div className="w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
                    <FaPaperPlane className="text-base" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-sm sm:text-base font-bold text-white">High Achiever</span>
                    <span className="text-xs text-gray-400 mt-0.5">Academic excellence</span>
                  </div>
                </div>

                {/* Column 3: Years */}
                <div className="flex items-center gap-4 pt-4 md:pt-0 pl-0 md:pl-6">
                  <div className="w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(59,130,246,0.1)]">
                    <FaShieldAlt className="text-base" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-sm sm:text-base font-bold text-white">4 Years</span>
                    <span className="text-xs text-gray-400 mt-0.5">Full-time program</span>
                  </div>
                </div>

              </div>
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Education;
