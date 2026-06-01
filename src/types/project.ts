export interface Project {
  id: string;
  title: string;
  description: string;
  role: string;
  stack: string[];
  features: string[];
  demoUrl?: string;
  githubUrl?: string;
    skills: string[];
}
