'use client';

import { FormEvent, useState } from 'react';
import {
  ArrowUpRight,
  Github,
  Instagram,
  Linkedin,
  Mail,
} from 'lucide-react';
import Image from 'next/image';
import SectionLabel from '@/components/SectionLabel';
import { siteConfig } from '@/data/site';

type FormStatus =
  | { state: 'idle' }
  | { state: 'sending' }
  | { state: 'success'; message: string }
  | { state: 'error'; message: string };

export default function Contact() {
  const [status, setStatus] = useState<FormStatus>({ state: 'idle' });
  const sending = status.state === 'sending';

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus({ state: 'sending' });
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          subject: data.get('subject'),
          message: data.get('message'),
          company: data.get('company'),
        }),
      });
      const result = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!response.ok) {
        setStatus({
          state: 'error',
          message:
            result?.error ??
            'Your message could not be sent right now. Please email me directly instead.',
        });
        return;
      }

      form.reset();
      setStatus({
        state: 'success',
        message: 'Message sent — thank you. I’ll get back to you soon.',
      });
    } catch {
      setStatus({
        state: 'error',
        message:
          'Your message could not be sent right now. Please email me directly instead.',
      });
    }
  };

  return (
    <section
      id="contact"
      className="section-shell section-pad contact-section"
    >
      <SectionLabel index="10" text="let’s connect" />
      <div className="contact-grid">
        <div className="contact-intro">
          <div className="contact-head-row">
            <div className="contact-head-copy">
              <h2>Let’s make something meaningful.</h2>
              <p className="lede">
                Have an idea, project, or opportunity? My inbox is open for
                thoughtful conversations and ambitious beginnings.
              </p>
            </div>
            <figure className="contact-portrait">
              <div className="contact-portrait-frame">
                <Image
                  src="/images/aditya-hero.jpg"
                  alt="Aditya Prasad standing by prayer flags in the hills"
                  fill
                  sizes="(max-width: 700px) 88vw, (max-width: 1100px) 300px, 252px"
                  quality={90}
                />
              </div>
              <figcaption>
                <span>● Aditya Prasad</span>
                <span>REC</span>
              </figcaption>
            </figure>
          </div>
          <div className="social-grid">
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github aria-hidden="true" />
              GitHub
            </a>
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram aria-hidden="true" />
              Instagram
            </a>
            <a href={`mailto:${siteConfig.email}`}>
              <Mail aria-hidden="true" />
              Email
            </a>
          </div>
        </div>

        <form className="contact-form glass-card" onSubmit={handleSubmit}>
          <div className="form-kicker">START A CONVERSATION</div>

          <label htmlFor="contact-name">
            Name
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              required
              maxLength={120}
              placeholder="Your name"
            />
          </label>

          <label htmlFor="contact-email">
            Email
            <input
              id="contact-email"
              type="email"
              name="email"
              autoComplete="email"
              required
              maxLength={254}
              placeholder="you@example.com"
            />
          </label>

          <label htmlFor="contact-subject">
            Subject
            <input
              id="contact-subject"
              name="subject"
              autoComplete="off"
              maxLength={200}
              placeholder="What are we building?"
            />
          </label>

          <label htmlFor="contact-message">
            Message
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              minLength={10}
              maxLength={5000}
              placeholder="Tell me a little about it…"
            />
          </label>

          {/* Honeypot: hidden from people, tempting to bots. */}
          <div className="honeypot" aria-hidden="true">
            <label htmlFor="contact-company">
              Company
              <input
                id="contact-company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </label>
          </div>

          <button
            className="primary-btn full"
            type="submit"
            disabled={sending}
            aria-disabled={sending}
          >
            {sending ? 'Sending…' : 'Send message'}
            <ArrowUpRight size={16} aria-hidden="true" />
          </button>

          <div aria-live="polite" role="status">
            {status.state === 'success' && (
              <p className="form-status form-status-success">
                {status.message}
              </p>
            )}
            {status.state === 'error' && (
              <p className="form-status form-status-error">
                {status.message}{' '}
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </p>
            )}
          </div>

          <small>
            Prefer email? Write to{' '}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
          </small>
        </form>
      </div>
    </section>
  );
}
