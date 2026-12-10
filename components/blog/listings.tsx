import type { Metadata } from 'next';
import { pageHref } from '@/lib/pagination';
import { getAllPosts, postsInCategory, postsInSubcategory, toSummary } from '@/lib/posts';
import { hubCrumbs, pageMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site';
import { CATEGORIES, type Category, findCategory, findSubcategory } from '@/lib/taxonomy';
import { Listing } from './Listing';

function pagedTitle(title: string, page: number): string {
  return page > 1 ? `${title} (page ${page})` : title;
}

export function HomeListing({ page }: { readonly page: number }) {
  const posts = getAllPosts();
  return (
    <Listing
      title="Learn: exams, study skills, languages, science and culture"
      description={SITE_CONFIG.description ?? ''}
      crumbs={hubCrumbs()}
      posts={posts.map(toSummary)}
      page={page}
      baseHref="/"
      chips={CATEGORIES.map((category) => ({
        label: category.title,
        href: `/${category.slug}/`,
        count: postsInCategory(category.slug).length,
      }))}
    />
  );
}

export function homeMetadata(page: number, placeholder = false): Metadata {
  return pageMetadata({
    title: pagedTitle('Learn: exams, study skills, languages, science and culture', page),
    description: SITE_CONFIG.description ?? '',
    path: pageHref('/', page),
    noindex: placeholder,
  });
}

export function CategoryListing({ category, page }: { readonly category: Category; readonly page: number }) {
  const posts = postsInCategory(category.slug);
  return (
    <Listing
      title={category.title}
      description={category.description}
      crumbs={hubCrumbs({ label: category.title, href: `/${category.slug}/` })}
      posts={posts.map(toSummary)}
      page={page}
      baseHref={`/${category.slug}/`}
      chips={category.subcategories.map((sub) => ({
        label: sub.title,
        href: `/${category.slug}/${sub.slug}/`,
        count: postsInSubcategory(category.slug, sub.slug).length,
      }))}
    />
  );
}

export function categoryMetadata(slug: string, page: number, placeholder = false): Metadata {
  const category = findCategory(slug);
  if (!category) return {};
  return pageMetadata({
    title: pagedTitle(category.title, page),
    description: category.description,
    path: placeholder ? `/${slug}/` : pageHref(`/${slug}/`, page),
    noindex: placeholder,
  });
}

export function SubcategoryListing({
  categorySlug,
  subSlug,
  page,
}: {
  readonly categorySlug: string;
  readonly subSlug: string;
  readonly page: number;
}) {
  const category = findCategory(categorySlug);
  const sub = findSubcategory(categorySlug, subSlug);
  if (!category || !sub) throw new Error(`Unknown subcategory ${categorySlug}/${subSlug}`);
  return (
    <Listing
      title={sub.title}
      description={sub.description}
      crumbs={hubCrumbs(
        { label: category.title, href: `/${category.slug}/` },
        { label: sub.title, href: `/${category.slug}/${sub.slug}/` },
      )}
      posts={postsInSubcategory(categorySlug, subSlug).map(toSummary)}
      page={page}
      baseHref={`/${category.slug}/${sub.slug}/`}
    />
  );
}

export function subcategoryMetadata(
  categorySlug: string,
  subSlug: string,
  page: number,
  placeholder = false,
): Metadata {
  const category = findCategory(categorySlug);
  const sub = findSubcategory(categorySlug, subSlug);
  if (!category || !sub) return {};
  const base = `/${categorySlug}/${subSlug}/`;
  return pageMetadata({
    title: pagedTitle(`${sub.title}: ${category.title}`, page),
    description: sub.description,
    path: placeholder ? base : pageHref(base, page),
    noindex: placeholder,
  });
}
