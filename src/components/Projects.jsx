

// import React from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";
// import "swiper/css/navigation";
// import { Navigation } from "swiper/modules";

// const projects = [
//   {
//     name: "EcoSystem",
//     tech: "React, Node.js, MongoDB, Cloudinary",
//     description: "Sustainable shopping platform with eco-score features.",
//     images: ["/LandingEco.png", "/detailedProd.png", "/dashRetailer.png","/products.png", "/custProducts.png","/custdash.png"],
//     live: "https://ecosystem-demo.com",
//     repo: "https://github.com/vaish12345678/GreenHive",
//   },
//   {
//     name: "JobPortal",
//     tech: "React, Node.js, Express, MongoDB, Tailwind",
//     description: "A platform connecting candidates with employers.",
//     images: ["/jobportalLanding.png", "/jobs.png", "/jobDesc.png","/JobProfile.png", "/companies.png", "/StatusJob.png"],
//     live: "https://jobportal-demo.com",
//     repo: "https://github.com/vaish12345678/JobPortal",
//   },
// ];

// const Projects = () => {
//   return (
//     <section id="projects" className="py-20 bg-gray-50">
//       <h2 className="text-4xl font-bold text-center mb-12">My Projects</h2>
//       <div className="max-w-6xl mx-auto grid gap-12 md:grid-cols-2">
//         {projects.map((project, idx) => (
//           <div
//             key={idx}
//             className="bg-white shadow-lg rounded-2xl p-6 hover:scale-105 transition-transform duration-300"
//           >
//             <h3 className="text-2xl font-bold mb-2">{project.name}</h3>
//             <p className="text-gray-600 mb-2">{project.description}</p>
//             <p className="text-sm font-semibold mb-4 text-gray-700">{project.tech}</p>

//             {/* Swiper carousel */}
//             <Swiper
//               modules={[Navigation]}
//               navigation
//               spaceBetween={10}
//               slidesPerView={1}
//               className="mb-4"
//             >
//               {project.images.map((img, i) => (
//                 <SwiperSlide key={i}>
//                   <div className="w-full h-96 bg-gray-100 flex items-center justify-center rounded-xl">
//                     <img
//                       src={img}
//                       alt={`${project.name} screenshot`}
//                       className="max-w-full max-h-full object-contain rounded-xl"
//                     />
//                   </div>
//                 </SwiperSlide>
//               ))}
//             </Swiper>

//             <div className="flex gap-4 mt-2">

//               <a
//                 href={project.repo}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition-colors"
//               >
//                 GitHub
//               </a>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Projects;
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { motion } from "framer-motion";

const projects = [
  {
    name: "EcoSystem",
    tech: "React, Node.js, MongoDB, Cloudinary",
    description: "Sustainable shopping platform with eco-score features.",
    images: ["/LandingEco.png", "/detailedProd.png", "/dashRetailer.png","products.png", "custProducts.png","custdash.png"],
    live: "https://ecosystem-demo.com",
    repo: "https://github.com/vaish12345678/GreenHive",
  },
  {
    name: "JobPortal",
    tech: "React, Node.js, Express, MongoDB, Tailwind",
    description: "A platform connecting candidates with employers.",
    images: ["/jobportalLanding.png", "/jobs.png", "/jobDesc.png","/JobProfile.png", "/companies.png", "/StatusJob.png"],
    live: "https://jobportal-demo.com",
    repo: "https://github.com/vaish12345678/JobPortal",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-gray-50 px-4">
      <h2 className="text-4xl font-bold text-center mb-12">My Projects</h2>
      <div className="max-w-6xl mx-auto grid gap-12 md:grid-cols-2">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            className="bg-white shadow-lg rounded-2xl p-6 hover:scale-105 transition-transform duration-300"
          >
            <h3 className="text-2xl font-bold mb-2">{project.name}</h3>
            <p className="text-gray-600 mb-2">{project.description}</p>
            <p className="text-sm font-semibold mb-4 text-gray-700">{project.tech}</p>

            <Swiper
              modules={[Navigation]}
              navigation
              spaceBetween={10}
              slidesPerView={1}
              className="mb-4"
            >
              {project.images.map((img, i) => (
                <SwiperSlide key={i}>
                  <div className="w-full h-96 bg-gray-100 flex items-center justify-center rounded-xl overflow-hidden">
                    <img
                      src={img}
                      alt={`${project.name} screenshot`}
                      className="max-w-full max-h-full object-contain rounded-xl transition-transform duration-500 hover:scale-110"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <div className="flex gap-4 mt-2">
              
              <a href={project.repo} target="_blank" rel="noreferrer" className="bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition">
                GitHub
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
