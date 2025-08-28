import React from "react";

const About = () => {
  return (
    <section id="about" className="max-w-6xl mx-auto py-20 px-4">
      <h2 className="text-4xl font-bold text-center mb-10">About Me</h2>
      
      <p className="text-center text-lg max-w-3xl mx-auto mb-6">
        I'm a passionate Full Stack Developer skilled in building modern, scalable web applications. 
        My expertise spans <span className="font-semibold text-blue-600">HTML, CSS, JavaScript</span>, 
        <span className="font-semibold text-blue-600"> Core Java</span>, and the <span className="font-semibold text-blue-600">MERN stack</span> (MongoDB, Express, React, Node.js).  
        I enjoy crafting clean, responsive UIs and exploring new technologies to deliver high-quality solutions.
      </p>
      
      <p className="text-center text-lg max-w-3xl mx-auto mb-8">
        Some of my core skills include: 
        <span className="font-semibold text-blue-600">
          React, Node.js, Express, MongoDB, Tailwind CSS, Material UI
        </span>. 
        I love turning ideas into real projects and continuously learning to stay ahead in web development.
      </p>

      {/* Skills badges */}
      <div className="flex flex-wrap justify-center gap-4">
        {["HTML", "CSS", "JavaScript", "Core Java", "React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Material UI"].map((skill, idx) => (
          <span
            key={idx}
            className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-medium text-sm shadow-sm"
          >
            {skill}
          </span>
        ))}
      </div>
      <div className="text-center mt-6">
  <a
    href="/Resume.pdf"
    target="_blank"
    rel="noreferrer"
    className="bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-900 transition"
  >
    Download Resume
  </a>
</div>

    </section>
  );
};

export default About;
