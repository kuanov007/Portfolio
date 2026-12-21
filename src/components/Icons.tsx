import {
  Activity,
  Blocks,
  Box,
  Boxes,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  FlaskConical,
  GitBranch,
  Globe,
  HardDrive,
  Layers,
  Mail,
  Network,
  Package,
  Phone,
  Send,
  Server,
  ShieldCheck,
  Terminal,
  Wrench,
  Zap,
} from 'lucide-react';
import type { SkillItem } from '../data/skills';

export function SocialBrandIcon({
  id,
  className = 'w-4 h-4',
}: {
  id: 'github' | 'linkedin' | 'telegram' | 'email' | 'phone';
  className?: string;
}) {
  switch (id) {
    case 'github':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case 'telegram':
      return <Send className={className} aria-hidden="true" />;
    case 'email':
      return <Mail className={className} aria-hidden="true" />;
    case 'phone':
      return <Phone className={className} aria-hidden="true" />;
  }
}

export function SkillIcon({
  iconKey,
  className = 'w-4 h-4',
}: {
  iconKey: SkillItem['iconKey'];
  className?: string;
}) {
  switch (iconKey) {
    case 'java':
      return <Code2 className={className} aria-hidden="true" />;
    case 'kotlin':
      return <Cpu className={className} aria-hidden="true" />;
    case 'sql':
      return <FileCode2 className={className} aria-hidden="true" />;
    case 'spring-boot':
      return <Server className={className} aria-hidden="true" />;
    case 'spring-mvc':
      return <Blocks className={className} aria-hidden="true" />;
    case 'spring-data':
      return <Layers className={className} aria-hidden="true" />;
    case 'spring-security':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'hibernate':
      return <HardDrive className={className} aria-hidden="true" />;
    case 'jdbc':
      return <Database className={className} aria-hidden="true" />;
    case 'rest-api':
      return <Globe className={className} aria-hidden="true" />;
    case 'postgresql':
      return <Database className={className} aria-hidden="true" />;
    case 'redis':
      return <Zap className={className} aria-hidden="true" />;
    case 'kafka':
      return <Network className={className} aria-hidden="true" />;
    case 'rabbitmq':
      return <Activity className={className} aria-hidden="true" />;
    case 'docker':
      return <Box className={className} aria-hidden="true" />;
    case 'aws-s3':
      return <Cloud className={className} aria-hidden="true" />;
    case 'linux':
      return <Terminal className={className} aria-hidden="true" />;
    case 'git':
      return <GitBranch className={className} aria-hidden="true" />;
    case 'github':
      return <SocialBrandIcon id="github" className={className} />;
    case 'gitlab':
      return <GitBranch className={className} aria-hidden="true" />;
    case 'maven':
      return <Package className={className} aria-hidden="true" />;
    case 'gradle':
      return <Wrench className={className} aria-hidden="true" />;
    case 'swagger':
      return <FileCode2 className={className} aria-hidden="true" />;
    case 'slf4j':
      return <Terminal className={className} aria-hidden="true" />;
    case 'junit':
      return <CheckCircle2 className={className} aria-hidden="true" />;
    case 'mockito':
      return <FlaskConical className={className} aria-hidden="true" />;
    case 'oop':
      return <Boxes className={className} aria-hidden="true" />;
    case 'solid':
      return <Layers className={className} aria-hidden="true" />;
  }
}
