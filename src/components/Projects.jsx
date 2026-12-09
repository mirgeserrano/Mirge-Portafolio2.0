"use client";

import { useState } from "react";
import { profile, projectGroups } from "@/content/siteContent";
import ProjectCard from "./ProjectCard";
import SectionHeading from "./SectionHeading";

export default function Projects({ projects }) {
  const [activeGroup, setActiveGroup] = useState("todos");
  const visibleProjects =
    activeGroup === "todos" ? projects : projects.filter((project) => project.group === activeGroup);

  return (
    <section id="proyectos" className="mx-auto flex max-w-[1200px] flex-col gap-8 px-6 py-24">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <SectionHeading eyebrow="Proyectos" title="Trabajo real, para clientes reales." />
        <div role="group" aria-label="Filtrar proyectos" className="flex flex-wrap gap-2">
          {projectGroups.map((group) => {
            const isActive = group.id === activeGroup;
            return (
              <button
                key={group.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveGroup(group.id)}
                className={`min-h-11 cursor-pointer rounded-full border px-[18px] text-[14.5px] font-semibold transition-colors ${
                  isActive
                    ? "border-ink bg-ink text-white"
                    : "border-[#e6d9e1] bg-white text-ink-soft hover:border-ink"
                }`}
              >
                {group.label}
              </button>
            );
          })}
        </div>
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(300px,100%),1fr))] gap-6">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      <a
        href={profile.github}
        target="_blank"
        rel="noreferrer"
        className="self-center px-4 py-3 text-[15px] font-semibold text-accent hover:text-accent-dark"
      >
        Más proyectos en GitHub →
      </a>
    </section>
  );
}
