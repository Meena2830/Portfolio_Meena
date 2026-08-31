import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import profileImage from '../assets/meena.jpg';

const About = () => {
  return (
    <section id="about" className="py-24 bg-black text-white relative overflow-hidden">
      {/* Subtle Background Lighting */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[30%] left-[-10%] w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Split Layout: Text Content vs Profile Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">
          
          {/* Left Column: Heading & Paragraphs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* About Me Title */}
            <div className="flex flex-col items-start mb-6">
              <span className="text-xs sm:text-sm font-bold tracking-widest text-purple-400 uppercase">
                About Me
              </span>
              <div className="w-8 h-[2px] bg-gradient-to-r from-purple-500 to-pink-500 mt-1.5"></div>
            </div>

            {/* Main Catchy Headline */}
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-white mb-8">
              Building scalable web solutions with{' '}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                clean code
              </span>{' '}
              and{' '}
              <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                great UX.
              </span>
            </h3>

            {/* Summaries */}
            <div className="space-y-6 text-gray-400 text-sm sm:text-base leading-relaxed mb-8">
              <p>
                Frontend Developer | MERN Stack Developer with 1+ year of professional experience building scalable,
                responsive web applications. Strong expertise in React.js, JavaScript, HTML, CSS, and growing hands-on
                experience with Node.js, Express.js, and MongoDB.
              </p>
              <p>
                Experienced in Redux-based state management, RESTful API integration, performance optimization,
                and collaborative Agile development. Passionate about creating user-centric solutions and staying
                current with emerging technologies.
              </p>
            </div>

            {/* Let's Connect Button with Gradient Border */}
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-zinc-950/40 text-sm font-semibold text-white transition-all duration-300 overflow-hidden"
            >
              {/* Gradient border wrapper using absolute positioning */}
              <div className="absolute inset-0 p-[1.5px] rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 -z-10 opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-full h-full bg-black rounded-[11px]"></div>
              </div>
              
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent group-hover:text-white transition-colors duration-300">
                Let's Connect
              </span>
              <FaArrowRight className="text-purple-400 group-hover:text-white group-hover:translate-x-1 transition-all duration-300 text-xs" />
            </motion.a>
          </div>

          {/* Right Column: Profile Picture with Rings & Dot Grid */}
          <div className="lg:col-span-5 flex justify-center items-center relative py-8 lg:py-0">
            <div className="relative w-full max-w-[280px] sm:max-w-[340px] aspect-square flex items-center justify-center">
              
              {/* Dot Grid Background aligned around the Avatar */}
              <div className="absolute inset-[-15px] text-blue-500/10 z-0 pointer-events-none">
                <svg className="w-full h-full" fill="currentColor">
                  <defs>
                    <pattern id="dot-pattern-about" width="20" height="20" patternUnits="userSpaceOnUse">
                      <circle cx="2" cy="2" r="1.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#dot-pattern-about)" />
                </svg>
              </div>

              {/* Glowing outer gradient ring */}
              <div className="absolute inset-[-4px] rounded-full bg-gradient-to-tr from-blue-500 via-cyan-400 to-purple-600 blur-sm opacity-80 z-0"></div>

              {/* Image wrapper */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative w-full h-full rounded-full overflow-hidden border-4 border-black z-10"
              >
                <img
                  src={profileImage}
                  alt="Meena S - Profile"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700 ease-out"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjMzc0MTUxIi8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjgwIiByPSI0MCIgZmlsbD0i/#Mzc0MTUxIi8+Cjwvc3ZnPg==';
                  }}
                />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Three Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          
          {/* Card 1: Fast */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="flex flex-col items-start text-left p-6 sm:p-8 bg-zinc-950/40 border border-zinc-800/80 border-l-4 border-l-blue-500 rounded-2xl backdrop-blur-md shadow-xl"
          >
            <div className="flex items-baseline gap-4 mb-4">
              <span className="text-lg sm:text-xl font-bold text-blue-500">01</span>
              <div className="flex flex-col">
                <h4 className="text-lg sm:text-xl font-bold text-white">Fast</h4>
                <div className="w-8 h-[2px] bg-blue-500 mt-1"></div>
              </div>
            </div>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Optimized performance and quick loading times.
            </p>
          </motion.div>

          {/* Card 2: Creative */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="flex flex-col items-start text-left p-6 sm:p-8 bg-zinc-950/40 border border-zinc-800/80 border-l-4 border-l-purple-500 rounded-2xl backdrop-blur-md shadow-xl"
          >
            <div className="flex items-baseline gap-4 mb-4">
              <span className="text-lg sm:text-xl font-bold text-purple-500">02</span>
              <div className="flex flex-col">
                <h4 className="text-lg sm:text-xl font-bold text-white">Creative</h4>
                <div className="w-8 h-[2px] bg-purple-500 mt-1"></div>
              </div>
            </div>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Innovative solutions with modern design and great UX.
            </p>
          </motion.div>

          {/* Card 3: Scalable */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="flex flex-col items-start text-left p-6 sm:p-8 bg-zinc-950/40 border border-zinc-800/80 border-l-4 border-l-emerald-500 rounded-2xl backdrop-blur-md shadow-xl"
          >
            <div className="flex items-baseline gap-4 mb-4">
              <span className="text-lg sm:text-xl font-bold text-emerald-500">03</span>
              <div className="flex flex-col">
                <h4 className="text-lg sm:text-xl font-bold text-white">Scalable</h4>
                <div className="w-8 h-[2px] bg-emerald-500 mt-1"></div>
              </div>
            </div>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Built for growth and future expansion.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
