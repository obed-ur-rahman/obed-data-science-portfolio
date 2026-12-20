'use client';

import Image from 'next/image';
import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { credentials, experience, notes, profile, projects, skills } from './data';

const ease = [0.25, 0.1, 0.25, 1] as const;

function FadeIn({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

function Section({ id, title, aside, children }: { id: string; title: string; aside?: string; children: ReactNode }) {
  return (
    <section id={id} className="section">
      <FadeIn className="section-label">
        <h2>{title}</h2>
        {aside && <p>{aside}</p>}
      </FadeIn>
      <div className="section-body">{children}</div>
    </section>
  );
}

function Job({ job }: { job: (typeof experience)[number] }) {
  const [open, setOpen] = useState(false);
  return (
    <FadeIn className="job">
      <p className="job-dates">{job.start} – {job.end}</p>
      <div>
        <h3>{job.role}, <span>{job.company}</span></h3>
        <p className="job-meta">{job.location} · {job.blurb}</p>
        <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
        <AnimatePresence initial={false}>
          {open && (
            <motion.ul
              key="more"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease }}
              style={{ overflow: 'hidden' }}
            >
              {job.more.map((p) => <li key={p}>{p}</li>)}
            </motion.ul>
          )}
        </AnimatePresence>
        <p className="job-tools">
          {job.tools}
          {job.more.length > 0 && (
            <button className="text-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
              {open ? 'less' : 'more'}
            </button>
          )}
        </p>
      </div>
    </FadeIn>
  );
}

const intro = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const line = { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } };

export default function Home() {
  const [hidden, setHidden] = useState(false);

  // header slides away when scrolling down, comes back when scrolling up
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 120 && y > last);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="page">
      <header className={`top ${hidden ? 'top-hidden' : ''}`}>
        <div className="top-inner">
          <a href="#" className="wordmark">Obed Ur Rahman</a>
          <nav>
            <a href="#work">Work</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href={profile.resume} target="_blank" rel="noreferrer">Résumé</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="intro">
          <motion.div className="intro-text" variants={intro} initial="hidden" animate="show">
            <motion.p variants={line} className="intro-small">{profile.title} · {profile.location}</motion.p>
            <motion.h1 variants={line}>
              Hi, I&apos;m Obed. I build machine learning and LLM systems, from the data pipelines up to the models in production.
            </motion.h1>
            <motion.p variants={line} className="intro-body">
              Right now I&apos;m a data scientist at <b>Humana</b>, working on retrieval (RAG), LLM agents and how to
              evaluate them. Before that I was at <b>Capital One</b> on LLM evaluation and data pipelines, and at{' '}
              <b>MUFG</b> and <b>HDFC Bank</b> building NLP models. About five years in total.
            </motion.p>
            <motion.p variants={line} className="intro-body">
              I&apos;m open to AI, ML and data science roles in any industry across the US. Email is the quickest way to reach me.
            </motion.p>
            <motion.p variants={line} className="intro-links">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={profile.resume} target="_blank" rel="noreferrer">Résumé (PDF)</a>
            </motion.p>
          </motion.div>

          <motion.figure
            className="photo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.25 }}
          >
            <Image src="/obed-profile.jpeg" alt="Obed Ur Rahman" width={520} height={650} priority />
          </motion.figure>
        </section>

        <Section id="work" title="Work" aside="2021 to now">
          {experience.map((job) => <Job key={job.company} job={job} />)}
        </Section>

        <Section id="notes" title="A closer look" aside="Three things from recent work">
          <div className="notes">
            {notes.map((n, i) => (
              <FadeIn key={n.title} delay={i * 0.06} className="note">
                <h3>{n.title}</h3>
                <p className="note-where">{n.where}</p>
                <p>{n.text}</p>
                <p className="note-result">{n.result}</p>
              </FadeIn>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects" aside="On my own time">
          <ul className="projects">
            {projects.map((p) => (
              <li key={p.name}>
                <FadeIn>
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                  <p className="muted small">{p.tools}</p>
                </FadeIn>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="skills" title="Skills">
          <FadeIn>
            <dl className="skills">
              {skills.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </FadeIn>
        </Section>

        <Section id="education" title="Education">
          <FadeIn>
            <ul className="creds">
              {credentials.map((c) => (
                <li key={c.name}>
                  <span>
                    <b>{c.name}</b>, {c.from}
                    {c.note && <><br /><span className="muted small">{c.note}</span></>}
                  </span>
                  <span className="muted small">{c.when}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </Section>

        <section className="contact" id="contact">
          <FadeIn>
            <h2>Get in touch</h2>
            <p>
              If you&apos;re hiring for an AI, ML or data science role, write to me at{' '}
              <a href={`mailto:${profile.email}`}>{profile.email}</a>. You can also find me on{' '}
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a> or call{' '}
              <a href={profile.phoneHref}>{profile.phone}</a>.
            </p>
          </FadeIn>
        </section>
      </main>

      <footer className="foot">
        <span>© {new Date().getFullYear()} Obed Ur Rahman</span>
        <span>Last updated {profile.updated}</span>
      </footer>
    </div>
  );
}
