import { buildSitemap } from '@chirag127/seo';
import type { MetadataRoute } from 'next';
import { pageHref } from '@/lib/pagination';
import { getAllPosts } from '@/lib/posts';
import { categoryPageParams, filledSubcategories, homePageParams, subcategoryPageParams } from '@/lib/routes';
import { hubPath } from '@/lib/seo';
import { ORIGIN_URL } from '@/lib/site';
import { CATEGORIES } from '@/lib/taxonomy';

export const dynamic = 'force-static';

// Served at /blog/learn/sitemap.xml. robots.txt lives on the oriz.in root site and lists this sitemap.
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const paths = [
    '/',
    ...homePageParams().map(({ n }) => pageHref('/', Number(n))),
    ...CATEGORIES.map((category) => `/${category.slug}/`),
    ...categoryPageParams().map(({ slug, n }) => pageHref(`/${slug}/`, Number(n))),
    ...filledSubcategories().map(({ category, sub }) => `/${category}/${sub}/`),
    ...subcategoryPageParams().map(({ slug, sub, n }) => pageHref(`/${slug}/${sub}/`, Number(n))),
  ];
  return buildSitemap(
    [
      ...paths.map((path) => ({ path: hubPath(path), changeFrequency: 'weekly' as const })),
      ...posts.map((post) => ({ path: hubPath(`/${post.slug}/`), lastModified: post.updated })),
    ],
    { baseUrl: ORIGIN_URL },
  );
}
