export interface ProjectContribution {
  code: string;
  title: string;
  bullets: string[];
}

export interface EngineeringExperience {
  id: string;
  company: string;
  position: string;
  period: string;
  description: string;
  contributions: ProjectContribution[];
  technologies: string[];
}

export interface AdditionalExperience {
  id: string;
  company: string;
  position: string;
  period: string;
  categoryLabel: string;
  description: string;
  responsibilities: string[];
}

export const PRIMARY_EXPERIENCE: EngineeringExperience = {
  id: 'tenzorsoft',
  company: 'TENZORSOFT',
  position: 'Java Backend Developer',
  period: 'October 2025 – May 2026',
  description:
    'Worked on enterprise backend applications, financial workflows, external platform integrations, and database-driven systems.',
  contributions: [
    {
      code: 'A',
      title: 'Treasury & Financial Systems',
      bullets: [
        'Developed RESTful APIs using Spring Boot.',
        'Worked on financial transaction processing and treasury workflows.',
        'Implemented business logic for financial operations.',
      ],
    },
    {
      code: 'B',
      title: 'Government Platform Integrations',
      bullets: [
        'Integrated applications with government and regulatory platforms.',
        'Automated electronic invoicing and data synchronization.',
        'Implemented dynamic mapping of national product classification codes.',
      ],
    },
    {
      code: 'C',
      title: 'MyNRG EV Charging Platform',
      bullets: [
        'Contributed to backend architecture supporting multiple concurrent charging sessions.',
        'Worked on backend services for an electric vehicle charging ecosystem.',
      ],
    },
    {
      code: 'D',
      title: 'Database Engineering',
      bullets: [
        'Designed and optimized PostgreSQL relational schemas.',
        'Implemented database migrations using Flyway.',
        'Worked on data consistency and database structure.',
      ],
    },
    {
      code: 'E',
      title: 'API Documentation',
      bullets: [
        'Standardized REST API documentation using Swagger/OpenAPI.',
        'Supported frontend integration and developer onboarding.',
      ],
    },
    {
      code: 'F',
      title: 'LMS Platform',
      bullets: [
        'Implemented image uploads for test questions and answer options.',
        'Integrated AWS S3 for image storage.',
        'Implemented question categorization.',
        'Developed configurable retake functionality.',
      ],
    },
  ],
  technologies: [
    'Java',
    'Spring Boot',
    'PostgreSQL',
    'Flyway',
    'AWS S3',
    'Swagger/OpenAPI',
    'REST API',
  ],
};

export const ADDITIONAL_EXPERIENCE: AdditionalExperience[] = [
  {
    id: 'robotis',
    company: 'ROBOTIS',
    position: 'Robot Pilot',
    period: 'May 2026 – Present',
    categoryLabel: 'Additional Professional Experience · Non-Software Engineering',
    description: 'Working with autonomous robotic systems in operational environments.',
    responsibilities: [
      'Remote operation of autonomous robots across multiple locations.',
      'Monitoring live camera feeds and sensor data.',
      'Troubleshooting communication interruptions and technical issues.',
      'Coordinating operational workflows with team members.',
    ],
  },
];
