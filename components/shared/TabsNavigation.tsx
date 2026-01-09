"use client";

import { cn } from "@/lib/utils";

interface Tab {
  id: string;
  label: string;
}

interface TabsNavigationProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  className?: string;
}

export default function TabsNavigation({
  tabs,
  activeTab,
  onTabChange,
  className,
}: TabsNavigationProps) {
  return (
    <div className={cn("flex items-center gap-6", className)}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={cn(
            "relative pb-2 text-sm font-medium transition-colors duration-200",
            activeTab === tab.id
              ? "text-[var(--text-white)]"
              : "text-[var(--text-muted)] hover:text-[var(--text-gray)]"
          )}
        >
          {tab.label}
          {activeTab === tab.id && (
            <span
              className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--primary)]"
              style={{
                boxShadow: "0 0 10px var(--primary)",
              }}
            />
          )}
        </button>
      ))}
    </div>
  );
}
