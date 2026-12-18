import About from '@/components/About';
import Contact from '@/components/Contact';
import CreativeStudio from '@/components/CreativeStudio';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Journey from '@/components/Journey';
import Nav from '@/components/Nav';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <CreativeStudio />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
