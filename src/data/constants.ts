// Order = keycap layout on the 3D keyboard, 6 per row.
export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  /** Artwork printed on the 3D key. */
  keyboardIcon?: string;
  /** Plastic colour of the 3D keycap. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. */
  shortcut?: string;
};

export const SKILLS: Record<string, Skill> = {
  python: { id: 1, name: "python", label: "Python", shortDescription: "My main language for ML, GenAI and apps", color: "#3b82c4", keyboardColor: "#2b6cb0", icon: "/assets/icons/python.svg", keyboardIcon: "/assets/keyboard/logos/python.svg" },
  java: { id: 2, name: "java", label: "Java", shortDescription: "OOP and data structures, 450+ problems solved", color: "#f89820", keyboardColor: "#e76f00", icon: "/assets/icons/java.svg", keyboardIcon: "/assets/keyboard/logos/java.svg" },
  sql: { id: 3, name: "sql", label: "SQL", shortDescription: "Querying and shaping relational data", color: "#06b6d4", keyboardColor: "#0e7490", icon: "/assets/icons/sql.svg", keyboardIcon: "/assets/keyboard/logos/sql.svg" },
  html: { id: 4, name: "html", label: "HTML", shortDescription: "Semantic structure for the web", color: "#e44d26", keyboardColor: "#e44d26", icon: "/assets/icons/html.svg", keyboardIcon: "/assets/keyboard/logos/html.svg" },
  css: { id: 5, name: "css", label: "CSS", shortDescription: "Responsive layouts and styling", color: "#8b5cf6", keyboardColor: "#5b3f99", icon: "/assets/icons/css.svg", keyboardIcon: "/assets/keyboard/logos/css.svg" },
  streamlit: { id: 6, name: "streamlit", label: "Streamlit", shortDescription: "The UI behind all three of my projects", color: "#ff4b4b", keyboardColor: "#e0393e", icon: "/assets/icons/streamlit.svg", keyboardIcon: "/assets/keyboard/logos/streamlit.svg" },
  sklearn: { id: 7, name: "sklearn", label: "Scikit-learn", shortDescription: "TF-IDF, classifiers and GridSearchCV", color: "#f7931e", keyboardColor: "#f7931e", icon: "/assets/icons/sklearn.svg", keyboardIcon: "/assets/keyboard/logos/sklearn.svg" },
  xgboost: { id: 8, name: "xgboost", label: "XGBoost", shortDescription: "Gradient boosted trees for tabular data", color: "#22c55e", keyboardColor: "#1d7a46", icon: "/assets/icons/xgboost.svg", keyboardIcon: "/assets/keyboard/logos/xgboost.svg" },
  shap: { id: 9, name: "shap", label: "SHAP", shortDescription: "Explains why a model made a prediction", color: "#ec4899", keyboardColor: "#c2185b", icon: "/assets/icons/shap.svg", keyboardIcon: "/assets/keyboard/logos/shap.svg" },
  pandas: { id: 10, name: "pandas", label: "Pandas", shortDescription: "Cleaning and feature engineering", color: "#818cf8", keyboardColor: "#3a2a8c", icon: "/assets/icons/pandas.svg", keyboardIcon: "/assets/keyboard/logos/pandas.svg" },
  numpy: { id: 11, name: "numpy", label: "NumPy", shortDescription: "Fast numerical computing", color: "#4dabcf", keyboardColor: "#4d77cf", icon: "/assets/icons/numpy.svg", keyboardIcon: "/assets/keyboard/logos/numpy.svg" },
  matplotlib: { id: 12, name: "matplotlib", label: "Matplotlib", shortDescription: "Plots for model evaluation", color: "#38bdf8", keyboardColor: "#11557c", icon: "/assets/icons/matplotlib.svg", keyboardIcon: "/assets/keyboard/logos/matplotlib.svg" },
  opencv: { id: 13, name: "opencv", label: "OpenCV", shortDescription: "Computer vision toolkit", color: "#5cbf3a", keyboardColor: "#3c7d22", icon: "/assets/icons/opencv.svg", keyboardIcon: "/assets/keyboard/logos/opencv.svg" },
  rag: { id: 14, name: "rag", label: "RAG", shortDescription: "Retrieval augmented generation and semantic search", color: "#a78bfa", keyboardColor: "#7c3aed", icon: "/assets/icons/rag.svg", keyboardIcon: "/assets/keyboard/logos/rag.svg" },
  mcp: { id: 15, name: "mcp", label: "MCP", shortDescription: "Model Context Protocol, the core of MailMCP", color: "#9ca3af", keyboardColor: "#333537", icon: "/assets/icons/mcp.svg", keyboardIcon: "/assets/keyboard/logos/mcp.svg" },
  chromadb: { id: 16, name: "chromadb", label: "ChromaDB", shortDescription: "Vector store for semantic mail retrieval", color: "#fb923c", keyboardColor: "#d9480f", icon: "/assets/icons/chromadb.svg", keyboardIcon: "/assets/keyboard/logos/chromadb.svg" },
  mysql: { id: 17, name: "mysql", label: "MySQL", shortDescription: "Relational database", color: "#00a0d1", keyboardColor: "#00618a", icon: "/assets/icons/mysql.svg", keyboardIcon: "/assets/keyboard/logos/mysql.svg" },
  mongodb: { id: 18, name: "mongodb", label: "MongoDB", shortDescription: "Document database", color: "#47a248", keyboardColor: "#00994a", icon: "/assets/icons/mongodb.svg", keyboardIcon: "/assets/keyboard/logos/mongodb.svg" },
  git: { id: 19, name: "git", label: "Git", shortDescription: "Version control", color: "#f1502f", keyboardColor: "#f1502f", icon: "/assets/icons/git.svg", keyboardIcon: "/assets/keyboard/logos/git.svg" },
  github: { id: 20, name: "github", label: "GitHub", shortDescription: "Where my projects live", color: "#9ca3af", keyboardColor: "#24292f", icon: "/assets/icons/github.svg", keyboardIcon: "/assets/keyboard/logos/github.svg" },
  vscode: { id: 21, name: "vscode", label: "VS Code", shortDescription: "My everyday editor", color: "#22a6f2", keyboardColor: "#007acc", icon: "/assets/icons/vscode.svg", keyboardIcon: "/assets/keyboard/logos/vscode.svg" },
  powerbi: { id: 22, name: "powerbi", label: "Power BI", shortDescription: "Dashboards and reporting", color: "#f2c811", keyboardColor: "#c9a100", icon: "/assets/icons/powerbi.svg", keyboardIcon: "/assets/keyboard/logos/powerbi.svg" },
  pytest: { id: 23, name: "pytest", label: "Pytest", shortDescription: "Tests for modular, reliable code", color: "#0a9edc", keyboardColor: "#0a7ea4", icon: "/assets/icons/pytest.svg", keyboardIcon: "/assets/keyboard/logos/pytest.svg" },
  pyspark: { id: 24, name: "pyspark", label: "PySpark", shortDescription: "Large scale data processing", color: "#e25a1c", keyboardColor: "#c2500f", icon: "/assets/icons/pyspark.svg", keyboardIcon: "/assets/keyboard/logos/pyspark.svg" },
};

/** CV skills that are concepts or strengths rather than a single tool. */
export const SKILL_GROUPS = [
  { title: "AI / ML & GenAI", items: ["NLP", "RAG", "LLM Integration", "Semantic Search", "Model Evaluation"] },
  { title: "Soft Skills", items: ["Problem-Solving", "Team Player", "Project Management", "Adaptability"] },
];

export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Proceed with sunglasses.",
    "Flipping the switch to light mode... Are you sure your eyes are ready?",
  ],
  dark: [
    "Welcome back to the dark side!",
    "Dark mode activated. Your eyes say thanks.",
    "Back to the shadows. How was life out there in the light?",
  ],
};
