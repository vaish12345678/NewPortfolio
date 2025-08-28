// import React from "react";

// const Contact = () => {
//   return (
//     <section id="contact" className="max-w-6xl mx-auto py-20 px-4">
//       <h2 className="text-4xl font-bold text-center mb-10">Contact Me</h2>
//       <p className="text-center mb-6">
//         Feel free to reach out via email or connect on LinkedIn/GitHub
//       </p>
//       <div className="flex justify-center gap-6">
//         <a href="mailto:vaishnaviambhore849@gmail.com" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">Email Me</a>
//         <a href="https://www.linkedin.com/in/vaishnavi-ambhore-157131335/" target="_blank" className="bg-blue-800 text-white px-6 py-3 rounded-lg hover:bg-blue-900">LinkedIn</a>
//         <a href="https://github.com/vaish12345678" target="_blank" className="bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-black">GitHub</a>
//       </div>
//     </section>
//   );
// };

// export default Contact;

import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

const Contact = () => (
  <section id="contact" className="py-20 px-4 max-w-6xl mx-auto text-center">
    <h2 className="text-4xl font-bold mb-10">Contact Me</h2>
    <p className="mb-6">Feel free to reach out via email or connect on LinkedIn/GitHub</p>
    <motion.div
      className="flex flex-wrap justify-center gap-6"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <a href="mailto:vaishnaviambhore849@gmail.com" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
        Email Me
      </a>
      <a href="https://www.linkedin.com/in/vaishnavi-ambhore-157131335/" target="_blank" className="bg-blue-800 text-white px-6 py-3 rounded-lg hover:bg-blue-900 transition">
        LinkedIn
      </a>
      <a href="https://github.com/vaish12345678" target="_blank" className="bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-black transition">
        GitHub
      </a>
    </motion.div>
  </section>
);

export default Contact;
