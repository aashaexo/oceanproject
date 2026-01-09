import { cn } from "@/lib/utils";

interface TokenBadgeProps {
  symbol: string;
  className?: string;
}

export default function TokenBadge({ symbol, className }: TokenBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center w-16 h-16 rounded-lg text-xs font-medium mono",
        "bg-[var(--bg-card-hover)] text-[var(--text-white)] border border-[var(--border)]",
        className
      )}
    >
      ${symbol}
    </span>
  );
}
