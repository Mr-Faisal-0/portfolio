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

export default function App() {
  return (
    <>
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
