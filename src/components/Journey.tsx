import SectionLabel from '@/components/SectionLabel';
import { education, journey } from '@/data/site';

const exploring = [
  'Artificial Intelligence',
  'Machine Learning',
  'Modern Web Development',
  'Open Source',
  'Git & GitHub',
  'Real-world problem solving',
];

const activities = [
  [
    '01',
    'College activities',
    'Growing through collaboration and campus communities.',
  ],
  [
    '02',
    'Technical events',
    'Showing up curious, asking better questions, learning faster.',
  ],
  [
    '03',
    'Hackathons & workshops',
    'A space to turn a rough idea into something real.',
  ],
] as const;

export default function Journey() {
  return (
    <>
      <section id="journey" className="section-shell section-pad">
        <SectionLabel index="06" text="the path so far" />
        <div className="section-head">
          <h2>A journey of becoming.</h2>
          <p className="lede">
            The destination keeps moving. That’s the fun part.
          </p>
        </div>
        <div className="journey-grid">
          {journey.map(([n, title, note]) => (
            <div key={n} className="journey-card">
              <span>{n}</span>
              <strong>{title}</strong>
              <small>{note}</small>
            </div>
          ))}
        </div>
      </section>

      <section id="education" className="section-shell section-pad">
        <SectionLabel index="07" text="foundations" />
        <div className="section-head two-col">
          <div>
            <h2>Where I’m learning.</h2>
            <p className="lede">
              Every chapter adds a new lens for seeing what’s possible.
            </p>
          </div>
          <div className="education-list">
            {education.map((ed) => (
              <div className="education-item" key={ed.title}>
                <div>
                  <h3>{ed.title}</h3>
                  <span>{ed.line}</span>
                  <strong>{ed.school}</strong>
                </div>
                <time>{ed.year}</time>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell section-pad explore-section">
        <SectionLabel index="08" text="now exploring" />
        <div className="section-head">
          <h2>Curiosity is my compass.</h2>
          <p className="lede">
            The topics currently lighting up my browser tabs, notebooks, and
            late-night ideas.
          </p>
        </div>
        <div className="bubble-field">
          {exploring.map((topic, i) => (
            <div key={topic} className={`bubble bubble-float b${i + 1}`}>
              {topic}
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell section-pad activities">
        <SectionLabel index="09" text="outside the classroom" />
        <div className="section-head">
          <h2>Always in motion.</h2>
          <p className="lede">
            Spaces where ideas meet people, and learning becomes shared
            momentum.
          </p>
        </div>
        <div className="activity-grid">
          {activities.map(([n, t, d]) => (
            <div className="activity-card glass-card" key={n}>
              <span>{n}</span>
              <h3>{t}</h3>
              <p>{d}</p>
              <small>open to new chapters</small>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
