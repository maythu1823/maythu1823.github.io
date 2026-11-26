
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import './App.css';
import Experience from './components/Experience';

import Contact from './components/Contact';
function App() {
  return (
    <>
     <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects></Projects>
        <Experience></Experience>
        <Contact></Contact>
      </main>
    </>
  );
}

export default App;
