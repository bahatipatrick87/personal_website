/**
 * Single source of truth for CV content shown across the site.
 * Keep this in sync with public/Patrick-Bahati-CV.pdf.
 */

export const PROFILE = {
  name: "Patrick Bahati",
  headline: "Data Scientist · Machine Learning · Deep Learning · Generative AI",
  shortTitle: "Data Scientist",
  email: "bahatipatrick87@gmail.com",
  phone: { display: "+39 392 547 3237", href: "tel:+393925473237" },
  location: "Messina, Italy",
  nationality: "Rwandan",
  cvPath: "/Patrick-Bahati-CV.pdf",
  photo: "/patrick-bahati.png",
} as const;

export type Experience = {
  role: string;
  org: string;
  location: string;
  period: string;
  highlights: string[];
};

export const EXPERIENCE: Experience[] = [
  {
    role: "Research Intern, Computational Neuroscience",
    org: "Brian Lab, Università degli Studi di Messina",
    location: "Messina, Italy",
    period: "Mar 2026 – Jun 2026",
    highlights: [
      "Built spiking neural network models in Python with the Brian2 simulator.",
      "Implemented and tested learning rules in which connection strengths change according to the timing of neural activity and a reward signal.",
      "Created reproducible simulation pipelines and visualisations of network activity and learning to support the lab's research.",
    ],
  },
  {
    role: "Business Coach",
    org: "AVSI Foundation",
    location: "Nakivale, Uganda",
    period: "Oct 2023 – Oct 2024",
    highlights: [
      "Advised small and large businesses on growth plans using market research and their own sales and performance data.",
      "Worked with private employers to place job seekers and reported labour-market data for workforce development programmes.",
    ],
  },
  {
    role: "Research Assistant",
    org: "Save the Children",
    location: "Nakivale Refugee Settlement, Uganda",
    period: "Aug 2023",
    highlights: [
      "Collected survey data digitally while protecting the confidentiality of respondents.",
      "Prepared short analytical summaries to support humanitarian programme decisions.",
    ],
  },
  {
    role: "Data Analyst Intern",
    org: "Stratcom Communications and Computer Solutions",
    location: "Uganda",
    period: "Jun 2022 – Sep 2022",
    highlights: [
      "Cleaned and analysed business data and built dashboards and automated reports with Python and BI tools.",
      "Monitored system performance with near real-time data to identify areas for improvement.",
    ],
  },
  {
    role: "Data Clerk and Research Assistant",
    org: "Windle International Uganda",
    location: "Uganda",
    period: "2021 – 2022",
    highlights: [
      "Collected, validated and maintained large field datasets for education research programmes.",
      "Carried out quantitative and qualitative analysis and checked data quality and research compliance.",
    ],
  },
  {
    role: "Community Facilitator",
    org: "Development Response to Displacement Impacts Project",
    location: "Isingiro District, Uganda",
    period: "2019 – 2020",
    highlights: [
      "Led community engagement and capacity-building programmes and tracked programme outcomes for stakeholders.",
    ],
  },
];

export type Education = {
  degree: string;
  school: string;
  location: string;
  period: string;
  note?: string;
};

export const EDUCATION: Education[] = [
  {
    degree: "M.Sc. in Data Science",
    school: "Università degli Studi di Messina",
    location: "Messina, Italy",
    period: "2024 – Present",
    note: "Thesis (in progress): Anomaly Detection in Bearing Vibration Signals Using Spiking Neural Networks. Supervisor: Prof. Dario Bruneo",
  },
  {
    degree: "B.Sc. in Business Information Technology",
    school: "Nkumba University",
    location: "Entebbe, Uganda",
    period: "2020 – 2023",
    note: "CGPA 4.45 / 5.00",
  },
];

/** CEFR levels, matching the CV. */
export const LANGUAGES: { name: string; level: string; pct: number }[] = [
  { name: "Kinyarwanda", level: "Native", pct: 100 },
  { name: "Luganda", level: "C2 · Proficient", pct: 95 },
  { name: "English", level: "C1 · Proficient", pct: 90 },
  { name: "Swahili", level: "C1 · Proficient", pct: 90 },
  { name: "Italian", level: "A2 · Elementary", pct: 35 },
];

export const SKILL_GROUPS: { label: string; items: string[] }[] = [
  { label: "Programming", items: ["Python", "SQL", "Java", "JavaScript"] },
  {
    label: "Machine Learning",
    items: [
      "Scikit-learn",
      "Regression",
      "Classification",
      "Ensemble methods",
      "Anomaly detection",
      "Feature engineering",
      "Model evaluation",
    ],
  },
  {
    label: "Deep Learning",
    items: [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "CNNs",
      "Computer vision (OpenCV)",
      "Federated learning (Flower)",
      "Spiking neural networks (Brian2)",
    ],
  },
  {
    label: "Generative AI",
    items: ["LLM applications", "RAG", "AI agents", "Prompt engineering", "Vector databases", "OpenAI and Gemini APIs"],
  },
  {
    label: "Data Analysis",
    items: ["NumPy", "pandas", "SciPy", "Statistics", "Time-series and signal processing", "Experimental design"],
  },
  {
    label: "Big Data",
    items: ["Apache Spark (PySpark, Spark SQL, Structured Streaming)", "Kafka", "Hadoop", "HBase", "Hive"],
  },
  { label: "Databases", items: ["PostgreSQL", "MySQL", "SQL Server", "Oracle", "MongoDB"] },
  {
    label: "Visualisation",
    items: ["Power BI", "Tableau", "Matplotlib", "Seaborn", "Plotly", "Streamlit", "Excel"],
  },
  { label: "Tools", items: ["Git", "GitHub", "Docker", "Kubernetes", "REST APIs", "n8n"] },
  { label: "Web Development", items: ["React", "Next.js", "Node.js", "HTML/CSS"] },
];

export const PROFESSIONAL_SKILLS: string[] = [
  "Data analysis and reporting",
  "Research and experimentation",
  "Data quality and GDPR compliance",
  "Stakeholder communication",
  "Workflow automation",
];

export const SOFT_SKILLS: string[] = [
  "Clear communication",
  "Problem solving",
  "Teamwork in multicultural teams",
  "Mentoring and coaching",
  "Adaptability",
  "Time management",
];

/** Shorter skill overview for the home page. */
export const TOP_SKILLS: { label: string; items: string[] }[] = [
  { label: "Machine Learning", items: ["Python", "Scikit-learn", "PyTorch", "TensorFlow"] },
  { label: "Deep Learning", items: ["CNNs", "Computer vision", "Federated learning", "Spiking neural networks"] },
  { label: "Generative AI", items: ["LLM applications", "RAG", "AI agents", "n8n"] },
  { label: "Big Data", items: ["PySpark", "Kafka", "Hadoop", "HBase", "Docker"] },
  { label: "Data Analysis", items: ["pandas", "SQL", "Statistics", "Time series"] },
  { label: "Visualisation", items: ["Power BI", "Tableau", "Streamlit", "Plotly"] },
];

export type Project = {
  name: string;
  tech: string[];
  tag: string;
  link?: string;
  /** One-paragraph, plain-language summary used on the home page. */
  summary: string;
  /** Headline result shown as a badge, e.g. { value: "82%", label: "test accuracy" }. */
  metric?: { value: string; label: string };
  highlights: string[];
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    name: "Master's Thesis: Fault Detection in Machines with Spiking Neural Networks",
    tech: ["Python", "Brian2", "NumPy", "SciPy"],
    tag: "Research in progress",
    featured: true,
    summary:
      "A model that learns how a healthy machine vibrates and raises an alarm the moment a fault starts to appear, so problems can be fixed before the machine breaks down.",
    highlights: [
      "Building a spiking neural network that learns the normal vibration pattern of machine bearings.",
      "The model raises an alarm in real time when the vibration pattern changes in a way that signals a fault.",
      "Results will be added after the thesis defence.",
    ],
  },
  {
    name: "Federated Learning for Image Classification",
    metric: { value: "82%", label: "test accuracy" },
    tech: ["Python", "PyTorch", "Flower", "pandas", "Matplotlib"],
    tag: "Federated Learning",
    link: "https://github.com/bahatipatrick87/Comparing_Federated_aggregation_strategies",
    featured: true,
    summary:
      "Trained one image-recognition model across 8 devices without their data ever leaving the device, and showed how to keep it accurate when one device sends bad updates.",
    highlights: [
      "Trained a residual CNN on CIFAR-10 across 8 simulated clients holding private, non-identical data, reaching 82% test accuracy.",
      "Compared standard averaging with a median-based method for combining the clients' updates.",
      "With one corrupted client, the median-based method kept 64% accuracy while standard averaging fell to 10%.",
      "Automated the collection of accuracy, loss, timing and CPU metrics with a reusable pandas and Matplotlib report.",
    ],
  },
  {
    name: "Real-Time Credit Card Fraud Detection",
    metric: { value: "<2s", label: "to flag a payment" },
    tech: ["PySpark", "Kafka", "Hadoop", "Docker", "Streamlit", "Plotly"],
    tag: "Big Data & ML",
    featured: true,
    summary:
      "A system that checks card payments as they happen and flags likely fraud in under 2 seconds, with a live dashboard. Tested on more than 280,000 transactions.",
    highlights: [
      "Processed more than 280,000 transactions with Spark Structured Streaming and Kafka at under 2 seconds of latency, with batch analytics on Hadoop.",
      "Trained Random Forest and Logistic Regression classifiers in Spark MLlib on imbalanced data, focusing on catching fraudulent transactions.",
      "Built a live Streamlit and Plotly dashboard, packaged with Docker Compose.",
    ],
  },
  {
    name: "Hybrid Parallel Image Processing Pipeline",
    metric: { value: "3.17×", label: "faster on 8 processes" },
    tech: ["Python", "C++", "MPI", "OpenCL", "OpenMP", "NumPy", "pytest"],
    tag: "High-Performance Computing",
    link: "https://github.com/bahatipatrick87/HpcFinalProject",
    featured: true,
    summary:
      "Processes 54,597 satellite images by sharing the work between several computers, the graphics card and many processor cores, reaching more than 10,000 images per second.",
    highlights: [
      "Each image goes through four steps: loading, frequency analysis (2-D FFT), filtering and feature extraction.",
      "Splits the dataset across processes with MPI, runs the FFT and filtering on the GPU with custom OpenCL code, and extracts features with multi-threaded C++ (OpenMP).",
      "Inside each process, loading, GPU work and CPU work overlap, which makes the pipeline up to 3.5 times faster than running the steps one after another.",
      "Reached a 3.17 times speedup on 8 processes; the GPU FFT is about 4.5 times faster than NumPy.",
      "Results match the sequential version to within one millionth, checked by 27 automated tests. High Performance Computing course project, Università degli Studi di Messina, 2026.",
    ],
  },
  {
    name: "Plant Disease Detection",
    metric: { value: "~91%", label: "test accuracy" },
    tech: ["TensorFlow", "Keras", "Python"],
    tag: "Deep Learning",
    featured: true,
    summary: "An image model that recognises 38 plant diseases from a photo of a leaf, trained on more than 70,000 images.",
    highlights: [
      "Trained a CNN to classify 38 plant diseases from more than 70,000 images.",
      "Reduced overfitting with data augmentation, dropout, batch normalisation and early stopping.",
      "Reached about 91% accuracy on held-out test images.",
    ],
  },
  {
    name: "AI Customer Support Assistant",
    metric: { value: "RAG", label: "knowledge-base answers" },
    tech: ["n8n", "OpenAI", "Supabase", "Airtable", "Zendesk"],
    tag: "Generative AI",
    link: "https://github.com/bahatipatrick87/n8n-workflows",
    featured: true,
    summary:
      "An AI assistant that answers customer questions from a company's own documents, sorts support tickets and passes difficult cases to a person.",
    highlights: [
      "Built a support assistant that answers questions from a knowledge base using retrieval-augmented generation.",
      "Classifies incoming tickets, logs them in Airtable and escalates complex cases to Zendesk.",
    ],
  },
  {
    name: "Big Data Analytics on FDA Adverse-Event Reports",
    featured: true,
    metric: { value: "149,945", label: "reports loaded" },
    tech: ["Hadoop", "HBase", "Docker", "Python"],
    tag: "Big Data",
    link: "https://github.com/bahatipatrick87/hbase_project_big_data",
    summary:
      "A big-data system that stores and searches almost 150,000 US FDA reports of health problems linked to foods, supplements and cosmetics.",
    highlights: [
      "Set up a multi-node Hadoop and HBase cluster in Docker to store and query real FDA adverse-event data.",
      "Wrote a Python ETL pipeline that loaded 149,945 reports and 233,821 product records.",
      "Designed the database schema and handled queries and cluster administration through the HBase shell.",
    ],
  },
  {
    name: "Reward-Based Learning in a Spiking Neural Network",
    tech: ["Brian2", "Python"],
    tag: "Neuroscience",
    summary:
      "Spiking neural network in which connections strengthen or weaken based on the timing of activity and a reward signal.",
    highlights: [
      "Built a spiking neural network with excitatory and inhibitory neurons.",
      "Implemented learning rules driven by the timing of neural activity and a reward signal.",
      "Visualised how the network's connections changed during learning.",
    ],
  },
  {
    name: "Multi-Agent Marketing Content Generator",
    tech: ["n8n", "Google Gemini", "Google Docs"],
    tag: "Generative AI",
    link: "https://github.com/bahatipatrick87/n8n-workflows",
    summary: "Workflow in which separate AI agents plan a campaign, write the content and review its quality.",
    highlights: [
      "Built a workflow in which separate AI agents plan a campaign, write the content and review its quality.",
      "Saves the final brand strategy and editorial plan to Google Docs automatically.",
    ],
  },
  {
    name: "Eventligo: Event Discovery Platform",
    tech: ["React", "Node.js"],
    tag: "Web Development",
    link: "https://github.com/bahatipatrick87/EventLingo-plateform",
    summary: "Web platform for discovering, creating and managing events.",
    highlights: [
      "Co-designed and built a web platform for discovering, creating and managing events.",
      "Built backend and data-handling parts for user registration, event workflows and activity logging.",
      "Worked in a cross-functional team using Git and agile practices.",
    ],
  },
  {
    name: "Operational Monitoring Dashboard",
    tech: ["Python", "Power BI", "SQL"],
    tag: "Analytics",
    summary: "Interactive dashboard for tracking operational KPIs in near real time.",
    highlights: [
      "Designed an interactive dashboard to support operational decisions and KPI tracking.",
      "Combined live operational data into clear visuals for decision-makers.",
    ],
  },
  {
    name: "Image Processing Toolkit",
    tech: ["Python", "NumPy", "OpenCV", "Matplotlib"],
    tag: "Computer Vision",
    link: "https://github.com/bahatipatrick87/ImageProcessingManipulator",
    summary: "Python application for image filtering, transformation and feature extraction.",
    highlights: [
      "Developed a Python application for image filtering, transformation and feature extraction.",
      "Implemented frequency-domain transformations and image manipulation algorithms.",
    ],
  },
];

/** Broad topics used by the projects-page filter, keyed by project tag. */
export const PROJECT_TOPICS: Record<string, string> = {
  "Research in progress": "Research",
  Neuroscience: "Research",
  "Federated Learning": "Machine Learning",
  "Deep Learning": "Machine Learning",
  "Computer Vision": "Machine Learning",
  "Big Data & ML": "Big Data",
  "Big Data": "Big Data",
  "High-Performance Computing": "Big Data",
  "Generative AI": "Generative AI",
  Analytics: "Analytics & Web",
  "Web Development": "Analytics & Web",
};

/** Plain-language areas of work shown on the home page. */
export const FOCUS_AREAS: { title: string; desc: string }[] = [
  {
    title: "Machine learning",
    desc: "Building models that learn from past data to make predictions, such as spotting fraud or classifying images.",
  },
  {
    title: "Deep learning and computer vision",
    desc: "Teaching computers to recognise what is in an image, from plant diseases to everyday objects.",
  },
  {
    title: "Generative AI",
    desc: "Assistants that answer questions from a company's own documents and automate repetitive work.",
  },
  {
    title: "Big and real-time data",
    desc: "Pipelines that handle millions of records and react to new data within seconds.",
  },
  {
    title: "Data analysis and dashboards",
    desc: "Cleaning data, finding what matters in it and presenting it in clear reports and dashboards.",
  },
  {
    title: "Brain-inspired AI",
    desc: "Spiking neural networks: energy-efficient models that work more like the brain, used in my thesis.",
  },
];

/** Dated milestones for the "Recent updates" timeline. Newest first. */
export const UPDATES: { date: string; text: string }[] = [
  { date: "Now", text: "Writing my M.Sc. thesis on detecting machine faults from vibration data with spiking neural networks." },
  { date: "Oct 2026", text: "Completed Supervised Machine Learning: Regression and Classification (DeepLearning.AI and Stanford Online)." },
  { date: "Sep 2026", text: "Completed the AI and Business Automation programme (ReadyForIT, Fondazione Italiana Accenture)." },
  { date: "2026", text: "Built a parallel image-processing pipeline that handles more than 10,000 satellite images per second." },
  { date: "Jun 2026", text: "Finished my research internship in computational neuroscience at the Brian Lab, University of Messina." },
  { date: "Sep 2024", text: "Started the M.Sc. in Data Science at the Università degli Studi di Messina." },
];
