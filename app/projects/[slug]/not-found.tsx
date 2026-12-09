import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="mb-4 text-3xl font-bold">Project not found</h1>
      <p className="mb-8 text-gray-700">
        We couldn&apos;t find that project. Please check the project name or head
        home.
      </p>
      <Link href="/" className="text-blue-600 hover:underline">
        Back to home
      </Link>
    </section>
  );
}
