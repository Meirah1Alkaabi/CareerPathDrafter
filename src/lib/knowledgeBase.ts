// Curated knowledge base of AI-team skills, tracks, courses, and tools.
//
// Sourced from a July 2026 review of current course catalogs (Coursera,
// DeepLearning.AI, DataCamp, Udacity, Udemy, DataTalks.Club) and common
// production AI stacks. Update this file periodically rather than fetching
// live search results at runtime, so recommendations stay stable and reviewable.

export interface Course {
  title: string;
  provider: string;
  url: string;
}

export interface Tool {
  name: string;
  desc: string;
}

export interface SkillResources {
  courses: Course[];
  tools: Tool[];
}

export interface Track {
  id: string;
  name: string;
  description: string;
  coreSkills: string[];
  signalSkills: string[];
}

// Each skill maps to keyword patterns used to detect it in free-text profiles.
// Keywords are matched case-insensitively as substrings.
export const SKILL_KEYWORDS: Record<string, string[]> = {
  python: ["python"],
  sql: ["sql", "postgres", "mysql", "bigquery"],
  statistics: ["statistic", "probability", "hypothesis testing", "a/b test", "ab testing"],
  pandas: ["pandas", "numpy", "dataframe"],
  data_visualization: ["tableau", "power bi", "matplotlib", "seaborn", "data visualization"],
  scikit_learn: ["scikit-learn", "sklearn", "scikit learn"],
  deep_learning: ["deep learning", "neural network", "cnn", "rnn", "transformer"],
  pytorch: ["pytorch", "torch"],
  tensorflow: ["tensorflow", "keras"],
  computer_vision: ["computer vision", "opencv", "image classification", "object detection"],
  nlp: ["nlp", "natural language processing", "spacy", "named entity"],
  huggingface: ["hugging face", "huggingface", "transformers library"],
  llm_apis: ["llm", "large language model", "openai api", "gpt-4", "gpt-5", "claude api", "anthropic api"],
  prompt_engineering: ["prompt engineering", "prompt design"],
  rag: ["rag", "retrieval augmented generation", "retrieval-augmented"],
  langchain: ["langchain", "langgraph", "llamaindex", "llama index"],
  vector_databases: ["vector database", "pinecone", "weaviate", "chroma", "faiss", "vector store"],
  agents: ["ai agent", "agentic", "autogen", "multi-agent"],
  docker: ["docker", "containeriz"],
  kubernetes: ["kubernetes", "k8s"],
  ci_cd: ["ci/cd", "continuous integration", "github actions", "jenkins"],
  cloud: ["aws", "gcp", "azure", "sagemaker", "vertex ai", "cloud"],
  mlflow: ["mlflow", "experiment tracking", "weights & biases", "wandb"],
  monitoring: ["monitoring", "model drift", "data drift", "observability"],
  airflow: ["airflow", "orchestration", "data pipeline"],
  git: ["git", "github", "gitlab", "version control"],
  linux_cli: ["linux", "bash", "shell scripting", "command line"],
  rest_api: ["rest api", "fastapi", "flask", "api development"],
};

// Skill -> curated learning resources.
export const SKILL_RESOURCES: Record<string, SkillResources> = {
  python: {
    courses: [
      { title: "Python for Everybody Specialization", provider: "Coursera (U. Michigan)", url: "https://www.coursera.org/specializations/python" },
    ],
    tools: [
      { name: "VS Code", desc: "Primary editor for Python/AI work" },
      { name: "Jupyter Notebook", desc: "Interactive experimentation" },
    ],
  },
  sql: {
    courses: [
      { title: "SQL for Data Science", provider: "Coursera (UC Davis)", url: "https://www.coursera.org/learn/sql-for-data-science" },
    ],
    tools: [
      { name: "PostgreSQL", desc: "Team's relational database" },
      { name: "BigQuery", desc: "Cloud data warehouse for analytics" },
    ],
  },
  statistics: {
    courses: [
      { title: "Statistics with Python Specialization", provider: "Coursera (U. Michigan)", url: "https://www.coursera.org/specializations/statistics-with-python" },
    ],
    tools: [],
  },
  pandas: {
    courses: [
      { title: "Data Manipulation with pandas", provider: "DataCamp", url: "https://www.datacamp.com/courses/data-manipulation-with-pandas" },
    ],
    tools: [
      { name: "pandas", desc: "Data wrangling" },
      { name: "NumPy", desc: "Numerical computing" },
    ],
  },
  data_visualization: {
    courses: [
      { title: "Data Visualization with Python", provider: "Coursera (IBM)", url: "https://www.coursera.org/learn/python-for-data-visualization" },
    ],
    tools: [
      { name: "Tableau", desc: "Dashboards for stakeholders" },
      { name: "matplotlib / seaborn", desc: "Python plotting" },
    ],
  },
  scikit_learn: {
    courses: [
      { title: "Supervised Learning with scikit-learn", provider: "DataCamp", url: "https://www.datacamp.com/courses/supervised-learning-with-scikit-learn" },
    ],
    tools: [{ name: "scikit-learn", desc: "Classical ML modeling" }],
  },
  deep_learning: {
    courses: [
      { title: "Deep Learning Specialization", provider: "DeepLearning.AI (Coursera)", url: "https://www.coursera.org/specializations/deep-learning" },
    ],
    tools: [],
  },
  pytorch: {
    courses: [
      { title: "PyTorch official tutorials (Learn the Basics)", provider: "PyTorch.org", url: "https://pytorch.org/tutorials/beginner/basics/intro.html" },
    ],
    tools: [{ name: "PyTorch", desc: "Primary deep learning framework for model development" }],
  },
  tensorflow: {
    courses: [
      { title: "TensorFlow Developer Professional Certificate", provider: "DeepLearning.AI (Coursera)", url: "https://www.coursera.org/professional-certificates/tensorflow-in-practice" },
    ],
    tools: [{ name: "TensorFlow / Keras", desc: "Alternative deep learning framework" }],
  },
  computer_vision: {
    courses: [
      { title: "Convolutional Neural Networks", provider: "DeepLearning.AI (Coursera)", url: "https://www.coursera.org/learn/convolutional-neural-networks" },
    ],
    tools: [{ name: "OpenCV", desc: "Image processing" }],
  },
  nlp: {
    courses: [
      { title: "Natural Language Processing Specialization", provider: "DeepLearning.AI (Coursera)", url: "https://www.coursera.org/specializations/natural-language-processing" },
    ],
    tools: [{ name: "spaCy", desc: "Production NLP pipelines" }],
  },
  huggingface: {
    courses: [
      { title: "Hugging Face NLP Course", provider: "Hugging Face (free)", url: "https://huggingface.co/learn/nlp-course" },
    ],
    tools: [{ name: "Hugging Face Hub / Transformers", desc: "Pretrained model access and fine-tuning" }],
  },
  llm_apis: {
    courses: [
      { title: "LLM Engineering, RAG & AI Agents Masterclass (2026)", provider: "Udemy", url: "https://www.udemy.com/course/become-an-llm-agentic-ai-engineer-14-day-bootcamp-2025/" },
      { title: "Applied Generative AI and Large Language Models", provider: "UC Berkeley I School", url: "https://www.ischool.berkeley.edu/courses/info/290/genai" },
    ],
    tools: [{ name: "OpenAI API / Anthropic API", desc: "LLM provider APIs used for team projects" }],
  },
  prompt_engineering: {
    courses: [
      { title: "ChatGPT Prompt Engineering for Developers", provider: "DeepLearning.AI (free)", url: "https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/" },
    ],
    tools: [],
  },
  rag: {
    courses: [
      { title: "Building and Evaluating Advanced RAG Applications", provider: "DeepLearning.AI (free)", url: "https://www.deeplearning.ai/short-courses/building-evaluating-advanced-rag/" },
    ],
    tools: [],
  },
  langchain: {
    courses: [
      { title: "LangChain for LLM Application Development", provider: "DeepLearning.AI (free)", url: "https://www.deeplearning.ai/short-courses/langchain-for-llm-application-development/" },
    ],
    tools: [
      { name: "LangChain / LangGraph", desc: "LLM orchestration and agent workflows" },
      { name: "LlamaIndex", desc: "RAG-focused data framework" },
    ],
  },
  vector_databases: {
    courses: [],
    tools: [{ name: "Pinecone / Weaviate / Chroma", desc: "Vector storage for semantic search and RAG" }],
  },
  agents: {
    courses: [
      { title: "Multi AI Agent Systems", provider: "DeepLearning.AI (free)", url: "https://www.deeplearning.ai/short-courses/multi-ai-agent-systems-with-crewai/" },
    ],
    tools: [{ name: "LangGraph / AutoGen", desc: "Agent orchestration frameworks" }],
  },
  docker: {
    courses: [
      { title: "Introducing MLOps: From Model Development to Deployment", provider: "Udemy", url: "https://www.udemy.com/course/mastering-mlops-from-model-development-to-deployment/" },
    ],
    tools: [{ name: "Docker", desc: "Containerizing models and services" }],
  },
  kubernetes: {
    courses: [],
    tools: [{ name: "Kubernetes", desc: "Orchestrating containerized ML services" }],
  },
  ci_cd: {
    courses: [],
    tools: [{ name: "GitHub Actions", desc: "CI/CD pipelines for model and service deployment" }],
  },
  cloud: {
    courses: [
      { title: "AWS Machine Learning Engineer Nanodegree", provider: "Udacity", url: "https://www.udacity.com/course/aws-machine-learning-engineer-nanodegree--nd189" },
    ],
    tools: [{ name: "AWS SageMaker / GCP Vertex AI", desc: "Managed training and deployment" }],
  },
  mlflow: {
    courses: [
      { title: "MLOps Zoomcamp", provider: "DataTalks.Club (free)", url: "https://datatalks.club/blog/mlops-zoomcamp.html" },
    ],
    tools: [
      { name: "MLflow", desc: "Experiment tracking and model registry" },
      { name: "Weights & Biases", desc: "Experiment tracking used across the team" },
    ],
  },
  monitoring: {
    courses: [],
    tools: [{ name: "Evidently AI", desc: "Model and data drift monitoring" }],
  },
  airflow: {
    courses: [],
    tools: [{ name: "Apache Airflow", desc: "Data/ML pipeline orchestration" }],
  },
  git: {
    courses: [
      { title: "Version Control with Git", provider: "Coursera (Atlassian)", url: "https://www.coursera.org/learn/version-control-with-git" },
    ],
    tools: [{ name: "Git / GitHub", desc: "Source control, team's PR workflow" }],
  },
  linux_cli: {
    courses: [
      { title: "The Unix Workbench", provider: "Coursera (Johns Hopkins)", url: "https://www.coursera.org/learn/unix" },
    ],
    tools: [{ name: "Bash / terminal", desc: "Daily dev environment" }],
  },
  rest_api: {
    courses: [],
    tools: [{ name: "FastAPI", desc: "Team's service framework for model endpoints" }],
  },
};

// Skills every AI-team member is expected to have, regardless of track.
export const COMMON_SKILLS: string[] = ["python", "git", "sql", "linux_cli"];

export const TRACKS: Record<string, Track> = {
  ml_engineer: {
    id: "ml_engineer",
    name: "Machine Learning Engineer",
    description: "Builds and trains models: classical ML and deep learning, from data to a trained artifact.",
    coreSkills: ["python", "statistics", "pandas", "scikit_learn", "deep_learning", "pytorch", "git", "sql"],
    signalSkills: ["pytorch", "tensorflow", "deep_learning", "scikit_learn", "computer_vision", "nlp"],
  },
  genai_engineer: {
    id: "genai_engineer",
    name: "GenAI / LLM Application Engineer",
    description: "Builds applications on top of LLMs: RAG pipelines, agents, and prompt-driven features.",
    coreSkills: ["python", "llm_apis", "prompt_engineering", "rag", "langchain", "vector_databases", "git", "rest_api"],
    signalSkills: ["llm_apis", "langchain", "rag", "prompt_engineering", "agents", "huggingface", "vector_databases"],
  },
  mlops_engineer: {
    id: "mlops_engineer",
    name: "MLOps / AI Platform Engineer",
    description: "Deploys, scales, and monitors models and AI services in production.",
    coreSkills: ["python", "docker", "kubernetes", "ci_cd", "cloud", "mlflow", "monitoring", "git", "linux_cli"],
    signalSkills: ["docker", "kubernetes", "ci_cd", "cloud", "mlflow", "monitoring", "airflow"],
  },
  data_scientist: {
    id: "data_scientist",
    name: "Data Scientist / Analyst",
    description: "Explores data, runs experiments, and turns findings into decisions and models.",
    coreSkills: ["python", "sql", "statistics", "pandas", "data_visualization", "git"],
    signalSkills: ["statistics", "pandas", "sql", "data_visualization"],
  },
};
