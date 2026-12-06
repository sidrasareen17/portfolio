import { PortfolioData } from "@/types/portfolio";

/**
 * Editable Portfolio Content Configuration
 * ---------------------------------------------------------------------------
 * Update any field in this file to customize your portfolio without touching
 * UI components.
 *
 * Pending / Future Fields:
 * - profile.resumeUrl: Place your PDF at `public/resume.pdf` and set "/resume.pdf"
 * - profile.social.githubUrl: Add your GitHub profile URL when ready
 * - profile.social.linkedinUrl: Add your LinkedIn profile URL when ready
 * - projects[i].repoUrl / liveUrl: Add repository or live demo links when ready
 * - certifications[i].credentialUrl: Add verification links when ready
 */
export const portfolioData: PortfolioData = {
  navigation: [
    { label: "About", href: "#about" },
    { label: "Expertise", href: "#expertise" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Credentials", href: "#credentials" },
    { label: "Contact", href: "#contact" },
  ],

  profile: {
    fullName: "Shaikh Sidra Sareen Nisar Ahemad",
    shortName: "Sidra Sareen",
    monogram: "SS",
    title: "Software Engineer",
    specializations: [
      "AI/ML Engineering",
      "Intelligent Systems",
      "Cloud Applications",
    ],
    location: "Pune",
    email: "shaikhsidrasareen@gmail.com",
    // Points to your resume PDF in `public/`
    resumeUrl: "/Sidra_Sareen_Resume......pdf",
    resumeLabel: "Resume",
    social: {
      // Add your real URLs here when ready (leave empty until then)
      githubUrl: "",
      linkedinUrl: "",
    },
    introHeadline:
      "Engineering intelligent systems from predictive models to resilient cloud infrastructure.",
    introSubtext:
      "Combining Python, Java, and OOP fundamentals with machine learning pipelines, LLM/RAG workflows, and containerized cloud architecture.",
    summaryParagraphs: [
      "Software engineer specializing in AI-driven applications, with experience building machine learning models, cloud monitoring systems, and automation pipelines from concept to deployment.",
      "Combines strong fundamentals in Python, Java, and OOP with AI-assisted development practices to ship reliable software faster.",
      "Practical exposure to LLMs, RAG, and generative AI workflows.",
    ],
  },

  aboutPillars: [
    {
      title: "AI-Driven Applications",
      description:
        "Designing predictive pipelines, anomaly detection models, and recommendation engines grounded in measurable evaluation.",
      accent: "lime",
    },
    {
      title: "Cloud & Backend Systems",
      description:
        "Building telemetry agents, FastAPI services, RBAC workflows, and containerized monitoring architectures.",
      accent: "violet",
    },
    {
      title: "Core Engineering Rigor",
      description:
        "Pairing Python, Java, OOP, and database design with AI-assisted development to deliver clean, maintainable software.",
      accent: "lime",
    },
  ],

  skills: [
    {
      id: "programming",
      name: "Programming",
      accent: "lime",
      description: "Core application and systems languages",
      skills: ["Python", "Java", "SQL"],
    },
    {
      id: "ai-ml",
      name: "AI & Machine Learning",
      accent: "violet",
      description: "Predictive, vision, sequence, and anomaly modeling",
      skills: [
        "CNN",
        "Logistic Regression",
        "Hyperparameter Tuning",
        "Computer Vision",
        "Time Series Analysis",
        "Anomaly Detection",
        "Predictive Modeling",
        "Collaborative Filtering",
      ],
    },
    {
      id: "ai-emerging",
      name: "AI & Emerging Tech",
      accent: "lime",
      description: "Modern foundation-model and retrieval workflows",
      skills: [
        "Large Language Models",
        "Retrieval-Augmented Generation",
        "Generative AI",
        "Prompt Engineering",
        "AI-Assisted Development",
      ],
    },
    {
      id: "cloud-backend",
      name: "Cloud & Backend",
      accent: "violet",
      description: "Observability, APIs, security, and relational storage",
      skills: [
        "Cloud Resource Monitoring",
        "Cloud Security Fundamentals",
        "Flask",
        "REST API Concepts",
        "MySQL",
        "Query Optimization",
        "Database Design",
      ],
    },
    {
      id: "computer-science",
      name: "Computer Science",
      accent: "lime",
      description: "Foundational algorithms, architecture, and version control",
      skills: [
        "Data Structures and Algorithms",
        "Object-Oriented Programming",
        "Git and Version Control",
      ],
    },
  ],

  projects: [
    {
      id: "cloud-monitoring-platform",
      number: "01",
      title: "Cloud Resource Monitoring & Intelligence Platform",
      subtitle: "Full-Stack Observability, Anomaly Detection & Cost Intelligence",
      period: "July 2026 – December 2026",
      category: "Cloud & AI Systems",
      architectureLayer: "Telemetry Agent → FastAPI Core → PyTorch & Isolation Forest",
      technologies: [
        "Python",
        "FastAPI",
        "PyTorch",
        "Scikit-learn",
        "Cloud Infrastructure",
        "Docker",
      ],
      summary:
        "Full-stack cloud monitoring platform featuring a Python telemetry agent, a FastAPI backend, a live 13-view dashboard, hybrid anomaly detection, cost rightsizing, security tracking, and an 81-test suite.",
      highlights: [
        "Built a full-stack cloud monitoring platform with a Python agent streaming CPU, memory, and disk metrics to a FastAPI backend.",
        "Implemented host auto-discovery, offline buffering, and a live 13-view dashboard.",
        "Developed anomaly detection using a PyTorch LSTM autoencoder and scikit-learn Isolation Forest.",
        "Combined anomaly detection with threshold rules and operator feedback.",
        "Created a cloud cost module for per-host spending estimates and resource rightsizing.",
        "Implemented JWT sessions, role-based access control, email-verified admin approval, audit logging, and SMTP alerts.",
        "Developed security-event tracking and an incident narrator.",
        "Wrote 81 pytest tests and created a Docker Compose setup.",
      ],
      repoUrl: "",
      liveUrl: "",
    },
    {
      id: "transferiq",
      number: "02",
      title: "TransferIQ – Football Transfer Value Prediction",
      subtitle: "Hybrid Time-Series & Gradient Boosted Valuation Engine",
      category: "Predictive ML",
      architectureLayer: "Multi-Source Ingestion → Feature Pipeline → LSTM + XGBoost",
      technologies: [
        "Python",
        "LSTM",
        "XGBoost",
        "VADER",
        "Machine Learning",
      ],
      summary:
        "AI-powered football player transfer value forecasting system uniting LSTM sequence modeling with XGBoost over multi-source athletic, injury, contract, and sentiment datasets.",
      highlights: [
        "AI-powered football player transfer value forecasting.",
        "Combined LSTM time-series modeling with XGBoost.",
        "Integrated multi-source football and sentiment data.",
        "Engineered performance, injury, contract, and sentiment features.",
        "Built a complete ML workflow with interactive visualizations.",
      ],
      repoUrl: "",
      liveUrl: "",
    },
    {
      id: "grocery-recommendation-system",
      number: "03",
      title: "ML-Based Grocery Recommendation System",
      subtitle: "Hybrid Collaborative Filtering & Market Basket Engine",
      period: "December 2025 – January 2026",
      category: "Applied ML",
      architectureLayer: "Transaction Basket Data → Apriori + Collaborative Filtering",
      technologies: ["Python", "Pandas", "Scikit-learn"],
      summary:
        "Personalized grocery recommendation engine blending collaborative filtering with Apriori market basket association rules for higher-relevance product suggestions.",
      highlights: [
        "Developed a personalized grocery recommendation engine using collaborative filtering.",
        "Applied Apriori market basket analysis.",
        "Extracted frequent itemsets and association rules.",
        "Combined collaborative filtering and association rule mining into a hybrid recommendation approach.",
      ],
      repoUrl: "",
      liveUrl: "",
    },
  ],

  experience: [
    {
      id: "infosys-springboard-intern",
      role: "AI/ML Intern",
      organization: "Infosys Springboard",
      mode: "Remote",
      period: "February 2026 – April 2026",
      highlights: [
        "Developed TransferIQ, an AI-driven system to forecast football player transfer values, using LSTM time-series models integrated with XGBoost.",
        "Improved model performance through hyperparameter tuning and holdout validation.",
        "Consolidated data from StatsBomb, Transfermarkt, injury records, and Twitter.",
        "Engineered features including performance trends, injury risk, contract details, and VADER sentiment scores.",
        "Delivered a documented ML pipeline covering preprocessing, training, evaluation, and interactive visualizations.",
      ],
      tags: [
        "LSTM",
        "XGBoost",
        "StatsBomb",
        "Transfermarkt",
        "VADER Sentiment",
        "Hyperparameter Tuning",
      ],
    },
  ],

  education: [
    {
      id: "btech-cse",
      degree: "B.Tech in Computer Science and Engineering",
      institution: "Mahatma Gandhi Mission's College of Engineering",
      location: "Nanded, Maharashtra",
      period: "August 2023 – June 2027",
      focusAreas: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming",
        "Database Design & Query Optimization",
        "AI/ML & Cloud Computing",
      ],
    },
  ],

  certifications: [
    {
      id: "principles-of-genai",
      title: "Principles of Generative AI",
      issuer: "Infosys Springboard",
      focus: "Generative AI Foundations & Architectures",
      credentialUrl: "",
    },
    {
      id: "openai-gpt-models",
      title: "Introduction to OpenAI GPT Models",
      issuer: "Infosys Springboard",
      focus: "Large Language Models & Prompt Workflows",
      credentialUrl: "",
    },
  ],
};
