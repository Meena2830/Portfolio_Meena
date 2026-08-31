import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaCode, FaLayerGroup, FaTools, FaChartLine, FaBullseye,
  FaHtml5, FaCss3Alt, FaBootstrap, FaJs, FaPython, FaReact, FaNodeJs, FaSass, FaGitAlt
} from 'react-icons/fa';
import { SiMongodb, SiRedux, SiExpress, SiMui, SiTailwindcss } from 'react-icons/si';
import { DiVisualstudio } from 'react-icons/di';

const Skills = () => {
  const languages = [
    { name: 'HTML', icon: <FaHtml5 className="text-[#E34F26]" />, borderColor: 'border-[#E34F26]/30' },
    { name: 'CSS', icon: <FaCss3Alt className="text-[#1572B6]" />, borderColor: 'border-[#1572B6]/30' },
    { name: 'Bootstrap', icon: <FaBootstrap className="text-[#7952B3]" />, borderColor: 'border-[#7952B3]/30' },
    { name: 'JavaScript', icon: <FaJs className="text-[#F7DF1E]" />, borderColor: 'border-[#F7DF1E]/30' },
    { name: 'Python', icon: <FaPython className="text-[#3776AB]" />, borderColor: 'border-[#3776AB]/30' },
    { name: 'MongoDB', icon: <SiMongodb className="text-[#47A248]" />, borderColor: 'border-[#47A248]/30' }
  ];

  const frameworks = [
    { name: 'React', icon: <FaReact className="text-[#61DAFB]" />, borderColor: 'border-[#61DAFB]/30' },
    { name: 'Redux', icon: <SiRedux className="text-[#764ABC]" />, borderColor: 'border-[#764ABC]/30' },
    { name: 'Node.js', icon: <FaNodeJs className="text-[#339933]" />, borderColor: 'border-[#339933]/30' },
    { name: 'Express.js', icon: <SiExpress className="text-white" />, borderColor: 'border-zinc-700/60' },
    { name: 'Material-UI', icon: <SiMui className="text-[#0081CB]" />, borderColor: 'border-[#0081CB]/30' },
    { name: 'Sass', icon: <FaSass className="text-[#CC6699]" />, borderColor: 'border-[#CC6699]/30' },
    { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-[#06B6D4]" />, borderColor: 'border-[#06B6D4]/30' }
  ];

  const tools = [
    { name: 'Git', icon: <FaGitAlt className="text-[#F05032]" />, borderColor: 'border-[#F05032]/30' },
    { name: 'Visual Studio Code', icon: <DiVisualstudio className="text-[#007ACC]" />, borderColor: 'border-[#007ACC]/30' }
  ];

  const proficiencies = [
    { name: 'React.js', level: 90 },
    { name: 'JavaScript', level: 90 },
    { name: 'Node.js', level: 90 },
    { name: 'MongoDB', level: 90 },
    { name: 'HTML/CSS', level: 90 },
    { name: 'Redux', level: 90 }
  ];

  return (
    <section id="skills" className="py-24 bg-black text-white relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Technical Skills
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mx-auto mt-4 rounded-full"></div>
        </motion.div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          
          {/* LEFT COLUMN: Categories */}
          <div className="space-y-8">
            
            {/* Category 1: Languages */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-zinc-950/40 border border-zinc-800/80 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-xl hover:border-zinc-700/60 transition-all duration-300"
            >
              <div className="flex items-center gap-3.5 mb-6 text-left">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(168,85,247,0.15)]">
                  <FaCode className="text-lg" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">Languages</h3>
              </div>
              
              <div className="flex flex-wrap gap-3.5">
                {languages.map((skill, index) => (
                  <div
                    key={index}
                    className={`inline-flex items-center gap-2.5 px-4 py-2.5 bg-zinc-900/40 border ${skill.borderColor} rounded-xl hover:bg-zinc-900/70 hover:scale-[1.03] transition-all duration-200 cursor-default`}
                  >
                    <span className="text-xl shrink-0">{skill.icon}</span>
                    <span className="text-sm sm:text-base font-semibold text-gray-200">{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Category 2: Frameworks & Libraries */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-zinc-950/40 border border-zinc-800/80 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-xl hover:border-zinc-700/60 transition-all duration-300"
            >
              <div className="flex items-center gap-3.5 mb-6 text-left">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(59,130,246,0.15)]">
                  <FaLayerGroup className="text-lg" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">Frameworks & Libraries</h3>
              </div>
              
              <div className="flex flex-wrap gap-3.5">
                {frameworks.map((skill, index) => (
                  <div
                    key={index}
                    className={`inline-flex items-center gap-2.5 px-4 py-2.5 bg-zinc-900/40 border ${skill.borderColor} rounded-xl hover:bg-zinc-900/70 hover:scale-[1.03] transition-all duration-200 cursor-default`}
                  >
                    <span className="text-xl shrink-0">{skill.icon}</span>
                    <span className="text-sm sm:text-base font-semibold text-gray-200">{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Category 3: Developer Tools */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-zinc-950/40 border border-zinc-800/80 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-xl hover:border-zinc-700/60 transition-all duration-300"
            >
              <div className="flex items-center gap-3.5 mb-6 text-left">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
                  <FaTools className="text-lg" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">Developer Tools</h3>
              </div>
              
              <div className="flex flex-wrap gap-3.5">
                {tools.map((skill, index) => (
                  <div
                    key={index}
                    className={`inline-flex items-center gap-2.5 px-4 py-2.5 bg-zinc-900/40 border ${skill.borderColor} rounded-xl hover:bg-zinc-900/70 hover:scale-[1.03] transition-all duration-200 cursor-default`}
                  >
                    <span className="text-xl shrink-0">{skill.icon}</span>
                    <span className="text-sm sm:text-base font-semibold text-gray-200">{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>

          {/* RIGHT COLUMN: Proficiency & Competencies */}
          <div className="space-y-8">
            
            {/* Proficiency Levels */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-zinc-950/40 border border-zinc-800/80 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-xl hover:border-zinc-700/60 transition-all duration-300"
            >
              <div className="flex items-center gap-3.5 mb-8 text-left">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(59,130,246,0.15)]">
                  <FaChartLine className="text-lg" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">Proficiency Levels</h3>
              </div>

              <div className="space-y-5.5">
                {proficiencies.map((skill, index) => (
                  <div key={index} className="grid grid-cols-[100px_1fr_40px] sm:grid-cols-[120px_1fr_40px] items-center gap-4 text-left">
                    <span className="text-sm sm:text-base font-bold text-gray-300">{skill.name}</span>
                    <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden relative">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: index * 0.05 }}
                        className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full"
                      ></motion.div>
                    </div>
                    <span className="text-sm font-bold text-gray-400 text-right">{skill.level}%</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Core Competencies */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-zinc-950/40 border border-zinc-800/80 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-xl hover:border-zinc-700/60 transition-all duration-300"
            >
              <div className="flex items-center gap-3.5 mb-6 text-left">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(168,85,247,0.15)]">
                  <FaBullseye className="text-lg" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">Core Competencies</h3>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8 mt-6">
                
                {/* SVG Progress Circle */}
                <div className="relative w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center shrink-0">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      className="text-zinc-900"
                      strokeWidth="8"
                      stroke="currentColor"
                      fill="transparent"
                    />
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="40"
                      strokeWidth="8"
                      strokeDasharray={2 * Math.PI * 40}
                      initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
                      whileInView={{ strokeDashoffset: 2 * Math.PI * 40 * 0.15 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      strokeLinecap="round"
                      stroke="url(#mern-gradient)"
                      fill="transparent"
                    />
                    <defs>
                      <linearGradient id="mern-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="50%" stopColor="#6366f1" />
                        <stop offset="100%" stopColor="#a855f7" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute text-xl sm:text-2xl font-black text-white tracking-wider">
                    MERN
                  </div>
                </div>

                {/* Right side Text */}
                <div className="flex flex-col text-left">
                  <h4 className="text-base sm:text-lg font-extrabold text-white mb-2">
                    Full-Stack MERN Development
                  </h4>
                  <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                    Building scalable, performant, and user-friendly web applications using the MERN stack.
                  </p>
                </div>

              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Skills;
