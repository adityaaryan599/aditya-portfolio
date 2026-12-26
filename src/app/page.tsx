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
import Reveal from '@/components/Reveal';
import GsapScroll from '@/components/GsapScroll';

export default function Home() {
  return (
    <>
      <div className="bg-fx" aria-hidden="true">
        <span className="bg-ring bg-ring-a" />
        <span className="bg-ring bg-ring-b" />
        <span className="bg-ring bg-ring-c" />
      </div>
      <Nav />
      <main>
        <Hero />
        <Reveal><About /></Reveal>
        <Reveal><Craft /></Reveal>
        <Reveal><CreativeStudio /></Reveal>
        <Reveal><Projects /></Reveal>
        <Reveal><Skills /></Reveal>
        <Reveal><Journey /></Reveal>
        <Reveal><Contact /></Reveal>
      </main>
      <Footer />
      <Timecode />
      <GsapScroll />
    </>
  );
}
