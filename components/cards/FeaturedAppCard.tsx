"use client";

import { Bookmark, Twitter, Globe, DollarSign } from "lucide-react";
import GlowCard from "@/components/shared/GlowCard";
import CategoryBadge from "@/components/shared/CategoryBadge";
import TokenBadge from "@/components/shared/TokenBadge";
import { formatLargeNumber, formatPercentage } from "@/lib/utils";
import { FeaturedApp } from "@/lib/mock-data";

interface FeaturedAppCardProps {
  app: FeaturedApp;
}

export default function FeaturedAppCard({ app }: FeaturedAppCardProps) {
  const isPositive = app.token.mcapChange >= 0;

  return (
    <GlowCard className="p-5 w-[280px] md:w-[380px] flex-shrink-0">
      <div className="flex flex-col gap-4">
        {/* Header: Logo, Creator, Badges */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 rounded-lg bg-[var(--bg-card-hover)] border border-[var(--border)] flex items-center justify-center">
              <span className="text-2xl">📱</span>
            </div>
            <div>
              <p className="text-xs text-[var(--text-muted)] mb-1">Creator</p>
              <a
                href="#"
                className="text-sm text-[var(--text-blue)] hover:underline"
              >
                {app.creator}
              </a>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <CategoryBadge category={app.category} />
            <button className="p-2 hover:bg-[var(--bg-card-hover)] rounded-lg transition-colors">
              <Bookmark className="w-4 h-4 text-[var(--text-muted)]" />
            </button>
          </div>
        </div>

        {/* App Name */}
        <h3 className="text-xl font-bold text-[var(--text-white)]">{app.name}</h3>

        {/* Description */}
        <p className="text-sm text-[var(--text-gray)] line-clamp-2">
          {app.description}
        </p>

        {/* Token Badge */}
        <div>
          <TokenBadge symbol={app.token.symbol} />
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between pt-2 border-t border-[var(--border)]">
          <div>
            <p className="text-xs text-[var(--text-muted)] mb-1">M Cap</p>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium mono text-[var(--text-white)]">
                {formatLargeNumber(app.token.mcap)}
              </span>
              <span
                className={`text-xs mono ${
                  isPositive ? "text-[var(--green)]" : "text-[var(--red)]"
                }`}
              >
                {formatPercentage(app.token.mcapChange)}
              </span>
            </div>
          </div>
          <div>
            <p className="text-xs text-[var(--text-muted)] mb-1">Vol</p>
            <span className="text-sm font-medium mono text-[var(--text-white)]">
              {formatLargeNumber(app.token.volume)}
            </span>
          </div>
        </div>

        {/* Footer: Socials and Fund button */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-3">
            {app.socials.twitter && (
              <a
                href={app.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 hover:bg-[var(--bg-card-hover)] rounded-lg transition-colors"
              >
                <Twitter className="w-4 h-4 text-[var(--text-muted)]" />
              </a>
            )}
            {app.socials.website && (
              <a
                href={app.socials.website}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 hover:bg-[var(--bg-card-hover)] rounded-lg transition-colors"
              >
                <Globe className="w-4 h-4 text-[var(--text-muted)]" />
              </a>
            )}
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--border)] text-sm text-[var(--text-white)] hover:border-[var(--border-hover)] hover:shadow-[0_0_15px_rgba(2,4,134,0.4)] transition-all duration-200">
            <DollarSign className="w-4 h-4" />
            Fund app
          </button>
        </div>
      </div>
    </GlowCard>
  );
}
