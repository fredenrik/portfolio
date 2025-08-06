import { useScrollEffects } from '../hooks/useScrollEffects';
import Navbar from '../components/layout/Navbar';
import ScrollUpButton from '../components/ui/ScrollUpButton';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Portfolio from '../sections/Portfolio';
import Skills from '../sections/Skills';
import Projects from '../sections/Projects';
import Contact from '../sections/Contact';

const LandingPage = () => {
  const { isSticky, showScrollUp, scrollToTop } = useScrollEffects();
  return (
    <div className='App'>
      <Navbar isSticky={isSticky} />
      <ScrollUpButton show={showScrollUp} onClick={scrollToTop} />

      <Hero />
      <About />
      <Projects />
      <Skills />
      <Portfolio />

      <Contact />

      {/*/!* Aquí puedes agregar las demás secciones *!/*/}

      <footer>
        <span>
          Created By <a href='#'>CodingAqp</a> |{' '}
          <span className='far fa-copyright'></span>2020 All rights reserved.
        </span>
      </footer>
    </div>
  );
};

export default LandingPage;
