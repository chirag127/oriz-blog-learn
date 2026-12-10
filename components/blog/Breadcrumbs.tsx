import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import type { Crumb } from '@/lib/seo';

/** Visible breadcrumb trail. The last item is the current page. In-hub links use next/link. */
export function Breadcrumbs({ items }: { readonly items: readonly Crumb[] }) {
  if (items.length === 0) return null;
  return (
    <nav aria-label="Breadcrumb" data-pagefind-ignore="all" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          const external = /^https?:/.test(item.href);
          return (
            <li key={`${item.href}:${item.label}`} className="inline-flex items-center gap-1.5">
              {index > 0 && <ChevronRight className="size-3.5" aria-hidden="true" />}
              {last ? (
                <span aria-current="page" className="font-medium text-foreground">
                  {item.label}
                </span>
              ) : external ? (
                <a href={item.href} className="hover:text-foreground hover:underline">
                  {item.label}
                </a>
              ) : (
                <Link href={item.href} className="hover:text-foreground hover:underline">
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
