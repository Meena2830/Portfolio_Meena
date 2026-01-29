import React from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
  const experiences = [
    {
      company: "Least Action Company",
      position: "Associate Software Engineer",
      period: "September 2025 – Present",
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
      period: "August 2024 – August 2025",
      description: [
        "Optimized and maintained Task, Course, and Dashboard pages using React.js, TypeScript, and Redux, migrating class components to functional ones.",
        "Developed responsive and scalable UIs using HTML5, Tailwind CSS, SASS, and CSS3, enhancing cross-platform performance.",
        "Integrated RESTful APIs, contributed to reusable component libraries, and collaborated with cross-functional teams in Agile Scrum using GitLab."
      ]
    },
    {
      company: "Factentry Data Solutions Pvt Ltd",
      position: "Trainee Research Analyst",
      period: "July 2023 – October 2023",
      description: [
        "Researched and verified financial and regulatory documents such as prospectuses and Final Terms from issuer websites, stock exchanges, and trusted third-party sources to ensure data quality and compliance.",
        "Maintained and validated reference data for fixed-income securities, improving data accuracy, consistency, and accessibility across systems.",
        "Managed investor relations operations including signups, subscriptions, and email communications, ensuring timely delivery of newsletters and corporate updates."
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Experience
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto"></div>
        </motion.div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-0">
          {/* Timeline line */}
          <div className="absolute left-8 sm:left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 to-purple-400 transform md:-translate-x-0.5"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative mb-12 md:mb-16"
            >
              {/* Timeline dot */}
              <motion.div
                className="absolute left-6 md:left-1/2 w-4 h-4 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full transform md:-translate-x-2 border-4 border-gray-900 shadow-lg z-10"
                whileHover={{ scale: 1.1 }}
              />

              {/* Card */}
              <motion.div
                className={`ml-16 md:ml-0 bg-gray-800 rounded-xl shadow-lg p-6 md:p-8 hover:shadow-xl transition-shadow duration-300 ${
                  index % 2 === 0
                    ? 'md:mr-auto md:ml-0 md:max-w-lg'
                    : 'md:ml-auto md:mr-0 md:max-w-lg'
                }`}
                whileHover={{ y: -3, boxShadow: "0 15px 35px -8px rgba(0, 0, 0, 0.4)" }}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <h3 className="text-xl md:text-2xl font-bold text-white">{exp.position}</h3>
                  <span className="text-sm text-blue-400 font-semibold bg-blue-900 px-3 py-1 rounded-full mt-2 md:mt-0">
                    {exp.period}
                  </span>
                </div>
                <h4 className="text-lg font-semibold text-purple-300 mb-4">{exp.company}</h4>
                <ul className="space-y-2">
                  {exp.description.map((item, itemIndex) => (
                    <motion.li
                      key={itemIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: itemIndex * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start space-x-2"
                    >
                      <span className="text-blue-300 mt-1 text-sm">•</span>
                      <span className="text-gray-100 leading-relaxed">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
