"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Zap,
  CircleDot,
  TrendingUp,
  Users,
  Settings,
  LogOut,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigationItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/tokenization", label: "Tokenization", icon: Zap },
  { href: "/dashboard/portfolio", label: "Portfolio", icon: CircleDot },
  { href: "/dashboard/activity", label: "Activity", icon: TrendingUp },
  { href: "/dashboard/community", label: "Community", icon: Users },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ isOpen = true, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "fixed left-0 top-[70px] w-60 h-[calc(100vh-70px)] bg-[var(--bg-sidebar)] border-r border-[var(--border)] p-6 flex flex-col z-50 transition-transform duration-300",
        "lg:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}
    >
      {/* Close button for mobile */}
      <button
        onClick={onClose}
        className="lg:hidden absolute top-4 right-4 p-2 hover:bg-[var(--bg-card)] rounded-lg transition-colors"
      >
        <X className="w-5 h-5 text-[var(--text-white)]" />
      </button>

      <nav className="flex-1 space-y-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            (item.href === "/dashboard" && pathname === "/dashboard");

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                "relative flex items-center gap-3 px-4 py-3 rounded-lg text-base transition-all duration-200",
                isActive
                  ? "text-[var(--text-white)] bg-[var(--bg-card)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-white)] hover:bg-[var(--bg-card)]"
              )}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
              {/* Blue glow effect for active item */}
              {isActive && (
                <div
                  className="absolute bottom-0 left-[20%] right-[20%] h-[2px] bg-[var(--primary)] rounded-full"
                  style={{
                    background: "linear-gradient(90deg, transparent, #020486, transparent)",
                    boxShadow: "0 0 20px #020486",
                  }}
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Log out button */}
      <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-base text-[var(--text-muted)] hover:text-[var(--text-white)] hover:bg-[var(--bg-card)] transition-all duration-200">
        <LogOut className="w-5 h-5" />
        <span>Log Out</span>
      </button>
    </aside>
  );
}
