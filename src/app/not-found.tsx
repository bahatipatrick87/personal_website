import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-lg flex-col items-center justify-center px-4 py-16 text-center">
      <p className="eyebrow mb-3">404</p>
      <h1 className="mb-3 text-2xl font-extrabold tracking-tight text-[color:var(--text-main)] sm:text-3xl">
        Page not found
      </h1>
      <p className="mb-8 text-sm leading-relaxed text-[color:var(--text-secondary)]">
        The page you are looking for does not exist or has been moved.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">
          Back to home
        </Link>
        <Link href="/projects" className="btn btn-secondary">
          See my projects
        </Link>
      </div>
    </div>
  );
}
