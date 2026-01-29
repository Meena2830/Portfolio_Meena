import React from 'react';
import { motion } from 'framer-motion';
import { FaTachometerAlt, FaMagic, FaChartLine, FaCode, FaLightbulb, FaCogs } from 'react-icons/fa';
import { HiSparkles } from 'react-icons/hi';
import profileImage from '../assets/meena.jpg'; // Add your profile image here

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-4 sm:space-y-6 order-2 lg:order-1"
          >
            <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3 sm:mb-4">
              Professional Summary
            </h3>
            <p className="text-base sm:text-lg text-gray-100 leading-relaxed">
              Frontend Developer | MERN Stack Developer with 1+ year of professional experience building scalable,
              responsive web applications. Strong expertise in React.js, JavaScript, HTML, CSS, and growing hands-on
              experience with Node.js, Express.js, and MongoDB.
            </p>
            <p className="text-base sm:text-lg text-gray-100 leading-relaxed">
              Experienced in Redux-based state management, RESTful API integration, performance optimization,
              and collaborative Agile development. Passionate about creating user-centric solutions and staying
              current with emerging technologies.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="relative order-1 lg:order-2"
          >
            <div className="w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 mx-auto bg-gradient-to-br from-gray-700 to-gray-600 rounded-full flex items-center justify-center shadow-2xl">
              <div className="w-52 h-52 sm:w-56 sm:h-56 lg:w-64 lg:h-64 bg-gradient-to-br from-gray-600 to-gray-500 rounded-full flex items-center justify-center overflow-hidden">
                <img
                  src={profileImage}
                  alt="Meena S - Profile"
                  className="w-full h-full object-cover rounded-full"
                  onError={(e) => {
                    // Fallback to a placeholder if image fails to load
                    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjMzc0MTUxIi8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjgwIiByPSI0MCIgZmlsbD0iIzlDQTNBRiIvPgo8cGF0aCBkPSJNMzAgMTUwIGMzMCAwIDcwIDMwIDE0MCAzMHY2MGMwIDMwLTMwIDcwLTcwIDcwcy03MC0zMC03MC03MFYxNTB6IiBmaWxsPSIjOUNBM0FGIi8+Cjwvc3ZnPgo=';
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8"
        >
          <div className="text-center">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.95 }}
              className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-lg hover:shadow-blue-500/50 transition-shadow duration-300"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <FaTachometerAlt className="text-white text-xl sm:text-2xl" />
              </motion.div>
            </motion.div>
            <motion.h4
              className="text-lg sm:text-xl font-semibold text-white mb-2"
              whileHover={{ scale: 1.05 }}
            >
              Fast
            </motion.h4>
            <motion.p
              className="text-sm sm:text-base text-gray-100 leading-relaxed"
              whileHover={{ scale: 1.02 }}
            >
              Optimized performance and quick loading times
            </motion.p>
          </div>
          <div className="text-center">
            <motion.div
              whileHover={{ scale: 1.1, rotate: -15 }}
              whileTap={{ scale: 0.95 }}
              className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-lg hover:shadow-purple-500/50 transition-shadow duration-300"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <FaMagic className="text-white text-xl sm:text-2xl" />
              </motion.div>
            </motion.div>
            <motion.h4
              className="text-lg sm:text-xl font-semibold text-white mb-2"
              whileHover={{ scale: 1.05 }}
            >
              Creative
            </motion.h4>
            <motion.p
              className="text-sm sm:text-base text-gray-100 leading-relaxed"
              whileHover={{ scale: 1.02 }}
            >
              Innovative solutions with modern design
            </motion.p>
          </div>
          <div className="text-center">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 10 }}
              whileTap={{ scale: 0.95 }}
              className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-lg hover:shadow-green-500/50 transition-shadow duration-300"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <FaChartLine className="text-white text-xl sm:text-2xl" />
              </motion.div>
            </motion.div>
            <motion.h4
              className="text-lg sm:text-xl font-semibold text-white mb-2"
              whileHover={{ scale: 1.05 }}
            >
              Scalable
            </motion.h4>
            <motion.p
              className="text-sm sm:text-base text-gray-100 leading-relaxed"
              whileHover={{ scale: 1.02 }}
            >
              Built for growth and future expansion
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
