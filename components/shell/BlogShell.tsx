'use client';

import { AdsProvider } from '@chirag127/ads';
import { Analytics, ConsentBanner, ConsentSettingsButton } from '@chirag127/consent';
import {
  SiteShell as KitShell,
  orizSections,
  orizSettingsHref,
  type SiteFooterProps,
  type SiteNav,
} from '@chirag127/layout';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { BASE_PATH } from '@/lib/site';

interface BlogShellProps {
  readonly nav: SiteNav;
  readonly footer: Omit<SiteFooterProps, 'linkComponent'>;
  readonly brandIcon: ReactNode;
  readonly children: ReactNode;
}

const SECTIONS = orizSections('https://oriz.in');
const SETTINGS_HREF = orizSettingsHref('https://oriz.in');

/**
 * Client wrapper around the @chirag127/layout shell, @chirag127/consent and @chirag127/ads.
 * Uses Next.js Link for in-hub routes and wires Pagefind search to `${BASE_PATH}/pagefind/`.
 */
export function BlogShell({ nav, footer, brandIcon, children }: BlogShellProps) {
  const pathname = usePathname() ?? '/';
  const router = useRouter();

  const onSearchNavigate = (url: string): void => {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      window.location.assign(url);
      return;
    }
    const stripped = url.startsWith(BASE_PATH) ? url.slice(BASE_PATH.length) || '/' : url;
    router.push(stripped);
  };

  return (
    <AdsProvider
      enabled={process.env.NEXT_PUBLIC_ADS_ENABLED}
      client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT}
      autoAds={false}
    >
      <div className="oriz-shell">
        <KitShell
          brand={{ name: 'Oriz Learn', href: '/', icon: brandIcon }}
          sections={SECTIONS}
          settingsHref={SETTINGS_HREF}
          nav={nav}
          currentPath={pathname}
          linkComponent={Link}
          contentWidth="full"
          mainClassName="max-w-6xl"
          search={{
            bundlePath: `${BASE_PATH}/pagefind/`,
            placeholder: 'Search learn guides...',
            // Short on purpose: the md:w-56 header button wraps longer labels onto two lines.
            label: 'Search guides',
            onNavigate: onSearchNavigate,
          }}
          sidebarFooter={
            <div className="border-t border-sidebar-border pt-2">
              <ConsentSettingsButton className="w-full rounded-md px-2 py-1.5 text-left text-xs text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
                Privacy choices
              </ConsentSettingsButton>
            </div>
          }
          footer={footer}
        >
          {children}
        </KitShell>
      </div>
      <Analytics
        cloudflareToken={process.env.NEXT_PUBLIC_CF_BEACON_TOKEN}
        ga4Id={process.env.NEXT_PUBLIC_GA4_ID}
        clarityId={process.env.NEXT_PUBLIC_CLARITY_ID}
        posthog={
          process.env.NEXT_PUBLIC_POSTHOG_KEY && process.env.NEXT_PUBLIC_POSTHOG_HOST
            ? { key: process.env.NEXT_PUBLIC_POSTHOG_KEY, host: process.env.NEXT_PUBLIC_POSTHOG_HOST }
            : undefined
        }
      />
      <ConsentBanner privacyHref="https://oriz.in/legal/privacy/" />
    </AdsProvider>
  );
}
