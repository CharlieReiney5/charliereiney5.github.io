// Resume content, kept as data so the page layout never changes when the text does.
// Source: the final text of Charlie's resume review (Dec 17, 2026). Revise here, then rebuild.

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

export interface ResumeProject {
  name: string;
  /** Path to the project's page on this site. */
  href: string;
  text: string;
}

export const headline = 'Data Scientist Building AI Products';
export const focus = 'Experimentation, LLM Agents, Contextual Bandits';
export const location = 'Charlotte, NC';

export const summary =
  'Data scientist who builds AI products for the teams I work with. Built an LLM agent and feedback pipeline that 10 CX product managers use to plan and analyze A/B tests, doubling testing velocity and contributing to $1.5MM in annualized revenue. Hands-on in Python, SQL and experimentation, from contextual bandits in production to tests that added $1MM in annual profit.';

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
          'Built the Digital Analysis Accelerator, an LLM agent that 10 CX product managers use to vet test ideas, diagnose results and plan follow-up tests on 3 home services provider and marketplace sites. Doubled A/B testing velocity from about 4 to 8 tests per month per site, contributing to $1.5MM in annualized incremental revenue.',
          'Built an automated feedback pipeline that turns PMs’ plain-text feedback and feature requests into pull requests for small changes and roadmap proposals for larger ones. Helped shape the accelerator’s roadmap while working side by side with the PMs who use it.',
          'Moved the accelerator from a custom-built agent to a native Claude plugin, with skills and connections to structured test data and business context, while working within the data governance requirements of multiple Fortune 100 partners.',
        ],
      },
      {
        title: 'Associate Data Scientist/Analyst',
        team: 'Bankrate',
        dates: 'Jul 2023 – Sep 2025',
        bullets: [
          'Owned modeling, analysis and reporting for bandit and journey optimization tests, including the high-yield savings rate table page, driving a 10% lift in transactional CTR and $1MM in annual incremental profit.',
          'Built contextual bandit models in LightGBM, using epsilon-greedy and SquareCB exploration, to pick which value proposition each visitor saw on deposit and mortgage pages. Trained them on recency-weighted data and served them through Databricks Model Serving on AWS.',
          'Launched Bankrate’s first journey optimization test, which compared four versions of a mortgage lead form.',
        ],
      },
    ],
  },
];

export const projects: ResumeProject[] = [
  {
    name: 'cinemaudio',
    href: '/projects/cinemaudio',
    text: 'Open-source LangGraph pipeline that turns books into cinematic audiobooks, with music, sound effects and multiple narrator voices. Configurable providers and bring-your-own API keys.',
  },
  {
    name: 'Bandits learning app',
    href: '/projects/bandits-for-dummies',
    text: 'Interactive web app for learning A/B testing and bandit algorithms, with modules on digital marketing, clinical trials and server/network routing.',
  },
  {
    name: 'OmniDraft',
    href: '/projects/omnidraft',
    text: 'Multi-sport fantasy draft app, in pre-launch at playomnidraft.com.',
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
          'Helped raise over $800K in three years for Charlotte-area mental health organizations, including through the 2024 Chuck Reiney Memorial Tennis Fundraiser, which USTA NC named its Charity Tennis Event of the Year.',
          'Lead programming and local outreach; spoke on Charlotte Today and represented Ace the Stigma at local events such as NAMIWalks Charlotte, which gathered 700 people.',
          'Host a quarterly group of 20–30 men, with a guest speaker at each meeting, focused on normalizing conversations about mental health and personal hardships.',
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
  {
    area: 'Product',
    items:
      'Experiment strategy and readouts, roadmap input, user feedback pipelines, working closely with PMs and engineers, partner data governance, Agile (Jira)',
  },
  {
    area: 'Experimentation and Statistics',
    items:
      'A/B and journey optimization testing, contextual and multi-armed bandits (epsilon-greedy, SquareCB), test design and analysis',
  },
  {
    area: 'Generative AI and LLMs',
    items:
      'LangGraph, LangChain, DeepAgents, LangSmith; OpenAI, Anthropic and Gemini APIs; Claude plugins and skills; agent harnesses; RAG and vector databases',
  },
  { area: 'Languages', items: 'Python, SQL, TypeScript/JavaScript, R, Scala' },
  {
    area: 'Machine Learning and MLOps',
    items: 'LightGBM, XGBoost, reinforcement learning, MLflow, Databricks Model Serving, FastAPI, Pydantic',
  },
  {
    area: 'Tools and Visualization',
    items: 'Claude Code, Codex, Looker, Tableau, Databricks Dashboards, Matplotlib',
  },
];
