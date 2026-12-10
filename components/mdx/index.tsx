import type { MDXComponents } from 'mdx/types';
import Link from 'next/link';
import type { AnchorHTMLAttributes, HTMLAttributes, TableHTMLAttributes } from 'react';
import { getAllPosts } from '@/lib/posts';
import { Callout } from './Callout';
import { Chart } from './Chart';
import { Mermaid } from './Mermaid';
import { Term } from './Term';
import { ToolLink } from './ToolLink';

function MdxLink({ href = '', children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  // Rewrite flat post links `/blog/<slug>/` to stay inside this hub when they target our posts,
  // while leaving cross-hub links like `/blog/tax/` as full navigation links on oriz.in.
  if (href.startsWith('http://') || href.startsWith('https://')) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  }
  if (href.startsWith('#')) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  }
  if (href.startsWith('/blog/learn/')) {
    const internal = href.slice('/blog/learn'.length) || '/';
    return (
      <Link href={internal} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}

function MdxTable({ children, ...props }: TableHTMLAttributes<HTMLTableElement>) {
  return (
    <div className="my-6 w-full overflow-x-auto rounded-lg border">
      <table className="m-0 w-full border-collapse text-left text-sm" {...props}>
        {children}
      </table>
    </div>
  );
}

function MdxPre({ children, ...props }: HTMLAttributes<HTMLPreElement>) {
  return (
    <pre className="my-6 overflow-x-auto rounded-lg border bg-muted p-4 text-xs leading-relaxed" {...props}>
      {children}
    </pre>
  );
}

let knownSlugs: ReadonlySet<string> | null = null;

/** Slugs of this hub's posts, read once at build time. */
function hubSlugs(): ReadonlySet<string> {
  knownSlugs ??= new Set(getAllPosts().map((post) => post.slug));
  return knownSlugs;
}

function SmartLink({ href = '', children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  // Content links use flat `/blog/<slug>/`. When `<slug>` is a post in this hub, link to `/blog/learn/<slug>/`
  // with next/link (basePath is added). Other `/blog/...` links (other hubs) stay plain links on oriz.in.
  const match = /^\/blog\/([a-z0-9-]+)\/?$/i.exec(href);
  const slug = match?.[1];
  if (slug && hubSlugs().has(slug)) {
    return (
      <Link href={`/${slug}/`} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <MdxLink href={href} {...props}>
      {children}
    </MdxLink>
  );
}

export const mdxComponents: MDXComponents = {
  a: SmartLink,
  table: MdxTable,
  pre: MdxPre,
  Callout,
  Chart,
  Mermaid,
  Term,
  ToolLink,
};
