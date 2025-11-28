
import React from "react";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowDown } from "react-icons/fa";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(#ffffff 1px, transparent 1px),
                            linear-gradient(90deg, #ffffff 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 text-center lg:text-left"
          >
            {/* Welcome Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6"
            >
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-white/80">Available for opportunities</span>
            </motion.div>

            <h1 className="text-5xl lg:text-7xl font-bold mb-6">
              <span className="text-white">Hi, I'm </span>
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Vaishnavi
              </span>
            </h1>

            <div className="text-xl lg:text-2xl text-gray-300 mb-6">
              <span>Full Stack Developer </span>
              <span className="text-white/60">| </span>
              <TypeAnimation
                sequence={[
                  "MERN Stack",
                  2000,
                  "React.js",
                  2000,
                  "Node.js",
                  2000,
                  "MongoDB",
                  2000,
                  "JavaScript",
                  2000,
                  "Core Java",
                  2000,
                ]}
                wrapper="span"
                cursor={true}
                repeat={Infinity}
                className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent font-semibold"
              />
            </div>

            <p className="text-lg text-gray-300 mb-8 max-w-2xl leading-relaxed">
              Passionate about building scalable web applications with modern technologies. 
              I create efficient, user-centric solutions that solve real-world problems.
            </p>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 mb-8 justify-center lg:justify-start"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 flex items-center justify-center gap-2"
              >
                View My Work
                <FaArrowDown className="group-hover:translate-y-1 transition-transform duration-300" />
              </motion.a>
             <a
    href="/Resume.pdf"
    target="_blank"
    rel="noreferrer"
    className="group bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 flex items-center justify-center gap-2"
  >
    Download Resume
  </a>
             
            </motion.div>

            {/* Social Links */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex gap-6 justify-center lg:justify-start"
            >
              {[
                { icon: FaGithub, href: "https://github.com/vaish12345678", color: "hover:text-purple-400" },
                { icon: FaLinkedin, href: "https://www.linkedin.com/in/vaishnavi-ambhore-157131335/", color: "hover:text-blue-400" },
                { icon: FaEnvelope, href: "mailto:vaishnaviambhore849@gmail.com", color: "hover:text-pink-400" },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`text-2xl text-gray-400 ${social.color} transition-all duration-300 backdrop-blur-sm bg-white/5 p-3 rounded-xl border border-white/10`}
                >
                  <social.icon />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Visual Element/Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="lg:w-1/2 flex justify-center"
          >
            <div className="relative">
              {/* Main Circle */}
              <div className="w-80 h-80 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full border border-white/10 backdrop-blur-sm flex items-center justify-center">
                {/* Inner Pattern */}
                <div className="w-64 h-64 bg-gradient-to-tr from-blue-500/10 to-cyan-500/10 rounded-full border border-white/5 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">👩‍💻</div>
                    <div className="text-white font-semibold text-lg">Full Stack</div>
                    <div className="text-gray-400 text-sm">Developer</div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-4 -right-4 bg-purple-500/80 backdrop-blur-sm text-white p-3 rounded-xl border border-white/20"
              >
                <div className="text-sm font-semibold">Open Source</div>
                <div className="text-xs">Contributor</div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-4 -left-4 bg-pink-500/80 backdrop-blur-sm text-white p-3 rounded-xl border border-white/20"
              >
                
                <div className="text-xs">Hackathon</div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-white/60 flex flex-col items-center gap-2"
          >
            <span className="text-sm">Scroll Down</span>
            <FaArrowDown />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;