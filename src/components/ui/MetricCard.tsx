import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: number;
  description: string;
}

function scoreColor(value: number): string {
  if (value >= 90) return "text-emerald-600";
  if (value >= 50) return "text-amber-600";
  return "text-rose-600";
}

export function MetricCard({ title, value, description }: MetricCardProps) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6">
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
        {title}
      </p>
      <p
        className={cn(
          "mt-2 text-5xl font-semibold tabular-nums",
          scoreColor(value),
        )}
      >
        {value}
      </p>
      <p className="mt-3 text-sm text-slate-600">{description}</p>
    </div>
  );
}
