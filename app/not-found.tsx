import Link from 'next/link';

export const metadata = { title: 'Page not found | Oriz Learn', robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl py-16 text-center">
      <p className="text-sm font-medium text-muted-foreground">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground">Page not found</h1>
      <p className="mt-3 text-muted-foreground">
        This guide may have moved. Try the learn home page or search with Ctrl+K.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link
          href="/"
          className="inline-flex h-10 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Learn home
        </Link>
        <a
          href="https://oriz.in/blog/"
          className="inline-flex h-10 items-center rounded-md border px-4 text-sm hover:bg-accent"
        >
          All blogs
        </a>
      </div>
    </div>
  );
}
