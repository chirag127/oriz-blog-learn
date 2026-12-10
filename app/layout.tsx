import { themeInitScript } from '@chirag127/layout';
import { buildMetadata } from '@chirag127/seo';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { BlogShell } from '@/components/shell/BlogShell';
import { buildFooterColumns, buildHubNav } from '@/lib/nav';
import { SITE_CONFIG } from '@/lib/site';
import './globals.css';

export const metadata: Metadata = buildMetadata({ site: SITE_CONFIG });

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  colorScheme: 'light dark',
};

const BRAND_ICON = (
  <span
    className="grid size-7 place-items-center rounded-md bg-primary text-[11px] font-bold text-primary-foreground"
    aria-hidden="true"
  >
    LRN
  </span>
);

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  const year = new Date().getFullYear();
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: tiny theme init script from the kit prevents a flash */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-svh antialiased">
        <BlogShell
          nav={buildHubNav()}
          brandIcon={BRAND_ICON}
          footer={{
            brandName: 'Oriz Learn',
            tagline:
              'Plain-English guides to exams, study skills, languages, science, space, history, culture and reading. Free, with sources on every page.',
            columns: buildFooterColumns(),
            bottom: `© ${year} Oriz by Chirag Singhal. Content checked against official sources on the date shown on each page.`,
          }}
        >
          {children}
        </BlogShell>
      </body>
    </html>
  );
}
