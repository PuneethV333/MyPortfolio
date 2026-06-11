import CustomCursor from './components/CustomCursor';
import Header from './components/Header';
import Hero from './sections/Hero';
import SelectedWork from './sections/SelectedWork';
import Skills from './sections/Skills';
import About from './sections/About';
import ProjectShowcase from './sections/ProjectShowcase';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export default function App() {
  return (
    <>
      <CustomCursor />
      <Header />
      <main>
        <Hero />
        <SelectedWork />
        <Skills />
        <About />
        <ProjectShowcase />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
