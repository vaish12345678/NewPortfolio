
import React from "react";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center bg-gradient-to-b from-blue-100 to-white">
      <h1 className="text-5xl font-bold mb-4">Hi, I'm Vaishnavi Ambhore</h1>
      <p className="text-xl mb-6">
         Full Stack Developer | Core Java |  HTML, CSS, JavaScript & MERN Stack Building scalable web apps
      </p>
      <TypeAnimation
        sequence={[ "HTML", 1000,
          "CSS", 1000,"React.js" ,1000,  "JavaScript", 1000,"Core Java", 1000, "Node.js", 1000, "MongoDB", 1000, "MERN Stack", 1000]}
        wrapper="span"
        cursor={true}
        repeat={Infinity}
        className="text-blue-600 font-semibold text-lg"
      />
      <div className="mt-6 flex gap-4">
        <a href="#projects" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
          View My Work
        </a>
        <a href="#contact" className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition">
          Contact Me
        </a>
         <a
    href="/Resume.pdf"
    target="_blank"
    rel="noreferrer"
    className="bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-900 transition"
  >
    Download Resume
  </a>
      </div>
      <div className="mt-6 flex gap-4 text-2xl text-gray-600">
        <a href="https://github.com/vaish12345678" target="_blank" rel="noreferrer"><FaGithub /></a>
        <a href="https://www.linkedin.com/in/vaishnavi-ambhore-157131335/" target="_blank" rel="noreferrer"><FaLinkedin /></a>
        <a href="mailto:vaishnaviambhore849@gmail.com"><FaEnvelope /></a>
      </div>
    </section>
  );
};

export default Hero;
