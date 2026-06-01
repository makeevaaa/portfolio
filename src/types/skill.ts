export type SkillCategory =
  | "frontend"
  | "backend"
  | "styling"
  | "tools"
  | "quality"
  | "workflow";

export type SkillLevel = "basic" | "intermediate" | "advanced";

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  level: SkillLevel;
}
