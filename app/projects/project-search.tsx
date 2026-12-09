"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectSearch({
  projects,
}: {
  projects: Project[];
}) {
  const [query, setQuery] = useState("");
  const searchTerm = query.trim().toLowerCase();
  const filteredProjects = projects.filter((project) =>
    [project.name, project.description].some((value) =>
      value.toLowerCase().includes(searchTerm),
    ),
  );

  return (
    <>
      <label htmlFor="project-search" className="mb-2 block font-medium">
        Search projects
      </label>
      <input
        id="project-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search by name or description"
        className="mb-6 w-full rounded-lg border px-3 py-2"
      />
      {filteredProjects.length > 0 ? (
        <ul className="space-y-4">
          {filteredProjects.map((project) => (
            <li
              key={project.slug}
              className="rounded-lg border p-4 shadow-sm"
            >
              <Link href={`/projects/${project.slug}`} className="block">
                <h2 className="text-xl font-semibold hover:text-blue-600">
                  {project.name}
                </h2>
                <p className="text-gray-600">{project.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p role="status" className="text-gray-600">
          No projects found.
        </p>
      )}
    </>
  );
}