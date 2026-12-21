export interface SocialLink {
  id: 'github' | 'linkedin' | 'email' | 'phone' | 'telegram';
  label: string;
  handle: string;
  href: string;
  external: boolean;
}

export interface FeaturePillar {
  number: string;
  title: string;
  description: string;
}

export interface LanguageItem {
  language: string;
  level: string;
  note: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
}

export const DEVELOPER_PROFILE = {
  brandMark: 'AZAMAT.',
  name: 'Azamat Kuanov',
  role: 'Java Backend Developer',
  location: 'Tashkent, Uzbekistan',
  heroKicker: 'JAVA BACKEND DEVELOPER · TASHKENT',
  heroHeadlinePrefix: 'Engineering',
  heroHeadlineHighlight: 'reliable backends.',
  heroHeadlineSuffix: 'Building software that matters.',
  heroSubtitle:
    "I'm Azamat, a Java Backend Developer experienced in building enterprise applications, financial systems, REST APIs, and database-driven solutions.",
  summary:
    'Java Backend Developer with practical experience building enterprise backend systems, financial workflows, REST APIs, database-driven applications, and integrations with external platforms. Focused on clean architecture, reliable systems, and maintainable software.',
  aboutHeading: 'Engineering beyond the code.',
  aboutDescription:
    'My journey in software development has been driven by curiosity about how systems work behind the scenes. I enjoy designing backend architectures, solving complex business problems, optimizing databases, and building reliable integrations.',
  cvAssetPath: '/assets/Azamat_Kuanov_CV.pdf',
  cvFileName: 'Azamat_Kuanov_CV.pdf',
  education: {
    university: 'Tashkent University of Information Technologies',
    shortUniversity: 'Tashkent University of Information Technologies (TUIT)',
    degree: "Bachelor's Degree — Computer Engineering",
    period: '2020–2024',
    graduated: 'Graduated 2024',
    location: 'Tashkent, Uzbekistan',
  },
  contact: {
    heading: "Let's build something meaningful.",
    subheading:
      'Have an interesting backend project, engineering opportunity, or technical discussion in mind? Feel free to reach out.',
    email: 'kuanovt1@gmail.com',
    phone: '+998 93 777 68 12',
    phoneHref: 'tel:+998937776812',
  },
  footer: {
    tagline: 'Building reliable systems, one solution at a time.',
  },
};

export const ABOUT_PILLARS: FeaturePillar[] = [
  {
    number: '01',
    title: 'Backend Engineering',
    description: 'Designing maintainable APIs and enterprise backend applications.',
  },
  {
    number: '02',
    title: 'Database Engineering',
    description:
      'Working with relational data models, SQL optimization, transactions, and migrations.',
  },
  {
    number: '03',
    title: 'System Integration',
    description:
      'Connecting applications with external platforms and automating business processes.',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/kuanov007',
    href: 'https://github.com/kuanov007',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'linkedin.com/in/azamat-kuanov',
    href: 'https://linkedin.com/in/azamat-kuanov',
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'kuanovt1@gmail.com',
    href: 'mailto:kuanovt1@gmail.com',
    external: false,
  },
  {
    id: 'phone',
    label: 'Phone',
    handle: '+998 93 777 68 12',
    href: 'tel:+998937776812',
    external: false,
  },
  {
    id: 'telegram',
    label: 'Telegram',
    handle: 't.me/azamat_kuanov',
    href: 'https://t.me/azamat_kuanov',
    external: true,
  },
];

export const CERTIFICATIONS_LIST: CertificationItem[] = [
  {
    id: 'pdp-java-backend',
    title: 'Java Backend Development',
    issuer: 'PDP Academy',
    year: '2025',
  },
  {
    id: 'data-life-android',
    title: 'Android Development Foundation',
    issuer: 'Data Life Center',
    year: '2023',
  },
];

export const LANGUAGES_LIST: LanguageItem[] = [
  { language: 'Uzbek', level: 'Native', note: 'Primary language' },
  { language: 'Kazakh', level: 'C2', note: 'Proficient' },
  { language: 'English', level: 'B2', note: 'Upper-Intermediate' },
  { language: 'Russian', level: 'A2', note: 'Elementary' },
];
