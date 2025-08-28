// import React from "react";

// const Achievements = () => {
//   const achievements = [
//     "Selected Contributor – GirlScript Summer of Code (GSSoC) 2025",
//     "Infosys Springboard Virtual Internship 6.0 (Batch 5) Selected for internship starting October 6, 2025. Program includes real-world software development andprofessional training",
//     "Data Structures and Algorithms Certification – Apna College",
//     "Full-Stack Web Development Certification – Apna College",
//     "Java Language Certification – Infosys Springboard",
//   ];

//   return (
//     <section id="achievements" className="max-w-6xl mx-auto py-20 px-4">
//       <h2 className="text-4xl font-bold text-center mb-10">Achievements & Certifications</h2>
//       <ul className="max-w-3xl mx-auto list-disc list-inside space-y-2 text-lg">
//         {achievements.map((item, idx) => (
//           <li key={idx}>{item}</li>
//         ))}
//       </ul>
//     </section>
//   );
// };

// export default Achievements;


import React from "react";
import { motion } from "framer-motion";

const achievements = [
  { title: "GSSoC 2025 Contributor" },
  { title: "Infosys Springboard Internship 6.0" },
  { title: "DSA Certification – Apna College" },
  { title: "Full-Stack Web Development – Apna College" },
  { title: "Java Language Certification – Infosys Springboard" },
];

const Achievements = () => (
  <section id="achievements" className="py-20 px-4 max-w-6xl mx-auto">
    <h2 className="text-4xl font-bold text-center mb-12">Achievements & Certifications</h2>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {achievements.map((item, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: idx * 0.2 }}
          className="bg-white p-6 rounded-2xl shadow hover:scale-105 transition-transform"
        >
          <p className="font-semibold text-gray-800">{item.title}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Achievements;
