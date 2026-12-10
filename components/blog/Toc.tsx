import { List } from 'lucide-react';

export interface TocHeading {
  readonly url: string;
  readonly title: string;
  readonly depth: number;
}

interface TocProps {
  readonly items: readonly TocHeading[];
}

/** In-content collapsible table of contents shown near the top of every article (all screen sizes). */
export function InlineToc({ items }: TocProps) {
  const headings = items.filter((item) => item.depth >= 2 && item.depth <= 3);
  if (headings.length < 2) return null;

  return (
    <details open data-pagefind-ignore="all" className="my-6 rounded-lg border bg-muted/40 p-4 text-sm">
      <summary className="flex cursor-pointer items-center gap-2 font-semibold text-foreground">
        <List className="size-4" aria-hidden="true" />
        Table of contents
      </summary>
      <nav aria-label="In-article table of contents" className="mt-3">
        <ol className="space-y-1.5">
          {headings.map((item) => (
            <li key={item.url} className={item.depth === 3 ? 'pl-4' : undefined}>
              <a
                href={item.url}
                className="text-muted-foreground transition-colors hover:text-foreground hover:underline"
              >
                {item.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </details>
  );
}

/** Right-hand desktop on-page table of contents sidebar (not sticky, scrolls with the page). */
export function SidebarToc({ items }: TocProps) {
  const headings = items.filter((item) => item.depth >= 2 && item.depth <= 3);
  if (headings.length === 0) return null;

  return (
    <aside
      data-slot="toc-sidebar"
      data-pagefind-ignore="all"
      aria-label="On this page"
      className="hidden w-56 shrink-0 border-l pl-5 xl:block"
    >
      <p className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        <List className="size-3.5" aria-hidden="true" />
        On this page
      </p>
      <nav aria-label="On-page headings">
        <ul className="space-y-2 text-sm">
          {headings.map((item) => (
            <li key={item.url} className={item.depth === 3 ? 'pl-3' : undefined}>
              <a
                href={item.url}
                className="block leading-snug text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
