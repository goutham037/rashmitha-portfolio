export const siteConfig = {
  name: "B Rashmitha Chowdhary",
  nameLine1: "B Rashmitha",
  nameLine2: "Chowdhary",
  title: "B Rashmitha Chowdhary | B.Tech CSD — AI, Data & Projects",
  description:
    "B.Tech Computer Science & Data Science student at Mallareddy Engineering College. Building RAG systems, data pipelines, and full-stack tools. Open to internships and research collaborations in Hyderabad.",
  role: "B.Tech CSD Student · AI, Data & Full-Stack",
  heroImage: "/r4shmitha.png",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "rashmitha.chowdhary@example.com",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN ?? "https://linkedin.com/in/",
  github: process.env.NEXT_PUBLIC_GITHUB ?? "https://github.com/",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  copyrightYear: 2026,
};

export const tourStops = [
  { id: "hero", href: "#hero", label: "Start", hint: "Hello" },
  { id: "about", href: "#about", label: "Story", hint: "About me" },
  { id: "education", href: "#education", label: "Path", hint: "Education" },
  { id: "projects", href: "#projects", label: "Work", hint: "Projects" },
  { id: "skills", href: "#skills", label: "Tools", hint: "Skills" },
  { id: "contact", href: "#contact", label: "Connect", hint: "Contact" },
] as const;

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;

export const heroTechChips = [
  "Python",
  "Machine Learning",
  "RAG Systems",
  "Data Analysis",
  "HTML/CSS/JS",
];

export const aboutContent = {
  label: "About",
  heading: "Curiosity meets Data & Code",
  bio: "I am a B.Tech Computer Science & Data Science student passionate about turning raw data into meaningful insights and building intelligent systems. I enjoy exploring machine learning, RAG pipelines, and full-stack development.",
  bioExtended:
    "From academic automation to campus chatbots, I like shipping projects that combine clean Python backends, thoughtful data modelling, and interfaces people actually use. I am comfortable working across the stack—from SQL and Pandas to LangChain and JavaScript—and I am actively looking for internships where I can learn from strong engineering teams.",
  focusAreas: [
    "Retrieval-augmented generation & LLM tooling",
    "Exploratory data analysis & visual storytelling",
    "REST APIs, SQL, and workflow automation",
    "Frontend polish with accessible, semantic HTML",
  ],
};

export type StatItem =
  | {
      type: "count";
      value: number;
      suffix: string;
      label: string;
      decimals: number;
    }
  | { type: "text"; display: string; label: string };

export const stats: StatItem[] = [
  { type: "count", value: 9.8, suffix: "", label: "CGPA in Class 10", decimals: 1 },
  {
    type: "count",
    value: 970,
    suffix: "+",
    label: "Intermediate Marks (MPC)",
    decimals: 0,
  },
  { type: "count", value: 2, suffix: "+", label: "AI & DS Projects", decimals: 0 },
  { type: "text", display: "CSD", label: "B.Tech Specialisation" },
];

export const educationItems = [
  {
    period: "2024–Present",
    institution: "Mallareddy Engineering College",
    degree: "B.Tech Computer Science & Data Science (CSD)",
    detail:
      "Core coursework in data structures, statistics, machine learning, and database systems. Active in lab projects and peer collaboration.",
    badge: "2nd Year Ongoing",
  },
  {
    period: "2022–2024",
    institution: "Sri Chaitanya Junior College",
    degree: "Intermediate MPC (Mathematics, Physics, Chemistry)",
    detail:
      "Strong foundation in quantitative subjects with consistent academic performance across board-aligned curriculum.",
    badge: "970+ Marks",
  },
  {
    period: "Completed 2022",
    institution: "Saint Therese High School",
    degree: "SSC Class 10",
    detail:
      "Built early interest in mathematics and science; recognised for discipline and analytical thinking.",
    badge: "9.8 CGPA",
  },
] as const;

export const projects = [
  {
    icon: "bot",
    title: "RAG-Powered Campus Chatbot",
    description:
      "Intelligent campus assistant using retrieval-augmented generation to answer student queries from institutional documents. Indexes PDFs and FAQs with FAISS, routes questions through LangChain, and surfaces answers in a lightweight web UI.",
    tech: ["Python", "LangChain", "FAISS", "OpenAI API", "JS"],
  },
  {
    icon: "workflow",
    title: "Academic Automation System",
    description:
      "End-to-end workflow automation for academic records with REST APIs and structured data pipelines. Reduces manual data entry with validation rules, batch imports, and role-based views for staff and students.",
    tech: ["Python", "Pandas", "SQL", "JavaScript", "REST API"],
  },
  {
    icon: "chart",
    title: "Student Performance EDA",
    description:
      "Exploratory analysis of student performance datasets with visual insights and predictive modelling experiments. Highlights attendance patterns, grade distributions, and feature importance for early intervention.",
    tech: ["Python", "Pandas", "Matplotlib", "Seaborn", "Scikit-learn"],
  },
  {
    icon: "message",
    title: "Sentiment Analysis Pipeline",
    description:
      "NLP pipeline for classifying text sentiment with interactive charts for result exploration. Includes preprocessing with NLTK, model comparison, and exportable metrics for review workflows.",
    tech: ["Python", "NLTK", "Scikit-learn", "JS Charts"],
  },
  {
    icon: "trending",
    title: "Sales Forecasting Dashboard",
    description:
      "Time-series forecasting dashboard with Prophet models and interactive Plotly visualisations. Supports seasonality tuning, hold-out validation, and downloadable forecasts for business scenarios.",
    tech: ["Python", "Prophet", "NumPy", "Plotly", "HTML/JS"],
  },
  {
    icon: "sparkles",
    title: "Data Cleaning Automation",
    description:
      "Automated data quality pipeline with regex rules, validation checks, and structured logging. Standardises messy CSV inputs, flags anomalies, and produces audit-ready reports for downstream analytics.",
    tech: ["Python", "Pandas", "NumPy", "Regex", "Logging"],
  },
] as const;

export const skills = [
  { icon: "python", label: "Python" },
  { icon: "web", label: "HTML & CSS" },
  { icon: "javascript", label: "JavaScript" },
  { icon: "pandas", label: "Pandas" },
  { icon: "numpy", label: "NumPy" },
  { icon: "matplotlib", label: "Matplotlib" },
  { icon: "seaborn", label: "Seaborn" },
  { icon: "sklearn", label: "Scikit-learn" },
  { icon: "langchain", label: "LangChain" },
  { icon: "faiss", label: "FAISS" },
  { icon: "sql", label: "SQL" },
  { icon: "plotly", label: "Plotly" },
  { icon: "prophet", label: "Prophet" },
  { icon: "nltk", label: "NLTK" },
  { icon: "git", label: "Git & GitHub" },
  { icon: "api", label: "REST APIs" },
] as const;

export const keywords = [
  "Computer Science",
  "Data Science",
  "B.Tech CSD",
  "Python",
  "Machine Learning",
  "RAG",
  "Data Analysis",
  "Portfolio",
  "Hyderabad",
];

export function getJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: "B.Tech CSD Student",
    description: siteConfig.description,
    url: siteConfig.url,
    email: siteConfig.email,
    image: `${siteConfig.url}${siteConfig.heroImage}`,
    sameAs: [siteConfig.linkedin, siteConfig.github],
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Mallareddy Engineering College",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "Sri Chaitanya Junior College",
      },
      {
        "@type": "EducationalOrganization",
        name: "Saint Therese High School",
      },
    ],
    knowsAbout: skills.map((s) => s.label),
  };
}
