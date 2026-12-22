import { Aperture, Code2 } from 'lucide-react';

export default function Craft() {
  return (
    <section className="section-shell craft-section" aria-label="What I do">
      <div className="craft-grid">
        <article className="craft-card craft-build glass-card">
          <div className="craft-card-head">
            <span className="craft-icon" aria-hidden="true">
              <Code2 size={22} />
            </span>
            <span className="craft-kicker">{'// build'}</span>
          </div>
          <h3>I build with code.</h3>
          <p>
            CSE (AI &amp; ML) student learning programming, web development
            and how AI can solve real-world problems — one project at a time.
          </p>
          <code className="craft-code" aria-hidden="true">
            <span className="tok-kw">const</span> aditya ={' '}
            <span className="tok-punc">{'{'}</span> code:{' '}
            <span className="tok-bool">true</span>, curiosity:{' '}
            <span className="tok-str">&apos;always&apos;</span>{' '}
            <span className="tok-punc">{'}'}</span>;
          </code>
          <div className="chip-row">
            <span>C</span>
            <span>Python</span>
            <span>HTML · CSS · JavaScript</span>
            <span>Git &amp; GitHub</span>
          </div>
        </article>

        <article className="craft-card craft-create glass-card">
          <div className="craft-card-head">
            <span className="craft-icon craft-lens" aria-hidden="true">
              <Aperture size={22} />
            </span>
            <span className="craft-kicker">REC ● create</span>
          </div>
          <h3>I tell stories with video.</h3>
          <p>
            Scripting, shooting and editing reels, campus stories and a
            documentary — finding the frame, then finding the feeling in
            the edit.
          </p>
          <div className="craft-timeline" aria-hidden="true">
            <span className="craft-clip clip-a" />
            <span className="craft-clip clip-b" />
            <span className="craft-clip clip-c" />
            <span className="craft-playhead" />
          </div>
          <div className="chip-row">
            <span>Videography</span>
            <span>Video editing</span>
            <span>Photography</span>
            <span>CapCut · DaVinci Resolve</span>
          </div>
        </article>
      </div>
    </section>
  );
}
