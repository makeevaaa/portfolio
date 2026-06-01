import { MetricCard } from "@/components/ui/MetricCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { QUALITY_LAST_UPDATED, QUALITY_METRICS } from "@/data/qualityMetrics";

export function QualitySection() {
  return (
    <section id="quality" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl xl:max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Качество"
          title="Оценка приложения по Google Lighthouse"
          description="Показатели разработанного приложения по четырём категориям инструмента Google Lighthouse: производительность, доступность, лучшие практики и поисковая оптимизация."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {QUALITY_METRICS.map((m) => (
            <MetricCard
              key={m.code}
              title={m.title}
              value={m.value}
              description={m.description}
            />
          ))}
        </div>

        <p className="mt-6 text-xs text-slate-500">
          Актуальность данных: {QUALITY_LAST_UPDATED}. Значения отражают
          результат локального прогона Lighthouse и могут отличаться от
          показателей на других хостингах.
        </p>
      </div>
    </section>
  );
}
