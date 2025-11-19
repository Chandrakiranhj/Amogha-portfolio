export enum SectionId {
  DASHBOARD = 'DASHBOARD',
  EXPERIENCE = 'EXPERIENCE',
  EDUCATION = 'EDUCATION',
  SKILLS = 'SKILLS',
  CONTACT = 'CONTACT'
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  location: string;
  description: string;
  skills: string[];
  type: 'Full-time' | 'Internship';
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  year: string;
  logoPlaceholder: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'Technical' | 'Domain' | 'Tools';
}

export interface ProfileData {
  name: string;
  headline: string;
  location: string;
  connections: number;
  about: string[];
  experiences: Experience[];
  education: Education[];
  skills: Skill[];
}