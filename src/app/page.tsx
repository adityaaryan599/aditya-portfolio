import About from '@/components/About';
import Contact from '@/components/Contact';
import Craft from '@/components/Craft';
import CreativeStudio from '@/components/CreativeStudio';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Journey from '@/components/Journey';
import Nav from '@/components/Nav';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Timecode from '@/components/Timecode';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Craft />
        <CreativeStudio />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <Timecode />
    </>
  );
}
