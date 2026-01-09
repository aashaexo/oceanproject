"use client";

import { Twitter, Globe, DollarSign, Users, TrendingUp } from "lucide-react";
import GlowCard from "@/components/shared/GlowCard";
import { featuredApps } from "@/lib/mock-data";
import { formatLargeNumber, formatPercentage } from "@/lib/utils";
import Link from "next/link";

export default function AppDetailPage({ params }: { params: { id: string } }) {
  const app = featuredApps.find((a) => a.id === params.id);

  if (!app) {
    return (
      <div className="p-8">
        <GlowCard className="p-8 text-center">
          <h2 className="text-2xl font-bold text-[var(--text-white)] mb-4">
            App not found
          </h2>
          <p className="text-[var(--text-gray)] mb-6">
            The app you're looking for doesn't exist.
          </p>
          <Link
            href="/dashboard"
            className="px-4 py-2 rounded-lg bg-[var(--primary)] text-[var(--text-white)] hover:bg-[var(--primary-light)] transition-colors inline-block"
          >
            Back to Dashboard
          </Link>
        </GlowCard>
      </div>
    );
  }

  const isPositive = app.token.mcapChange >= 0;

  return (
    <div className="p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-xl bg-[var(--bg-card-hover)] border border-[var(--border)] flex items-center justify-center">
              <span className="text-4xl">📱</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-[var(--text-white)] mb-2">
                {app.name}
              </h1>
              <div className="flex items-center gap-4">
                <a
                  href="#"
                  className="text-[var(--text-blue)] hover:underline"
                >
                  {app.creator}
                </a>
                <span className="text-[var(--text-muted)]">•</span>
                <span className="text-[var(--text-gray)]">{app.category}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-3 flex-wrap">
            {app.socials.twitter && (
              <a
                href={app.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-[var(--border)] hover:border-[var(--border-hover)] transition-colors"
              >
                <Twitter className="w-5 h-5 text-[var(--text-muted)]" />
              </a>
            )}
            {app.socials.website && (
              <a
                href={app.socials.website}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-[var(--border)] hover:border-[var(--border-hover)] transition-colors"
              >
                <Globe className="w-5 h-5 text-[var(--text-muted)]" />
              </a>
            )}
            <button className="flex items-center gap-2 px-3 md:px-4 py-2 rounded-lg bg-[var(--primary)] text-[var(--text-white)] hover:bg-[var(--primary-light)] transition-colors text-sm">
              <DollarSign className="w-4 h-4" />
              <span className="hidden sm:inline">Fund app</span>
              <span className="sm:hidden">Fund</span>
            </button>
          </div>
        </div>

        <p className="text-[var(--text-gray)] max-w-3xl">
          {app.description}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <GlowCard className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="w-5 h-5 text-[var(--text-muted)]" />
            <span className="text-sm text-[var(--text-muted)]">Market Cap</span>
          </div>
          <p className="text-2xl font-bold mono text-[var(--text-white)]">
            {formatLargeNumber(app.token.mcap)}
          </p>
          <p
            className={`text-sm mono mt-1 ${
              isPositive ? "text-[var(--green)]" : "text-[var(--red)]"
            }`}
          >
            {formatPercentage(app.token.mcapChange)}
          </p>
        </GlowCard>

        <GlowCard className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <DollarSign className="w-5 h-5 text-[var(--text-muted)]" />
            <span className="text-sm text-[var(--text-muted)]">Volume (24h)</span>
          </div>
          <p className="text-2xl font-bold mono text-[var(--text-white)]">
            {formatLargeNumber(app.token.volume)}
          </p>
        </GlowCard>

        <GlowCard className="p-5">
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-5 h-5 text-[var(--text-muted)]" />
            <span className="text-sm text-[var(--text-muted)]">Supporters</span>
          </div>
          <p className="text-2xl font-bold mono text-[var(--text-white)]">
            1,234
          </p>
        </GlowCard>
      </div>

      {/* Description Section */}
      <GlowCard className="p-6 mb-6">
        <h2 className="text-xl font-semibold text-[var(--text-white)] mb-4">
          About
        </h2>
        <p className="text-[var(--text-gray)] leading-relaxed">
          {app.description} Lorem ipsum dolor sit amet, consectetur adipiscing
          elit, sed do eiusmod tempor incididunt ut labore et dolore magna
          aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
          laboris nisi ut aliquip ex ea commodo consequat.
        </p>
      </GlowCard>

      {/* Community Section */}
      <GlowCard className="p-6">
        <h2 className="text-xl font-semibold text-[var(--text-white)] mb-4">
          Community
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-[var(--bg-card-hover)] border border-[var(--border)]">
            <p className="text-sm text-[var(--text-muted)] mb-1">Active Discussions</p>
            <p className="text-2xl font-bold text-[var(--text-white)]">12</p>
          </div>
          <div className="p-4 rounded-lg bg-[var(--bg-card-hover)] border border-[var(--border)]">
            <p className="text-sm text-[var(--text-muted)] mb-1">Total Members</p>
            <p className="text-2xl font-bold text-[var(--text-white)]">1,234</p>
          </div>
        </div>
        <button className="mt-4 px-4 py-2 rounded-lg border border-[var(--border)] text-[var(--text-white)] hover:border-[var(--border-hover)] transition-colors">
          Join Community
        </button>
      </GlowCard>
    </div>
  );
}
