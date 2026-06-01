import type { Skill } from "@/types/skill";

export const SKILLS: Skill[] = [

  { id: "html", name: "HTML5", category: "frontend", level: "advanced" },
  { id: "css", name: "CSS3", category: "frontend", level: "advanced" },
  { id: "javascript", name: "JavaScript", category: "frontend", level: "advanced" },
  { id: "typescript", name: "TypeScript", category: "frontend", level: "intermediate" },
  { id: "react", name: "React", category: "frontend", level: "advanced" },
  { id: "redux", name: "Redux Toolkit", category: "frontend", level: "intermediate" },
  { id: "nextjs", name: "Next.js", category: "frontend", level: "intermediate" },
  { id: "oop", name: "ООП в JavaScript", category: "frontend", level: "intermediate" },


  { id: "nodejs", name: "Node.js", category: "backend", level: "intermediate" },
  { id: "express", name: "Express.js", category: "backend", level: "intermediate" },
  { id: "nestjs", name: "NestJS", category: "backend", level: "intermediate" },
  { id: "rest", name: "REST API", category: "backend", level: "intermediate" },
  { id: "jwt", name: "JWT-аутентификация", category: "backend", level: "intermediate" },
  { id: "mongodb", name: "MongoDB + Mongoose", category: "backend", level: "intermediate" },
  { id: "postgres", name: "PostgreSQL + TypeORM", category: "backend", level: "basic" },
  { id: "validation", name: "Celebrate / class-validator", category: "backend", level: "intermediate" },


  { id: "tailwind", name: "Tailwind CSS", category: "styling", level: "advanced" },
  { id: "responsive", name: "Mobile-first вёрстка", category: "styling", level: "advanced" },
  { id: "bem", name: "BEM-методология", category: "styling", level: "intermediate" },


  { id: "git", name: "Git и GitHub", category: "tools", level: "advanced" },
  { id: "docker", name: "Docker + Docker Compose", category: "tools", level: "intermediate" },
  { id: "eslint", name: "ESLint + Prettier", category: "tools", level: "intermediate" },
  { id: "figma", name: "Figma", category: "tools", level: "intermediate" },
  { id: "devtools", name: "Chrome DevTools", category: "tools", level: "advanced" },


  { id: "a11y", name: "Доступность (WCAG)", category: "quality", level: "intermediate" },
  { id: "seo", name: "Базовое SEO", category: "quality", level: "intermediate" },
  { id: "lighthouse", name: "Lighthouse", category: "quality", level: "intermediate" },
  { id: "security", name: "Базовая безопасность (Helmet, rate-limit, bcrypt)", category: "quality", level: "intermediate" },


  { id: "agile", name: "Agile-практики", category: "workflow", level: "intermediate" },
  { id: "code-review", name: "Code Review", category: "workflow", level: "intermediate" },
  { id: "deploy", name: "Деплой и CI", category: "workflow", level: "basic" },
];

export const SKILL_CATEGORY_TITLES: Record<Skill["category"], string> = {
  frontend: "Frontend",
  backend: "Backend",
  styling: "Стилизация",
  tools: "Инструменты",
  quality: "Качество",
  workflow: "Процессы",
};
