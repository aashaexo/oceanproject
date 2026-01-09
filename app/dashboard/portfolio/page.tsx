"use client";

import { TrendingUp, TrendingDown } from "lucide-react";
import PortfolioCard from "@/components/cards/PortfolioCard";
import { portfolio } from "@/lib/mock-data";
import { formatCurrency, formatPercentage } from "@/lib/utils";

export default function PortfolioPage() {
  const totalValue = 12847.32;
  const change24h = 234.12;
  const changePercent = (change24h / (totalValue - change24h)) * 100;
  const isPositive = change24h >= 0;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-[var(--text-white)] mb-2">
        Portfolio
      </h1>
      <p className="text-[var(--text-gray)] mb-8">
        Track your app holdings and performance
      </p>

      {/* Total Value Card */}
      <div className="mb-8 p-6 rounded-xl bg-[var(--bg-card)] border border-[var(--border)]">
        <div className="mb-2">
          <p className="text-sm text-[var(--text-muted)] mb-1">Total Value</p>
          <p className="text-4xl font-bold mono text-[var(--text-white)]">
            {formatCurrency(totalValue)}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {isPositive ? (
            <TrendingUp className="w-5 h-5 text-[var(--green)]" />
          ) : (
            <TrendingDown className="w-5 h-5 text-[var(--red)]" />
          )}
          <span
            className={`text-lg mono font-medium ${
              isPositive ? "text-[var(--green)]" : "text-[var(--red)]"
            }`}
          >
            {formatPercentage(changePercent)} ({formatCurrency(Math.abs(change24h))})
          </span>
          <span className="text-sm text-[var(--text-muted)]">(24h)</span>
        </div>
      </div>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {portfolio.map((item) => (
          <PortfolioCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
