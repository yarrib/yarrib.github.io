export type Cert = { name: string; issuer: string; year: string; href?: string; featured?: boolean; image?: string };

// Edit this file to update the Resume page. Dates are plain strings.
export const RESUME = {
  contact: {
    location: 'Minnesota',
    email: 'yarri.bryn@gmail.com',
    linkedin: 'https://www.linkedin.com/in/yarribryn',
  },
  summary:
    'Solutions architect for data, ML and AI agents on Azure Databricks. I design, deliver and run production systems: a durable agentic document-extraction platform built on Lakebase in partnership with Databricks and featured on its blog, the architecture behind an AI Gateway that gives teams secure, governed LLM access, and the CI/CD, infrastructure-as-code and governance patterns other teams build on. Three Databricks certifications. Guides stakeholders from problem to architecture, delivers reference implementations, proves out performance and scale, and mentors teams to carry the pattern forward, while staying hands-on where it matters.',
  experience: [
    {
      role: 'Staff Innovation Engineer',
      org: 'CLA',
      period: 'Sep 2026 – Present',
      points: [
        'Built an internal AI chat agent platform with durable agent orchestration in 12 working days, designed to extend to future use cases.',
        'Extended the orchestration pattern to more internal tools and cut end-to-end latency for seasonal peaks by raising concurrency on existing app and database compute, with no horizontal scaling (Nov–Dec 2026).',
        'Load-tested to bursts of 1,000+ submissions and up to 2,500 documents an hour ahead of an org-wide rollout to thousands of users, and trimmed per-run start-up and install time to lower cost per run.',
        'Secured account-level enablement of the Microsoft 365 Model Context Protocol (MCP) server, letting AI assistants work with the firm\'s everyday tools. Framed the problem to welcome a risk discussion; approved in one short meeting.',
        'Mentor and advise the machine learning team, providing technical oversight on its work.',
        'Drive architecture and decisions for the AI Gateway I built, steering how teams get secure, governed LLM access as it grows.',
        'Evaluated platforms and third-party tools, recommending where to streamline and where an extra tool adds complexity without enough return.',
        'Published reusable Python packages that teams adopt directly.',
        'Migrated the document extraction project onto the centralized v2 CI/CD patterns, moving it to shared, centrally maintained pipelines (Nov 2026).',
      ],
    },
    {
      role: 'Lead MLOps Engineer',
      org: 'CLA',
      period: 'Jul 2025 – Sep 2026',
      points: [
        "Led MLOps for the ML platform and mentored 5-6 engineers.",
        'Led the full-stack batch solution that accelerated extraction across 200,000+ documents (Jun 2026).',
        'Partnered with Databricks on a durable orchestration pattern for production document extraction, featured in a Databricks blog post.',
        'Extended the pattern to 20+ document types, winning the work by proving cost, durability and efficiency.',
        'Built an AI Gateway giving teams secure, role-based access to LLMs.',
        'Set CI, deployment and infrastructure standards across stacks, with playbooks the team still uses.',
        'Delivered the full-stack batch extractor (app and database) in weeks (Aug 2026), migrating it across workspaces and promoting it through every environment. It seeded the shared packages.',
        'Sped up data engineering with a new extraction pipeline, and unblocked data science and machine learning work with interim cross-metastore data sharing.',
      ],
    },
    {
      role: 'Senior MLOps Engineer',
      org: 'CLA',
      period: 'Dec 2024 – Jun 2025',
      points: [
        'Built a promotion tool for moving custom document models into higher environments, and an AI training opt-out app handed off to data engineering.',
        'Built up the MLOps team and practice: roles, playbooks and deployment patterns.',
        'Built deployment templates with CI/CD across 5 environments.',
        'Parallelized batch inference and training for 132 models, cutting ETL runtime 70% and training runtime 50%.',
      ],
    },
    {
      role: 'Senior Data Scientist',
      org: 'CLA',
      period: 'Sep 2024 – Dec 2024',
      points: [
        'Top contributor to the R-to-Python rewrite of a scheduling application, leading in pull request acceptance and test coverage.',
        'Improved the scheduling model\'s runtime 20%+.',
        'Built pipelines to test and deploy legacy data science solutions to Databricks.',
        'Set up workflows that let R developers onboard smoothly into Python.',
        'Helped define practices and roles for the new MLOps function.',
      ],
    },
    {
      role: 'Data Scientist & ML/AI Engineer',
      org: 'Wipfli LLP',
      period: 'Jan 2022 – Sep 2024',
      points: [
        'Built Wipfli\'s Azure Databricks lakehouse with governance and CI/CD, the foundation for the firm\'s data engineering and AI/ML work.',
        'Led a team that built an AI slide-deck app, saving $1.2M a year in staff time.',
        'Built an AI document review workflow for 800+ documents, saving $50K and contributing to a 15% profit increase.',
        'Delivered 15+ generative AI prototypes with executives.',
        'Mentored teams on DevOps, Git, and Databricks practices; represented the firm on a Generative AI industry panel.',
      ],
    },
    {
      role: 'Parking & Business Systems Professional',
      org: 'Minneapolis Park and Recreation Board',
      period: 'Oct 2020 – Jan 2022',
      points: [
        'Managed a pay parking program with about $2.6M in annual revenue: contracts, budget, infrastructure, payment card compliance and financial analysis.',
        'Built cross-departmental forecasting models, ETL pipelines and business intelligence solutions that generated $370k+ in annual savings.',
        'Digitized 40+ forms and workflows used by 4+ departments, saving an estimated 1,000+ staff hours a year and making every submission searchable with tracked status.',
        'Built mapping (GIS) web apps for sharing information with staff and the public.',
        "Launched and scaled the agency's Power BI platform, including developer and executive training.",
        "Led technology requests for proposals and vendor selection, leading to the creation of the agency's centralized Data Team.",
      ],
    },
    {
      role: 'Parking Systems Analyst',
      org: 'Minneapolis Park and Recreation Board',
      period: 'Feb 2015 – Oct 2020',
      points: [
        'Overhauled the parking payment system, including kiosks and mobile payment, improving operations and customer experience.',
        'Optimized parking rate structures through analysis and forecasting, averaging a $240k increase in recurring annual revenue year over year.',
        'Restructured the parking citation adjudication process, saving about 2,600 staff hours a year and raising net revenue $14 per citation.',
        'Led the analysis that justified a tax exemption worth about $160k a year.',
      ],
    },
    {
      role: 'Touring Golf Professional',
      org: 'Self-employed',
      period: '2013 – 2017',
      points: ['Competed in professional tournaments nationwide, including Korn Ferry Tour qualifiers.'],
    },
  ],
  education: [
    { degree: 'M.S. Data Science', school: 'University of Wisconsin–Eau Claire', period: '2022', note: '4.0 GPA' },
    { degree: 'B.A. Marketing Management', school: 'University of Northern Iowa', period: '2013', note: 'Honors, NCAA Division I athlete' },
  ],
  // Databricks certs are featured: shown first, as badge cards. Check each name matches its credential link.
  certifications: [
    { name: 'Machine Learning Engineer Professional', issuer: 'Databricks', year: '', href: 'https://credentials.databricks.com/9693cff9-51ea-4cb6-97eb-f4c82f8a9b1f', featured: true, image: '/certs/databricks-ml-engineer-professional.png' },
    { name: 'Generative AI Engineer Associate', issuer: 'Databricks', year: '', href: 'https://credentials.databricks.com/409842dd-ab7b-482e-b793-1032a15e5d44', featured: true, image: '/certs/databricks-genai-engineer-associate.png' },
    { name: 'Context Engineer Associate', issuer: 'Databricks', year: '', href: 'https://credentials.databricks.com/4cf00d9f-d2da-4a0f-98f4-6e5f71a52233', featured: true, image: '/certs/databricks-context-engineer-associate.png' },
    { name: 'Azure AI Engineer Associate', issuer: 'Microsoft', year: '', href: 'https://learn.microsoft.com/api/credentials/share/en-us/BrynYarri-8693/54606310F509A36D?sharingId=6CDD086067656BC' },
    { name: 'Azure Data Scientist Associate', issuer: 'Microsoft', year: '', href: 'https://learn.microsoft.com/api/credentials/share/en-us/BrynYarri-8693/49187A8A470CAD03?sharingId=6CDD086067656BC' },
    { name: 'Azure Database Administrator Associate', issuer: 'Microsoft', year: '', href: 'https://learn.microsoft.com/api/credentials/share/en-us/BrynYarri-8693/4B8ACDB7A4C2A156?sharingId=6CDD086067656BC' },
    { name: 'Machine Learning Engineering for Production (MLOps) Specialization', issuer: 'DeepLearning.AI · Coursera', year: '', href: 'https://www.coursera.org/account/accomplishments/specialization/certificate/T7QNCU7742V5' },
  ] as Cert[],
};
