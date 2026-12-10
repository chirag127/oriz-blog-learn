import { AdSlot } from '@chirag127/ads';
import { JsonLd } from '@chirag127/seo';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { paginate } from '@/lib/pagination';
import type { PostSummary } from '@/lib/posts';
import { breadcrumbJsonLd, type Crumb } from '@/lib/seo';
import { PAGE_SIZE } from '@/lib/site';
import { Breadcrumbs } from './Breadcrumbs';
import { Pagination } from './Pagination';
import { PostCard } from './PostCard';

export interface ChipLink {
  readonly label: string;
  readonly href: string;
  readonly count: number;
}

interface ListingProps {
  readonly title: string;
  readonly description: string;
  readonly crumbs: readonly Crumb[];
  readonly posts: readonly PostSummary[];
  readonly page: number;
  /** In-hub path of page 1, for example `/exams/`. */
  readonly baseHref: string;
  readonly chips?: readonly ChipLink[];
  readonly intro?: ReactNode;
}

/** Paginated post listing used by the hub home, category and subcategory pages. */
export function Listing({ title, description, crumbs, posts, page, baseHref, chips = [], intro }: ListingProps) {
  const slice = paginate(posts, page, PAGE_SIZE);
  return (
    <div className="mx-auto w-full max-w-5xl">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumbs items={crumbs} />
      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">{title}</h1>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-muted-foreground">{description}</p>
        {slice.totalPages > 1 && (
          <p className="mt-1 text-sm text-muted-foreground">
            Page {slice.currentPage} of {slice.totalPages}
          </p>
        )}
      </header>
      {intro}
      {chips.length > 0 && (
        <nav aria-label="Topics" className="mb-6 flex flex-wrap gap-2">
          {chips.map((chip) =>
            chip.count > 0 ? (
              <Link
                key={chip.href}
                href={chip.href}
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm transition-colors hover:bg-accent"
              >
                {chip.label}
                <span className="text-xs tabular-nums text-muted-foreground">{chip.count}</span>
              </Link>
            ) : (
              <span
                key={chip.href}
                className="inline-flex items-center rounded-full border border-dashed px-3 py-1 text-sm text-muted-foreground"
                title="Guides coming soon"
              >
                {chip.label}
              </span>
            ),
          )}
        </nav>
      )}
      {slice.items.length === 0 ? (
        <p className="rounded-lg border border-dashed p-6 text-sm text-muted-foreground">
          Guides for this topic are being written. Check back soon.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {slice.items.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
      <Pagination baseHref={baseHref} currentPage={slice.currentPage} totalPages={slice.totalPages} />
      <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_INPAGE ?? ''} />
    </div>
  );
}
