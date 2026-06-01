import { cn } from "@/lib/utils";

interface SkillBadgeProps {
  children: React.ReactNode;
  highlighted?: boolean;
  className?: string;
}

export function SkillBadge({ children, highlighted, className }: SkillBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex cursor-default items-center rounded-full px-3 py-1 text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 hover:shadow-sm",
        highlighted
          ? "bg-violet-100 text-violet-700 hover:bg-violet-200"
          : "bg-slate-100 text-slate-700 hover:bg-violet-50 hover:text-violet-700",
        className,
      )}
    >
      {children}
    </span>
  );
}
