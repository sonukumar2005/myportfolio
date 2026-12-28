export type Tech = { title: string; bg: string; fg: string; icon: React.ReactNode };

// eslint-disable-next-line @next/next/no-img-element
const tech = (title: string, file: string): Tech => ({
  title, bg: "black", fg: "white",
  icon: <img src={`/assets/keyboard/logos/${file}.svg`} alt={title} className="size-[1em] invert dark:invert-0" />,
});
const T = {
  python: tech("Python", "python"), mcp: tech("MCP", "mcp"), rag: tech("RAG", "rag"),
  chroma: tech("ChromaDB", "chromadb"), streamlit: tech("Streamlit", "streamlit"),
  sklearn: tech("Scikit-learn", "sklearn"), pandas: tech("Pandas", "pandas"), numpy: tech("NumPy", "numpy"),
  xgboost: tech("XGBoost", "xgboost"), shap: tech("SHAP", "shap"), matplotlib: tech("Matplotlib", "matplotlib"),
  github: tech("GitHub", "github"), pytest: tech("Pytest", "pytest"),
};

export type Project = {
  id: string;
  title: string;
  category: string;
  date: string;
  /** Card artwork. Replace with a real screenshot whenever you like. */
  src: string;
  github: string;
  skills: Tech[];
  stack: string;
  points: string[];
};

const projects: Project[] = [
  {
    id: "mailmcp",
    title: "MailMCP",
    category: "GenAI Email Assistant",
    date: "Sep 2026",
    src: "/assets/projects/mailmcp.gif",
    github: "https://github.com/sonukumar2005/MailMCP",
    skills: [T.python, T.mcp, T.rag, T.chroma, T.streamlit],
    stack: "Python, MCP, RAG, ChromaDB, Sentence Transformers, FastAPI, Gmail API, Streamlit",
    points: [
      "Engineered an MCP-based AI assistant that connects Gmail with intelligent inbox automation.",
      "Implemented semantic mail retrieval using ChromaDB and Sentence Transformers.",
      "Combined five LLM providers through a unified model management layer with fallback support.",
      "Automated email prioritization, summarization and AI-generated replies, sent only after approval.",
      "Developed a FastAPI and Streamlit interface for AI-driven mailbox management.",
    ],
  },
  {
    id: "recommender",
    title: "GitHub Project Recommender",
    category: "NLP Recommender",
    date: "Feb 2026",
    src: "/assets/projects/recommender.gif",
    github: "https://github.com/sonukumar2005/github-recommender",
    skills: [T.python, T.sklearn, T.pandas, T.streamlit, T.github, T.pytest],
    stack: "Python, Scikit-learn, NLP, GitHub API, Streamlit, Pandas, Pytest",
    points: [
      "Built a GitHub project recommender using TF-IDF and cosine similarity on 360+ repositories.",
      "Created a Python workflow with NLP preprocessing to fetch and clean GitHub API data.",
      "Added live API enrichment with caching and failover for reliable results.",
      "Launched a Streamlit app with difficulty filters, sorting and learning roadmaps.",
      "Authored 23 pytest cases for a modular, production-style codebase.",
    ],
  },
  {
    id: "fakeprofile",
    title: "Fake Profile Detection",
    category: "ML Classification",
    date: "Jan 2026",
    src: "/assets/projects/fakeprofile.gif",
    github: "https://github.com/sonukumar2005/fake-socialmedia-detector",
    skills: [T.python, T.sklearn, T.xgboost, T.shap, T.pandas, T.numpy, T.matplotlib],
    stack: "Python, Scikit-learn, Pandas, NumPy, Matplotlib, XGBoost, SHAP, GitHub",
    points: [
      "Crafted a fake social media account detection pipeline with 20+ engineered behavioural features.",
      "Benchmarked Logistic Regression, Random Forest, GBM, SVM and XGBoost, tuned with GridSearchCV.",
      "Added explainable AI using SHAP for attribute-level reasoning behind each prediction.",
      "Designed a Streamlit UI for real-time single-account detection with instant explanations.",
      "Hosted on Streamlit Cloud with CI-style GitHub integration for public access.",
    ],
  },
];
export default projects;
