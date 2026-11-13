export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: 'AI/ML' | 'Full-Stack' | 'Systems & IoT' | 'Hackathon';
  featured: boolean;
  status: 'Production' | 'Prototype' | 'Active Development' | 'Completed';
  summary: string;
  problem: string;
  solution: string;
  architectureDetails: string[];
  techStack: string[];
  keyHighlights: string[];
  metrics?: { label: string; value: string }[];
  githubUrl: string;
  liveUrl?: string;
  caseStudyAvailable: boolean;
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'programming' | 'frontend' | 'database' | 'tools';
  categoryLabel: string;
  iconName: 'Python' | 'HTML' | 'CSS' | 'MySQL' | 'Git' | 'GitHub' | 'VSCode' | 'Antigravity';
  description: string;
  tag: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  count: number;
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  duration: string;
  location: string;
  status: string;
  focusAreas: string[];
  coursework: string[];
  highlights: string[];
}

export interface HackathonItem {
  id: string;
  name: string;
  organizer: string;
  date: string;
  role: string;
  achievement: string;
  projectBuilt: string;
  summary: string;
  techStack: string[];
  learnings: string[];
  badgeColor?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  duration: string;
  type: 'Leadership' | 'Technical Community' | 'Academic' | 'Open Source';
  location: string;
  description: string[];
  technologies?: string[];
}

export interface InterestItem {
  title: string;
  description: string;
  iconName: string;
  tag: string;
}
