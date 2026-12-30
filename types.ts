export interface Project {
  title: string;
  subtitle?: string;
  description: string;
  longDescription?: string[];
  technologies: string[];
  role: string;
  category: 'web' | 'fullstack' | 'mobile' | 'security' | 'habit' | 'hotel' | 'cli' | 'game';
  status?: string;
  featured?: boolean;
  tier?: 'core' | 'practice';
  githubUrl?: string;
  highlights?: string[];
  keyFeatures?: string[];
  engineeringHighlights?: string[];
}

export interface Experience {
  title: string;
  company: string;
  role: string;
  period: string;
  summary?: string;
  description: string[];
  technologies: string[];
  type: 'work' | 'security' | 'internship' | 'academic';
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  status: string;
  category: 'certification' | 'ctf';
  image: string;
  credentialId?: string;
  verifyUrl?: string;
  note?: string;
}

export interface Education {
  degree: string;
  stream: string;
  institution: string;
  location: string;
  period: string;
  status: string;
}
