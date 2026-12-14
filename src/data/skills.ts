export type SkillCategory =
  | 'Programming Languages'
  | 'Backend'
  | 'Database & Messaging'
  | 'Cloud & Infrastructure'
  | 'Development Tools'
  | 'Testing'
  | 'Engineering Principles';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  iconKey:
    | 'java'
    | 'kotlin'
    | 'sql'
    | 'spring-boot'
    | 'spring-mvc'
    | 'spring-data'
    | 'spring-security'
    | 'hibernate'
    | 'jdbc'
    | 'rest-api'
    | 'postgresql'
    | 'redis'
    | 'kafka'
    | 'rabbitmq'
    | 'docker'
    | 'aws-s3'
    | 'linux'
    | 'git'
    | 'github'
    | 'gitlab'
    | 'maven'
    | 'gradle'
    | 'swagger'
    | 'slf4j'
    | 'junit'
    | 'mockito'
    | 'oop'
    | 'solid';
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  'Programming Languages',
  'Backend',
  'Database & Messaging',
  'Cloud & Infrastructure',
  'Development Tools',
  'Testing',
  'Engineering Principles',
];

export const SKILLS_LIST: SkillItem[] = [
  // Programming Languages
  { id: 'java', name: 'Java', category: 'Programming Languages', iconKey: 'java' },
  { id: 'kotlin', name: 'Kotlin', category: 'Programming Languages', iconKey: 'kotlin' },
  { id: 'sql', name: 'SQL', category: 'Programming Languages', iconKey: 'sql' },

  // Backend
  { id: 'spring-boot', name: 'Spring Boot', category: 'Backend', iconKey: 'spring-boot' },
  { id: 'spring-mvc', name: 'Spring MVC', category: 'Backend', iconKey: 'spring-mvc' },
  { id: 'spring-data', name: 'Spring Data', category: 'Backend', iconKey: 'spring-data' },
  { id: 'spring-security', name: 'Spring Security', category: 'Backend', iconKey: 'spring-security' },
  { id: 'hibernate', name: 'Hibernate', category: 'Backend', iconKey: 'hibernate' },
  { id: 'jdbc', name: 'JDBC', category: 'Backend', iconKey: 'jdbc' },
  { id: 'rest-api', name: 'REST API', category: 'Backend', iconKey: 'rest-api' },

  // Database & Messaging
  { id: 'postgresql', name: 'PostgreSQL', category: 'Database & Messaging', iconKey: 'postgresql' },
  { id: 'redis', name: 'Redis', category: 'Database & Messaging', iconKey: 'redis' },
  { id: 'kafka', name: 'Apache Kafka', category: 'Database & Messaging', iconKey: 'kafka' },
  { id: 'rabbitmq', name: 'RabbitMQ', category: 'Database & Messaging', iconKey: 'rabbitmq' },

  // Cloud & Infrastructure
  { id: 'docker', name: 'Docker', category: 'Cloud & Infrastructure', iconKey: 'docker' },
  { id: 'aws-s3', name: 'AWS S3', category: 'Cloud & Infrastructure', iconKey: 'aws-s3' },
  { id: 'linux', name: 'Linux', category: 'Cloud & Infrastructure', iconKey: 'linux' },

  // Development Tools
  { id: 'git', name: 'Git', category: 'Development Tools', iconKey: 'git' },
  { id: 'github', name: 'GitHub', category: 'Development Tools', iconKey: 'github' },
  { id: 'gitlab', name: 'GitLab', category: 'Development Tools', iconKey: 'gitlab' },
  { id: 'maven', name: 'Maven', category: 'Development Tools', iconKey: 'maven' },
  { id: 'gradle', name: 'Gradle', category: 'Development Tools', iconKey: 'gradle' },
  { id: 'swagger', name: 'Swagger/OpenAPI', category: 'Development Tools', iconKey: 'swagger' },
  { id: 'slf4j', name: 'SLF4J', category: 'Development Tools', iconKey: 'slf4j' },

  // Testing
  { id: 'junit', name: 'JUnit', category: 'Testing', iconKey: 'junit' },
  { id: 'mockito', name: 'Mockito', category: 'Testing', iconKey: 'mockito' },

  // Engineering Principles
  { id: 'oop', name: 'OOP', category: 'Engineering Principles', iconKey: 'oop' },
  { id: 'solid', name: 'SOLID', category: 'Engineering Principles', iconKey: 'solid' },
];
