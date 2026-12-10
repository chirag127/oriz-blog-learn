import type { SiteConfig } from '@chirag127/seo';

export const HUB_SLUG = 'learn' as const;
export const BASE_PATH = '/blog/learn' as const;
export const ORIGIN_URL = 'https://oriz.in' as const;
export const HUB_URL = `${ORIGIN_URL}${BASE_PATH}/` as const;

export const SITE_CONFIG: SiteConfig = {
  name: 'Oriz Learn',
  url: HUB_URL,
  tagline: 'Exams, study skills, languages, science, space, history, culture and reading.',
  description:
    'Plain-English guides to exams, study skills, English, languages, science and space, history, culture and festivals, and books and reading on oriz.in.',
  locale: 'en_IN',
  defaultOgImage: 'og-default.svg',
  logoPath: 'favicon.svg',
  icons: {
    icon: [{ url: `${BASE_PATH}/favicon.svg`, type: 'image/svg+xml' }],
  },
  manifest: false,
};

export const PAGE_SIZE = 12;
export const MAX_WORKER_FILES = 19_000;
export const JS_BUDGET_KB = 300;
