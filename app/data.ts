ts
// Everything on the site comes from this file. Edit here, not in page.tsx.

export const profile = {
  name: 'Obed Ur Rahman',
  title: 'Data Scientist / ML Engineer',
  location: 'New York, NY',
  email: 'obedrahman26@gmail.com',
  phone: '+1 (631) 538-7452',
  phoneHref: 'tel:+16315387452',
  linkedin: 'https://www.linkedin.com/in/obed-ur-rahman-16377622a/',
  resume: '/resume.pdf',
  updated: 'December 2026',
};

export type Job = {
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  blurb: string;
  points: string[];
  more: string[];
  tools: string;
};

export const experience: Job[] = [
  {
    company: 'Humana',
    role: 'Data Scientist',
    location: 'Houston, TX',
    start: 'Sep 2025',
    end: 'Present',
    blurb: 'Healthcare. RAG, LLM agents and the evaluation around them.',
    points: [
      'Built and deployed a RAG application on LangChain, LangGraph and AWS Bedrock, with OCR ingestion, chunking, hybrid retrieval and reranking. It handles 2,000+ healthcare documents a day, and retrieval accuracy went up 22%.',
      'Wrote multi-step LangGraph agents (tool calling, memory, routing, Slack and Jira hooks, human approval steps) that took over repeatable analytics work. Analysts spend about 30% less time on it, and research comes back four business days sooner.',
      'Set up evaluation for prompts and models across OpenAI and Bedrock, A/B testing variants and tracking groundedness and hallucination. Content classification accuracy improved 17%.',
    ],
    more: [
      'Added monitoring, guardrails, least-privilege access and audit logging; the services run at 99.9% availability.',
      'Ship model services with Docker, FastAPI and Kubernetes, tracked in MLflow and released through Jenkins CI/CD.',
      'Help junior engineers with model evaluation and deployment.',
    ],
    tools: 'LangChain, LangGraph, AWS Bedrock, OpenAI, FastAPI, Kubernetes, MLflow',
  },
  {
    company: 'Capital One',
    role: 'Data Scientist',
    location: 'Plano, TX',
    start: 'Mar 2025',
    end: 'Aug 2025',
    blurb: 'Financial services. LLM evaluation and data pipelines.',
    points: [
      'Built batch processing and model-evaluation pipelines in Python, SQL, PySpark and Snowflake, scheduled with Airflow, on a platform moving 8+ TB a day. Cut pipeline run time by 26%.',
      'Compared open and closed LLMs against scikit-learn and XGBoost baselines using few-shot and chain-of-thought prompting, up to 15 models per evaluation round, to pick the right model for each use case.',
      'Added safety checks, compliance controls and documentation for LLM deployments, which brought compliance and model errors down 23%.',
    ],
    more: [
      'Supported production ML workflows serving 500K+ inference requests.',
      'Ran hypothesis tests and causal-inference analyses on customer data and presented results to technical and business audiences.',
    ],
    tools: 'PySpark, Snowflake, Airflow, XGBoost, scikit-learn, Jenkins',
  },
  {
    company: 'MUFG',
    role: 'Data Scientist',
    location: 'Bangalore, India',
    start: 'Aug 2022',
    end: 'Jul 2024',
    blurb: 'Banking. NLP models and Spark pipelines.',
    points: [
      'Trained NLP and deep learning models in PyTorch and TensorFlow for text classification, embeddings and entity extraction. Classification accuracy improved 18%.',
      'Built ML pipelines with Python, SQL and Spark on Azure Databricks, from feature engineering through production integration, 35% faster than before.',
      'Standardised how training datasets were prepared and indexed, which cut prep time by 28%.',
    ],
    more: [
      'Did EDA, validation and anomaly detection to clean up analytical datasets.',
      'Ran regression and statistical modelling for retail banking product teams; turnaround improved 24%.',
    ],
    tools: 'PyTorch, TensorFlow, Azure Databricks, Spark, SQL',
  },
  {
    company: 'HDFC Bank',
    role: 'Data Scientist',
    location: 'Bangalore, India',
    start: 'Mar 2021',
    end: 'Jul 2022',
    blurb: 'Banking. NLP workflows, ETL and reporting.',
    points: [
      'Wrote Python NLP workflows (classification, entity extraction, embeddings) that turned unstructured banking text into features for downstream models.',
      'Built ETL and training-data pipelines on Databricks with Python, SQL and Spark so data prep could be reused across projects.',
      'Presented results to product and strategy leads through Tableau and Power BI dashboards, cutting reporting time by 33%.',
    ],
    more: [],
    tools: 'Python, Spark, Databricks, Tableau, Power BI',
  },
];

export const notes = [
  {
    title: 'Search over healthcare documents',
    where: 'Humana',
    text: 'Scanned healthcare documents go through OCR, get chunked and embedded, and are searched with hybrid (keyword + vector) retrieval and a reranker before anything reaches the model on AWS Bedrock.',
    result: '2,000+ documents a day · retrieval accuracy +22%',
  },
  {
    title: 'Agents with a human in the loop',
    where: 'Humana',
    text: 'LangGraph agents with tool calling, memory and routing that work with Slack and Jira. They pause at human approval checkpoints, and their actions are audit-logged.',
    result: '~30% less manual work · results 4 business days sooner',
  },
  {
    title: 'LLMs vs. classical baselines',
    where: 'Capital One',
    text: 'Open and closed LLMs were benchmarked against XGBoost and scikit-learn baselines on the same tasks, so each use case got the model that actually performed best.',
    result: 'Up to 15 models per evaluation round',
  },
];

export const projects = [
  { name: 'Retail demand forecasting', text: 'Demand patterns and feature engineering for inventory planning.', tools: 'Python, SQL, pandas, Spark' },
  { name: 'Hybrid recommendation engine', text: 'SVD matrix factorisation blended with NNLS weights, plus cold-start handling.', tools: 'Python, SVD, NNLS' },
  { name: 'Retail sales analytics pipeline', text: 'Raw sales data in, Power BI dashboards out.', tools: 'Python, DuckDB, Power BI' },
  { name: 'Computer vision experiments', text: 'Hand-gesture recognition, object detection and an "air canvas" you draw on with your finger.', tools: 'Python, OpenCV' },
  { name: 'Bank management system', text: 'A small Flask web app, deployed on Render.', tools: 'Python, Flask' },
];

export const skills: [string, string][] = [
  ['LLMs & retrieval', 'RAG, LangChain, LangGraph, AWS Bedrock, OpenAI APIs, embeddings, hybrid search, reranking, tool calling, structured outputs, guardrails'],
  ['Machine learning', 'PyTorch, TensorFlow, scikit-learn, XGBoost, NLP, text classification, anomaly detection, predictive modelling'],
  ['Data', 'Python, SQL, PySpark, Databricks, Snowflake, BigQuery, Airflow, ETL/ELT, data validation'],
  ['Deployment', 'Docker, Kubernetes, FastAPI, MLflow, Jenkins, CI/CD, Terraform, AWS, Azure, model monitoring'],
  ['Analysis', 'A/B testing, hypothesis testing, causal inference, regression, Tableau, Power BI'],
];

export const credentials = [
  { name: 'M.S. Data Science', from: 'Fairfield University, CT', when: 'May 2026', note: 'Also worked as a Teaching Assistant and Graduate Assistant' },
  { name: 'AWS Certified Data Engineer, Associate', from: 'Amazon Web Services', when: '', note: '' },
  { name: 'AWS Certified Cloud Practitioner', from: 'Amazon Web Services', when: '', note: '' },
];
File 3 of 4: app/page.tsx (replace)
tsx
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
