import { breadcrumbListJsonLd, buildMetadata, type JsonLdObject, type PageInput } from '@chirag127/seo';
import type { Metadata } from 'next';
import { BASE_PATH, ORIGIN_URL, SITE_CONFIG } from './site';

export interface Crumb {
  readonly label: string;
  /** In-hub path such as `/exams/`, or an absolute URL. */
  readonly href: string;
}

/** Absolute site path (with the base path) for an in-hub path: `/exams/` becomes `/blog/learn/exams/`. */
export function hubPath(path: string): string {
  if (/^https?:/.test(path)) return path;
  return `${BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;
}

export function pageMetadata(page: Omit<PageInput, 'path'> & { readonly path: string }): Metadata {
  return buildMetadata({ site: SITE_CONFIG, page: { ...page, path: hubPath(page.path) } });
}

/** oriz.in Blog > Learn > ... trail. */
export function hubCrumbs(...rest: Crumb[]): Crumb[] {
  return [{ label: 'Blog', href: `${ORIGIN_URL}/blog/` }, { label: 'Learn', href: '/' }, ...rest];
}

export function breadcrumbJsonLd(crumbs: readonly Crumb[]): JsonLdObject {
  return breadcrumbListJsonLd(
    crumbs.map((crumb) => ({ name: crumb.label, url: hubPath(crumb.href) })),
    ORIGIN_URL,
  );
}
