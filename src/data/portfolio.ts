export type Project = {
  number: string;
  name: string;
  summary: string;
  problem: string;
  solution: string;
  technologies: string[];
  status: string;
  github: string;
  liveDemo: string;
  caseId?: string;
};

export type SkillGroup = { name: string; skills: string[] };
export type CaseStep = { label: string; detail: string };
export type CaseBlock = { label: string; title: string; detail: string; placeholder?: boolean };
export type CaseNode = { label: string; detail: string };
export type EngineeringDecision = { number: string; decision: string; why: string; tradeOff: string };
export type ImplementationFile = { path: string; purpose: string };

export const projects: Project[] = [
  { number: "01", name: "YouTube Trend Intelligence Platform", summary: "A system for studying what is gaining momentum, and why.", problem: "Signal is buried inside a fast-moving stream of videos, titles, and categories.", solution: "A platform for collecting, transforming, and exploring trend signals.", technologies: ["Python", "Pandas", "APIs", "Data viz"], status: "In focus", github: "https://github.com/manyamthulasiprakashh-bit/youtube-trend-intelligence", liveDemo: "#contact", caseId: "case-001" },
  { number: "02", name: "AI Research & Document Agent", summary: "An AI-powered research assistant that combines local documents and web sources to generate grounded research answers with citations.", problem: "Research information is fragmented across local documents and the web, making reliable synthesis slow and difficult to trace.", solution: "A production-oriented RAG platform with document indexing, semantic retrieval, Tavily web research, Gemini synthesis, persistent sessions, citations, evaluation, and API deployment.", technologies: ["Python", "FastAPI", "RAG", "Gemini", "Tavily", "Vector Search", "SQLite", "Render"], status: "Completed / Deployed", github: "https://github.com/manyamthulasiprakashh-bit/ai-research-document-agent", liveDemo: "https://ai-research-document-agent.onrender.com/ui", caseId: "case-002" },
  { number: "03", name: "AI-Powered Developer Operation Platform", summary: "A platform concept for bringing AI closer to everyday engineering work.", problem: "Developer operations involve repeated context gathering, decisions, and handoffs.", solution: "An editable project direction for exploring AI-assisted developer workflows.", technologies: ["Python", "AI Agents", "MLOps", "Cloud"], status: "Being framed", github: "#contact", liveDemo: "#contact" },
  { number: "04", name: "Future Project", summary: "The next question is still being framed.", problem: "Good engineering starts before the repository: with a problem worth investigating.", solution: "This space stays open for the next honest experiment and its build notes.", technologies: ["Curiosity", "Iteration", "Systems"], status: "Open file", github: "#contact", liveDemo: "#contact" },
  { number: "05", name: "AI Research & Document Agent", summary: "An AI-powered research assistant that combines local documents and web sources to generate grounded research answers with citations.", problem: "Research context is spread across uploaded documents and the web, making reliable synthesis difficult and time-consuming.", solution: "A production-oriented AI research platform for document indexing, RAG and vector search, web retrieval, evidence-grounded Gemini answers with citations, persistent research sessions, evaluation, system metrics, and API deployment.", technologies: ["Python", "FastAPI", "RAG", "LLM", "Gemini", "Tavily", "Embeddings", "Vector Search", "SQLite", "Git", "Render"], status: "Completed / Deployed", github: "https://github.com/manyamthulasiprakashh-bit/ai-research-document-agent", liveDemo: "https://ai-research-document-agent.onrender.com" },
];

export const skillGroups: SkillGroup[] = [
  { name: "Software Engineering", skills: ["Python", "Git", "GitHub"] },
  { name: "Data & DSA", skills: ["Data Structures", "Algorithms", "NumPy", "Pandas"] },
  { name: "AI / ML", skills: ["Machine Learning", "Generative AI", "AI Agents"] },
  { name: "MLOps / Cloud", skills: ["MLOps", "Cloud"] },
];

export const caseInvestigation: CaseStep[] = [
  { label: "Data", detail: "YouTube Data API v3 returns trending video metadata for the mostPopular chart in India." },
  { label: "Ingestion", detail: "The collector requests up to 50 videos and stores the response as data/raw/trending_videos.json." },
  { label: "Processing", detail: "pandas.json_normalize() converts nested JSON into data/processed/trending_videos.csv, then cleaning produces clean_trending_videos.csv." },
  { label: "Trend Detection", detail: "Weighted trend scoring and velocity analysis rank videos by popularity signals and current momentum." },
  { label: "AI Analysis", detail: "Gemini receives structured video metrics and returns human-readable trend intelligence." },
  { label: "Insight", detail: "The dashboard and API expose ranked trend data, heuristic explanations, and optional Gemini analysis." },
];

export const caseArchitecture: CaseStep[] = [
  { label: "YouTube Data API v3", detail: "The youtube_client requests snippet, statistics, and contentDetails from mostPopular for region IN." },
  { label: "Ingestion", detail: "collect_trending.py requests up to 50 videos and writes data/raw/trending_videos.json." },
  { label: "Raw JSON", detail: "The preserved API response is the input to process_trending.py." },
  { label: "Processing", detail: "pandas.json_normalize() writes trending_videos.csv; clean_trending.py writes clean_trending_videos.csv." },
  { label: "Trend scoring", detail: "trend_score.py calculates engagement_rate and weighted trend_score, then writes trending_scores.csv." },
  { label: "Trend velocity", detail: "trend_velocity.py calculates views_per_hour and velocity_score, then writes trend_velocity.csv." },
  { label: "Classification", detail: "trend_classifier.py applies average-velocity thresholds and writes trend_classified.csv." },
  { label: "Trend explanation", detail: "trend_explainer.py applies heuristic checks for velocity, engagement, views, and comments." },
  { label: "Gemini AI analysis", detail: "gemini_analyzer.py sends structured metrics through google.genai for a human-readable analysis." },
];

export const trendScoreDetails: CaseNode[] = [
  { label: "Weighted trend score", detail: "views × 0.60 + likes × 0.25 + comments × 0.15. This is weighted scoring, not machine-learning prediction." },
  { label: "Engagement rate", detail: "(likes + comments) / views, with a lower bound applied to views to avoid division by zero." },
  { label: "Ranking", detail: "Videos are sorted by trend_score and assigned a dense trend_rank." },
];

export const velocityDetails: CaseNode[] = [
  { label: "Video age", detail: "published_at is converted to UTC datetime and video age is calculated in hours, clipped to a minimum of one hour." },
  { label: "Views per hour", detail: "views / age_hours estimates current viewing momentum rather than only absolute views." },
  { label: "Velocity score", detail: "views_per_hour × (1 + engagement_rate), then videos are ranked fastest-growing first." },
];

export const classificationDetails: CaseNode[] = [
  { label: "EXPLODING", detail: "velocity_score >= average_velocity × 2" },
  { label: "GROWING", detail: "velocity_score >= average_velocity" },
  { label: "STABLE", detail: "velocity_score >= average_velocity × 0.5" },
  { label: "WEAK", detail: "All scores below average_velocity × 0.5" },
];

export const explanationDetails: CaseNode[] = [
  { label: "Trend signal", detail: "The video metrics enter the explanation layer." },
  { label: "Rule checks", detail: "Checks views_per_hour > 100000, engagement_rate > 0.03, views > 1,000,000, and comments > 1000." },
  { label: "Explanation", detail: "The rules produce human-readable reasons; if none match, the fallback cites current momentum." },
];

export const aiDetails: CaseNode[] = [
  { label: "Why AI?", detail: "Deterministic metrics identify signals; Gemini converts those structured signals into a readable analysis." },
  { label: "What goes into the AI?", detail: "Title, channel, views, likes, comments, and velocity_score." },
  { label: "What does it produce?", detail: "Main Topic, Why It Is Trending, Audience Signal, Trend Risk, and One-Sentence Summary." },
  { label: "Guardrail", detail: "The prompt instructs Gemini not to invent facts or claim information absent from the provided data." },
];

export const engineeringDecisions: EngineeringDecision[] = [
  { number: "01", decision: "Separate raw and processed data", why: "The pipeline preserves raw JSON and creates processed CSV outputs separately.", tradeOff: "More files to manage, but the source response remains inspectable." },
  { number: "02", decision: "Normalize YouTube API JSON with Pandas", why: "Nested API responses become tabular data suitable for analysis.", tradeOff: "The flattened schema is convenient for analysis but tied to the source fields." },
  { number: "03", decision: "Separate scoring, velocity, and classification", why: "Each analytical step is implemented as a separate module.", tradeOff: "The pipeline has more stages, while each stage stays easier to inspect." },
  { number: "04", decision: "Use rule-based classification", why: "Explicit thresholds around average velocity are used instead of a trained ML classifier.", tradeOff: "The logic is transparent, but the fixed thresholds are not yet evaluated systematically." },
  { number: "05", decision: "Use Gemini for explanation", why: "Deterministic metrics identify signals while Gemini turns those signals into a structured explanation.", tradeOff: "The explanation depends on the supplied metrics and Gemini availability." },
];

export const implementationFiles: ImplementationFile[] = [
  { path: "src/ingestion/youtube_client.py", purpose: "YouTube Data API v3 client" },
  { path: "src/ingestion/collect_trending.py", purpose: "Collect up to 50 India trending videos" },
  { path: "src/ingestion/test_youtube.py", purpose: "Ingestion check" },
  { path: "src/processing/process_trending.py", purpose: "Normalize JSON into CSV" },
  { path: "src/processing/clean_trending.py", purpose: "Select, type, and deduplicate fields" },
  { path: "src/analytics/trend_score.py", purpose: "Weighted score and engagement rate" },
  { path: "src/analytics/trend_velocity.py", purpose: "Views per hour and velocity score" },
  { path: "src/analytics/trend_classifier.py", purpose: "Rule-based trend status" },
  { path: "src/ai/trend_explainer.py", purpose: "Heuristic explanations" },
  { path: "src/ai/gemini_analyzer.py", purpose: "Gemini structured analysis" },
  { path: "src/api/main.py", purpose: "FastAPI trend and analysis endpoints" },
];

export const dataFlow = ["YouTube API", "trending_videos.json", "trending_videos.csv", "clean_trending_videos.csv", "trending_scores.csv", "trend_velocity.csv", "trend_classified.csv", "Gemini analysis"];
export const currentImplementation = ["YouTube trending data ingestion", "Data cleaning and normalization", "Weighted trend scoring", "Velocity analysis", "Rule-based trend classification", "Heuristic trend explanations", "Gemini-powered trend analysis"];
export const limitations = ["Current ingestion targets the India region.", "Trend scoring uses manually selected weights.", "Trend classification uses fixed thresholds.", "Trend explanation includes heuristic rules.", "Gemini analysis depends on the supplied metrics.", "No trained ML model is claimed."];
export const nextInvestigation = ["Evaluate the scoring formula against historical outcomes.", "Tune the trend-score weights using data.", "Evaluate multiple classification approaches.", "Add systematic model evaluation if a trained ML model is introduced.", "Expand regional analysis beyond India.", "Add richer trend features."];

export const thinkingSteps = ["Observe", "Define the problem", "Investigate", "Design", "Build", "Test", "Measure", "Improve"];

export const navItems = [
  { label: "Who Am I", id: "about" },
  { label: "Projects", id: "work" },
  { label: "Case Files", id: "cases" },
  { label: "Engineering", id: "engineering" },
  { label: "How I Think", id: "thinking" },
  { label: "DSA", id: "dsa" },
  { label: "Contact", id: "contact" },
];

export const currentlyBuilding = [
  { label: "Learning", detail: "Editable learning note." },
  { label: "Building", detail: "Editable build note." },
  { label: "Experimenting", detail: "Editable experiment note." },
];
