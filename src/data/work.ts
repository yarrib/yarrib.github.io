// Case studies for the Work page. Keep internal project names out (white-label).
export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  problem: string;
  approach: string[];
  result: string[];
  stack: string[];
  links?: { label: string; href: string }[];
};

export const WORK: CaseStudy[] = [
  {
    slug: 'document-extraction',
    title: 'Agentic document extraction for audit, on one platform',
    summary:
      'A production pipeline that turns uploaded audit PDFs into structured data, built entirely on Databricks with no external queue or orchestrator.',
    problem:
      'Auditors spent hours extracting data from client PDFs. The work needed LLM calls with strict rate limits, crash recovery and live progress, without adding another orchestration system to the stack.',
    approach: [
      'Used Lakebase Postgres as both state store and queue, with crash recovery and throttling built in.',
      'Ran parsing as Databricks jobs behind an app, with idempotent callbacks and live status for operators.',
      'Traced every model call for token usage, latency and cost.',
      'Extended the pattern to more internal tools, and raised concurrency on existing app and database compute to cut latency at seasonal peaks, with no horizontal scaling.',
      'Trimmed per-run start-up and package-install time to lower compute per run.',
    ],
    result: [
      'Extraction time went from hours to minutes.',
      '20+ document types in production, with an org-wide rollout to thousands of users in flight.',
      'Load-tested to bursts of 1,000+ document submissions and up to 2,500 documents an hour, with lower latency at peak.',
      'Built with Databricks Forward Deployed Engineering and written up on the Databricks blog.',
    ],
    stack: ['Lakebase Postgres', 'Databricks Apps', 'FastAPI', 'Lakeflow Jobs', 'MLflow Tracing', 'Unity Catalog'],
    links: [
      { label: 'Read the Databricks blog post', href: 'https://www.databricks.com/blog/simplify-ai-agent-orchestration-lakebase-postgres' },
    ],
  },
  {
    slug: 'agentic-app-poc',
    title: 'A working agentic application in under two weeks',
    summary:
      'Took a product idea from blank page to a deployable agentic app solo, so stakeholders could react to real software instead of slides.',
    problem:
      'A new AI product concept had to be proven fast enough to inform a build decision, and built so an application team could take it forward.',
    approach: [
      'Designed it as portable layers: front end, services and a separate agent layer.',
      'Ran it end to end on Databricks, with durable, resumable agent workflows.',
      'Kept every component on standard tech so it could move platforms without a rewrite.',
    ],
    result: [
      'Shipped a working proof of concept, solo, in roughly ten working days.',
      'Gave product and engineering leaders a concrete basis for the build-versus-adopt decision.',
    ],
    stack: ['Databricks Apps', 'Lakebase', 'DBOS', 'React', 'FastAPI', 'Agents'],
  },
  {
    slug: 'ml-platform',
    title: 'An ML platform teams could actually ship on',
    summary:
      'Gave ML and data science teams a governed, repeatable path to production on Databricks and Azure, and led the team that runs it.',
    problem:
      'Models and LLM-based extraction agents had no consistent path to production. Environments and deployments were set up by hand, project by project.',
    approach: [
      'Put infrastructure under code and wired projects into CI/CD.',
      'Built project templates so a new model or agent starts deployable.',
      'Standardized governance, tracking and database migrations.',
      'Wrote the playbook and repo conventions the team works from.',
      'Led and mentored an MLOps team of five to six engineers.',
    ],
    result: [
      'Went from no clear path to production to a repeatable one.',
      'Supports the ML team and several data science teams, running classic models and LLM extraction agents in production.',
      'Runs workloads like a yearly job that trains 132 models in parallel.',
      'The playbook became the team standard and outlasted my time as lead.',
    ],
    stack: ['Databricks', 'Unity Catalog', 'MLflow', 'Asset Bundles', 'Terraform', 'Azure DevOps'],
  },
];

// Writing published elsewhere, shown on Home and Writing.
export const EXTERNAL_WRITING = [
  {
    title: 'Simplify AI agent orchestration with Lakebase Postgres',
    venue: 'Databricks Blog (co-author)',
    date: new Date('2026-07-22'),
    href: 'https://www.databricks.com/blog/simplify-ai-agent-orchestration-lakebase-postgres',
  },
];
