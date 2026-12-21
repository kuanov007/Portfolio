export type CertificationIssuer = 'HackerRank' | 'TestDome' | 'Google';

export type CertificationId =
  | 'java-basic'
  | 'oop-patterns'
  | 'rest-api'
  | 'sql-intermediate'
  | 'google-linux-sql';

export interface CertificationItem {
  id: CertificationId;
  title: string;
  issuer: CertificationIssuer;
  issueDate: string;
  credentialId: string;
  credentialUrl: string;
  skills: string[];
}

export const CERTIFICATIONS_LIST: CertificationItem[] = [
  {
    id: 'java-basic',
    title: 'Java (Basic)',
    issuer: 'HackerRank',
    issueDate: 'Dec 2026',
    credentialId: 'bb98616d7070',
    credentialUrl: 'https://www.hackerrank.com/certificates/iframe/bb98616d7070',
    skills: ['Java', 'OOP'],
  },
  {
    id: 'oop-patterns',
    title: 'OOP and Design Patterns',
    issuer: 'TestDome',
    issueDate: 'Dec 2026',
    credentialId: '03dec18cd0474896878f24fdbbec350a',
    credentialUrl: 'https://www.testdome.com/certificates/03dec18cd0474896878f24fdbbec350a',
    skills: ['OOP', 'Design Patterns'],
  },
  {
    id: 'rest-api',
    title: 'REST API (Intermediate)',
    issuer: 'HackerRank',
    issueDate: 'Dec 2026',
    credentialId: '5a8ddd32b202',
    credentialUrl: 'https://www.hackerrank.com/certificates/iframe/5a8ddd32b202',
    skills: ['Java', 'REST APIs'],
  },
  {
    id: 'sql-intermediate',
    title: 'SQL (Intermediate)',
    issuer: 'HackerRank',
    issueDate: 'Dec 2026',
    credentialId: 'b0330f73cbd1',
    credentialUrl: 'https://www.hackerrank.com/certificates/iframe/b0330f73cbd1',
    skills: ['SQL', 'Databases', 'Data Analysis'],
  },
  {
    id: 'google-linux-sql',
    title: 'Tools of the Trade: Linux and SQL',
    issuer: 'Google',
    issueDate: 'Mar 2026',
    credentialId: 'UGVX6UH23EXU',
    credentialUrl: 'https://coursera.org/share/634371e3be3cb522071494d9628ec74f',
    skills: ['Linux', 'SQL', 'Databases', 'CLI'],
  },
];
