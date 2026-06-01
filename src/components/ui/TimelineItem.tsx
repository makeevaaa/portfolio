import type { TimelinePoint } from "@/types/timeline";

interface TimelineItemProps {
  point: TimelinePoint;
  isLast?: boolean;
}

export function TimelineItem({ point, isLast }: TimelineItemProps) {
  return (
    <li className="relative pl-10">
      <span
        aria-hidden
        className="absolute left-2 top-2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-violet-600 bg-white"
      />
      {!isLast && (
        <span
          aria-hidden
          className="absolute left-2 top-5 h-full w-px -translate-x-1/2 bg-slate-200"
        />
      )}
      <p className="text-xs font-semibold uppercase tracking-wider text-violet-600">
        {point.year}
      </p>
      <p className="mt-1 text-base font-semibold text-slate-900">
        {point.title}
      </p>
      <p className="mt-1 text-sm text-slate-600">{point.description}</p>
    </li>
  );
}
