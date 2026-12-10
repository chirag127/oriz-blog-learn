import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { pageHref } from '@/lib/pagination';

interface PaginationProps {
  readonly baseHref: string;
  readonly currentPage: number;
  readonly totalPages: number;
}

export function Pagination({ baseHref, currentPage, totalPages }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  const prevHref = currentPage > 1 ? pageHref(baseHref, currentPage - 1) : null;
  const nextHref = currentPage < totalPages ? pageHref(baseHref, currentPage + 1) : null;

  return (
    <nav aria-label="Pagination" className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
      <div>
        {prevHref ? (
          <Link
            href={prevHref}
            className="inline-flex h-9 items-center gap-1 rounded-md border px-3 text-sm font-medium hover:bg-accent"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
            Previous
          </Link>
        ) : (
          <span className="inline-flex h-9 items-center gap-1 rounded-md border px-3 text-sm text-muted-foreground opacity-50">
            <ChevronLeft className="size-4" aria-hidden="true" />
            Previous
          </span>
        )}
      </div>

      <ol className="flex items-center gap-1">
        {pages.map((page) => {
          const active = page === currentPage;
          return (
            <li key={page}>
              <Link
                href={pageHref(baseHref, page)}
                aria-current={active ? 'page' : undefined}
                className={
                  active
                    ? 'inline-flex size-9 items-center justify-center rounded-md bg-primary text-sm font-medium text-primary-foreground'
                    : 'inline-flex size-9 items-center justify-center rounded-md border text-sm hover:bg-accent'
                }
              >
                {page}
              </Link>
            </li>
          );
        })}
      </ol>

      <div>
        {nextHref ? (
          <Link
            href={nextHref}
            className="inline-flex h-9 items-center gap-1 rounded-md border px-3 text-sm font-medium hover:bg-accent"
          >
            Next
            <ChevronRight className="size-4" aria-hidden="true" />
          </Link>
        ) : (
          <span className="inline-flex h-9 items-center gap-1 rounded-md border px-3 text-sm text-muted-foreground opacity-50">
            Next
            <ChevronRight className="size-4" aria-hidden="true" />
          </span>
        )}
      </div>
    </nav>
  );
}
