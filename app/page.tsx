import { ArrowUpRight, Download, Mail, Linkedin, MapPin } from 'lucide-react';
import Image from 'next/image';

const experience = [
  {
    role: 'Data Scientist',
    company: 'Humana',
    date: 'Sep 2025 — Present',
    domain: 'Healthcare | Agentic AI | LLM and RAG Systems',
    detail:
      'Designed and implemented an enterprise RAG-based LLM system using LangChain, LangGraph and AWS Bedrock, building the pipeline from data ingestion and embeddings through vector retrieval and generation. Integrated OpenAI, Anthropic and Bedrock APIs with enterprise healthcare data sources. Developed multi-step reasoning agents with tool calling, memory and routing logic, reducing analyst research turnaround by four business days. Built LLM evaluation and benchmarking frameworks for performance, hallucination and response quality; prompt optimization improved content classification accuracy by 17%. Established responsible AI controls, safety checks, guardrails, observability and monitoring, and mentored junior AI engineers.',
    tools:
      'Python · LangChain · LangGraph · AWS Bedrock · OpenAI · Anthropic · RAG · Vector Search · Embeddings · LLM Evaluation · Responsible AI',
  },
  {
    role: 'Data Scientist',
    company: 'Capital One',
    date: 'Mar 2025 — Aug 2025',
    domain: 'Financial Services | LLM Applications | Generative AI',
    detail:
      'Developed LLM-powered AI solutions using LangChain and OpenAI APIs, including ingestion, embedding and retrieval pipelines connected to enterprise data sources. Implemented tool calling and API integrations for multi-step workflow automation. Benchmarked open-source and closed LLMs against classical machine-learning baselines using few-shot classification and chain-of-thought prompting. Translated business challenges into AI/ML solution components and presented findings to technical and non-technical audiences, contributing to a 19% increase in engagement response rates. Contributed to responsible AI governance, safety checks and compliance controls.',
    tools:
      'Python · LangChain · OpenAI APIs · LLMs · Prompt Engineering · RAG · Embeddings · Few-shot Classification · Responsible AI',
  },
  {
    role: 'Data Scientist',
    company: 'MUFG',
    date: 'Aug 2022 — Jul 2024',
    domain: 'Financial Services | NLP | Data Engineering',
    detail:
      'Built foundational AI pipeline infrastructure and NLP solutions in Python, developing text-classification, embedding and entity-extraction workflows. Built scalable data pipelines using Python, SQL and Apache Spark on Databricks, preparing and indexing datasets for machine-learning model training, developing ETL workflows and integrating model outputs into enterprise operational systems. Experimented with emerging open-source models and retrieval techniques and contributed to internal knowledge sharing on GenAI and LLM developments.',
    tools:
      'Python · SQL · Apache Spark · Databricks · NLP · Text Classification · Embeddings · Entity Extraction · ETL',
  },
  {
    role: 'Data Scientist',
    company: 'HDFC Bank',
    date: 'Mar 2021 — Jul 2022',
    domain: 'Retail Banking | Analytics | Machine Learning',
    detail:
      'Delivered analytical solutions for retail banking product and strategy teams by gathering requirements, designing AI/ML solution components and presenting findings to non-technical stakeholders. Developed NLP and text-classification workflows in Python and ETL pipelines on Databricks to prepare datasets for machine-learning model training. Collaborated with data engineers, product managers and business stakeholders, documenting reusable patterns and methodologies.',
    tools:
      'Python · SQL · Databricks · NLP · Text Classification · ETL · Machine Learning · Stakeholder Collaboration',
  },
];

const projects = [
  {
    name: 'Retail Demand Forecasting & Inventory Analytics',
    type: 'Forecasting',
    detail:
      'End-to-end demand forecasting on retail data, including demand-pattern analysis and feature engineering to support inventory planning.',
    tools: 'Python · SQL · pandas · NumPy · Spark',
  },
  {
    name: 'Hybrid Product Recommendation Engine',
    type: 'Recommender systems',
    detail:
      'Hybrid recommendation engine combining SVD matrix-factorization predictions with additional models and cold-start handling.',
    tools: 'Python · SVD / Matrix Factorization · NNLS',
  },
  {
    name: 'Retail Sales Analytics Pipeline',
    type: 'Analytics engineering',
    detail:
      'Analytics pipeline that transforms retail sales data into Power BI dashboards for business reporting.',
    tools: 'Python · DuckDB · Power BI',
  },
  {
    name: 'Computer Vision Suite',
    type: 'Computer vision',
    detail:
      'Computer-vision applications including hand-gesture recognition, object detection and an air-canvas drawing tool.',
    tools: 'Python · OpenCV',
  },
  {
    name: 'Bank Management System',
    type: 'Web application',
    detail:
      'Bank management web application built with Flask and deployed on Render.',
    tools: 'Python · Flask · Render',
  },
];

const skills = [
  ['Programming & analytics', 'Python, SQL, R, pandas, NumPy, scikit-learn, XGBoost, statsmodels'],
  ['Agentic AI & LLMs', 'LLMs, Agentic AI, multi-step reasoning agents, LangChain, LangGraph, tool calling, memory and routing logic'],
  ['RAG & NLP', 'RAG, vector search, embeddings, knowledge retrieval, text classification, entity extraction, sentiment analysis'],
  ['LLM platforms & techniques', 'OpenAI, Anthropic/Claude, Hugging Face, AWS Bedrock, prompt engineering, few-shot prompting, fine-tuning concepts'],
  ['Machine learning & statistics', 'Random Forest, XGBoost, GLMs, classification, regression, anomaly detection, feature engineering, predictive modeling, A/B testing, causal inference'],
  ['Data engineering', 'Apache Spark, Apache Airflow, Databricks, ETL pipelines, large-scale data pipelines, API development, microservices integration'],
  ['Cloud & databases', 'AWS SageMaker, Athena, Bedrock, S3, Azure, Snowflake, BigQuery'],
  ['Model quality & delivery', 'Model evaluation and benchmarking, deployment and monitoring, computational reproducibility, Responsible AI, governance, guardrails'],
  ['Visualization & collaboration', 'Tableau, Power BI, Looker, technical documentation, stakeholder communication, mentoring'],
];

export default function Home() {
  return (
    <main>
      <header className="site-header wrap">
        <a className="wordmark" href="#top">OBED UR RAHMAN<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-link" href="mailto:obedurrahman984977@gmail.com">
          Get in touch <ArrowUpRight size={15} />
        </a>
      </header>

      <section className="intro wrap" id="top">
        <div className="intro-copy">
          <p className="overline">DATA SCIENCE · AGENTIC AI · GENERATIVE AI</p>
          <h1>Obed Ur Rahman</h1>
          <p className="role-line">
            Data Scientist | AI/ML Engineer | Agentic AI and LLM Systems
          </p>
          <p className="intro-text">
            I build AI/ML solutions, LLM-powered applications, RAG architectures
            and autonomous multi-step AI workflows. My experience spans
            healthcare and regulated financial services, with a focus on
            reliable pipelines, model evaluation and practical enterprise use.
          </p>
          <div className="intro-links">
            <a className="solid-link" href="#experience">
              Explore my experience <ArrowUpRight size={16} />
            </a>
            <a className="text-link" href="/resume.pdf" download>
              <Download size={16} /> Download résumé
            </a>
          </div>
          <div className="location">
            <MapPin size={15} /> New York, United States <span>·</span>
            <a href="mailto:obedurrahman984977@gmail.com">obedurrahman984977@gmail.com</a>
          </div>
        </div>
        <aside className="intro-note">
          <Image
            className="profile-photo"
            src="/obed-profile.jpeg"
            alt="Obed Ur Rahman, professional portrait"
            width={420}
            height={560}
            priority
          />
          <span className="note-label">CURRENT FOCUS</span>
          <p>Agentic AI<br />LLMs &amp; RAG<br />NLP<br />Model Evaluation</p>
          <span className="note-rule" />
          <span className="note-small">M.S. Data Science<br />Fairfield University</span>
        </aside>
      </section>

      <div className="fact-strip">
        <div className="wrap facts">
          <div><strong>~5 years</strong><span>AI/ML and data science experience</span></div>
          <div><strong>Healthcare · Finance</strong><span>Industry experience</span></div>
          <div><strong>M.S.</strong><span>Data Science · Fairfield University</span></div>
        </div>
      </div>

      <section className="section wrap" id="about">
        <div className="section-head"><span>01</span><p>ABOUT</p></div>
        <div className="about-grid">
          <h2>Building useful AI.<br /><i>Grounded in data.</i></h2>
          <div className="body-copy">
            <p>
              I am a Data Scientist focused on designing, implementing and
              evaluating machine-learning systems, LLM-powered applications,
              retrieval-augmented generation and agentic AI workflows.
            </p>
            <p>
              My professional experience includes healthcare AI at Humana and
              generative AI solutions in financial services at Capital One,
              alongside NLP and data engineering work at MUFG and HDFC Bank.
              I work across the solution lifecycle: understanding requirements,
              preparing data, building and evaluating models, and communicating
              results to technical and business stakeholders.
            </p>
            <p>
              I hold an M.S. in Data Science from Fairfield University, where
              I also supported programming and algorithms courses as a
              Teaching Assistant and Graduate Assistant.
            </p>
          </div>
        </div>
      </section>

      <section className="section wrap" id="experience">
        <div className="section-head"><span>02</span><p>EXPERIENCE</p></div>
        <h2 className="section-title">Professional experience</h2>
        <div className="experience-list">
          {experience.map((item) => (
            <article className="experience-item" key={item.company}>
              <div className="experience-company">{item.company}</div>
              <div className="experience-detail">
                <h3>{item.role}</h3>
                <p className="domain-line"><strong>Domain:</strong> {item.domain}</p>
                <p>{item.detail}</p>
                <div className="tools-line">{item.tools}</div>
              </div>
              <time>{item.date}</time>
            </article>
          ))}
        </div>
        <div className="university-row">
          <div>
            <h3>Fairfield University</h3>
            <p>Teaching Assistant · Graduate Assistant, International Studies Program</p>
          </div>
          <p>
            Programming, Python, algorithms, student support and academic
            program coordination.
          </p>
        </div>
      </section>

      <section className="section wrap" id="projects">
        <div className="section-head"><span>03</span><p>PROJECTS</p></div>
        <div className="work-heading">
          <h2 className="section-title">Selected projects</h2>
          <p>Independent projects in forecasting, recommender systems, analytics engineering, computer vision and web development.</p>
        </div>
        <div className="work-list">
          {projects.map((item, i) => (
            <article className="work-item" key={item.name}>
              <span className="work-number">0{i + 1}</span>
              <div>
                <p className="work-type">{item.type.toUpperCase()}</p>
                <h3>{item.name}</h3>
                <p className="work-description">{item.detail}</p>
                <div className="tools-line">{item.tools}</div>
              </div>
              <span className="work-status">Personal project</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section wrap" id="skills">
        <div className="section-head"><span>04</span><p>TOOLKIT</p></div>
        <h2 className="section-title">Skills &amp; tools</h2>
        <div className="skills-list">
          {skills.map(([name, detail], i) => (
            <div className="skill-row" key={name}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <h3>{name}</h3>
              <p>{detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="education wrap">
        <div className="section-head"><span>05</span><p>EDUCATION</p></div>
        <div className="education-row">
          <div>
            <h3>M.S. in Data Science</h3>
            <p>Fairfield University · Connecticut, United States · May 2026</p>
          </div>
        </div>
      </section>

      <section className="contact wrap" id="contact">
        <p className="overline">CONTACT</p>
        <h2>Let’s talk about<br />building useful AI.</h2>
        <p className="contact-copy">
          Open to Data Scientist, AI/ML Engineer and GenAI opportunities, and
          conversations about agentic AI, LLM systems, machine learning and
          data science.
        </p>
        <a className="solid-link" href="mailto:obedurrahman984977@gmail.com">
          Email Obed <ArrowUpRight size={16} />
        </a>
        <div className="social-links">
          <a href="mailto:obedurrahman984977@gmail.com"><Mail size={16} /> Email</a>
          <a
            href="https://www.linkedin.com/in/obed-ur-rahman-16377622a/"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={16} /> LinkedIn
          </a>
        </div>
      </section>

      <footer className="wrap">
        <span>© {new Date().getFullYear()} Obed Ur Rahman</span>
        <span>Personal portfolio · Updated December 2026</span>
      </footer>
    </main>
  );
}

