"use client";

import GlowCard from "@/components/shared/GlowCard";
import CategoryBadge from "@/components/shared/CategoryBadge";
import TokenBadge from "@/components/shared/TokenBadge";
import { Project } from "@/lib/mock-data";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <GlowCard className="p-4">
      <div className="flex flex-col gap-3">
        {/* Badges */}
        <div className="flex items-center justify-between">
          <CategoryBadge category={project.category} />
          <TokenBadge symbol={project.token} />
        </div>

        {/* Content: Image + Details */}
        <div className="flex gap-3">
          <div className="w-20 h-20 rounded-lg bg-[var(--bg-card-hover)] border border-[var(--border)] flex-shrink-0 flex items-center justify-center">
            <span className="text-xl">📱</span>
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-base font-bold text-[var(--text-white)] mb-1 truncate">
              {project.name}
            </h4>
            <a
              href="#"
              className="text-sm text-[var(--text-blue)] hover:underline mb-2 block"
            >
              {project.creator}
            </a>
            <p className="text-xs text-[var(--text-gray)] line-clamp-2">
              {project.description}
            </p>
          </div>
        </div>
      </div>
    </GlowCard>
  );
}
