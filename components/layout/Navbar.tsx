"use client";

import { Waves, Plus, Menu } from "lucide-react";
import Link from "next/link";

interface NavbarProps {
  onMenuClick?: () => void;
}

export default function Navbar({ onMenuClick }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 h-[70px] bg-[var(--bg-main)] border-b border-[var(--border)] px-4 md:px-6 flex items-center justify-between">
      {/* Left: Menu + Logo */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 hover:bg-[var(--bg-card)] rounded-lg transition-colors"
        >
          <Menu className="w-5 h-5 text-[var(--text-white)]" />
        </button>
        <Link href="/dashboard" className="flex items-center gap-2">
          <Waves className="w-6 h-6 text-[var(--text-blue)]" />
          <span className="text-xl md:text-2xl font-bold text-[var(--text-white)]">ocean</span>
        </Link>
      </div>

      {/* Right: Action buttons */}
      <div className="flex items-center gap-2 md:gap-4">
        <button className="hidden sm:flex items-center gap-2 px-3 md:px-4 py-2 rounded-lg border border-[var(--border)] text-sm text-[var(--text-white)] hover:border-[var(--border-hover)] hover:shadow-[0_0_20px_rgba(2,4,134,0.3)] transition-all duration-200">
          <Plus className="w-4 h-4" />
          <span className="hidden md:inline">Build now</span>
        </button>
        <button 
          onClick={(e) => e.preventDefault()}
          className="px-3 md:px-4 py-2 rounded-lg bg-[var(--primary)] border border-[var(--primary)] text-sm text-[var(--text-white)] hover:bg-[var(--primary-light)] hover:shadow-[0_0_20px_rgba(2,4,134,0.6)] transition-all duration-200 cursor-default"
        >
          <span className="hidden sm:inline">Connect wallet</span>
          <span className="sm:hidden">Connect</span>
        </button>
      </div>
    </nav>
  );
}
