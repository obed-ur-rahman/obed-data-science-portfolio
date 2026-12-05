import { ArrowUpRight, Download, Mail, Linkedin, MapPin } from 'lucide-react';
import Image from 'next/image';

const experience = [
  { role: 'Senior Data Scientist', company: 'NYU Langone Health', date: 'Sep 2025 — Present', detail: 'Build AI/ML, NLP and generative AI solutions for healthcare. Developed LLM applications that extract and summarize unstructured clinical documentation and EHR content (~18% higher extraction accuracy) and RAG workflows with LangChain, embeddings and vector databases (~25% higher retrieval accuracy, 30% less search time). Applied NLP to clinical text classification, medical entity recognition and summarization, and productionized models with MLflow, Docker, Git and CI/CD (~20% faster deployment).', tools: 'Python · SQL · TensorFlow · PyTorch · scikit-learn · LLMs · OpenAI APIs · LangChain · RAG · Vector databases · NLP · MLflow · Docker' },
  { role: 'Data Scientist', company: 'MUFG', date: 'Aug 2022 — Jul 2024', detail: 'Predictive modelling and statistical analysis for credit risk, consumer lending and portfolio analytics across PD, EAD, LGD, roll-rate, vintage and survival-analysis measures (~12% higher prediction accuracy). Engineered features with Python, SQL and Spark, led model validation and anomaly investigation (~15% better model performance), and improved Informatica data pipelines (~20% better data quality, 25% faster processing).', tools: 'Python · SQL · Apache Spark · PostgreSQL · Informatica PowerCenter · Tableau' },
  { role: 'Data Scientist', company: 'IKEA', date: 'Mar 2021 — Jul 2022', detail: 'Built classification, regression, clustering and forecasting models on customer, sales and operational data (~12% higher forecast accuracy). Ran EDA, feature engineering and data-quality checks, and delivered Power BI and Tableau dashboards that cut reporting time by ~30%.', tools: 'Python · SQL · pandas · NumPy · scikit-learn · XGBoost · Tableau · Power BI' },
];

const projects = [
  { name: 'Retail Demand Forecasting & Inventory Analytics', type: 'Forecasting', detail: 'End-to-end demand forecasting on Walmart retail data: demand-pattern analysis, feature engineering, and forecasting to support inventory planning.', tools: 'Python · SQL · pandas · NumPy · Spark' },
  { name: 'Hybrid Product Recommendation Engine', type: 'Recommender systems', detail: 'Hybrid recommendation engine that blends SVD matrix-factorization predictions with other models using NNLS weights, with cold-start handling.', tools: 'Python · SVD / matrix factorization · NNLS' },
  { name: 'Retail Sales Analytics Pipeline', type: 'Analytics engineering', detail: 'Analytics pipeline that turns retail sales data into Power BI dashboards for business reporting.', tools: 'Python · DuckDB · Power BI' },
  { name: 'Computer Vision Suite', type: 'Computer vision', detail: 'Real-time computer vision applications, including hand-gesture recognition, object detection and an air-canvas drawing tool.', tools: 'Python · OpenCV' },
  { name: 'Bank Management System', type: 'Web application', detail: 'Bank management web application built with Flask and deployed on Render.', tools: 'Python · Flask · Render' },
];

const skills = [
  ['Programming', 'Python, SQL, R, Scala, Java'],
  ['Generative AI & NLP', 'LLMs, RAG, LangChain, embeddings, vector databases, OpenAI APIs, prompt engineering, LLM evaluation, Hugging Face Transformers, NER, text classification, summarization'],
  ['Machine learning', 'Classification, regression, clustering, gradient boosting (XGBoost), random forests, deep learning, feature engineering, model validation'],
  ['Forecasting & risk', 'Time-series forecasting, demand planning, credit risk (PD, EAD, LGD), roll-rate, vintage and survival analysis'],
  ['Data engineering', 'Apache Spark, PySpark, Databricks, Kafka, Informatica PowerCenter, ETL/ELT, PostgreSQL, Snowflake'],
  ['Libraries & BI', 'pandas, NumPy, scikit-learn, XGBoost, TensorFlow, PyTorch, Tableau, Power BI'],
  ['MLOps & cloud', 'Git, Docker, Kubernetes, MLflow, CI/CD, model monitoring, AWS, Azure, Google Cloud'],
];

export default function Home() {
  return <main>
    <header className="site-header wrap">
      <a className="wordmark" href="#top">OBED UR RAHMAN<span>.</span></a>
      <nav aria-label="Main navigation"><a href="#about">About</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#contact">Contact</a></nav>
      <a className="header-link" href="mailto:obedurrahman984977@gmail.com">Get in touch <ArrowUpRight size={15}/></a>
    </header>

    <section className="intro wrap" id="top">
      <div className="intro-copy">
        <p className="overline">DATA SCIENCE · MACHINE LEARNING · GENERATIVE AI</p>
        <h1>Obed Ur Rahman</h1>
        <p className="role-line">Senior Data Scientist building machine learning, NLP and generative AI solutions across healthcare, financial services and retail.</p>
        <p className="intro-text">I turn complex and unstructured data, from clinical notes to credit portfolios, into models and tools that people can use for real decisions: LLM and RAG systems, predictive models, forecasts and clear dashboards.</p>
        <div className="intro-links"><a className="solid-link" href="#experience">Explore my experience <ArrowUpRight size={16}/></a><a className="text-link" href="/resume.pdf" download><Download size={16}/> Download résumé</a></div>
        <div className="location"><MapPin size={15}/> New York, United States <span>·</span> <a href="mailto:obedurrahman984977@gmail.com">obedurrahman984977@gmail.com</a></div>
      </div>
      <aside className="intro-note"><Image className="profile-photo" src="/obed-profile.jpeg" alt="Obed Ur Rahman, professional portrait" width={420} height={560} priority/><span className="note-label">CURRENT FOCUS</span><p>Healthcare AI<br/>LLMs &amp; RAG<br/>Clinical NLP<br/>Risk &amp; forecasting</p><span className="note-rule"/><span className="note-small">M.S. Data Science<br/>Fairfield University</span></aside>
    </section>

    <div className="fact-strip"><div className="wrap facts"><div><strong>4+ years</strong><span>Professional data science experience</span></div><div><strong>Healthcare · Finance · Retail</strong><span>Industry experience</span></div><div><strong>M.S.</strong><span>Data Science · Fairfield University</span></div></div></div>

    <section className="section wrap" id="about"><div className="section-head"><span>01</span><p>ABOUT</p></div><div className="about-grid"><h2>Analytical by nature.<br/><i>Practical by design.</i></h2><div className="body-copy"><p>I am a Senior Data Scientist at NYU Langone Health, where I build LLM, RAG and NLP solutions that make clinical documentation and electronic health record content easier to search, summarize and use.</p><p>Before that, I worked on credit-risk and portfolio analytics at MUFG and on customer, sales and forecasting models at IKEA. Across all three, I enjoy the full lifecycle: understanding the question, preparing reliable data, testing the right approach, deploying it, and explaining what the results mean to technical and business stakeholders.</p><p>Alongside industry work, I supported programming and algorithms courses as a Teaching Assistant and Graduate Assistant at Fairfield University.</p></div></div></section>

    <section className="section wrap" id="experience"><div className="section-head"><span>02</span><p>EXPERIENCE</p></div><h2 className="section-title">Professional experience</h2><div className="experience-list">{experience.map((item) => <article className="experience-item" key={item.company}><div className="experience-company">{item.company}</div><div className="experience-detail"><h3>{item.role}</h3><p>{item.detail}</p><div className="tools-line">{item.tools}</div></div><time>{item.date}</time></article>)}</div><div className="university-row"><div><h3>Fairfield University</h3><p>Teaching Assistant · Graduate Assistant, International Studies Program</p></div><p>Python programming, fundamentals of programming, algorithms, student support and program coordination.</p></div></section>

    <section className="section wrap" id="projects"><div className="section-head"><span>03</span><p>PROJECTS</p></div><div className="work-heading"><h2 className="section-title">Selected projects</h2><p>Independent projects in forecasting, recommender systems, analytics engineering, computer vision and web development.</p></div><div className="work-list">{projects.map((item, i) => <article className="work-item" key={item.name}><span className="work-number">0{i+1}</span><div><p className="work-type">{item.type.toUpperCase()}</p><h3>{item.name}</h3><p className="work-description">{item.detail}</p><div className="tools-line">{item.tools}</div></div><span className="work-status">Personal project</span></article>)}</div></section>

    <section className="section wrap" id="skills"><div className="section-head"><span>04</span><p>TOOLKIT</p></div><h2 className="section-title">Skills & tools</h2><div className="skills-list">{skills.map(([name, detail], i)=><div className="skill-row" key={name}><span>0{i+1}</span><h3>{name}</h3><p>{detail}</p></div>)}</div></section>

    <section className="education wrap"><div className="section-head"><span>05</span><p>EDUCATION</p></div><div className="education-row"><div><h3>M.S. in Data Science</h3><p>Fairfield University · Connecticut, United States · May 2026</p></div></div><div className="education-row" style={{marginTop: 25}}><div><h3>B.Tech in Computer Science</h3><p>Sreyas Institute of Engineering and Technology · Hyderabad, India</p></div></div></section>

    <section className="contact wrap" id="contact"><p className="overline">CONTACT</p><h2>Let’s talk about<br/>good data work.</h2><p className="contact-copy">Open to Senior Data Scientist, ML Engineer and GenAI roles, and to conversations about data science, machine learning and analytics.</p><a className="solid-link" href="mailto:obedurrahman984977@gmail.com">Email Obed <ArrowUpRight size={16}/></a><div className="social-links"><a href="mailto:obedurrahman984977@gmail.com"><Mail size={16}/> Email</a><a href="https://www.linkedin.com/in/obed-ur-rahman-16377622a/" target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a></div></section>
    <footer className="wrap"><span>© {new Date().getFullYear()} Obed Ur Rahman</span><span>Personal portfolio · Last updated December 2026</span></footer>
  </main>;
}
