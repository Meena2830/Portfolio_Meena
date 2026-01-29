import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      skills: ["HTML", "CSS", "Bootstrap", "JavaScript", "Python", "MongoDB"],
      color: "from-orange-400 to-red-500"
    },
    {
      title: "Frameworks & Libraries",
      skills: ["React", "Redux", "Node.js", "Express.js", "Material-UI", "Sass", "Tailwind"],
      color: "from-blue-400 to-purple-500"
    },
    {
      title: "Developer Tools",
      skills: ["Git", "Visual Studio Code"],
      color: "from-green-400 to-blue-500"
    }
  ];

  const SkillBar = ({ skill, index }) => {
    return (
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        viewport={{ once: true }}
        className="mb-4"
      >
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-100 font-medium">{skill}</span>
          <span className="text-sm text-gray-200">90%</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <motion.div
            className="bg-gradient-to-r from-blue-400 to-purple-400 h-2 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: "90%" }}
            transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
            viewport={{ once: true }}
          />
        </div>
      </motion.div>
    );
  };

  return (
    <section id="skills" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Technical Skills
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Skills Categories */}
          <div className="space-y-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
                viewport={{ once: true }}
                className="bg-gray-800 rounded-xl p-6 shadow-lg"
                whileHover={{ y: -3, boxShadow: "0 15px 35px -8px rgba(0, 0, 0, 0.4)" }}
              >
                <h3 className={`text-xl font-bold bg-gradient-to-r ${category.color} bg-clip-text text-transparent mb-4`}>
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skillIndex}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: skillIndex * 0.1 }}
                      viewport={{ once: true }}
                      className={`px-4 py-2 bg-gradient-to-r ${category.color} text-white rounded-full text-sm font-medium hover:shadow-lg transition-all duration-300 cursor-pointer`}
                      whileHover={{ scale: 1.05, y: -2 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Skills Visualization */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gray-800 rounded-xl p-6 shadow-lg"
              whileHover={{ y: -3, boxShadow: "0 15px 35px -8px rgba(0, 0, 0, 0.4)" }}
            >
              <h3 className="text-xl font-bold text-white mb-6">Proficiency Levels</h3>
              <div className="space-y-4">
                {["React.js", "JavaScript", "Node.js", "MongoDB", "HTML/CSS", "Redux"].map((skill, index) => (
                  <SkillBar key={skill} skill={skill} index={index} />
                ))}
              </div>
            </motion.div>

            {/* Core Competencies */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-gray-800 rounded-xl p-6 shadow-lg text-center"
              whileHover={{ y: -3, boxShadow: "0 15px 35px -8px rgba(0, 0, 0, 0.4)" }}
            >
              <h3 className="text-xl font-bold text-white mb-4">Core Competencies</h3>
              <div className="w-48 h-48 mx-auto mb-4 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
                <div className="w-32 h-32 bg-gray-700 rounded-full flex items-center justify-center shadow-inner">
                  <span className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    MERN
                  </span>
                </div>
              </div>
              <p className="text-gray-100 text-sm">Full-Stack MERN Development</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
