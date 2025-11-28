
import React from "react";
import { motion } from "framer-motion";
import { FaTrophy, FaCertificate, FaUserTie, FaCode, FaJava } from "react-icons/fa";

const achievements = [
  { 
    title: "GSSoC 2025 Contributor", 
    description: "Selected contributor with 9+ merged PRs in competitive open source program",
    icon: FaTrophy,
    color: "from-purple-500 to-pink-500"
  },
  { 
    title: "Infosys Springboard Intern", 
    description: "Full-stack development internship focusing on industry-relevant skills",
    icon: FaUserTie,
    color: "from-blue-500 to-cyan-500"
  },
  
  { 
    title: "Full-Stack Web Development", 
    description: "Comprehensive MERN stack certification from Apna College",
    icon: FaCode,
    color: "from-green-500 to-emerald-500"
  },
  { 
    title: "Data Structures & Algorithms", 
    description: "Java-based DSA certification covering advanced algorithms",
    icon: FaCode,
    color: "from-red-500 to-pink-500"
  },
  { 
    title: "Java Programming", 
    description: "Core Java certification from Infosys Springboard",
    icon: FaJava,
    color: "from-orange-500 to-red-500"
  },
];

const Achievements = () => (
  <section id="achievements" className="py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
    {/* Background Elements */}
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute top-1/3 -left-20 w-60 h-60 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
      <div className="absolute bottom-1/3 -right-20 w-60 h-60 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
    </div>

    <div className="max-w-7xl mx-auto px-6 relative z-10">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl font-bold mb-4">
          <span className="text-white">Achievements </span>
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            & Certifications
          </span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
        <p className="text-gray-300 text-lg mt-4 max-w-2xl mx-auto">
          Recognitions and certifications that showcase my dedication to continuous learning and excellence.
        </p>
      </motion.div>

      {/* Achievements Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-purple-400/30 transition-all duration-300 group"
          >
            {/* Icon */}
            <div className={`w-14 h-14 bg-gradient-to-r ${item.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
              <item.icon className="text-white text-xl" />
            </div>

            {/* Content */}
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all duration-300">
              {item.title}
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              {item.description}
            </p>

            {/* Gradient Border Effect on Hover */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm"></div>
            <div className="absolute inset-[1px] rounded-2xl bg-slate-900 -z-10"></div>
          </motion.div>
        ))}
      </div>

      {/* Additional Info */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center mt-12 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 max-w-4xl mx-auto"
      >
        <h3 className="text-2xl font-bold text-white mb-4">Continuous Learning Journey</h3>
        <p className="text-gray-300 text-lg leading-relaxed mb-4">
          I believe in constantly upgrading my skills and staying updated with the latest technologies. 
          Each certification and achievement represents my commitment to excellence in software development.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          
          <div className="flex items-center gap-2 text-gray-300">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
            Next goal: Cloud Technologies
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);


export default Achievements;