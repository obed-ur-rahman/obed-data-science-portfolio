'use client';

import Image from 'next/image';
import { useEffect } from 'react';
import {
  ArrowDown, ArrowUpRight, BrainCircuit, BriefcaseBusiness, Code2,
  Download, Linkedin, Mail, MapPin, Sparkles
} from 'lucide-react';

const roles = ['Research Data Scientist', 'Machine Learning Scientist', 'Healthcare Data Scientist', 'AI/ML Engineer'];

const experience = [
  { company: 'Humana', role: 'Data Scientist', date: 'Sep 2025 — Present', domain: 'Healthcare · Machine Learning · AI Model Deployment', detail: 'Led development and evaluation of machine-learning and LLM methods for healthcare data, including an end-to-end RAG pipeline with LangChain, LangGraph and AWS Bedrock. Built multi-step reasoning agents that automated repeatable analytics workflows, reducing analyst research turnaround by four business days. Designed model evaluation and validation frameworks, improving content classification accuracy by 17%, and supported stakeholder communication, governance and production monitoring.', stack: 'Python · LangChain · LangGraph · AWS Bedrock · OpenAI · Anthropic · RAG · Vector Search' },
  { company: 'Capital One', role: 'Data Scientist', date: 'Mar 2025 — Aug 2025', domain: 'Financial Services · LLM Applications · Generative AI', detail: 'Developed LLM-powered solutions using LangChain and OpenAI APIs, including ingestion, embeddings, retrieval pipelines, tool calling and API integrations. Benchmarked open-source and closed LLMs against classical ML baselines using few-shot classification and prompting techniques. Contributed to a 19% increase in engagement response rates and supported responsible AI governance and compliance controls.', stack: 'Python · LangChain · OpenAI APIs · LLMs · Prompt Engineering · RAG · Responsible AI' },
  { company: 'MUFG', role: 'Data Scientist', date: 'Aug 2022 — Jul 2024', domain: 'Financial Services · NLP · Data Engineering', detail: 'Built Python-based AI pipelines and NLP solutions for text classification, embeddings and entity extraction. Developed scalable data pipelines using SQL, Apache Spark and Databricks, preparing and indexing datasets for model training, building ETL workflows and integrating model outputs into enterprise systems.', stack: 'Python · SQL · Apache Spark · Databricks · NLP · Embeddings · ETL' },
  { company: 'HDFC Bank', role: 'Data Scientist', date: 'Mar 2021 — Jul 2022', domain: 'Retail Banking · Analytics · Machine Learning', detail: 'Delivered analytical solutions for retail banking teams by gathering requirements, designing AI/ML components and presenting findings to stakeholders. Developed NLP and text-classification workflows in Python and ETL pipelines on Databricks, collaborating with data engineers and product teams.', stack: 'Python · SQL · Databricks · NLP · Text Classification · Machine Learning' },
];

const projects = [
  { n: '01', type: 'FORECASTING', name: 'Retail Demand Forecasting', description: 'Demand-pattern analysis and feature engineering to support inventory planning and data-driven retail decisions.', stack: 'Python · SQL · pandas · NumPy · Spark', icon: '↗' },
  { n: '02', type: 'RECOMMENDER SYSTEMS', name: 'Hybrid Product Recommendation Engine', description: 'A hybrid recommendation approach combining SVD matrix-factorization predictions with cold-start handling.', stack: 'Python · SVD · Matrix Factorization · NNLS', icon: '✳' },
  { n: '03', type: 'ANALYTICS ENGINEERING', name: 'Retail Sales Analytics Pipeline', description: 'A data pipeline that transforms retail sales data into clear Power BI dashboards for business reporting.', stack: 'Python · DuckDB · Power BI', icon: '▥' },
  { n: '04', type: 'COMPUTER VISION', name: 'Computer Vision Suite', description: 'Computer-vision applications for hand-gesture recognition, object detection and an air-canvas drawing tool.', stack: 'Python · OpenCV', icon: '⌘' },
  { n: '05', type: 'WEB APPLICATION', name: 'Bank Management System', description: 'A bank management web application built with Flask and deployed on Render.', stack: 'Python · Flask · Render', icon: '◇' },
];

const skillGroups = [
  ['AI & LLM Engineering', 'Agentic AI, LangChain, LangGraph, RAG, vector search, embeddings, tool calling, memory and routing, OpenAI, Anthropic, Hugging Face, AWS Bedrock'],
  ['Machine Learning', 'scikit-learn, XGBoost, Random Forest, GLMs, classification, regression, anomaly detection, feature engineering, predictive modeling, A/B testing'],
  ['Programming & Data', 'Python, SQL, R, pandas, NumPy, Apache Spark, Databricks, Airflow, ETL pipelines, APIs and microservices'],
  ['Cloud & Platforms', 'AWS SageMaker, Athena, Bedrock, S3, Azure, Snowflake, BigQuery'],
  ['Model Quality & Delivery', 'Model evaluation, benchmarking, deployment, monitoring, reproducibility, Responsible AI, governance and guardrails'],
  ['Visualization & Collaboration', 'Tableau, Power BI, Looker, technical documentation, stakeholder communication and mentoring'],
];

export default function Home() {
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <main id="top">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="nav-shell">
        <a className="brand" href="#top">OBED<span>.</span></a>
        <nav aria-label="Main navigation"><a href="#about">About</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#skills">Skills</a></nav>
        <a className="nav-cta" href="#contact">Let&apos;s connect <ArrowUpRight size={16}/></a>
      </header>

      <section className="hero page-width">
        <div className="hero-copy">
          <div className="availability"><span className="pulse-dot"/> OPEN TO DATA & AI OPPORTUNITIES</div>
          <p className="eyebrow">RESEARCH DATA SCIENCE <i>✳</i> MACHINE LEARNING <i>✳</i> HEALTHCARE AI</p>
          <h1>Turning data<br/>into <span className="gradient-text">intelligence.</span></h1>
          <div className="rotating-line"><span>I am a</span><div className="role-window"><div className="role-track">{roles.map((role) => <strong key={role}>{role}</strong>)}</div></div></div>
          <p className="hero-description">I build and evaluate machine-learning, statistical and AI methods for healthcare and enterprise data. My work spans data querying, cleaning, quality control, exploratory analysis, model development, validation and production deployment.</p>
          <div className="hero-actions"><a className="button button-primary" href="#experience">Explore my work <ArrowUpRight size={17}/></a><a className="button button-quiet" href="/resume.pdf" download><Download size={17}/> Download résumé</a></div>
          <div className="hero-meta"><span><MapPin size={15}/> New York, USA</span><a href="tel:+16315387452">+1 (631) 538-7452</a><a href="mailto:obedrahman26@gmail.com"><Mail size={15}/> obedrahman26@gmail.com</a></div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
          <div className="portrait-frame"><Image src="/obed-profile.jpeg" alt="Obed Ur Rahman" width={520} height={650} priority className="portrait"/></div>
          <div className="float-card float-card-top"><span className="float-icon"><BrainCircuit size={19}/></span><span><b>AI / ML</b><small>Building intelligent systems</small></span></div>
          <div className="float-card float-card-bottom"><span className="status-bars"><i/><i/><i/><i/></span><span><b>LLMs + RAG</b><small>From retrieval to reasoning</small></span></div>
          <div className="hero-index">01 / 05 <span>—</span> PORTFOLIO</div>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section className="metrics page-width reveal"><div><strong>~5</strong><span>Years in data & AI</span></div><div><strong>04</strong><span>Professional teams</span></div><div><strong>LLM</strong><span>Agentic AI & RAG focus</span></div><div><strong>M.S.</strong><span>Data Science · Fairfield</span></div></section>

      <section className="section page-width reveal" id="about"><div className="section-kicker"><span>01</span> ABOUT ME</div><div className="about-layout"><h2>Curious by nature.<br/><span className="serif-accent">Engineer by practice.</span></h2><div className="about-copy"><p className="lead-copy">I’m a research-oriented Data Scientist focused on developing, evaluating and applying machine-learning, statistical and AI methods to complex healthcare and enterprise data.</p><p>My experience spans healthcare data at Humana and financial services at Capital One, MUFG and HDFC Bank. I work across the data science lifecycle—from querying and cleaning data to exploratory analysis, feature engineering, model training, validation and production deployment.</p><p>I hold an M.S. in Data Science from Fairfield University, where I also supported programming and algorithms courses as a Teaching Assistant and Graduate Assistant.</p><div className="about-tags"><span><Sparkles size={14}/> Practical AI</span><span><Code2 size={14}/> Python-first</span><span><BriefcaseBusiness size={14}/> Enterprise focus</span></div></div></div></section>

      <section className="section page-width reveal" id="experience"><div className="section-kicker"><span>02</span> CAREER JOURNEY</div><div className="section-heading"><h2>Experience that <span className="serif-accent">moves ideas forward.</span></h2><p>Building data products and AI systems across healthcare and financial services.</p></div><div className="timeline">{experience.map((item, i) => <article className="timeline-item" key={item.company}><div className="timeline-marker">0{i + 1}</div><div className="timeline-main"><div className="timeline-top"><div><h3>{item.company}</h3><p className="job-title">{item.role}</p></div><time>{item.date}</time></div><p className="domain-label">{item.domain}</p><p className="timeline-description">{item.detail}</p><div className="stack-line">{item.stack}</div></div></article>)}</div><div className="education-note"><span>ALSO</span><div><b>Fairfield University</b><p>Teaching Assistant · Graduate Assistant, International Studies Program</p></div><span className="education-degree">M.S. Data Science · May 2026</span></div></section>

      <section className="section page-width reveal" id="projects"><div className="section-kicker"><span>03</span> SELECTED WORK</div><div className="section-heading"><h2>Ideas made <span className="serif-accent">tangible.</span></h2><p>A selection of independent projects across analytics, machine learning and application development.</p></div><div className="project-grid">{projects.map((project) => <article className="project-card" key={project.n}><div className="project-card-top"><span>{project.n} / 05</span><span className="project-symbol">{project.icon}</span></div><p className="project-type">{project.type}</p><h3>{project.name}</h3><p className="project-description">{project.description}</p><div className="project-stack">{project.stack}</div><div className="project-card-line"/></article>)}</div></section>

      <section className="section page-width reveal" id="skills"><div className="section-kicker"><span>04</span> MY TOOLKIT</div><div className="section-heading"><h2>Tools for <span className="serif-accent">meaningful impact.</span></h2><p>A practical mix of engineering, modeling and communication skills.</p></div><div className="skills-grid">{skillGroups.map(([name, detail], i) => <article className="skill-card" key={name}><span>0{i + 1}</span><h3>{name}</h3><p>{detail}</p></article>)}</div></section>

      <section className="education-band page-width reveal"><div><p className="section-kicker">05 / EDUCATION</p><h2>Learning never<br/><span className="serif-accent">stops evolving.</span></h2></div><div className="education-detail"><span className="education-mark">FU</span><div><h3>Fairfield University</h3><p>Master of Science in Data Science</p><span>Fairfield, Connecticut · May 2026</span></div></div></section>

      <section className="contact-section page-width reveal" id="contact"><p className="eyebrow">HAVE A CHALLENGE IN MIND?</p><h2>Let’s build something<br/><span className="serif-accent">intelligent together.</span></h2><p>Open to Research Data Scientist, Data Scientist and Machine Learning opportunities, especially in healthcare analytics, statistical modeling and applied AI.</p><div className="contact-actions"><a className="button button-primary" href="mailto:obedrahman26@gmail.com">Start a conversation <ArrowUpRight size={17}/></a><a className="social-link" href="https://www.linkedin.com/in/obed-ur-rahman-16377622a/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={14}/></a></div></section>

      <footer className="footer page-width"><a className="brand" href="#top">OBED<span>.</span></a><span>Designed with purpose · © {new Date().getFullYear()} Obed Ur Rahman</span><a href="#top">Back to top ↑</a></footer>
    </main>
  );
}


