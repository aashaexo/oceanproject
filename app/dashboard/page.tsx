"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import FeaturedAppCard from "@/components/cards/FeaturedAppCard";
import ProjectCard from "@/components/cards/ProjectCard";
import TabsNavigation from "@/components/shared/TabsNavigation";
import SearchBox from "@/components/shared/SearchBox";
import { featuredApps, projects } from "@/lib/mock-data";

export default function DashboardPage() {
  const [featuredTab, setFeaturedTab] = useState("featured");
  const [contentTab, setContentTab] = useState("projects");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = projects.filter((project) =>
    searchQuery
      ? project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.creator.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase())
      : true
  );

  return (
    <div className="p-4 md:p-8">
      {/* Featured/Trending Section */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-6">
          <TabsNavigation
            tabs={[
              { id: "featured", label: "Featured" },
              { id: "trending", label: "Trending" },
            ]}
            activeTab={featuredTab}
            onTabChange={setFeaturedTab}
          />
          <button className="flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--text-white)] transition-colors">
            View all
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Featured Apps Horizontal Scroll */}
        <div className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide -mx-8 px-8">
          {featuredApps.map((app) => (
            <FeaturedAppCard key={app.id} app={app} />
          ))}
        </div>
      </div>

      {/* Projects/Apps/Tokens Section */}
      <div className="mt-10">
        <div className="flex items-center justify-between mb-6">
          <TabsNavigation
            tabs={[
              { id: "projects", label: "Projects" },
              { id: "apps", label: "Apps" },
              { id: "tokens", label: "Tokens" },
            ]}
            activeTab={contentTab}
            onTabChange={setContentTab}
          />
          <div className="w-full sm:w-[250px]">
            <SearchBox
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search by keywords"
            />
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}
