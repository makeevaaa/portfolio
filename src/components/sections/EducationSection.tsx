"use client";

import { GraduationCap, Sparkle } from "lucide-react";

import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { EDUCATION } from "@/data/education";

export function EducationSection() {
  return (
    <section id="education" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl xl:max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Образование"
          title="Образовательная траектория и развитие"
          description="Базовое образование в области бизнес-информатики дополнено профильной магистратурой по информационным системам и системным самостоятельным освоением современного веб-стека по официальной документации."
        />

        <ul className="space-y-4">
          {EDUCATION.map((entry, idx) => (
            <Reveal key={entry.id} as="li" delay={idx * 0.07}>
              <article className="group grid gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-md lg:grid-cols-[200px_1fr]">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-3 py-1 text-xs font-medium uppercase tracking-wider text-violet-700">
                    <GraduationCap size={14} aria-hidden />
                    {entry.period}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {entry.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-violet-700">
                    {entry.institution}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">
                    {entry.description}
                  </p>
                  <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
                    {entry.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-sm text-slate-700"
                      >
                        <Sparkle
                          size={14}
                          className="mt-1 shrink-0 text-violet-500 transition-transform duration-300 group-hover:rotate-12"
                          aria-hidden
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
