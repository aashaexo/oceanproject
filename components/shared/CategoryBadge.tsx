import { cn } from "@/lib/utils";

interface CategoryBadgeProps {
  category: string;
  className?: string;
}

export default function CategoryBadge({ category, className }: CategoryBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center w-16 h-16 rounded-lg text-xs font-medium",
        "bg-[var(--bg-card-hover)] text-[var(--text-white)] border border-[var(--border)]",
        className
      )}
    >
      {category}
    </span>
  );
}
