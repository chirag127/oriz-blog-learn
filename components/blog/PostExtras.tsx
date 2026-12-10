import { BookMarked, Sparkles } from 'lucide-react';
import Link from 'next/link';
import type { GlossaryEntry } from '@/lib/glossary';
import type { PostSummary } from '@/lib/posts';

export function TldrBox({ text }: { readonly text: string }) {
  if (!text) return null;
  return (
    <section aria-label="TL;DR summary" className="my-6 rounded-lg border bg-card p-4 shadow-2xs">
      <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        <Sparkles className="size-3.5" aria-hidden="true" />
        TL;DR
      </p>
      <p className="text-sm leading-relaxed text-foreground">{text}</p>
    </section>
  );
}

export function GlossaryBox({ entries }: { readonly entries: readonly GlossaryEntry[] }) {
  if (entries.length === 0) return null;
  return (
    <section
      aria-labelledby="post-glossary-heading"
      data-pagefind-ignore="all"
      className="mt-10 rounded-lg border bg-card p-5"
    >
      <h2 id="post-glossary-heading" className="flex items-center gap-2 text-base font-semibold text-foreground">
        <BookMarked className="size-4" aria-hidden="true" />
        Key terms in this guide
      </h2>
      <p className="mt-1 text-xs text-muted-foreground">
        Select any dotted term in the article for an inline definition, or review them here.
      </p>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2">
        {entries.map((entry) => (
          <div key={entry.term} className="rounded-md border bg-background p-3">
            <dt className="text-sm font-semibold text-foreground">
              {entry.term} <span className="font-normal text-xs text-muted-foreground">({entry.short})</span>
            </dt>
            <dd className="mt-1 text-xs leading-relaxed text-muted-foreground">{entry.definition}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function RelatedPosts({ posts }: { readonly posts: readonly PostSummary[] }) {
  if (posts.length === 0) return null;
  return (
    <section aria-labelledby="related-posts-heading" data-pagefind-ignore="all" className="mt-10 border-t pt-8">
      <h2 id="related-posts-heading" className="text-lg font-semibold text-foreground">
        Related guides in Learn
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/${post.slug}/`}
            className="group rounded-lg border bg-card p-4 transition-colors hover:border-foreground/30 hover:bg-accent"
          >
            <p className="text-xs font-medium text-muted-foreground">
              {post.type === 'pillar' ? 'Pillar guide' : 'Guide'} · {post.readingMinutes} min read
            </p>
            <p className="mt-1 font-medium text-foreground group-hover:underline">{post.title}</p>
            <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{post.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
