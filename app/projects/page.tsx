import { projects } from "@/lib/projects";
import ProjectSearch from "./project-search";

export const metadata = { title: "My Work | Sarah" };

export default function Projects() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="mb-6 text-3xl font-bold">My Projects</h1>
      <ProjectSearch projects={projects} />
    </section>
  );
}