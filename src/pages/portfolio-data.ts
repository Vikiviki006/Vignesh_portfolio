export const github = "https://github.com/Vikiviki006";
export const linkedin = "https://www.linkedin.com/in/vignesh-k-2ab69629b/";
export const leetcode = "https://leetcode.com/u/viki006/";

export const projects = [
  {
    title: "Video Ctrl Finder",
    category: "Multimodal search",
    date: "In development",
    description: "A multimodal search engine that finds relevant interface frames in video from a plain-language query.",
    tools: ["SigLIP 2", "PostgreSQL", "pgvector"],
    repository: "Video_CTRL-F_Engine",
    slug: "video-ctrl-finder",
    workflow: [
      { title: "Extract frames", detail: "Sample frames from the recording so the search index can represent what appears on screen." },
      { title: "Encode frames", detail: "Use SigLIP 2 to represent frames and text queries in the same embedding space." },
      { title: "Find matches", detail: "Store frame embeddings in PostgreSQL and use pgvector to rank the closest matches to a text query." },
    ],
  },
  {
    title: "Government Scheme Finder",
    category: "Applied AI",
    date: "Ongoing",
    description: "An eligibility and recommendation tool that helps people find government schemes relevant to them. Its AI assistant retrieves scheme information from a vector database to ground its answers.",
    tools: ["React", "FastAPI", "LangChain", "RAG"],
    repository: "GOV_SCHEME",
  },
  {
    title: "HealthLens AI",
    category: "Applied AI",
    date: "Ongoing",
    description: "A web app for uploading medical reports and asking questions about them. ChromaDB retrieves relevant passages for context-aware answers.",
    tools: ["ChromaDB", "RAG", "LLMs"],
    repository: "Kartiline---HealthLens-AI",
  },
  {
    title: "Smart Hostel Anomaly Detection",
    category: "Computer vision",
    date: "Jan–Mar 2026",
    description: "Detects unusual activity in a hostel in real time, captures supporting evidence, and sends automated alerts.",
    tools: ["Python", "Anomaly detection", "Real-time alerts"],
    repository: "Anamoly_detection",
  },
  {
    title: "Gym Fit Track",
    category: "Full-stack",
    date: "Dec 2025",
    description: "A fitness tracker with an AI assistant that retrieves gym documents and answers questions using the relevant material.",
    tools: ["React", "FastAPI", "RAG"],
    repository: "FITTRACK_PRO",
  },
  {
    title: "Osteoporosis Risk Prediction",
    category: "Machine learning",
    date: "Mar 2024",
    description: "Compared logistic regression, random forest, and SVM models, refined the input features, and built an interactive interface for exploring risk predictions.",
    tools: ["Python", "Scikit-learn", "SVM"],
    repository: "Osterioporosis",
  },
];

export const experience = [
  {
    role: "AI & ML",
    company: "Payoda Technology",
    date: "Feb 2026 – Present",
    highlights: [
      "Developed an AI-powered testing app with LLMs and CrewAI to generate test cases automatically.",
      "Built backend services for live test execution status and automated email and WhatsApp notifications.",
    ],
  },
  {
    role: "Machine Learning Intern",
    company: "Synovers Technologies",
    date: "Jan–Feb 2025",
    highlights: [
      "Built an osteoporosis prediction system using a decision tree classifier.",
      "Preprocessed data, engineered features, and evaluated model performance.",
    ],
  },
];

export const publications = [
  {
    title: "Generative AI for Personalized Energy Consumption Behavior Analysis",
    publisher: "IGI Global",
    date: "Dec 2025",
    description: "Explored how generative AI can predict and improve energy use based on individual behavior.",
    url: "https://www.linkedin.com/posts/vignesh-k-2ab69629b_book-activity-7396451693862768642-5J88/",
    linkLabel: "Publication announcement",
  },
  {
    title: "Osteoporosis Prediction Using Machine Learning: XGBoost Approach",
    publisher: "IEEE Xplore",
    date: "Aug 2025",
    description: "An XGBoost model achieved 92% accuracy and 98% precision on the clinical datasets used in the study.",
    url: "https://ieeexplore.ieee.org/document/11086173",
    linkLabel: "Read on IEEE Xplore",
  },
  {
    title: "Enhanced Brain Tumor Detection using CNNs",
    publisher: "IGI Global",
    date: "May 2025",
    description: "Collaborated on deep-learning approaches for brain tumor segmentation and classification.",
    url: "https://www.linkedin.com/posts/vignesh-k-2ab69629b_book-chapter-activity-7329190946640658435-S8HJ/",
    linkLabel: "Publication announcement",
  },
];

export const skills = [
  { label: "Languages", items: "Python, Java, C, SQL, JavaScript" },
  { label: "Applied AI", items: "CrewAI, LangChain, RAG, Transformers" },
  { label: "Machine learning", items: "Scikit-learn, LSTM, Isolation Forest, decision trees, SVM, random forest, YOLOv8, OpenCV" },
  { label: "Web development", items: "React, FastAPI, Flask, HTML, CSS, Bootstrap, Tailwind CSS, Framer Motion" },
  { label: "Data & databases", items: "PostgreSQL, MySQL, MongoDB, ChromaDB, Pandas, NumPy, Matplotlib" },
];
