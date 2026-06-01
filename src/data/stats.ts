import { PROJECTS } from "./projects";
import { SKILLS } from "./skills";

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  description: string;
}

export const STATS: Stat[] = [
  {
    id: "lighthouse",
    label: "Lighthouse desktop",
    value: 100,
    suffix: " / 100",
    description: "Performance — производительность на десктоп-конфигурации",
  },
  {
    id: "accessibility",
    label: "Accessibility",
    value: 96,
    suffix: " / 100",
    description: "Доступность по критериям WCAG 2.2 в десктоп- и мобильной конфигурациях",
  },
  {
    id: "projects",
    label: "Проектов в портфолио",
    value: PROJECTS.length,
    description: "Учебные и пет-проекты разной направленности",
  },
  {
    id: "skills",
    label: "Технических навыков",
    value: SKILLS.length,
    description: "Языки, фреймворки, инструменты и процессы",
  },
  {
    id: "sections",
    label: "Секций интерфейса",
    value: 10,
    description: "Самостоятельных функциональных блоков одностраничного приложения",
  },
  {
    id: "ai-modules",
    label: "ИИ-модулей",
    value: 2,
    description: "Семантический поиск и AI Match Score — оба запускаются локально",
  },
];
