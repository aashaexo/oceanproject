"use client";

import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchBoxProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export default function SearchBox({
  placeholder = "Search by keywords",
  value,
  onChange,
  className,
}: SearchBoxProps) {
  return (
    <div className={cn("relative", className)}>
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className={cn(
          "w-full pl-11 pr-4 py-2 rounded-full",
          "bg-[var(--bg-card)] border border-[var(--border)]",
          "text-[var(--text-white)] placeholder:text-[var(--text-muted)]",
          "focus:outline-none focus:border-[var(--border-hover)] focus:ring-1 focus:ring-[var(--primary)]",
          "transition-colors duration-200"
        )}
      />
    </div>
  );
}
