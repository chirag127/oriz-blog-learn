import { BookOpen } from 'lucide-react';
import Link from 'next/link';
import type { PostSummary } from '@/lib/posts';
import { findCategory, findSubcategory } from '@/lib/taxonomy';

interface PostCardProps {
  readonly post: PostSummary;
}

export function PostCard({ post }: PostCardProps) {
  const category = findCategory(post.category);
  const subcategory = findSubcategory(post.category, post.subcategory);

  return (
    <article className="group flex flex-col justify-between rounded-lg border bg-card p-5 transition-colors hover:border-foreground/25">
      <div>
        <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          {post.type === 'pillar' && (
            <span className="inline-flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 font-medium text-primary-foreground">
              <BookOpen className="size-3" aria-hidden="true" />
              Pillar guide
            </span>
          )}
          {category && (
            <Link href={`/${category.slug}/`} className="hover:text-foreground hover:underline">
              {category.title}
            </Link>
          )}
          {subcategory && (
            <>
              <span aria-hidden="true">/</span>
              <Link href={`/${post.category}/${subcategory.slug}/`} className="hover:text-foreground hover:underline">
                {subcategory.title}
              </Link>
            </>
          )}
        </div>

        <h2 className="text-lg font-semibold leading-snug tracking-tight text-foreground">
          <Link href={`/${post.slug}/`} className="hover:underline">
            {post.title}
          </Link>
        </h2>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{post.description}</p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t pt-3 text-xs text-muted-foreground">
        <time dateTime={post.updated}>Updated {post.updated}</time>
        <span aria-hidden="true">·</span>
        <span>{post.readingMinutes} min read</span>
      </div>
    </article>
  );
}
