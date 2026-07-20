import Navbar from './components/Navbar';
import About from './components/About';
import Hero from './components/Hero';
import Contact from './components/Contact';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Footer from './components/Footer';
import "./Styles.css";

function App() {
  return (
    <>
      <Navbar></Navbar>
      <Hero></Hero>
      <About></About>
      <Experience></Experience>
      <Skills></Skills>
      <Contact></Contact>
    </>
  );
}

export default App;
