import { cn } from "@/lib/utils";

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionTitle({
  eyebrow,
  title,
  description,
  className,
}: SectionTitleProps) {
  return (
    <div className={cn("mb-10 max-w-3xl", className)}>
      {eyebrow && (
        <p className="mb-2 text-sm font-medium uppercase tracking-wider text-violet-600">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base text-slate-600 sm:text-lg">{description}</p>
      )}
    </div>
  );
}
