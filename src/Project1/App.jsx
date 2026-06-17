import { useState } from "react";
import Navbar from "./Project1/NavBar/index.jsx";
import Hero from "./Project1/Hero/index.jsx";
import Cards from "./Project1/Cards/index.jsx";
import Footer from "./Project1/Footer/index.jsx";
import About from "./Project1/About/index.jsx";
import Skills from "./Project1/Skills/index.jsx";
import Contact from "./Project1/Contact";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "app dark" : "app light"}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Hero />
      <Cards />
      <About />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;