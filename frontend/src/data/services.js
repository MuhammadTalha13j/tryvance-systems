export const services = [
  {
    id: 'srv-01',
    categoryId: 'ai-and-data',
    slug: 'artificial-intelligence-and-machine-learning',
    title: 'Artificial Intelligence & Machine Learning',
    shortDescription:
      'Applied intelligence that turns data, models and workflows into useful business systems.',
    detailedDescription:
      'We design and integrate machine learning models and applied AI workflows into practical business applications with clear human oversight and measurable operational value.',
    businessChallenges: [
      'Manual analysis slowing down high-volume operational decisions.',
      'Unstructured data that is difficult to search, classify, or act on.',
      'AI prototypes that struggle to integrate into production software.',
    ],
    capabilities: [
      'Predictive modeling and classification workflows',
      'Natural language processing and document intelligence',
      'Model evaluation and production API integration',
      'Human-in-the-loop review interfaces',
    ],
    deliveryApproach:
      'We start with a focused business problem, validate data readiness, build an integrated model pipeline, and deploy with monitoring.',
    relatedServiceIds: ['srv-04', 'srv-06', 'srv-02'],
    icon: 'Brain',
    image: null,
    features: [],
    relatedTechnologies: [],
    relatedProjects: [],
    seo: {
      title: 'Artificial Intelligence & Machine Learning | TryVance Systems',
      description:
        'Applied intelligence that turns data, models and workflows into useful business systems.',
    },
  },
  {
    id: 'srv-02',
    categoryId: 'software-engineering',
    slug: 'custom-software-development',
    title: 'Custom Software Development',
    shortDescription:
      'Thoughtful product engineering for platforms that need to be durable, clear and maintainable.',
    detailedDescription:
      'We engineer custom software tailored to your operational workflows, combining clean domain modeling, modular architecture, and long-term maintainability.',
    businessChallenges: [
      'Off-the-shelf tools that force teams into awkward workarounds.',
      'Disconnected spreadsheets and manual handoffs across departments.',
      'Software systems that become difficult to extend as requirements evolve.',
    ],
    capabilities: [
      'Domain-driven backend and API engineering',
      'Modular full-stack application architecture',
      'Third-party system and payment integrations',
      'Maintainable codebases with clear documentation',
    ],
    deliveryApproach:
      'We align on core workflows first, deliver incremental working milestones, and structure codebases for future internal or partner teams.',
    relatedServiceIds: ['srv-03', 'srv-09', 'srv-08'],
    icon: 'Code2',
    image: null,
    features: [],
    relatedTechnologies: [],
    relatedProjects: [],
    seo: {
      title: 'Custom Software Development | TryVance Systems',
      description:
        'Thoughtful product engineering for platforms that need to be durable, clear and maintainable.',
    },
  },
  {
    id: 'srv-03',
    categoryId: 'software-engineering',
    slug: 'web-and-mobile-application-development',
    title: 'Web & Mobile Application Development',
    shortDescription:
      'Digital experiences designed around real users, real operations and measurable outcomes.',
    detailedDescription:
      'We build responsive web applications and mobile experiences focused on clarity, accessibility, and dependable performance across devices.',
    businessChallenges: [
      'Slow or fragmented user experiences across desktop and mobile.',
      'Customer portals that lack clarity or accessibility.',
      'High bounce rates caused by complex multi-step workflows.',
    ],
    capabilities: [
      'Responsive modern web applications',
      'Cross-platform and mobile-first user interfaces',
      'Accessible component systems and form workflows',
      'Performance optimization and API integration',
    ],
    deliveryApproach:
      'We design around real user journeys, validate responsiveness across viewports, and ship clean frontend-backend integrations.',
    relatedServiceIds: ['srv-08', 'srv-02', 'srv-10'],
    icon: 'Smartphone',
    image: null,
    features: [],
    relatedTechnologies: [],
    relatedProjects: [],
    seo: {
      title: 'Web & Mobile Application Development | TryVance Systems',
      description:
        'Digital experiences designed around real users, real operations and measurable outcomes.',
    },
  },
  {
    id: 'srv-04',
    categoryId: 'ai-and-data',
    slug: 'ai-agents-and-business-automation',
    title: 'AI Agents & Business Automation',
    shortDescription:
      'Practical agents and automations that reduce repetitive work without losing human oversight.',
    detailedDescription:
      'We build controlled AI agents and workflow automations that handle repetitive tasks, route requests, and summarize information while keeping teams in control.',
    businessChallenges: [
      'Repetitive triage, data entry, and internal support requests.',
      'Delayed response times across customer and operations teams.',
      'Automation tools that lack auditability or fallback controls.',
    ],
    capabilities: [
      'Task-focused AI assistants and workflow agents',
      'Automated document routing and summarization',
      'Guardrails, approval steps, and audit logging',
      'Integration with existing business APIs',
    ],
    deliveryApproach:
      'We map repetitive bottlenecks, define strict guardrails and human checkpoints, and integrate automations into existing tools.',
    relatedServiceIds: ['srv-01', 'srv-06', 'srv-02'],
    icon: 'Bot',
    image: null,
    features: [],
    relatedTechnologies: [],
    relatedProjects: [],
    seo: {
      title: 'AI Agents & Business Automation | TryVance Systems',
      description:
        'Practical agents and automations that reduce repetitive work without losing human oversight.',
    },
  },
  {
    id: 'srv-05',
    categoryId: 'cloud-and-quality',
    slug: 'cloud-engineering-and-devops',
    title: 'Cloud Engineering & DevOps',
    shortDescription:
      'Secure, observable infrastructure with disciplined delivery and an operational path to scale.',
    detailedDescription:
      'We design cloud infrastructure, automated deployment pipelines, and observability setups so engineering teams can release reliably.',
    businessChallenges: [
      'Manual, error-prone deployments that slow down releases.',
      'Limited visibility into application health and performance.',
      'Infrastructure configurations that are hard to reproduce.',
    ],
    capabilities: [
      'Automated CI/CD build and deployment pipelines',
      'Containerized workloads and environment management',
      'Application logging, monitoring, and alerting',
      'Scalable cloud architecture and cost awareness',
    ],
    deliveryApproach:
      'We standardize environments, automate testing and deployment gates, and establish clear operational monitoring.',
    relatedServiceIds: ['srv-07', 'srv-10', 'srv-02'],
    icon: 'Cloud',
    image: null,
    features: [],
    relatedTechnologies: [],
    relatedProjects: [],
    seo: {
      title: 'Cloud Engineering & DevOps | TryVance Systems',
      description:
        'Secure, observable infrastructure with disciplined delivery and an operational path to scale.',
    },
  },
  {
    id: 'srv-06',
    categoryId: 'ai-and-data',
    slug: 'data-engineering-and-analytics',
    title: 'Data Engineering & Analytics',
    shortDescription:
      'Reliable pipelines and decision-ready data foundations for complex organizations.',
    detailedDescription:
      'We build structured data pipelines, clean schemas, and reporting foundations that give teams trustworthy visibility into operations.',
    businessChallenges: [
      'Data scattered across siloed databases and third-party tools.',
      'Inconsistent reporting definitions across business units.',
      'Slow queries and fragile manual data exports.',
    ],
    capabilities: [
      'Automated ETL/ELT data ingestion pipelines',
      'Relational data modeling and warehouse design',
      'Data quality validation and schema governance',
      'Operational dashboards and analytics APIs',
    ],
    deliveryApproach:
      'We audit source systems, establish clean data models, automate ingestion with validation, and expose reliable reporting.',
    relatedServiceIds: ['srv-01', 'srv-04', 'srv-05'],
    icon: 'Database',
    image: null,
    features: [],
    relatedTechnologies: [],
    relatedProjects: [],
    seo: {
      title: 'Data Engineering & Analytics | TryVance Systems',
      description:
        'Reliable pipelines and decision-ready data foundations for complex organizations.',
    },
  },
  {
    id: 'srv-07',
    categoryId: 'cloud-and-quality',
    slug: 'cybersecurity-and-secure-architecture',
    title: 'Cybersecurity & Secure Architecture',
    shortDescription:
      'Security-aware systems designed with privacy, access control and resilience in mind.',
    detailedDescription:
      'We embed security-by-design practices into application architecture, focusing on access control, data protection, and resilient system boundaries.',
    businessChallenges: [
      'Overly broad permissions and inconsistent access controls.',
      'Sensitive user or business data exposed through misconfiguration.',
      'Security reviews treated as an afterthought late in delivery.',
    ],
    capabilities: [
      'Role-based access control and authentication design',
      'Secure API boundaries and input validation',
      'Data privacy and secret management practices',
      'Architecture-level threat and risk reviews',
    ],
    deliveryApproach:
      'We review trust boundaries early, enforce least-privilege access, and validate security controls before release.',
    relatedServiceIds: ['srv-05', 'srv-10', 'srv-02'],
    icon: 'ShieldCheck',
    image: null,
    features: [],
    relatedTechnologies: [],
    relatedProjects: [],
    seo: {
      title: 'Cybersecurity & Secure Architecture | TryVance Systems',
      description:
        'Security-aware systems designed with privacy, access control and resilience in mind.',
    },
  },
  {
    id: 'srv-08',
    categoryId: 'software-engineering',
    slug: 'ui-ux-and-product-design',
    title: 'UI/UX & Product Design',
    shortDescription:
      'Clear interfaces and product thinking that make complex technology feel intuitive.',
    detailedDescription:
      'We design structured user interfaces, design systems, and clear workflows that help users accomplish complex tasks without friction.',
    businessChallenges: [
      'Dense enterprise interfaces that overwhelm new users.',
      'Inconsistent UI patterns across different product modules.',
      'Accessibility gaps that exclude keyboard or mobile users.',
    ],
    capabilities: [
      'Information architecture and user flow mapping',
      'Accessible, responsive design systems',
      'Interactive prototypes and component specifications',
      'Usability and visual hierarchy refinement',
    ],
    deliveryApproach:
      'We clarify user goals first, establish a reusable token and component system, and validate layouts across devices.',
    relatedServiceIds: ['srv-03', 'srv-02', 'srv-09'],
    icon: 'Palette',
    image: null,
    features: [],
    relatedTechnologies: [],
    relatedProjects: [],
    seo: {
      title: 'UI/UX & Product Design | TryVance Systems',
      description:
        'Clear interfaces and product thinking that make complex technology feel intuitive.',
    },
  },
  {
    id: 'srv-09',
    categoryId: 'software-engineering',
    slug: 'enterprise-software-modernization',
    title: 'Enterprise Software Modernization',
    shortDescription:
      'Incremental modernization that respects existing systems while opening new possibilities.',
    detailedDescription:
      'We help organizations modernize legacy applications incrementally, reducing technical debt without disrupting active business operations.',
    businessChallenges: [
      'Aging monoliths that are risky and slow to update.',
      'Legacy interfaces that lack mobile or modern browser support.',
      'High maintenance costs tied to outdated dependencies.',
    ],
    capabilities: [
      'Incremental architecture and API refactoring',
      'Frontend modernization with accessible UI systems',
      'Database cleanup and safe migration planning',
      'Zero-disruption phased rollout strategies',
    ],
    deliveryApproach:
      'We assess existing constraints, prioritize high-impact modules, and modernize step by step while keeping operations running.',
    relatedServiceIds: ['srv-02', 'srv-05', 'srv-10'],
    icon: 'RefreshCw',
    image: null,
    features: [],
    relatedTechnologies: [],
    relatedProjects: [],
    seo: {
      title: 'Enterprise Software Modernization | TryVance Systems',
      description:
        'Incremental modernization that respects existing systems while opening new possibilities.',
    },
  },
  {
    id: 'srv-10',
    categoryId: 'cloud-and-quality',
    slug: 'quality-assurance-and-testing',
    title: 'Quality Assurance & Testing',
    shortDescription:
      'Risk-based quality engineering across functionality, performance and release readiness.',
    detailedDescription:
      'We apply structured functional, responsive, and regression testing to catch defects early and support confident software releases.',
    businessChallenges: [
      'Regressions appearing in production after routine updates.',
      'Inconsistent behavior across browsers and mobile viewports.',
      'Lack of repeatable verification before major releases.',
    ],
    capabilities: [
      'End-to-end functional and regression testing',
      'Cross-viewport responsive and accessibility checks',
      'API contract and edge-case validation',
      'Release readiness verification checklists',
    ],
    deliveryApproach:
      'We focus testing on critical user journeys and edge cases, verifying each release across desktop and mobile.',
    relatedServiceIds: ['srv-05', 'srv-07', 'srv-02'],
    icon: 'CheckCircle2',
    image: null,
    features: [],
    relatedTechnologies: [],
    relatedProjects: [],
    seo: {
      title: 'Quality Assurance & Testing | TryVance Systems',
      description:
        'Risk-based quality engineering across functionality, performance and release readiness.',
    },
  },
]
