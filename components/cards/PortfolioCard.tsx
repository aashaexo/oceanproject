"use client";

import GlowCard from "@/components/shared/GlowCard";
import { formatPercentage } from "@/lib/utils";
import { PortfolioItem } from "@/lib/mock-data";

interface PortfolioCardProps {
  item: PortfolioItem;
}

export default function PortfolioCard({ item }: PortfolioCardProps) {
  const isPositive = item.change >= 0;

  return (
    <GlowCard className="p-4">
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-[var(--bg-card-hover)] border border-[var(--border)] flex items-center justify-center flex-shrink-0">
            <span className="text-lg">📱</span>
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-base font-bold text-[var(--text-white)] truncate">
              {item.app}
            </h4>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm mono text-[var(--text-white)]">
                {item.amount} {item.currency}
              </span>
            </div>
          </div>
        </div>
        <div className="pt-2 border-t border-[var(--border)]">
          <span
            className={`text-sm mono font-medium ${
              isPositive ? "text-[var(--green)]" : "text-[var(--red)]"
            }`}
          >
            {formatPercentage(item.change)}
          </span>
        </div>
      </div>
    </GlowCard>
  );
}
