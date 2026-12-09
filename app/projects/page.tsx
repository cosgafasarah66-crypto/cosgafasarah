import Link from "next/link";
import { projects } from "@/lib/projects";

export const metadata = { title: "My Work | Sarah" };

export default function Projects() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="mb-6 text-3xl font-bold">My Projects</h1>
      <ul className="space-y-4">
        {projects.map((project) => (
          <li key={project.slug} className="rounded-lg border p-4 shadow-sm">
            <Link href={`/projects/${project.slug}`} className="block">
              <h2 className="text-xl font-semibold hover:text-blue-600">
                {project.name}
              </h2>
              <p className="text-gray-600">{project.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}