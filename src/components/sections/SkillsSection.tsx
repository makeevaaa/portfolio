import { SectionTitle } from "@/components/ui/SectionTitle";
import { SkillBadge } from "@/components/ui/SkillBadge";
import { SKILLS, SKILL_CATEGORY_TITLES } from "@/data/skills";
import type { SkillCategory } from "@/types/skill";

const CATEGORIES: SkillCategory[] = [
  "frontend",
  "backend",
  "styling",
  "tools",
  "quality",
  "workflow",
];

export function SkillsSection() {
  return (
    <section id="skills" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl xl:max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Навыки"
          title="Технологии и инструменты"
          description="Сгруппировано по областям ответственности — от непосредственной разработки до качества и процессов."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat) => {
            const items = SKILLS.filter((s) => s.category === cat);
            return (
              <div
                key={cat}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-violet-600">
                  {SKILL_CATEGORY_TITLES[cat]}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {items.map((s) => (
                    <SkillBadge key={s.id}>{s.name}</SkillBadge>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
