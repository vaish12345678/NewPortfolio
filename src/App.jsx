import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Achievements from "./components/Achievements"
import './index.css'
const App = () => {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero /><About />
      <Projects />
      <Achievements/>
      <Contact />
    </div>
  );
};

export default App;

// import React from 'react';
// import Header from './components/Header';

// function App() {
//   return (
//     <div className="min-h-screen bg-white">
//       <Header />
//       {/* <Hero />
//       <About />
//       <Projects />
//       <OpenSource />
//       <Contact />
//       <Footer /> */}
//     </div>
//   );
// }

// export default App;
