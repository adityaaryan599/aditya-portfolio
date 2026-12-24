import Image from 'next/image';
import SectionLabel from '@/components/SectionLabel';
import { siteConfig } from '@/data/site';

export default function About() {
  return (
    <section id="about" className="section-shell section-pad">
      <SectionLabel index="02" text="the person behind the pixels" />
      <div className="section-head two-col">
        <div>
          <h2>More than a student.</h2>
          <p className="lede">
            A curious builder at the intersection of technology, creativity,
            and meaningful problem solving.
          </p>
        </div>

        <div className="markdown-card glass-card">
          <div className="filebar">about_aditya.md</div>
          <p>
            I am Aditya Prasad, a Computer Science Engineering student
            specializing in Artificial Intelligence and Machine Learning at
            Government Engineering College, Khagaria.
          </p>
          <p>
            I’m passionate about programming, web development, and exploring
            how AI can solve real-world problems. My journey is about learning
            continuously, building meaningful projects, and transforming ideas
            into digital experiences.
          </p>
          <div className="chip-row">
            <span>curiosity-driven</span>
            <span>always learning</span>
            <span>building in public</span>
          </div>
        </div>
      </div>

      <div className="identity-strip">
        <div className="portrait-wrap">
          <Image
            src="/images/aditya-suit-hq.jpg"
            alt="Aditya Prasad in a suit, standing by greenery"
            width={1000}
            height={563}
            sizes="288px"
            quality={95}
          />
        </div>
        <div className="identity-name">
          <strong>Aditya Prasad</strong>
          <span>CSE · AI/ML</span>
        </div>
        <div className="operating">
          <span>My operating system</span>
          <strong>Stay curious.</strong>
          <strong>Make it useful.</strong>
        </div>
      </div>
    </section>
  );
}
