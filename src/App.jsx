import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Achievements from "./components/Achievements"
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
