// Every project uses the same fields: title, category, date, 5 points, stack and a GitHub link.
// featured: true  -> big card in the top row. Otherwise it goes under "More Projects".
// image is optional. Without it, the card shows a coloured cover with the project name.

export type Project = {
  id: string;
  title: string;
  category: string;
  date: string;
  github: string;
  featured?: boolean;
  image?: string;
  points: string[];
  stack: string[];
};

const projects: Project[] = [
  {
    id: "mailmcp",
    title: "MailMCP",
    category: "GenAI Email Assistant",
    date: "Sep 2026",
    featured: true,
    image: "/assets/projects/mailmcp.gif",
    github: "https://github.com/sonukumar2005/MailMCP",
    points: [
      "Engineered an MCP-based AI assistant that connects Gmail with intelligent inbox automation.",
      "Implemented semantic mail retrieval using ChromaDB and Sentence Transformers.",
      "Combined five LLM providers through a unified model management layer with fallback support.",
      "Automated email prioritization, summarization and AI-generated replies, sent only after approval.",
      "Developed a FastAPI and Streamlit interface for AI-driven mailbox management.",
    ],
    stack: ["Python", "MCP", "RAG", "ChromaDB", "Sentence Transformers", "FastAPI", "Gmail API", "Streamlit"],
  },
  {
    id: "recommender",
    title: "GitHub Project Recommender",
    category: "NLP Recommender",
    date: "Feb 2026",
    featured: true,
    image: "/assets/projects/recommender.gif",
    github: "https://github.com/sonukumar2005/github-recommender",
    points: [
      "Built a GitHub project recommender using TF-IDF and cosine similarity on 360+ repositories.",
      "Created a Python workflow with NLP preprocessing to fetch and clean GitHub API data.",
      "Added live API enrichment with caching and failover for reliable results.",
      "Launched a Streamlit app with difficulty filters, sorting and learning roadmaps.",
      "Authored 23 pytest cases for a modular, production-style codebase.",
    ],
    stack: ["Python", "Scikit-learn", "NLP", "GitHub API", "Streamlit", "Pandas", "Pytest"],
  },
  {
    id: "fakeprofile",
    title: "Fake Profile Detection",
    category: "ML Classification",
    date: "Jan 2026",
    featured: true,
    image: "/assets/projects/fakeprofile.gif",
    github: "https://github.com/sonukumar2005/fake-socialmedia-detector",
    points: [
      "Crafted a fake social media account detection pipeline with 20+ engineered behavioural features.",
      "Benchmarked Logistic Regression, Random Forest, GBM, SVM and XGBoost, tuned with GridSearchCV.",
      "Added explainable AI using SHAP for attribute-level reasoning behind each prediction.",
      "Designed a Streamlit UI for real-time single-account detection with instant explanations.",
      "Hosted on Streamlit Cloud with CI-style GitHub integration for public access.",
    ],
    stack: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "XGBoost", "SHAP", "GitHub"],
  },
  {
    id: "iplytics",
    title: "IPLytics",
    category: "IPL Analytics Dashboard",
    date: "Jan 2026",
    github: "https://github.com/sonukumar2005/IPLytics",
    points: [
      "Engineered a full-stack IPL dashboard using React, Spring Boot and Flask.",
      "Processed 15+ years of IPL data with Pandas through cleaning and feature engineering.",
      "Developed REST APIs for matches, statistics, points table and live data.",
      "Designed a responsive UI with drill-down navigation from season to team to match.",
      "Applied an ML model for match prediction, with interactive charts and maps.",
    ],
    stack: ["React", "Spring Boot", "Python", "Flask", "Pandas", "Scikit-learn", "Recharts", "Leaflet", "Tailwind CSS"],
  },
  {
    id: "dsamentor",
    title: "DSA Mentor",
    category: "AI Learning Platform",
    date: "Dec 2026",
    github: "https://github.com/sonukumar2005/DSAMentor",
    points: [
      "Built a platform that analyzes LeetCode history to measure topic mastery, confidence and skill gaps.",
      "Developed recommendations for the next unsolved problem, with clear reasoning and no fake URLs.",
      "Integrated public LeetCode profile data with full CSV/JSON solved-history import.",
      "Added an AI Mentor, a DSA Knowledge Graph and personalised learning paths.",
      "Implemented spaced repetition scheduling and ECharts analytics.",
    ],
    stack: ["Python", "FastAPI", "SQLAlchemy", "Scikit-learn", "NetworkX", "React", "TypeScript", "Tailwind CSS", "ECharts", "Docker"],
  },
  {
    id: "wifilogin",
    title: "WiFi Auto Login",
    category: "Browser Extension",
    date: "Dec 2025",
    github: "https://github.com/sonukumar2005/Wifi-login-Project",
    points: [
      "Developed a Chrome extension to automate university WiFi captive portal authentication.",
      "Implemented automatic detection of WiFi login pages using JavaScript and DOM manipulation.",
      "Integrated Chrome Extension APIs for credential storage and browser interaction.",
      "Automated username and password autofill and login form submission.",
      "Used MutationObserver to handle login forms that load late.",
    ],
    stack: ["JavaScript", "HTML", "CSS", "Chrome Extension APIs"],
  },
  {
    id: "querymind",
    title: "QueryMind AI",
    category: "Conversational Text-to-SQL",
    date: "Nov 2026",
    github: "https://github.com/sonukumar2005/querymind",
    points: [
      "Engineered a conversational Text-to-SQL web app using Python, Streamlit and the Gemini API.",
      "Implemented schema-only RAG with ChromaDB and Gemini embeddings, without storing raw data.",
      "Built a SQLGlot guardrail that blocks DDL commands and requires confirmation for data changes.",
      "Added sliding-window memory for follow-up queries on uploaded CSV and Excel datasets.",
      "Automated Plotly charts, summary statistics and CSV/Excel exports for query results.",
    ],
    stack: ["Python", "Streamlit", "Gemini API", "SQLite", "SQLAlchemy", "ChromaDB", "SQLGlot", "Pandas", "Plotly"],
  },
];
export default projects;