export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  achievements: string[];
  role: string;
  metrics: string;
  image: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  years: string;
  impact: string[];
  achievements: string;
}

export interface Education {
  school: string;
  degree: string;
  years: string;
}

export interface Certification {
  name: string;
  year: string;
}

export interface TechItem {
  name: string;
  icon?: string;
  category: 'tool' | 'language' | 'framework';
}
