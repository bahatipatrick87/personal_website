/**
 * Single source of truth for CV content shown across the site.
 * Keep this in sync with public/Patrick-Bahati-CV.pdf.
 */

export const PROFILE = {
  name: "Patrick Bahati",
  headline: "Data Scientist · AI & Automation · SAP ABAP",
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
    role: "Computational Neuroscience Research Intern",
    org: "Università degli Studi di Messina — Brian Lab",
    location: "Messina, Italy",
    period: "Mar 2026 – Jun 2026",
    highlights: [
      "Implemented biologically inspired Spiking Neural Networks (SNNs) using the Brian2 simulator.",
      "Developed and simulated Leaky Integrate-and-Fire (LIF) and conductance-based neuron models.",
      "Designed Spike-Timing-Dependent Plasticity (STDP) and Reward-Modulated STDP (R-STDP) learning systems.",
      "Investigated excitatory/inhibitory synaptic dynamics and eligibility trace mechanisms.",
      "Visualized membrane voltage, synaptic conductance, and adaptive weight changes, including LTP and LTD.",
      "Built end-to-end experimental SNN simulation pipelines for computational neuroscience research.",
    ],
  },
  {
    role: "Business Coach",
    org: "AVSI Foundation",
    location: "Nakivale, Isingiro District, Uganda",
    period: "Oct 2023 – Oct 2024",
    highlights: [
      "Mentored micro and large enterprises using data-informed business growth strategies.",
      "Conducted market and performance analysis to support sustainable, scalable business models.",
      "Collaborated with private-sector employers to strengthen job placement and employability outcomes.",
      "Collected, analyzed, and reported labor market data to support workforce development programs.",
    ],
  },
  {
    role: "Research Assistant",
    org: "Save the Children",
    location: "Nakivale Refugee Settlement, Uganda",
    period: "Aug 2023",
    highlights: [
      "Conducted digital data collection using structured surveys while ensuring respondent confidentiality.",
      "Compiled analytical summaries to support evidence-based humanitarian interventions.",
    ],
  },
  {
    role: "Data Analyst Intern",
    org: "Stratcom Communications and Computer Solutions",
    location: "Uganda",
    period: "Jun 2022 – Sep 2022",
    highlights: [
      "Cleaned, processed, and analyzed datasets to support data-driven business decisions.",
      "Developed dashboards and automated reporting solutions using Python and BI tools.",
      "Supported system performance monitoring and optimization through real-time data analysis.",
    ],
  },
  {
    role: "Data Clerk & Research Assistant",
    org: "Windle International Uganda",
    location: "Uganda",
    period: "2021 – 2022",
    highlights: [
      "Managed large-scale field data collection, validation, cleaning, and database maintenance.",
      "Performed quantitative and qualitative analysis for education-focused research initiatives.",
      "Ensured data accuracy, integrity, and compliance with ethical research standards.",
    ],
  },
  {
    role: "Community Facilitator",
    org: "DRDIP",
    location: "Isingiro District, Uganda",
    period: "2019 – 2020",
    highlights: [
      "Facilitated communication between development stakeholders and local communities.",
      "Delivered capacity-building programs and monitored project outcomes using structured data.",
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
    degree: "Master's Degree in Data Science",
    school: "Università degli Studi di Messina",
    location: "Messina, Italy",
    period: "2024 – Present",
  },
  {
    degree: "Bachelor's Degree in Business Information Technology",
    school: "Nkumba University",
    location: "Entebbe, Uganda",
    period: "2020 – 2023",
    note: "CGPA 4.45 / 5.00",
  },
];

/** CEFR levels, matching the Europass CV. */
export const LANGUAGES: { name: string; level: string; pct: number }[] = [
  { name: "Kinyarwanda", level: "Native", pct: 100 },
  { name: "English", level: "C1 · Proficient", pct: 90 },
  { name: "Luganda", level: "C1 · Proficient", pct: 90 },
  { name: "Swahili", level: "B1 · Independent", pct: 60 },
  { name: "Italian", level: "B1 · Independent", pct: 60 },
];

export const SKILL_GROUPS: { label: string; items: string[] }[] = [
  { label: "Programming", items: ["Python", "SQL", "Java", "JavaScript", "HTML/CSS"] },
  {
    label: "SAP Development",
    items: ["SAP ABAP Cloud", "SAP BTP", "CDS Views", "RAP", "OData V4", "Clean Core", "Fiori concepts"],
  },
  {
    label: "Machine Learning",
    items: [
      "Supervised Learning",
      "Scikit-learn",
      "TensorFlow",
      "Keras",
      "PyTorch",
      "Spiking Neural Networks (Brian2)",
      "STDP",
      "R-STDP",
    ],
  },
  {
    label: "Federated Learning",
    items: ["Flower", "Non-IID partitioning", "FedAvg", "FedMedian", "Byzantine fault tolerance"],
  },
  {
    label: "Scientific Computing",
    items: ["NumPy", "Pandas", "SciPy", "Simulation Modeling", "Feature Engineering"],
  },
  {
    label: "Big Data",
    items: ["PySpark", "Spark SQL", "Kafka", "Hadoop (HDFS, MapReduce)", "HBase", "Hive"],
  },
  { label: "Databases", items: ["MySQL", "PostgreSQL", "MongoDB", "SQL Server", "Oracle"] },
  {
    label: "Data Visualization",
    items: ["Matplotlib", "Seaborn", "Plotly", "Streamlit", "Power BI", "Tableau", "Excel"],
  },
  { label: "Computer Vision", items: ["OpenCV", "CNNs for Image Classification"] },
  {
    label: "AI & Automation",
    items: ["n8n", "OpenAI", "Gemini", "RAG", "AI Agents", "Multi-Agent Workflows", "Prompt Engineering", "REST APIs"],
  },
  {
    label: "Web & Backend",
    items: ["React", "Angular", "Node.js", "Next.js", "Spring Boot", "ASP.NET Core", "Django"],
  },
  { label: "DevOps & Tools", items: ["Docker", "Docker Compose", "Kubernetes", "Git", "GitHub"] },
  {
    label: "Research Methods",
    items: ["Data Preprocessing", "Statistical Analysis", "Academic Writing", "Experimental Design"],
  },
];

/** Shorter skill overview for the home page. */
export const TOP_SKILLS: { label: string; items: string[] }[] = [
  { label: "Machine Learning", items: ["Python", "PyTorch", "TensorFlow", "Scikit-learn"] },
  { label: "Federated Learning", items: ["Flower", "FedAvg", "FedMedian", "Byzantine robustness"] },
  { label: "Big Data", items: ["PySpark", "Kafka", "Hadoop", "HBase", "Docker"] },
  { label: "AI & Automation", items: ["n8n", "OpenAI", "RAG", "AI Agents"] },
  { label: "SAP Development", items: ["SAP ABAP Cloud", "SAP BTP", "CDS Views", "RAP", "OData V4"] },
  { label: "Computational Neuroscience", items: ["Brian2", "SNN", "STDP", "R-STDP"] },
  { label: "Visualization", items: ["Power BI", "Streamlit", "Plotly"] },
];

export type Project = {
  name: string;
  tech: string[];
  tag: string;
  link?: string;
  /** One-paragraph summary used on the home page. */
  summary: string;
  highlights: string[];
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    name: "Comparing Federated Aggregation Strategies: FedAvg vs. FedMedian",
    tech: ["Python", "PyTorch", "Flower", "pandas", "Matplotlib"],
    tag: "Federated Learning",
    link: "https://github.com/bahatipatrick87/Comparing_Federated_aggregation_strategies",
    featured: true,
    summary:
      "Simulated 8 edge clients training a residual CNN on non-IID CIFAR-10. FedAvg reached 82% test accuracy; under a Byzantine (corrupted-client) attack FedMedian held 64% while FedAvg collapsed to 10%.",
    highlights: [
      "Built an end-to-end federated learning pipeline simulating 8 edge clients with non-IID (Dirichlet-partitioned) CIFAR-10 data, training a ~2M-parameter residual CNN over 15 communication rounds.",
      "Implemented and benchmarked FedAvg (weighted mean) and FedMedian (coordinate-wise median), isolating aggregation as the only experimental variable; FedAvg reached 82% test accuracy under clean conditions.",
      "Designed a Byzantine-fault experiment (one corrupted client update): FedAvg collapsed to 10% accuracy while FedMedian held 64%, quantifying the robustness/accuracy trade-off between aggregation rules.",
      "Automated metrics collection (per-round accuracy, loss, aggregation and training time, CPU usage) with a reusable pandas/Matplotlib reporting pipeline.",
    ],
  },
  {
    name: "Reward-Modulated Spiking Neural Network (R-STDP)",
    tech: ["Brian2", "Python"],
    tag: "Neuroscience",
    featured: true,
    summary:
      "Conductance-based LIF network with STDP and reward-modulated plasticity, eligibility traces, and visualization of LTP/LTD weight dynamics.",
    highlights: [
      "Designed a conductance-based LIF neural network with excitatory and inhibitory synapse populations.",
      "Implemented STDP and reward-modulated synaptic plasticity (R-STDP) with eligibility traces.",
      "Simulated spike-timing-dependent learning dynamics and visualized LTP/LTD weight evolution.",
      "Produced publication-quality figures of membrane voltage, firing rates, and synaptic conductance.",
    ],
  },
  {
    name: "Real-Time Credit Card Fraud Detection Pipeline",
    tech: ["PySpark", "Kafka", "Hadoop (HDFS)", "Docker", "Streamlit", "Plotly"],
    tag: "Big Data & ML",
    featured: true,
    summary:
      "Lambda Architecture pipeline processing 280,000+ transactions with Spark Structured Streaming and Kafka, delivering fraud alerts with sub-2-second latency.",
    highlights: [
      "Architected a Lambda Architecture pipeline processing 280,000+ credit card transactions for both real-time monitoring and historical analytics.",
      "Implemented a streaming layer with Spark Structured Streaming and Kafka, delivering fraud alerts and risk scores with sub-2-second latency.",
      "Trained and tuned distributed models (Random Forest, Logistic Regression) on imbalanced data with Spark MLlib, improving recall on fraudulent transactions.",
      "Delivered an interactive Streamlit and Plotly monitoring dashboard, containerized with Docker Compose.",
    ],
  },
  {
    name: "Plant Disease Detection Using CNN",
    tech: ["TensorFlow", "Keras", "Python"],
    tag: "Deep Learning",
    featured: true,
    summary:
      "CNN trained on 70,000+ PlantVillage images across 38 classes, reaching ~91% test accuracy with data augmentation and batch normalization.",
    highlights: [
      "Built a CNN-based model for multi-class plant disease classification.",
      "Trained on the PlantVillage dataset: 70,000+ images across 38 disease classes.",
      "Applied data augmentation, dropout, batch normalization, and early stopping.",
      "Achieved ~91% test accuracy on held-out images.",
    ],
  },
  {
    name: "Big Data Analytics — Apache HBase & FDA CAERS Dataset",
    tech: ["Hadoop", "HBase", "Docker", "Python"],
    tag: "Big Data",
    link: "https://github.com/bahatipatrick87/hbase_project_big_data",
    summary:
      "Multi-node Hadoop/HBase cluster in Docker with a Python ETL pipeline loading 149,945 FDA adverse-event reports.",
    highlights: [
      "Deployed a multi-node Hadoop/HBase cluster (HDFS, YARN, ZooKeeper) with Docker to store and query real-world FDA adverse-event data.",
      "Built a Python ETL pipeline converting 149,945 adverse-event reports (233,821 linked product records) into HBase-ready TSV files, bulk-loaded via MapReduce ImportTsv.",
      "Designed a normalized HBase schema (namespaces, column families, versioning, compression) and implemented DDL, CRUD/DML, and cluster administration via the HBase Shell.",
    ],
  },
  {
    name: "AI Customer Support Automation Platform",
    tech: ["n8n", "OpenAI", "Supabase", "Airtable", "Zendesk"],
    tag: "AI Automation",
    link: "https://github.com/bahatipatrick87/n8n-workflows",
    featured: true,
    summary:
      "RAG chatbot with semantic search and automated ticket classification, escalating to Zendesk with logging and analytics dashboards.",
    highlights: [
      "Designed an AI-powered support workflow with semantic search, automated ticket classification, and Zendesk escalation.",
      "Built a Retrieval-Augmented Generation (RAG) chatbot on a Supabase Vector Store, with Airtable logging and HTML/CSS analytics dashboards.",
    ],
  },
  {
    name: "Multi-Agent Marketing Campaign Generator",
    tech: ["n8n", "Google Gemini", "Google Docs"],
    tag: "AI Automation",
    link: "https://github.com/bahatipatrick87/n8n-workflows",
    summary: "Multi-agent AI system for campaign planning, content generation, and quality review.",
    highlights: [
      "Developed a multi-agent AI system with specialized agents for campaign planning, content generation, and quality review.",
      "Automated brand strategy and editorial plan generation with consistent tone enforcement via Google Docs integration.",
    ],
  },
  {
    name: "Eventligo — Event Discovery Platform",
    tech: ["React", "Node.js"],
    tag: "Full-Stack Web",
    link: "https://github.com/bahatipatrick87/EventLingo-plateform",
    summary: "Web platform for discovering, creating, and managing events.",
    highlights: [
      "Co-designed and implemented a web platform for discovering, creating, and managing events in one interface.",
      "Built backend and data-handling components for user registration, event workflows, and analytics-ready logging.",
      "Used Git and iterative agile practices within a cross-functional team.",
    ],
  },
  {
    name: "Real-Time Operational Monitoring Dashboard",
    tech: ["Python", "Power BI", "SQL"],
    tag: "Analytics",
    summary: "Interactive real-time dashboard for operational KPI tracking.",
    highlights: [
      "Designed an interactive, real-time dashboard to support operational decision-making and KPI tracking.",
      "Aggregated live operational data into clear visualizations for decision-makers.",
    ],
  },
  {
    name: "Image Processing Toolkit",
    tech: ["Python", "NumPy", "OpenCV", "Matplotlib"],
    tag: "Computer Vision",
    link: "https://github.com/bahatipatrick87/ImageProcessingManipulator",
    summary: "Python application for image filtering, transformation, and feature extraction.",
    highlights: [
      "Developed a Python image processing application supporting filtering, transformation, and feature extraction.",
      "Implemented frequency-domain transformations and structural manipulation algorithms.",
    ],
  },
];
