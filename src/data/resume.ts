// Resume content, kept as data so the page layout never changes when the text does.
// Source: Charlie's resume PDF (Dec 2026). Revise here, then rebuild.

export interface Role {
  title: string;
  team?: string;
  dates: string;
  bullets: string[];
}

export interface Position {
  org: string;
  dates: string;
  location?: string;
  roles: Role[];
}

export const headline = 'Data Scientist, AI/ML Engineer';
export const location = 'Charlotte, NC';

export const experience: Position[] = [
  {
    org: 'Red Ventures',
    dates: 'Jul 2023 – Present',
    roles: [
      {
        title: 'Data Scientist',
        team: 'RVGT Home',
        dates: 'Sep 2025 – Present',
        bullets: [
          'Built the Digital Analysis Accelerator, an LLM agent that CX product managers use to evaluate A/B and journey optimization hypotheses, run root-cause analysis, and suggest follow-up tests on utility provider sites (deregulated energy, internet, cable).',
          'Doubled testing velocity from about 4 to 8 tests per month per site, contributing to $1.5MM in annualized incremental revenue.',
          'Moved the accelerator from a custom-built agent to a native Claude plugin with skills and connections to structured test data and business context, navigating data governance for multiple Fortune 100 partners.',
          'Embedded with the CX product managers who use the tool, working within a small team of data scientists, AI product managers, and data engineers.',
        ],
      },
      {
        title: 'Associate Data Scientist/Analyst',
        team: 'Bankrate',
        dates: 'Jul 2023 – Sep 2025',
        bullets: [
          'Built LightGBM models, trained on recency-weighted data and served through AWS Databricks Model Serving, that chose which value prop to show visitors on deposit and mortgage pages (e.g. rate vs. national average, customer ratings, potential interest earned) using epsilon-greedy and SquareCB bandits.',
          'Owned modeling, analysis, and reporting for journey optimization tests on the high-yield savings rate table page, driving $1MM in annual incremental profit and a 10% lift in transactional CTR.',
          "Launched Bankrate's first journey optimization test on a lead form, comparing four mortgage lead form variants.",
        ],
      },
    ],
  },
];

export const leadership: Position[] = [
  {
    org: 'Ace the Stigma',
    dates: 'Jan 2024 – Present',
    location: 'Charlotte, NC',
    roles: [
      {
        title: 'Volunteer Leadership Team',
        dates: 'Jan 2024 – Present',
        bullets: [
          'Lead programming and local outreach, including speaking on Charlotte Today and representing Ace the Stigma at mental health advocacy events with groups such as Alexander Youth Network and Mission 34.',
          "Helped raise over $800K across three years to fund Charlotte-area mental health organizations, including the 2024 Chuck Reiney Memorial Tennis Fundraiser, which was recognized as USTA NC's Charity Tennis Event of the Year.",
          'Host a monthly men’s group of 20–30 men and find guest speakers for each meeting, focused on normalizing conversations about mental health and personal hardships.',
        ],
      },
    ],
  },
];

export const education = {
  school: 'Furman University',
  degree: 'B.S. Applied Mathematics & Computer Science',
  dates: 'Aug 2019 – May 2023',
  location: 'Greenville, SC',
  notes:
    'Magna Cum Laude. Pi Mu Epsilon (Mathematics) and Upsilon Pi Epsilon (Computer Science) Honor Societies.',
};

export const skills: { area: string; items: string }[] = [
  { area: 'Languages', items: 'Python, SQL, JavaScript (TypeScript, Google Apps Script, Astro), R, Scala' },
  {
    area: 'Generative AI & LLMs',
    items:
      'LangChain ecosystem (LangGraph, DeepAgents, LangSmith), LLM APIs (OpenAI, Anthropic, Gemini), agentic harness building, RAG & vector databases',
  },
  {
    area: 'Machine Learning',
    items:
      'Ensemble learning (LightGBM, XGBoost), SVM, predictive modeling, reinforcement learning and bandit algorithms, k-means clustering',
  },
  { area: 'Data & Pipeline Architecture', items: 'OOP, Pydantic, modular systems, API design (REST, FastAPI)' },
  {
    area: 'MLOps & Developer Tools',
    items:
      'Model training and evaluation (MLflow, LangSmith), Databricks Model Serving, AI dev tools (Claude Code, Codex, Windsurf), Excel, Agile (Jira)',
  },
  { area: 'Visualization', items: 'Looker, Tableau, Databricks Dashboards, ggplot, Matplotlib, PowerPoint' },
];
