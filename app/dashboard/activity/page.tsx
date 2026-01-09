"use client";

import { Bot, DollarSign, Trophy, UserPlus } from "lucide-react";
import GlowCard from "@/components/shared/GlowCard";
import { activities } from "@/lib/mock-data";

const iconMap = {
  agent: Bot,
  earnings: DollarSign,
  milestone: Trophy,
  supporter: UserPlus,
};

const iconColors = {
  agent: "text-blue-400",
  earnings: "text-[var(--green)]",
  milestone: "text-[var(--yellow)]",
  supporter: "text-[var(--text-blue)]",
};

export default function ActivityPage() {
  const groupedActivities = activities.reduce((acc, activity) => {
    if (!acc[activity.date]) {
      acc[activity.date] = [];
    }
    acc[activity.date].push(activity);
    return acc;
  }, {} as Record<string, typeof activities>);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-[var(--text-white)] mb-2">
        Activity
      </h1>
      <p className="text-[var(--text-gray)] mb-8">
        Recent events and updates from your apps
      </p>

      <div className="space-y-8">
        {Object.entries(groupedActivities).map(([date, dateActivities]) => (
          <div key={date}>
            <h2 className="text-lg font-semibold text-[var(--text-white)] mb-4">
              {date}
            </h2>
            <div className="space-y-3">
              {dateActivities.map((activity) => {
                const Icon = iconMap[activity.type];
                const iconColor = iconColors[activity.type];

                return (
                  <GlowCard key={activity.id} className="p-4">
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-10 h-10 rounded-lg bg-[var(--bg-card-hover)] flex items-center justify-center flex-shrink-0 ${iconColor}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-medium text-[var(--text-white)] mb-1">
                          {activity.title}
                        </h3>
                        {activity.description && (
                          <p className="text-sm text-[var(--text-gray)] mb-2">
                            {activity.description}
                          </p>
                        )}
                        <p className="text-xs text-[var(--text-muted)]">
                          {activity.timestamp}
                        </p>
                      </div>
                    </div>
                  </GlowCard>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
