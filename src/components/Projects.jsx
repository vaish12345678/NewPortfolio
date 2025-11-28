
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    name: "CollabSync",
    tech: "React, Node.js, MongoDB, Socket.IO, JWT",
    description: "Real-time collaboration tool with Google Docs-like functionality for multiple users.",
    images: ["Home2.png", "/CollabSync3.gif", "/Invite.png","/Workspaces.png"],
    repo: "https://github.com/vaish12345678/CollabSync",
  },
  {
    name: "JobPortal",
    tech: "React, Node.js, Express, MongoDB, Tailwind, Cloudinary",
    description: "Full-stack job recruitment platform with dual-role authentication and real-time features.",
    images: ["/Home.png", "/CreateCompany.png", "/JobListing.png" , "/viewProfile.png"],
    repo: "https://github.com/vaish12345678/JobPortal",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -right-20 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
        <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4">
            <span className="text-white">My </span>
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
          <p className="text-gray-300 text-lg mt-4 max-w-2xl mx-auto">
            Here are some of the projects I've built using modern technologies and best practices.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              whileHover={{ y: -5 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-purple-400/30 transition-all duration-300"
            >
              {/* Project Header */}
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">{project.name}</h3>
                <p className="text-gray-300 mb-3 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.split(", ").map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-white/10 text-gray-300 rounded-full text-sm border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Image Slider */}
{/* Image Slider */}
<div className="mb-6">
  <Swiper
    modules={[Navigation]}
    navigation={{
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    }}
    spaceBetween={10}
    slidesPerView={1}
    className="relative rounded-xl overflow-hidden"
  >
    {project.images.map((img, i) => (
      <SwiperSlide key={i}>
        <div className="w-full h-64 rounded-xl border border-white/10 bg-purple-700 flex items-center justify-center overflow-hidden">
          <img
            src={img}
            alt={`${project.name} Screenshot ${i + 1}`}
            className="w-full h-full object-cover rounded-xl opacity-95"
          />
        </div>
      </SwiperSlide>
    ))}

    {/* Custom Navigation Buttons */}
    {/* Custom Navigation Buttons */}
<div className="swiper-button-next !bg-purple-600 !text-white !w-10 !h-10 !rounded-full !flex !items-center !justify-center !shadow-lg !shadow-purple-500/40 after:!text-white after:!text-xl"></div>
<div className="swiper-button-prev !bg-purple-600 !text-white !w-10 !h-10 !rounded-full !flex !items-center !justify-center !shadow-lg !shadow-purple-500/40 after:!text-white after:!text-xl"></div>

  </Swiper>
</div>


              {/* Project Links */}
              <div className="flex gap-4">
                <motion.a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/10 text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300 flex-1 justify-center"
                >
                  <FaGithub />
                  View Code
                </motion.a>
                
                {/* Demo Button - Only show if live demo exists */}
                {project.live && (
                  <motion.a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 flex-1 justify-center"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </motion.a>
                )}
              </div>

              {/* Project Features */}
              <div className="mt-6 pt-6 border-t border-white/10">
                <h4 className="text-white font-semibold mb-3">Key Features:</h4>
                <ul className="text-gray-300 space-y-2 text-sm">
                  {project.name === "CollabSync" && (
                    <>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-purple-400 rounded-full"></div>
                        Real-time document collaboration
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-pink-400 rounded-full"></div>
                        Workspace management system
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                        Secure JWT authentication
                      </li>
                    </>
                  )}
                  {project.name === "JobPortal" && (
                    <>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-purple-400 rounded-full"></div>
                        Dual-role authentication
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-pink-400 rounded-full"></div>
                        Resume upload & management
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                        Role-based dashboards
                      </li>
                    </>
                  )}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mt-12"
        >
          <p className="text-gray-300 mb-6">Want to see more of my work?</p>
          <motion.a
            href="https://github.com/vaish12345678"
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/10 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/20 transition-all duration-300"
          >
            <FaGithub className="text-xl" />
            Visit My GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;