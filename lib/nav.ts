import type { FooterColumn, NavGroup, SiteNav } from '@chirag127/layout';
import { getAllPosts } from './posts';
import { CATEGORIES } from './taxonomy';

/** Left sidebar: this hub's categories, each with the subcategories that have posts. Built at build time. */
export function buildHubNav(): SiteNav {
  const posts = getAllPosts();
  const groups: NavGroup[] = CATEGORIES.map((category) => {
    const inCategory = posts.filter((post) => post.category === category.slug);
    return {
      title: category.title,
      hub: { title: `All of ${category.title.toLowerCase()}`, href: `/${category.slug}/`, badge: inCategory.length },
      items: category.subcategories
        .map((sub) => ({
          sub,
          count: inCategory.filter((post) => post.subcategory === sub.slug).length,
        }))
        .filter(({ count }) => count > 0)
        .map(({ sub, count }) => ({ title: sub.title, href: `/${category.slug}/${sub.slug}/`, badge: count })),
    };
  });
  return {
    label: 'Learn hub',
    items: [{ title: 'Learn home', href: '/' }],
    groups,
    bottomItems: [{ title: 'All oriz.in blogs', href: 'https://oriz.in/blog/' }],
  };
}

export function buildFooterColumns(): FooterColumn[] {
  return [
    {
      title: 'Learn categories',
      items: CATEGORIES.map((category) => ({ title: category.title, href: `/${category.slug}/` })),
    },
    {
      title: 'More from oriz.in',
      items: [
        { title: 'All blogs', href: 'https://oriz.in/blog/' },
        { title: 'Free tools', href: 'https://oriz.in/tools/' },
        { title: 'Privacy policy', href: 'https://oriz.in/legal/privacy/' },
        { title: 'Source code (MIT)', href: 'https://github.com/chirag127/oriz-blog-learn' },
      ],
    },
  ];
}
