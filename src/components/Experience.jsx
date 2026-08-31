import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase } from 'react-icons/fa';

const Experience = () => {
  const experiences = [
    {
      company: "Least Action Company",
      position: "Associate Software Engineer",
      period: "Sep 2025 – Present",
      color: "purple",
      description: [
        "Working as a MERN Stack Developer, contributing to both frontend and backend development.",
        "Developing and maintaining React.js user interfaces with a focus on performance, reusability, and clean architecture.",
        "Building and integrating RESTful APIs using Node.js and Express.js.",
        "Managing application data using MongoDB and implementing secure authentication workflows.",
        "Collaborating with cross-functional teams to deliver production-ready features on-site."
      ]
    },
    {
      company: "T-Machine Software Solutions",
      position: "Associate Software Engineer",
      period: "Aug 2024 – Aug 2025",
      color: "blue",
      description: [
        "Optimized and maintained Task, Course, and Dashboard pages using React.js, TypeScript, and Redux, migrating class components to functional ones.",
        "Developed responsive and scalable UIs using HTML5, Tailwind CSS, SASS, and CSS3, enhancing cross-platform performance.",
        "Integrated RESTful APIs, contributed to reusable component libraries, and collaborated with cross-functional teams in Agile Scrum using GitLab."
      ]
    },
    {
      company: "Factentry Data Solutions Pvt Ltd",
      position: "Trainee Research Analyst",
      period: "Jul 2023 – Oct 2023",
      color: "purple",
      description: [
        "Researched and verified financial and regulatory documents such as prospectuses and Final Terms from issuer websites, stock exchanges, and trusted third-party sources to ensure data quality and compliance.",
        "Maintained and validated reference data for fixed-income securities, improving data accuracy, consistency, and accessibility across systems.",
        "Managed investor relations operations including signups, subscriptions, and email communications, ensuring timely delivery of newsletters and corporate updates."
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 bg-black text-white relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] left-[-15%] w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-[140px]"></div>
        <div className="absolute bottom-[20%] right-[-15%] w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[140px]"></div>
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
          <span className="text-xs sm:text-sm font-bold tracking-widest text-purple-400 uppercase">
            Work Experience
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mt-2 mb-4 tracking-tight">
            Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mx-auto mt-4 rounded-full"></div>
          <p className="text-gray-400 text-sm sm:text-base mt-6 max-w-md mx-auto">
            My professional journey and the impact I've created.
          </p>
        </motion.div>

        {/* Timeline Layout */}
        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-[30px] lg:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-blue-500 to-purple-900/60 transform lg:-translate-x-1/2 pointer-events-none"></div>

          <div className="space-y-12 lg:space-y-16">
            {experiences.map((exp, index) => {
              const isLeft = index % 2 === 0;
              const isPurple = exp.color === 'purple';
              
              return (
                <div 
                  key={index} 
                  className={`relative flex flex-col lg:flex-row items-start lg:items-center justify-between w-full`}
                >
                  {/* Desktop alignment block spacer */}
                  <div className={`hidden lg:block w-[45%] ${isLeft ? 'order-3' : 'order-1'}`}></div>

                  {/* Central Timeline Dot */}
                  <div className="absolute left-[21px] lg:left-1/2 lg:-translate-x-1/2 w-4.5 h-4.5 rounded-full bg-black border-4 border-zinc-900 z-20 flex items-center justify-center order-2">
                    <div 
                      className={`w-2.5 h-2.5 rounded-full border-2 bg-black transition-transform duration-300 ${
                        isPurple 
                          ? 'border-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)]' 
                          : 'border-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]'
                      }`}
                    ></div>
                  </div>

                  {/* Experience Card */}
                  <div className={`w-full lg:w-[45%] pl-16 lg:pl-0 ${isLeft ? 'order-1' : 'order-3'}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isLeft ? -40 : 40, y: 15 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                      className="bg-zinc-950/40 border border-zinc-800/80 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-xl hover:shadow-[0_0_25px_rgba(99,102,241,0.15)] hover:border-zinc-700/80 transition-all duration-300 relative group"
                    >
                      {/* Card Header */}
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                        
                        {/* Title & Icon container */}
                        <div className="flex items-center gap-4">
                          {/* Briefcase Icon Container */}
                          <div 
                            className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border ${
                              isPurple 
                                ? 'bg-purple-500/10 border-purple-500/25 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.15)]' 
                                : 'bg-blue-500/10 border-blue-500/25 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.15)]'
                            }`}
                          >
                            <FaBriefcase className="text-lg" />
                          </div>

                          <div className="flex flex-col text-left">
                            <h3 className="text-lg sm:text-xl font-bold text-white leading-tight">
                              {exp.position}
                            </h3>
                            <span 
                              className={`text-sm font-semibold mt-1 ${
                                isPurple ? 'text-purple-400' : 'text-blue-400'
                              }`}
                            >
                              {exp.company}
                            </span>
                          </div>
                        </div>

                        {/* Date Period Badge */}
                        <div 
                          className={`px-3 py-1.5 rounded-xl border text-xs font-semibold self-start sm:self-center shrink-0 ${
                            isPurple 
                              ? 'bg-purple-950/30 border-purple-800/40 text-purple-300' 
                              : 'bg-blue-950/30 border-blue-800/40 text-blue-300'
                          }`}
                        >
                          {exp.period}
                        </div>

                      </div>

                      {/* Divider */}
                      <div className="w-full h-[1px] bg-zinc-800/60 mb-5"></div>

                      {/* Bullets Description */}
                      <ul className="space-y-3.5">
                        {exp.description.map((bullet, bulletIdx) => (
                          <li key={bulletIdx} className="flex items-start gap-3 text-left">
                            <span 
                              className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${
                                isPurple ? 'bg-purple-400 shadow-[0_0_6px_rgba(168,85,247,0.6)]' : 'bg-blue-400 shadow-[0_0_6px_rgba(59,130,246,0.6)]'
                              }`}
                            ></span>
                            <span className="text-gray-400 text-sm sm:text-base leading-relaxed">
                              {bullet}
                            </span>
                          </li>
                        ))}
                      </ul>

                    </motion.div>
                  </div>

                </div>
              );
            })}
          </div>

          {/* Small closing node at the bottom of the timeline line */}
          <div className="absolute left-[27.5px] lg:left-1/2 lg:-translate-x-1/2 bottom-[-16px] w-2 h-2 rounded-full bg-zinc-800 border border-zinc-700 pointer-events-none"></div>
        </div>

      </div>
    </section>
  );
};

export default Experience;
