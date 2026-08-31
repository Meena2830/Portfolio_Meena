import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MdEmail, MdMenu, MdClose } from 'react-icons/md';
import { FaLinkedin, FaGithub, FaDownload } from 'react-icons/fa';
import resumePdf from '../assets/Meena_Sethuraman_Resume.pdf';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navItems = ['About', 'Experience', 'Projects', 'Skills', 'Education', 'Contact'];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false); // Close mobile menu after navigation
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <motion.div
            className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            whileHover={{ scale: 1.05 }}
          >
            MS
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-6 xl:space-x-8">
            {navItems.map((item) => (
              <motion.button
                key={item}
                onClick={() => scrollToSection(item)}
                className="text-gray-300 hover:text-blue-400 transition-colors duration-300 font-medium text-sm xl:text-base"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {item}
              </motion.button>
            ))}
          </nav>

          {/* Mobile Menu Button & Desk CTA */}
          <div className="flex items-center space-x-3 lg:space-x-5">
            {/* Social Links - Hidden on very small screens */}
            <div className="hidden sm:flex items-center space-x-3 lg:space-x-4">
              <motion.a
                href="mailto:meenasethuraman30@gmail.com"
                className="text-gray-400 hover:text-blue-400 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <MdEmail size={18} className="lg:w-5 lg:h-5" />
              </motion.a>
              <motion.a
                href="https://linkedin.com/in/meena-s"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaLinkedin size={16} className="lg:w-4.5 lg:h-4.5" />
              </motion.a>
              <motion.a
                href="https://github.com/meenasethuraman"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaGithub size={16} className="lg:w-4.5 lg:h-4.5" />
              </motion.a>
            </div>

            {/* Desktop Download CV Button */}
            <motion.a
              href={resumePdf}
              download="Meena_Sethuraman_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl bg-zinc-950/40 text-white transition-all duration-300 relative group overflow-hidden border border-transparent cursor-pointer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="absolute inset-0 p-[1.5px] rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 -z-10 opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-full h-full bg-black rounded-[11px]"></div>
              </div>
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent group-hover:text-white transition-colors duration-300">
                Download CV
              </span>
              <FaDownload className="text-purple-400 group-hover:text-white transition-colors text-xs" />
            </motion.a>

            {/* Mobile Menu Toggle */}
            <motion.button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-gray-300 hover:text-white p-2"
              whileTap={{ scale: 0.95 }}
            >
              {isMenuOpen ? <MdClose size={24} /> : <MdMenu size={24} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{
            height: isMenuOpen ? 'auto' : 0,
            opacity: isMenuOpen ? 1 : 0
          }}
          transition={{ duration: 0.3 }}
          className="lg:hidden overflow-hidden"
        >
          <div className="py-4 border-t border-gray-700">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item, index) => (
                <motion.button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-300 font-medium text-left py-2 px-2"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 5 }}
                >
                  {item}
                </motion.button>
              ))}
            </nav>

            {/* Mobile Social Links & Mobile Download CV Button */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6 pt-4 border-t border-gray-700">
              <div className="flex items-center space-x-4 sm:hidden">
                <motion.a
                  href="mailto:meenasethuraman30@gmail.com"
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                  whileHover={{ scale: 1.1 }}
                >
                  <MdEmail size={20} />
                </motion.a>
                <motion.a
                  href="https://linkedin.com/in/meena-s"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                  whileHover={{ scale: 1.1 }}
                >
                  <FaLinkedin size={18} />
                </motion.a>
                <motion.a
                  href="https://github.com/meenasethuraman"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-blue-400 transition-colors"
                  whileHover={{ scale: 1.1 }}
                >
                  <FaGithub size={18} />
                </motion.a>
              </div>

              {/* Mobile Download CV Button inside drawer (hidden if screen is large enough for desktop button but header is collapsed) */}
              <motion.a
                href={resumePdf}
                download="Meena_Sethuraman_Resume.pdf"
                className="inline-flex sm:hidden items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl bg-zinc-950/40 border border-transparent text-white transition-all duration-300 relative group overflow-hidden w-full cursor-pointer"
                whileTap={{ scale: 0.98 }}
              >
                <div className="absolute inset-0 p-[1.5px] rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 -z-10 opacity-75">
                  <div className="w-full h-full bg-black rounded-[11px]"></div>
                </div>
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Download CV
                </span>
                <FaDownload className="text-purple-400 text-xs" />
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Header;
