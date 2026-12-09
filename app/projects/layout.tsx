export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="border-b bg-blue-50">
        <p className="mx-auto max-w-2xl px-6 py-3 font-semibold text-blue-800">
          Sarah&apos;s Project Space
        </p>
      </div>
      {children}
    </>
  );
}
