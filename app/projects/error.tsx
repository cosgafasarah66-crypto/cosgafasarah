"use client";

export default function ProjectsError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const message =
    error instanceof Error ? error.message : "An unexpected error occurred.";

  return (
    <section className="mx-auto max-w-2xl px-6 py-10">
      <h2 className="mb-4 text-2xl font-bold">Something went wrong</h2>
      <p className="mb-6 text-gray-700">{message}</p>
      <button
        type="button"
        onClick={retry}
        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        Try again
      </button>
    </section>
  );
}
