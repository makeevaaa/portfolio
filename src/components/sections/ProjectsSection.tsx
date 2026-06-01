"use client";

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState, useSyncExternalStore } from "react";

import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { TiltCard } from "@/components/ui/TiltCard";
import { ALL_TECH_FILTERS, PROJECTS } from "@/data/projects";
import { cn } from "@/lib/utils";

const subscribeUrl = (callback: () => void) => {
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
};
const getUrlFilterClient = () =>
  new URLSearchParams(window.location.search).get("filter");
const getUrlFilterServer = () => null;

export function ProjectsSection() {
  const reduce = useReducedMotion();
  const urlFilter = useSyncExternalStore(
    subscribeUrl,
    getUrlFilterClient,
    getUrlFilterServer,
  );
  const urlMatch = urlFilter
    ? ALL_TECH_FILTERS.find(
        (t) => t.toLowerCase() === urlFilter.toLowerCase(),
      ) ?? null
    : null;
  const [override, setOverride] = useState<string | null>(null);
  const filter = override ?? urlMatch ?? "Все";
  const setFilter = (value: string) => setOverride(value);

  const filtered = useMemo(() => {
    if (filter === "Все") return PROJECTS;
    return PROJECTS.filter((p) =>
      p.stack.some((tech) => tech.toLowerCase() === filter.toLowerCase()),
    );
  }, [filter]);

  return (
    <section id="projects" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl xl:max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Проекты"
          title="Что было сделано"
          description="Список учебных и пет-проектов. Используйте фильтры, чтобы отобрать проекты по технологии."
        />

        <div
          role="tablist"
          aria-label="Фильтр проектов по технологии"
          className="mb-8 flex flex-wrap gap-2"
        >
          {ALL_TECH_FILTERS.map((tech) => {
            const active = filter === tech;
            return (
              <button
                key={tech}
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tech)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
                  active
                    ? "border-violet-600 bg-violet-600 text-white"
                    : "border-slate-300 bg-white text-slate-700 hover:border-slate-400",
                )}
              >
                {tech}
              </button>
            );
          })}
        </div>

        <LayoutGroup>
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, idx) => (
                <motion.div
                  key={p.id}
                  layout
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
                  animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : {
                          duration: 0.45,
                          delay: idx * 0.04,
                          ease: [0.21, 0.47, 0.32, 0.98],
                          layout: { duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] },
                        }
                  }
                  className="h-full"
                >
                  <TiltCard className="h-full">
                    <ProjectCard project={p} />
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>

        {filtered.length === 0 && (
          <p className="mt-6 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-800">
            Нет проектов с выбранной технологией. Попробуйте другой фильтр.
          </p>
        )}
      </div>
    </section>
  );
}
