import { SectionTitle } from "@/components/ui/SectionTitle";
import { PROJECTS } from "@/data/projects";
import { SKILLS, SKILL_CATEGORY_TITLES } from "@/data/skills";

export function SkillProjectMatrix() {

  const grouped = SKILLS.map((skill) => {
    const projects = PROJECTS.filter((p) => p.skills.includes(skill.id));
    return { skill, projects };
  }).filter((row) => row.projects.length > 0);

  const categories = Array.from(
    new Set(grouped.map((row) => row.skill.category)),
  );

  return (
    <section id="matrix" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl xl:max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Матрица навыков"
          title="Какие проекты подтверждают каждый навык"
          description="Связь технических навыков с конкретными проектами, в которых они применялись. Это позволяет оценить не только перечень технологий, но и их практическое применение."
        />

        <div className="space-y-8">
          {categories.map((cat) => {
            const rows = grouped.filter((r) => r.skill.category === cat);
            return (
              <div key={cat}>
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-violet-600">
                  {SKILL_CATEGORY_TITLES[cat]}
                </p>
                <ul className="space-y-2">
                  {rows.map(({ skill, projects }) => (
                    <li
                      key={skill.id}
                      className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 lg:grid-cols-[220px_1fr] lg:items-center"
                    >
                      <p className="font-semibold text-slate-900">
                        {skill.name}
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {projects.map((p) => (
                          <li key={p.id}>
                            <a
                              href={`#projects`}
                              className="inline-flex items-center rounded-full bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700 transition-colors hover:bg-violet-100"
                            >
                              {p.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
