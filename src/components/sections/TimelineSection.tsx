import { SectionTitle } from "@/components/ui/SectionTitle";
import { TimelineItem } from "@/components/ui/TimelineItem";
import { TIMELINE } from "@/data/timeline";

export function TimelineSection() {
  return (
    <section id="timeline" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl xl:max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Путь развития"
          title="Карьерный путь разработчика"
          description="Ключевые шаги профессионального роста — от первых страниц на HTML до магистерской ВКР."
        />

        <ol className="mt-6 space-y-8 border-l border-transparent">
          {TIMELINE.map((point, idx) => (
            <TimelineItem
              key={point.year + point.title}
              point={point}
              isLast={idx === TIMELINE.length - 1}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
