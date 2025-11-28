import React from "react";
import { motion } from "framer-motion";
import { FaDownload, FaCode, FaLaptopCode, FaUsers } from "react-icons/fa";

const About = () => {
  const skills = [
    "HTML5", "CSS3", "JavaScript", "Core Java", "React.js", 
    "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Material UI",
    "Git", "REST APIs", "Socket.IO", "JWT"
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-60 h-60 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
        <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4">
            <span className="text-white">About </span>
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                Full Stack Developer
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-4">
                I'm a passionate Full Stack Developer skilled in building modern, scalable web applications. 
                My expertise spans <span className="font-semibold text-purple-300">HTML, CSS, JavaScript</span>, 
                <span className="font-semibold text-purple-300"> Core Java</span>, and the complete 
                <span className="font-semibold text-purple-300"> MERN stack</span>.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                I enjoy crafting clean, responsive UIs and exploring new technologies to deliver 
                high-quality solutions that solve real-world problems.
              </p>
            </div>

            {/* Resume Button */}
            <motion.a
              href="/Resume.pdf"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300"
            >
              <FaDownload />
              Download Resume
            </motion.a>

            {/* Achievements */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="text-center p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl">
                <div className="text-2xl font-bold text-purple-400">9+</div>
                <div className="text-sm text-gray-400">Open Source PRs</div>
              </div>
              <div className="text-center p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl">
                <div className="text-2xl font-bold text-pink-400">5+</div>
                <div className="text-sm text-gray-400">Projects</div>
              </div>
              
            </div>
          </motion.div>

          {/* Skills Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h3 className="text-2xl font-bold text-white mb-6">Technologies I Work With</h3>
            
            {/* Skills Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 text-center hover:border-purple-400/50 transition-all duration-300"
                >
                  <div className="text-gray-300 font-medium text-sm">{skill}</div>
                </motion.div>
              ))}
            </div>

            {/* Additional Info */}
            <div className="mt-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
              <h4 className="text-lg font-semibold text-white mb-3">What I Do</h4>
              <ul className="text-gray-300 space-y-2">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  Build responsive web applications
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                  Create RESTful APIs and backend systems
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  Contribute to open source projects
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  Participate in hackathons and coding challenges
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;