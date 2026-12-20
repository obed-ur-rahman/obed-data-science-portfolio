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
