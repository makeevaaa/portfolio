import { ArrowUpRight, FolderGit2 } from "lucide-react";

import { SkillBadge } from "@/components/ui/SkillBadge";
import type { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-violet-400/0 blur-3xl transition-all duration-500 group-hover:bg-violet-400/30"
      />
      <header className="relative">
        <h3 className="text-lg font-semibold text-slate-900 transition-colors group-hover:text-violet-700 break-words">
          {project.title}
        </h3>
        <p className="mt-1 text-sm text-slate-500">{project.role}</p>
      </header>

      <p className="relative mt-3 text-sm leading-relaxed text-slate-700">
        {project.description}
      </p>

      <div className="relative mt-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Стек
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <SkillBadge key={tech}>{tech}</SkillBadge>
          ))}
        </div>
      </div>

      <div className="relative mt-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Что реализовано
        </p>
        <ul className="mt-2 space-y-1 text-sm text-slate-700">
          {project.features.map((f) => (
            <li key={f} className="break-words">— {f}</li>
          ))}
        </ul>
      </div>

      <div className="relative mt-auto flex flex-wrap gap-3 pt-6 text-sm font-medium">
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-violet-600 transition-colors hover:text-violet-800"
          >
            Demo
            <ArrowUpRight
              size={14}
              aria-hidden
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-slate-600 transition-colors hover:text-slate-900"
          >
            <FolderGit2 size={14} aria-hidden /> GitHub
          </a>
        )}
      </div>
    </article>
  );
}
