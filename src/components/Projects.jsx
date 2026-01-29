import React from 'react';
import { motion } from 'framer-motion';
import { FaRobot, FaHospital } from 'react-icons/fa';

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
      link: "#"
    },
    {
      title: "Tvaster Genkalp",
      technologies: "React, NodeJs, ExpressJs, MongoDB",
      description: [
        "Developed a full-stack healthcare platform using the MERN stack (MongoDB, Express.js, React.js, Node.js) with role-based dashboards (Admin, Doctor, Patient), JWT authentication, protected routes, and middleware-driven multi-role workflows.",
        "Built responsive dashboards integrated with RESTful APIs, real-time data updates, CORS configuration, production-ready deployments, and Cloudinary for secure document upload, storage, and optimized URL-based media delivery."
      ],
      link: "#"
    },
    {
      title: "Sports OTT Platform",
      technologies: "React.js, Node.js, Express.js, MongoDB, AWS, Redix, Docker, Websocket",
      description: [
        "Developed a full-stack sports streaming platform with real-time video streaming, user authentication, and personalized content recommendations.",
        "Implemented responsive UI with React, managed state using Redux, and integrated with AWS services for scalable video storage and delivery.",
        "Built RESTful APIs with Node.js and Express.js, and used MongoDB for data persistence with optimized queries for performance."
      ],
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
                {/* Project Image Placeholder */}
                <div className="h-48 bg-gradient-to-br from-gray-700 to-gray-600 relative overflow-hidden">
                  {index === 0 ? (
                    <motion.div
                      className="w-full h-full bg-gradient-to-br from-blue-900 to-blue-600 flex items-center justify-center"
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="text-center text-white">
                        <div className="text-4xl mb-2">🤖</div>
                        <div className="text-sm font-medium">AI & ML</div>
                      </div>
                    </motion.div>
                  ) : index === 1 ? (
                    <motion.div
                      className="w-full h-full bg-gradient-to-br from-green-900 to-green-600 flex items-center justify-center"
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="text-center text-white">
                        <div className="text-4xl mb-2">🏥</div>
                        <div className="text-sm font-medium">Healthcare</div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      className="w-full h-full bg-gradient-to-br from-purple-900 to-purple-600 flex items-center justify-center"
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="text-center text-white">
                        <div className="text-4xl mb-2">📺</div>
                        <div className="text-sm font-medium">Streaming</div>
                      </div>
                    </motion.div>
                  )}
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
