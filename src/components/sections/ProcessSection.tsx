"use client";

import { CheckCircle2 } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { PROCESS } from "@/data/process";

export function ProcessSection() {
  return (
    <section id="process" className="relative overflow-hidden bg-slate-50 py-16 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-px bg-gradient-to-r from-transparent via-violet-300 to-transparent"
      />
      <div className="relative mx-auto max-w-6xl xl:max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Подход"
          title="Как организован процесс работы"
          description="Пять последовательных этапов, через которые проходит каждый проект. Подход основан на принципах инженерной зрелости: типизация, документирование решений и инструментальная оценка качества."
        />

        <ol className="relative grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-violet-300 via-sky-300 to-emerald-300 lg:left-0 lg:top-1/2 lg:h-px lg:w-full lg:-translate-x-0 lg:-translate-y-1/2 lg:bg-gradient-to-r lg:block"
          />
          {PROCESS.map((step, idx) => (
            <Reveal key={step.id} as="li" delay={idx * 0.08}>
              <article className="group relative h-full rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-md">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-violet-600 text-base font-semibold text-white shadow-sm transition-transform duration-300 group-hover:scale-110">
                  {step.step}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
                <ul className="mt-4 space-y-1.5">
                  {step.deliverables.map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-2 text-xs text-slate-700"
                    >
                      <CheckCircle2
                        size={14}
                        className="mt-0.5 shrink-0 text-emerald-600"
                        aria-hidden
                      />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
