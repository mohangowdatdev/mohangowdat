/**
 * The single registry of every external source the site cites.
 * Every figure on the site points at one of these ids. Review every December.
 */
export type Source = {
  publisher: string;
  title: string;
  /** Human date as cited, e.g. "Feb 2025". */
  date: string;
  url: string;
  topic: 'Spending' | 'Agents and AI-ready data' | 'Platforms' | 'Cost control' | 'Regulation' | 'Consulting market';
};

export const SOURCES = {
  'gartner-ai-spend-2026': {
    publisher: 'Gartner',
    title: 'Gartner forecasts worldwide AI spending to grow 49.5% in 2026',
    date: 'Sep 2026',
    url: 'https://gartner.com/en/newsroom/press-releases/2026-09-16-gartner-forecasts-worldwide-ai-spending-to-grow-49-point-5-percent-in-2026',
    topic: 'Spending',
  },
  'gartner-ai-infra-2027': {
    publisher: 'Gartner',
    title: 'AI infrastructure spending to represent 59% of total global AI spending in 2027',
    date: 'Nov 2026',
    url: 'https://www.gartner.com/en/newsroom/press-releases/2026-11-12-gartner-forecasts-artificial-intelligence-infrastructure-spending-to-represent-59-percent-of-total-global-artificial-intelligence-spending-in-2027',
    topic: 'Spending',
  },
  'computerworld-ai-spend': {
    publisher: 'Computerworld',
    title: 'Gartner: AI spending up 49.5% in 2026; agents and assistants up 77.3%',
    date: 'Sep 2026',
    url: 'https://www.computerworld.com/?p=4225808',
    topic: 'Spending',
  },
  'gartner-platforms-2026': {
    publisher: 'Gartner',
    title: 'Worldwide AI platforms and models market to grow 63% in 2026',
    date: 'Jul 2026',
    url: 'https://www.gartner.com/en/newsroom/press-releases/2026-07-20-gartner-forecasts-worldwide-ai-platforms-and-models-market-to-grow-63-percent-in-2026',
    topic: 'Spending',
  },
  'gartner-ai-ready-data': {
    publisher: 'Gartner',
    title: 'Lack of AI-ready data puts AI projects at risk',
    date: 'Feb 2025',
    url: 'https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk',
    topic: 'Agents and AI-ready data',
  },
  'gartner-agentic-cancel': {
    publisher: 'Gartner',
    title: 'Over 40% of agentic AI projects will be cancelled by end of 2027',
    date: 'Jun 2025',
    url: 'https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027',
    topic: 'Agents and AI-ready data',
  },
  'gartner-assistive-ai': {
    publisher: 'Gartner',
    title: 'Most enterprises to abandon assistive AI for outcome-focused workflow by 2028',
    date: 'Apr 2026',
    url: 'https://www.gartner.com/en/newsroom/press-releases/2026-04-02-gartner-expects-most-enterprises-to-abandon-assistive-ai-for-outcome-focused-workflow-by-2028',
    topic: 'Agents and AI-ready data',
  },
  'gartner-agents-apps': {
    publisher: 'Gartner',
    title: '40% of enterprise apps will feature task-specific AI agents by 2026',
    date: 'Aug 2025',
    url: 'https://gartner.com/en/newsroom/press-releases/2025-08-26-gartner-predicts-40-percent-of-enterprise-apps-will-feature-task-specific-ai-agents-by-2026-up-from-less-than-5-percent-in-2025',
    topic: 'Agents and AI-ready data',
  },
  'gartner-gov-agents': {
    publisher: 'Gartner',
    title: 'At least 80% of governments will deploy AI agents for routine decisions by 2028',
    date: 'Mar 2026',
    url: 'https://gartner.com/en/newsroom/press-releases/2026-03-17-gartner-predicts-at-least-80-percent-of-governments-will-deploy-ai-agents-to-automate-routine-decision-making-by-2028',
    topic: 'Agents and AI-ready data',
  },
  'futurum-semantic': {
    publisher: 'Futurum',
    title: 'Enterprise data and analytics survey: 59% investing in semantic layers as critical AI infrastructure',
    date: 'Mar 2026',
    url: 'https://futurumgroup.com/press-release/enterprise-data-analytics-survey-finds-59-investing-in-semantic-layers-as-critical-ai-infrastructure/',
    topic: 'Agents and AI-ready data',
  },
  'techtarget-trends': {
    publisher: 'TechTarget',
    title: 'Four trends that will shape data management and AI in 2026',
    date: '2026',
    url: 'https://www.techtarget.com/news/4-trends-that-will-shape-data-management-and-AI-in-2026/842352/',
    topic: 'Agents and AI-ready data',
  },
  'bloomberg-fabric': {
    publisher: 'Bloomberg',
    title: 'Microsoft touts sales in competition with Snowflake, Databricks',
    date: 'May 2025',
    url: 'https://www.bloomberg.com/news/articles/2025-05-21/microsoft-touts-sales-in-competition-with-snowflake-databricks',
    topic: 'Platforms',
  },
  'msdw-fabric': {
    publisher: 'MSDynamicsWorld',
    title: 'Microsoft Fabric passes $2B ARR and 31,000 customers',
    date: 'early 2026',
    url: 'https://msdynamicsworld.com/node/37608',
    topic: 'Platforms',
  },
  'futurum-msft-q4': {
    publisher: 'Futurum',
    title: 'Microsoft Q4 FY2026: AI demand accelerates Azure and enterprise growth',
    date: 'Jul 2026',
    url: 'https://futurumgroup.com/insights/microsoft-q4-fy-2026-ai-demand-accelerates-azure-and-enterprise-growth/',
    topic: 'Platforms',
  },
  'msft-fabcon-2026': {
    publisher: 'Microsoft',
    title: 'FabCon and SQLCon 2026: building the data foundation for Microsoft Copilot and agents',
    date: 'Sep 2026',
    url: 'https://azure.microsoft.com/blog/fabcon-and-sqlcon-2026-in-barcelona-building-the-data-foundation-for-microsoft-copilot-and-agents/',
    topic: 'Platforms',
  },
  'ms-copilot-pbi-fabric': {
    publisher: 'Microsoft Learn',
    title: 'Microsoft Copilot in Power BI and Fabric (preview)',
    date: 'Dec 2026',
    url: 'https://learn.microsoft.com/en-us/fabric/iq/connectors/copilot-power-bi-fabric',
    topic: 'Platforms',
  },
  'ms-copilot-optimize': {
    publisher: 'Microsoft Learn',
    title: 'Optimize your semantic model for Copilot in Power BI',
    date: 'Nov 2026',
    url: 'https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-evaluate-data',
    topic: 'Platforms',
  },
  'ms-prep-data-ai': {
    publisher: 'Microsoft Learn',
    title: 'Prepare your data for AI to improve Copilot results (preview)',
    date: 'Nov 2026',
    url: 'https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-prepare-data-ai',
    topic: 'Platforms',
  },
  'sequeda-kg-benchmark': {
    publisher: 'Sequeda, Allemang and Jacob (arXiv)',
    title: 'A benchmark to understand the role of knowledge graphs on LLM accuracy for question answering on enterprise SQL databases',
    date: 'Nov 2023',
    url: 'https://arxiv.org/abs/2311.07509',
    topic: 'Agents and AI-ready data',
  },
  'dbt-sl-benchmark-2026': {
    publisher: 'dbt Labs',
    title: 'Semantic Layer vs. Text-to-SQL: 2026 benchmark update',
    date: 'Apr 2026',
    url: 'https://docs.getdbt.com/blog/semantic-layer-vs-text-to-sql-2026',
    topic: 'Agents and AI-ready data',
  },
  'computerworld-copilot-rollouts': {
    publisher: 'Computerworld',
    title: 'Microsoft 365 Copilot rollouts slowed by data security, ROI concerns (Gartner survey)',
    date: 'Sep 2024',
    url: 'https://www.computerworld.com/article/3542000/microsoft-365-copilot-rollouts-slowed-by-data-security-roi-concerns.html',
    topic: 'Agents and AI-ready data',
  },
  'dom-synapse': {
    publisher: 'Directions on Microsoft',
    title: 'Synapse Analytics roadmap',
    date: 'Sep 2026',
    url: 'https://www.directionsonmicrosoft.com/roadmap/ref/synapse-analytics',
    topic: 'Platforms',
  },
  'fabric-snowflake': {
    publisher: 'Microsoft Fabric blog',
    title: 'Microsoft and Snowflake: simplified interoperability with no data movement',
    date: '2026',
    url: 'https://blog.fabric.microsoft.com/en-GB/blog/microsoft-and-snowflake-simplified-interoperability-with-no-data-movement/',
    topic: 'Platforms',
  },
  'fabric-iceberg': {
    publisher: 'Microsoft Fabric blog',
    title: 'How to access your Microsoft Fabric tables in Apache Iceberg format',
    date: '2026',
    url: 'https://blog.fabric.microsoft.com/en-in/blog/how-to-access-your-microsoft-fabric-tables-in-apache-iceberg-format',
    topic: 'Platforms',
  },
  'finops-2026': {
    publisher: 'FinOps Foundation',
    title: 'State of FinOps 2026',
    date: '2026',
    url: 'https://data.finops.org/',
    topic: 'Cost control',
  },
  'lf-finops-2026': {
    publisher: 'Linux Foundation',
    title: 'State of FinOps survey: AI value and skills top priorities; 98% manage AI spend',
    date: '2026',
    url: 'https://www.linuxfoundation.org/press/state-of-finops-survey-ai-value-and-skills-top-priorities-as-finops-matures-across-technology-value-98-manage-ai-90-saas-64-licensing-48-data-center-1',
    topic: 'Cost control',
  },
  'ciodive-finops': {
    publisher: 'CIO Dive',
    title: 'FinOps teams gain clout as AI costs climb',
    date: '2026',
    url: 'https://www.ciodive.com/trendline/finops/509/',
    topic: 'Cost control',
  },
  'gartner-da-finops': {
    publisher: 'Gartner',
    title: 'Data and analytics overspending drives demand for AI-driven FinOps',
    date: 'Apr 2026',
    url: 'https://www.gartner.com/en/documents/7725757',
    topic: 'Cost control',
  },
  'fpf-ai-act': {
    publisher: 'Future of Privacy Forum',
    title: 'The AI Act implementation timeline: what changes under the AI Omnibus',
    date: '2026',
    url: 'https://fpf.org/blog/the-ai-act-implementation-timeline-what-changes-under-the-ai-omnibus',
    topic: 'Regulation',
  },
  'csa-ai-act': {
    publisher: 'Cloud Security Alliance',
    title: 'EU AI Act high-risk deadline moved to December 2027',
    date: '2026',
    url: 'https://labs.cloudsecurityalliance.org/research/csa-research-note-eu-ai-act-omnibus-vii-deadline-delay-20260/',
    topic: 'Regulation',
  },
  'register-sovereign': {
    publisher: 'The Register',
    title: "Europe's sovereign cloud spending to triple",
    date: 'Feb 2026',
    url: 'https://www.theregister.com/2026/02/09/europe_sovereign_cloud_spend/',
    topic: 'Regulation',
  },
  'techradar-forrester': {
    publisher: 'TechRadar (Forrester data)',
    title: 'Europe is going all-in on sovereign cloud; 2026 tech spending above €1.5 trillion',
    date: '2026',
    url: 'https://www.techradar.com/pro/europe-is-going-all-in-on-sovereign-cloud-investment-to-triple-by-2027',
    topic: 'Regulation',
  },
  'idc-investai': {
    publisher: 'IDC',
    title: "Inside GITEX AI Europe 2026's race to build sovereign AI infrastructure",
    date: '2026',
    url: 'https://www.idc.com/resource-center/blog/idc-on-the-ground-inside-gitex-ai-europe-2026s-race-to-build-sovereign-ai-infrastructure/',
    topic: 'Regulation',
  },
  'alphasense-consulting': {
    publisher: 'AlphaSense',
    title: 'Consulting industry trends',
    date: '2026',
    url: 'https://www.alpha-sense.com/blog/trends/consulting-industry-trends/',
    topic: 'Consulting market',
  },
  'webpronews-consulting': {
    publisher: 'WebProNews',
    title: "Consulting's 2026 reckoning: AI, niches and the specialist surge",
    date: '2026',
    url: 'https://www.webpronews.com/consultings-2026-reckoning-ai-niches-and-the-specialist-surge',
    topic: 'Consulting market',
  },
  'cbinsights-services': {
    publisher: 'CB Insights',
    title: 'The future of professional services',
    date: '2026',
    url: 'https://www.cbinsights.com/research/report/future-professional-services',
    topic: 'Consulting market',
  },
  'technow-consulting': {
    publisher: 'Tech-Now',
    title: 'Artificial intelligence consulting in 2026: four service lines',
    date: '2026',
    url: 'https://tech-now.io/en/blogs/artificial-intelligence-consulting-2026-choose-right-firm/',
    topic: 'Consulting market',
  },
  // ── Thesis 4: metadata-driven pipelines ──
  // ── end thesis 4 ──
  // ── Thesis 5: agents fail on context ──
  // ── end thesis 5 ──
  // ── Thesis 6: every AI dollar needs a cost owner ──
  // ── end thesis 6 ──
  // ── Thesis 7: EU AI Act and governance engineering ──
  // ── end thesis 7 ──
  // ── Thesis 8: one copy, many engines ──
  // ── end thesis 8 ──
} satisfies Record<string, Source>;

export type SourceId = keyof typeof SOURCES;
export const src = (id: SourceId): Source & { id: SourceId } => ({ id, ...SOURCES[id] });
export const sourceList = (Object.keys(SOURCES) as SourceId[]).map(src);
