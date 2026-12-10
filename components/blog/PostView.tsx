import { AdSlot } from '@chirag127/ads';
import { articleJsonLd, faqPageJsonLd, JsonLd, type JsonLdObject } from '@chirag127/seo';
import { CalendarCheck, ExternalLink, UserRound } from 'lucide-react';
import { mdxComponents } from '@/components/mdx';
import { extractFaqFromMarkdown } from '@/lib/faq';
import { extractGlossaryForText } from '@/lib/glossary';
import { compilePost } from '@/lib/mdx';
import { getAllPosts, type Post, toSummary } from '@/lib/posts';
import { selectRelatedPosts } from '@/lib/related';
import { breadcrumbJsonLd, hubCrumbs, hubPath } from '@/lib/seo';
import { ORIGIN_URL, SITE_CONFIG } from '@/lib/site';
import { findCategory, findSubcategory } from '@/lib/taxonomy';
import { Breadcrumbs } from './Breadcrumbs';
import { GlossaryBox, RelatedPosts, TldrBox } from './PostExtras';
import { InlineToc, SidebarToc } from './Toc';

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

/** One article: breadcrumbs, TL;DR, in-content TOC, MDX body, key terms, sources, related posts, right TOC. */
export async function PostView({ post }: { readonly post: Post }) {
  const all = getAllPosts();
  const { Content, toc } = await compilePost(post.body, post.file);
  const category = findCategory(post.category);
  const subcategory = findSubcategory(post.category, post.subcategory);
  const crumbs = hubCrumbs(
    { label: category?.title ?? post.category, href: `/${post.category}/` },
    { label: subcategory?.title ?? post.subcategory, href: `/${post.category}/${post.subcategory}/` },
    { label: post.title, href: `/${post.slug}/` },
  );
  const related = selectRelatedPosts(post, all, 4).map(toSummary);
  const glossary = extractGlossaryForText(post.body, 12);
  const faq = extractFaqFromMarkdown(post.body);

  const jsonLd: JsonLdObject[] = [
    articleJsonLd({
      headline: post.title,
      description: post.description,
      url: `${ORIGIN_URL}${hubPath(`/${post.slug}/`)}`,
      datePublished: post.published,
      dateModified: post.updated,
      authorName: post.author,
      authorUrl: 'https://oriz.in/about/',
      publisherName: 'Oriz',
      image: new URL(SITE_CONFIG.defaultOgImage ?? 'og-default.svg', SITE_CONFIG.url).href,
    }),
    breadcrumbJsonLd(crumbs),
  ];
  if (faq.length > 0) jsonLd.push(faqPageJsonLd(faq));

  return (
    <div className="mx-auto flex w-full max-w-6xl gap-8">
      <article className="min-w-0 flex-1" data-pagefind-body="">
        <JsonLd data={jsonLd} />
        <Breadcrumbs items={crumbs} />
        <header>
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">{post.title}</h1>
          <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{post.description}</p>
          <div
            data-pagefind-ignore="all"
            className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground"
          >
            <span className="inline-flex items-center gap-1.5">
              <UserRound className="size-4" aria-hidden="true" />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarCheck className="size-4" aria-hidden="true" />
              Last checked <time dateTime={post.lastChecked}>{post.lastChecked}</time>
            </span>
            <span>
              Updated <time dateTime={post.updated}>{post.updated}</time>
            </span>
            <span>{post.readingMinutes} min read</span>
          </div>
        </header>

        <TldrBox text={post.tldr} />
        <InlineToc items={toc} />

        <div className="article-body">
          <Content components={mdxComponents} />
        </div>

        <GlossaryBox entries={glossary} />

        <section aria-labelledby="sources-heading" data-pagefind-ignore="all" className="mt-10 border-t pt-6">
          <h2 id="sources-heading" className="text-base font-semibold text-foreground">
            Sources
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Checked on {post.lastChecked}. Rules and fees change; confirm on the official page before you act.
          </p>
          <ol className="mt-3 space-y-1.5 text-sm">
            {post.sources.map((source) => (
              <li key={source} className="flex items-start gap-2">
                <ExternalLink className="mt-1 size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                <a
                  href={source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all text-muted-foreground hover:text-foreground hover:underline"
                >
                  {hostOf(source)}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        {!post.sensitive && <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_INPAGE ?? ''} />}
        <RelatedPosts posts={related} />
      </article>
      <SidebarToc items={toc} />
    </div>
  );
}
