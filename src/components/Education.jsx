import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaBook, FaStar, FaRocket } from 'react-icons/fa';

const Education = () => {
  const education = {
    degree: "Bachelor of Engineering in Computer Science Engineering",
    institution: "Kingston Engineering College",
    location: "Vellore, Tamil Nadu",
    period: "2019 – 2023",
    grade: "CGPA: 8.6/10"
  };

  return (
    <section id="education" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Education
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* 3D Card Effect */}
            <div className="perspective-1000">
              <motion.div
                className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl shadow-2xl p-8 md:p-12"
                whileHover={{ y: -5, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)" }}
                transition={{ duration: 0.3 }}
              >


                <div className="text-center mb-8">
                  <motion.div
                    className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-gray-700 to-gray-600 rounded-full flex items-center justify-center"
                    whileHover={{ scale: 1.1 }}
                  >
                    <FaGraduationCap className="text-4xl text-blue-400" />
                  </motion.div>
                  <motion.h3
                    className="text-2xl md:text-3xl font-bold text-white mb-2"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                  >
                    {education.degree}
                  </motion.h3>
                  <motion.p
                    className="text-lg text-purple-400 font-semibold mb-1"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: true }}
                  >
                    {education.institution}
                  </motion.p>
                  <motion.p
                    className="text-gray-100 mb-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                  >
                    {education.location}
                  </motion.p>
                  <motion.div
                    className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    viewport={{ once: true }}
                  >
                    <span className="px-4 py-2 bg-blue-800 text-blue-200 rounded-full text-sm font-medium">
                      {education.period}
                    </span>
                    <span className="px-4 py-2 bg-green-800 text-green-200 rounded-full text-sm font-medium">
                      {education.grade}
                    </span>
                  </motion.div>
                </div>

                {/* Achievement highlights */}
                <motion.div
                  className="grid grid-cols-1 md:grid-cols-3 gap-6"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  viewport={{ once: true }}
                >
                  <div className="text-center">
                    <motion.div
                      className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-3"
                      whileHover={{ scale: 1.1 }}
                    >
                      <FaBook className="text-white text-xl" />
                    </motion.div>
                    <h4 className="font-semibold text-white mb-1">Computer Science</h4>
                    <p className="text-sm text-gray-100">Specialized in software engineering</p>
                  </div>
                  <div className="text-center">
                    <motion.div
                      className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-3"
                      whileHover={{ scale: 1.1 }}
                    >
                      <FaStar className="text-white text-xl" />
                    </motion.div>
                    <h4 className="font-semibold text-white mb-1">High Achiever</h4>
                    <p className="text-sm text-gray-100">8.6 CGPA recognition</p>
                  </div>
                  <div className="text-center">
                    <motion.div
                      className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-3"
                      whileHover={{ scale: 1.1 }}
                    >
                      <FaRocket className="text-white text-xl" />
                    </motion.div>
                    <h4 className="font-semibold text-white mb-1">4 Years</h4>
                    <p className="text-sm text-gray-100">Comprehensive education</p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;
