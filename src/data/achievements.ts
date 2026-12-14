export interface AchievementItem {
  id: string;
  award: string;
  event: string;
  date: string;
  context: string;
}

export interface EngineeringHighlightItem {
  id: string;
  code: string;
  title: string;
  summary: string;
  diagramLabel: string;
}

export const ACHIEVEMENTS_LIST: AchievementItem[] = [
  {
    id: 'pdp-olympiad',
    award: '3rd Place',
    event: 'PDP Java Algorithms Olympiad',
    date: 'February 2025',
    context: 'Competitive algorithmic problem solving and data structures in Java.',
  },
  {
    id: 'pdp-best-student',
    award: 'Best Student Award',
    event: 'PDP Academy',
    date: 'October 2025',
    context: 'Recognized for consistency, technical rigor, and engineering progress in Java Backend Development.',
  },
];

export const ENGINEERING_HIGHLIGHTS: EngineeringHighlightItem[] = [
  {
    id: 'rest-api',
    code: '01',
    title: 'Enterprise REST API Development',
    summary:
      'Designing structured controllers, validation layers, DTO contracts, and predictable error responses with Spring Boot.',
    diagramLabel: 'HTTP -> Controller -> Service -> DTO',
  },
  {
    id: 'financial-logic',
    code: '02',
    title: 'Financial Business Logic',
    summary:
      'Implementing transactional treasury operations, ledger state transitions, and consistent validation rules.',
    diagramLabel: '@Transactional -> Ledger -> Audit',
  },
  {
    id: 'external-integrations',
    code: '03',
    title: 'External System Integrations',
    summary:
      'Connecting backend applications with government and regulatory platforms, e-invoicing, and dynamic code mapping.',
    diagramLabel: 'Sync Worker <-> Regulatory Gateway',
  },
  {
    id: 'postgres-schema',
    code: '04',
    title: 'PostgreSQL Schema Design',
    summary:
      'Modeling normalized relational schemas, foreign-key constraints, indexes, and query-efficient access paths.',
    diagramLabel: '1:N / M:N -> Constraints -> Index',
  },
  {
    id: 'flyway-migrations',
    code: '05',
    title: 'Database Migrations with Flyway',
    summary:
      'Managing deterministic, versioned schema evolution across environments with repeatable SQL migration history.',
    diagramLabel: 'V1__init.sql -> V2__alter.sql',
  },
  {
    id: 's3-storage',
    code: '06',
    title: 'AWS S3 File Storage',
    summary:
      'Handling multipart uploads, object key organization, and persistent asset references for question media.',
    diagramLabel: 'Multipart -> S3 Bucket -> URI Ref',
  },
  {
    id: 'concurrent-sessions',
    code: '07',
    title: 'Concurrent Session Processing',
    summary:
      'Supporting multiple active EV charging sessions simultaneously with clean state isolation and reliability.',
    diagramLabel: 'Session A | Session B | Session N',
  },
  {
    id: 'api-docs',
    code: '08',
    title: 'API Documentation',
    summary:
      'Maintaining clear Swagger/OpenAPI specifications to accelerate frontend collaboration and developer onboarding.',
    diagramLabel: 'OpenAPI 3.0 -> Interactive Spec',
  },
];
