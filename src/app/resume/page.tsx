import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import PrintButton from '@/components/PrintButton';
import {
  creativeRoles,
  creativeTools,
  education,
  projects,
  siteConfig,
  skills,
} from '@/data/site';

export const metadata: Metadata = {
  title: 'Resume — Aditya Prasad',
  description:
    'Resume of Aditya Prasad, CSE (AI & ML) student at Government Engineering College, Khagaria.',
  alternates: { canonical: '/resume' },
};

export default function ResumePage() {
  return (
    <main className="resume-page">
      <div className="resume-actions">
        <Link href="/" className="secondary-btn">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to portfolio
        </Link>
        <PrintButton />
      </div>

      <article className="resume-sheet">
        <header className="resume-header">
          <h1>{siteConfig.name}</h1>
          <p className="resume-role">{siteConfig.role}</p>
          <p className="resume-contact">
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            {' · '}
            <a href={siteConfig.socials.github}>github.com/adityaaryan599</a>
            {' · '}
            <a href={siteConfig.socials.linkedin}>LinkedIn</a>
            {' · '}
            <a href={siteConfig.socials.instagram}>Instagram</a>
          </p>
        </header>

        <section>
          <h2>Summary</h2>
          <p>
            CSE (AI &amp; ML) student at {siteConfig.college} (
            {siteConfig.session}) building web projects and visual stories.
            Interested in programming, web development and exploring how AI
            can solve real-world problems. Also active in photography,
            videography, video editing and content creation through the
            college TRIKSHA — Photography &amp; Social Media Club. Open to internships
            and collaborations.
          </p>
        </section>

        <section>
          <h2>Education</h2>
          {education.map((ed) => (
            <div className="resume-entry" key={ed.title}>
              <div>
                <strong>{ed.title}</strong> — {ed.line}
                <br />
                {ed.school}
              </div>
              <span>{ed.year}</span>
            </div>
          ))}
        </section>

        <section>
          <h2>Projects</h2>
          {projects.map((project) => (
            <div className="resume-entry" key={project.slug}>
              <div>
                <strong>{project.title}</strong>
                <br />
                {project.description}
                <br />
                <span className="resume-tech">
                  {project.tech.join(' · ')}
                </span>
                {project.githubUrl && (
                  <>
                    <br />
                    <a href={project.githubUrl}>{project.githubUrl}</a>
                  </>
                )}
              </div>
            </div>
          ))}
        </section>

        <section>
          <h2>Skills</h2>
          {Object.entries(skills).map(([group, items]) => (
            <p key={group}>
              <strong>{group}:</strong> {items.join(', ')}
            </p>
          ))}
        </section>

        <section>
          <h2>Creative work</h2>
          <p>
            TRIKSHA — Photography &amp; Social Media Club — event coverage, reels,
            documentary and campus storytelling.
          </p>
          <p>
            <strong>Roles:</strong> {creativeRoles.join(', ')}
          </p>
          <p>
            <strong>Tools:</strong>{' '}
            {creativeTools
              .map((tool) => `${tool.name} (${tool.type.toLowerCase()})`)
              .join(', ')}
          </p>
        </section>
      </article>
    </main>
  );
}
