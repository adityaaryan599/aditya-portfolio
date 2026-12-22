import SectionLabel from '@/components/SectionLabel';
import { skills } from '@/data/site';

export default function Skills() {
  return (
    <section id="skills" className="section-shell section-pad">
      <SectionLabel index="05" text="toolkit" />
      <div className="section-head">
        <h2>My tech stack.</h2>
        <p className="lede">
          A growing toolkit for thinking clearly, prototyping quickly, and
          making the web feel more human.
        </p>
      </div>

      <div className="skills-grid">
        {Object.entries(skills).map(([group, items], idx) => (
          <article key={group} className="skill-card glass-card">
            <div className="skill-index">0{idx + 1}</div>
            <h3>{group}</h3>
            <div className="skill-list">
              {items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="marquee" aria-hidden="true">
        <div>
          HTML ✦ CSS ✦ JavaScript ✦ Python ✦ Git ✦ Machine Learning ✦ HTML ✦
          CSS ✦ JavaScript ✦ Python ✦
        </div>
      </div>
    </section>
  );
}
