import React from 'react';
import { motion } from 'framer-motion';
import project1Image from '../assets/project1.png';
import project2Image from '../assets/project2.png';
import project3Image from '../assets/project3.png';

const Projects = () => {
  const projects = [
    {
      title: "TMachine.ai",
      technologies: "React.js, Python, Java, Spring Boot, PostgreSQL, Docker",
      description: [
        "Developed face registration/login using MediaPipe, TensorFlow.js, and WebGL for real-time facial landmark detection and vector matching.",
        "Built responsive UI with React, TypeScript, React Hook Form, and managed state using Redux.",
        "Integrated secure email verification and authentication to enhance user access control."
      ],
      image: project1Image,
      link: "#"
    },
    {
      title: "Sports OTT Platform",
      technologies: "React, Node.js, Express.js, MongoDB, Mux, WebSockets, Redis, Docker",
      description: [
        "Developed a scalable Sports OTT web platform using the MERN stack with live match streaming, highlights, schedules, scores, and role-based access for Admin and User roles, implementing JWT authentication and protected routes.",
        "Integrated Mux for secure, low-latency live video streaming and on-demand playback, with custom video controls, optimized playback IDs, and responsive UI for live match experiences.",
        "Implemented real-time match updates including scores, commentary, and match status using WebSockets, ensuring instant data synchronization across thousands of concurrent users.",
        "Used Redis for caching live match data, session management, and high-frequency read optimization to improve performance during peak live streaming traffic."
      ],
      image: project2Image,
      link: "#"
    },
    {
      title: "Gloaro Enterprise Platform",
      technologies: "React.js, Node.js, Express.js, MongoDB, Redux, JWT",
      description: [
        "Developed a large-scale enterprise business networking and membership management platform using the MERN stack with role-based dashboards for Super Admin, Admin, Regional, State, District, Area, Chapter, Vendor, Community, and Member users.",
        "Built dynamic Role-Based Access Control and Permission-Based Access Control with permission management, protected routes, and configurable modules for secure access across multiple user roles.",
        "Developed membership onboarding, approval workflow, referral management, chapter management, vendor marketplace, and business networking modules integrated with REST APIs.",
        "Implemented reusable React components, Redux state management, JWT authentication, responsive dashboards, analytics, and optimized MongoDB queries for scalable performance."
      ],
      image: project3Image,
      link: "#"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group"
            >
              <motion.div
                className="bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
                whileHover={{ y: -5, boxShadow: "0 20px 40px -12px rgba(0, 0, 0, 0.5)" }}
              >
                {/* Project Image */}
                <div className="h-48 bg-gradient-to-br from-gray-700 to-gray-600 relative overflow-hidden">
                  <motion.img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={false}
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-purple-300 font-medium mb-4">
                    {project.technologies}
                  </p>
                  <ul className="space-y-2 mb-4">
                    {project.description.map((desc, descIndex) => (
                      <li key={descIndex} className="flex items-start space-x-2">
                        <span className="text-blue-300 mt-1 text-xs">•</span>
                        <span className="text-gray-100 text-sm leading-relaxed">{desc}</span>
                      </li>
                    ))}
                  </ul>

                  {/* <motion.button
                    className="w-full py-2 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    View Project
                  </motion.button> */}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>


      </div>
    </section>
  );
};

export default Projects;
