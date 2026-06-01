"use client";

import { Activity, Gauge, Layers, Sparkles, Square, Wrench } from "lucide-react";
import type { ComponentType, SVGProps } from "react";

import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { CircleProgress } from "@/components/ui/CircleProgress";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { STATS } from "@/data/stats";

type IconType = ComponentType<SVGProps<SVGSVGElement> & { size?: number | string }>;

const ICONS: Record<string, IconType> = {
  lighthouse: Gauge,
  accessibility: Activity,
  projects: Layers,
  skills: Wrench,
  sections: Square,
  "ai-modules": Sparkles,
};

export function StatsSection() {
  return (
    <section id="stats" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl xl:max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Показатели"
          title="Портфолио в цифрах"
          description="Объективные характеристики разработанного веб-приложения и состава портфолио. Все значения получены инструментальной оценкой средствами Google Lighthouse и подсчётом материалов проекта."
        />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STATS.map((stat, idx) => {
            const Icon = ICONS[stat.id] ?? Square;
            const isRingMetric = stat.suffix === " / 100";
            return (
              <Reveal key={stat.id} as="li" delay={idx * 0.05}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-white to-violet-50/30 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg">
                  <div
                    className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-violet-500/0 via-violet-500/0 to-sky-500/0 opacity-0 transition-opacity duration-500 group-hover:opacity-10"
                    aria-hidden
                  />
                  <Icon
                    size={28}
                    className="mb-4 text-violet-600 transition-transform duration-300 group-hover:scale-110"
                    aria-hidden
                  />
                  {isRingMetric ? (
                    <div className="flex items-center gap-4">
                      <CircleProgress
                        value={stat.value}
                        size={88}
                        stroke={8}
                        label={stat.label}
                      />
                      <p className="text-sm font-medium uppercase tracking-wider text-violet-600">
                        {stat.label}
                      </p>
                    </div>
                  ) : (
                    <>
                      <p className="text-4xl font-semibold tabular-nums text-slate-900 sm:text-5xl">
                        <AnimatedCounter to={stat.value} suffix={stat.suffix} />
                      </p>
                      <p className="mt-2 text-sm font-medium uppercase tracking-wider text-violet-600">
                        {stat.label}
                      </p>
                    </>
                  )}
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {stat.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
