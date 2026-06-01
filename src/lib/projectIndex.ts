
import type { Project } from "@/types/project";
import { SKILLS } from "@/data/skills";

export function projectToSearchText(project: Project): string {
  const skillNames = project.skills
    .map((id) => SKILLS.find((s) => s.id === id)?.name)
    .filter((name): name is string => Boolean(name))
    .join(", ");

  const parts = [
    `Проект: ${project.title}.`,
    `Роль: ${project.role}.`,
    project.description,
    `Технологический стек: ${project.stack.join(", ")}.`,
    `Реализованные функции: ${project.features.join("; ")}.`,
    skillNames ? `Подтверждаемые навыки: ${skillNames}.` : "",
  ];

  return parts.filter(Boolean).join(" ");
}
