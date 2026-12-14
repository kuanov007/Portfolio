export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  contextLabel: string;
  status: 'Enterprise Backend Contribution' | 'In Progress' | 'Completed';
  description: string;
  contribution: string;
  architectureNotes: string;
  technologies: string[];
  repoUrl: string | null;
  visualType: 'toir' | 'treasury' | 'ev' | 'lms' | 'crm';
}

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'toir',
    number: 'PROJECT 01',
    title: 'TOIR',
    category: 'Enterprise Management Backend',
    contextLabel: 'Production Backend System',
    status: 'Enterprise Backend Contribution',
    description:
      'Backend system focused on equipment management, failure requests, maintenance workflows, work orders, tasks, and operational processes.',
    contribution:
      'Built and maintained Spring Boot REST endpoints, relational entity workflows with Spring Data JPA, and operational task/work-order state handling backed by PostgreSQL.',
    architectureNotes:
      'Structured domain services connecting asset registry records, failure incident reports, scheduled maintenance plans, and work-order execution logs.',
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'Spring Data JPA', 'REST API'],
    repoUrl: null,
    visualType: 'toir',
  },
  {
    id: 'treasury-financial-systems',
    number: 'PROJECT 02',
    title: 'Treasury & Financial Systems',
    category: 'Enterprise Financial Software',
    contextLabel: 'Production Backend System',
    status: 'Enterprise Backend Contribution',
    description:
      'Backend functionality for treasury workflows, financial operations, and integrations with external government and regulatory platforms.',
    contribution:
      'Implemented treasury REST APIs, financial operation business logic, automated electronic invoicing sync, national product classification mapping, and Swagger/OpenAPI specifications.',
    architectureNotes:
      'Transactional financial service layer coordinating internal ledger validations with external regulatory gateways and standardized OpenAPI contracts.',
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'REST API', 'Swagger/OpenAPI'],
    repoUrl: null,
    visualType: 'treasury',
  },
  {
    id: 'mynrg-ev-charging',
    number: 'PROJECT 03',
    title: 'MyNRG EV Charging',
    category: 'IoT & Backend Engineering',
    contextLabel: 'Production Backend System',
    status: 'Enterprise Backend Contribution',
    description:
      'An EV charging ecosystem with backend services supporting multiple charging sessions and hardware-related workflows.',
    contribution:
      'Contributed to backend architecture handling concurrent charging sessions, station state synchronization, and API endpoints interacting with hardware-side workflows.',
    architectureNotes:
      'Concurrency-aware session coordination layer connecting Raspberry Pi charger controllers with PostgreSQL session tracking and REST control APIs.',
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'Raspberry Pi', 'REST API'],
    repoUrl: null,
    visualType: 'ev',
  },
  {
    id: 'lms-platform',
    number: 'PROJECT 04',
    title: 'LMS Platform',
    category: 'Education Technology',
    contextLabel: 'Production Backend System',
    status: 'Enterprise Backend Contribution',
    description:
      'Backend functionality for question management, image uploads, AWS S3 storage, categorization, and configurable retake workflows.',
    contribution:
      'Implemented media upload pipelines for test questions and answer options via AWS S3, topic categorization endpoints, and configurable exam retake logic.',
    architectureNotes:
      'Stateless media upload and assessment service pairing PostgreSQL relational metadata with Amazon S3 object storage.',
    technologies: ['Java', 'Spring Boot', 'AWS S3', 'PostgreSQL'],
    repoUrl: null,
    visualType: 'lms',
  },
  {
    id: 'crm-platform',
    number: 'PROJECT 05',
    title: 'CRM Platform',
    category: 'Personal Backend Project',
    contextLabel: 'Independent Personal Project',
    status: 'In Progress',
    description:
      'A CRM application concept focused on customer management, business workflows, and structured data management.',
    contribution:
      'Independently designing and building the backend architecture, role-based Spring Security rules, PostgreSQL schema, and React frontend integration.',
    architectureNotes:
      'Personal full-stack engineering initiative focused on clean domain separation, JWT/Spring Security access control, and extensible customer pipeline modeling.',
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'Spring Security', 'React'],
    repoUrl: null,
    visualType: 'crm',
  },
];
