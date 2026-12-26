// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: "Aryan Samant",
  cafe: "Aryan's Espresso",
  role: "Data scientist & ML engineer",
  location: "Buffalo, NY",
  email: "aryansamant18@gmail.com",
  linkedin: "https://www.linkedin.com/in/aryan-samant-729467224/",
  github: "https://github.com/Aryansamant",
  resume: "/resume.pdf",
  intro:
    "I'm finishing an M.S. in Data Science at the University at Buffalo. I build synthetic-data GANs for healthcare research, on-device AI for iOS, and Spark pipelines that feed models LLM agents can call.",
};

export type MenuSection = { name: string; note: string; items: string[] };

export const menu: MenuSection[] = [
  { name: "Espresso bar", note: "Languages, the base of every drink", items: ["SQL", "Python", "R", "TypeScript", "Swift"] },
  {
    name: "Signature ML lattes",
    note: "Machine learning & AI",
    items: ["scikit-learn", "XGBoost", "PyTorch", "TensorFlow", "Spark MLlib", "MLflow", "GANs", "Random Forest", "LLM agents", "MCP servers", "Dialogflow chatbots", "RAG (BM25 + embeddings)", "Core ML", "Computer vision"],
  },
  { name: "Cold brew", note: "Data engineering, steeped slow", items: ["Databricks", "Apache Spark (PySpark)", "Delta Lake medallion", "ETL / ELT pipelines"] },
  { name: "Pour-overs", note: "Cloud & DevOps", items: ["Git", "GitHub", "Docker", "FastAPI", "AWS (EC2, S3)", "Google Cloud"] },
  { name: "From the bakery", note: "Databases & web", items: ["PostgreSQL", "Supabase", "REST APIs", "Next.js", "React", "Node.js"] },
  { name: "Tasting flights", note: "Analytics & experimentation", items: ["A/B testing", "Hypothesis testing", "Pandas", "NumPy", "Power BI", "Tableau", "Streamlit"] },
];

export type Project = {
  name: string;
  short: string;
  kicker: string;
  stat: string;
  statLabel: string;
  unit: string;
  dates: string;
  stack: string[];
  points: string[];
  link?: string;
  color: "cream" | "sky" | "char";
};

export const projects: Project[] = [
  {
    name: "ExGAN-MA-joint: synthetic prolonged-stay patients",
    short: "ExGAN-MA",
    kicker: "Research special",
    stat: "6.33 / 7",
    unit: "quality targets met",
    statLabel: "quality targets met, vs. 3.67 for the best baseline",
    dates: "Oct 2026 – present",
    stack: ["PyTorch", "GANs", "Synthea", "MIMIC-IV"],
    points: [
      "Mode-aware extreme-value GAN that adds subgroup conditioning, a consistency penalty and length-of-stay-aware sampling to ExGAN.",
      "Cut extreme-end subgroup error about 10× (0.138 → 0.014) with a 7-target evaluation framework, benchmarking 6 generators on 22,685 Synthea inpatient stays.",
      "Distance-to-closest-record ratio of 0.999 (vs. 0.49 for SMOTE-NC): realistic patients without copying real records.",
      "Now testing RAIM baselines on MIMIC-IV to predict prolonged stays (> 13.99 days, 4.4% of stays).",
    ],
    color: "cream",
  },
  {
    name: "AccessLens: on-device AI accessibility assistant",
    short: "AccessLens",
    kicker: "New on the menu",
    stat: "100%",
    unit: "Recall@5 on-device",
    statLabel: "Recall@5 with hybrid BM25 + embedding retrieval",
    dates: "Nov – Dec 2026",
    stack: ["Swift", "SwiftUI", "Core ML", "Foundation Models", "RAG", "Vision"],
    points: [
      "On-device RAG pipeline with hybrid BM25 + semantic retrieval and conversational context: 100% Recall@5, 1.0 MRR.",
      "Structured generation and evidence validation cut unsupported claims from 22.2% to 0%.",
      "Real-time computer vision with Core ML, Vision and AVFoundation at 11.88 ms mean latency.",
      "Accessible document reader with Apple Vision OCR, text-to-speech and VoiceOver support.",
    ],
    link: "https://github.com/Aryansamant/AccessLens",
    color: "sky",
  },
  {
    name: "NY flight delay prediction & MLOps pipeline",
    short: "Flight delays",
    kicker: "House favourite",
    stat: "0.76",
    unit: "ROC-AUC, 309k flights",
    statLabel: "ROC-AUC on 309,108 NY flights, vs. 0.68 for logistic regression",
    dates: "Apr – May 2026",
    stack: ["PySpark", "Databricks", "XGBoost", "MLflow", "MCP"],
    points: [
      "Benchmarked 6 classifiers and picked XGBoost: ROC-AUC 0.76 with 67% recall.",
      "Databricks Delta Lake medallion pipeline removed 6,916 duplicates and joined hourly weather for 5 airports at a 99.82% match rate.",
      "Deployed the model as an MCP server tool so LLM agents can request live delay predictions.",
    ],
    link: "https://github.com/Aryansamant/NY-flight-delay-project",
    color: "char",
  },
];

export type Repo = { name: string; lang: string; about: string; link: string };

export const repos: Repo[] = [
  { name: "Fraud detection pipeline", lang: "Python", about: "Real-time fraud detection with Kafka, ML and FastAPI.", link: "https://github.com/Aryansamant/fraud-detection-pipeline" },
  {
    name: "Healthcare length-of-stay prediction",
    lang: "Jupyter",
    about: "MLP, LSTM, causal attention and Word2Vec-enhanced networks with patient-level data splits and tuning.",
    link: "https://github.com/Aryansamant/healthcare-length-of-stay-predictio",
  },
  { name: "Retina eye detection", lang: "Python", about: "Retina image detection project.", link: "https://github.com/Aryansamant/Retina-eye-detection" },
  { name: "Housing analysis", lang: "Jupyter", about: "Fall 2025 final project.", link: "https://github.com/Aryansamant/housing_fall_2025" },
];

export type Job = { role: string; org: string; place: string; dates: string; points: string[] };

export const jobs: Job[] = [
  {
    role: "Graduate research assistant",
    org: "University at Buffalo, SUNY",
    place: "Buffalo, NY",
    dates: "Oct 2026 – present",
    points: [
      "Built ExGAN-MA-joint, a mode-aware extreme-value GAN for synthetic prolonged-stay patients (6.33 of 7 quality targets across 3 seeds).",
      "Designed a 7-target evaluation scorecard with privacy and fidelity checks; benchmarked 6 generators on 22,685 inpatient stays.",
      "Implementing RAIM baselines on MIMIC-IV for prolonged length-of-stay prediction.",
    ],
  },
  {
    role: "Data analyst intern",
    org: "Tachion Electricals and Controls",
    place: "Navi Mumbai, India",
    dates: "Jan – Apr 2025",
    points: [
      "SQL workflows feeding Power BI and Tableau dashboards on shipment performance, customer metrics and logistics KPIs.",
      "Random Forest model predicting customer behaviour at 84.27% accuracy.",
      "AI support chatbot with Dialogflow and Kommunicate, plus full-stack features in React and Node.js.",
    ],
  },
];

export const education = [
  {
    school: "University at Buffalo, SUNY",
    degree: "M.S. Engineering Science, Data Science",
    dates: "Dec 2026",
    detail: "ETL pipelines, data modelling & query languages, large language models, reinforcement learning, healthcare analytics & AI",
  },
  { school: "University of Mumbai", degree: "B.E. Artificial Intelligence & Machine Learning", dates: "May 2025", detail: "" },
];

export const board = {
  certs: ["Claude Code in Action — Anthropic", "AI Capabilities & Limitations — Anthropic", "Supervised ML — Stanford (Coursera)", "Advanced Learning Algorithms — Stanford (Coursera)"],
  wins: [
    "5th place at the Supermind Hackathon, an all-India national hackathon",
    "Competed in Turing Cup 2023 (CodeChef SIESGST)",
    "Training & placement admin: ran 20+ campus placement drives with company HR teams",
  ],
};
