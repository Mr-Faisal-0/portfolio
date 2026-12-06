import { About } from './components/About';
import { Approach } from './components/Approach';
import { Contact } from './components/Contact';
import { Credentials } from './components/Credentials';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Skills } from './components/Skills';
import { Welcome } from './components/Welcome';
import { Work } from './components/Work';
import { useInteractive3D } from './hooks/useInteractive3D';
import { useReducedMotion } from './hooks/useReducedMotion';

export default function App() {
  const reducedMotion = useReducedMotion();
  useInteractive3D(!reducedMotion);

  return (
    <>
      <div className="ambient-backdrop" aria-hidden="true">
        <span className="ambient-orb ambient-orb--one" />
        <span className="ambient-orb ambient-orb--two" />
        <span className="ambient-orb ambient-orb--three" />
      </div>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Welcome />
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <Credentials />
        <Approach />
        <Experience />
        <Education />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
