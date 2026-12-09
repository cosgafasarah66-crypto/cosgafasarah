import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import FavoriteButton from "./favorite-button";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug === "broken") {
    throw new Error("This project is broken on purpose.");
  }

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  // Demo delay so the project loading screen is visible.
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return (
    <section className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="mb-4 text-3xl font-bold">{project.name}</h1>
      <p className="mb-8 text-gray-700">{project.description}</p>
      <FavoriteButton />
      <Link href="/projects" className="text-blue-600 hover:underline">
        Back to all projects
      </Link>
    </section>
  );
}
