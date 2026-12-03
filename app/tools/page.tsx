import { withPageSeo } from '@/lib/pageMetadata';
import type { Metadata } from 'next';
import { siteConfig } from '@/data/site';
import { ToolsPageClient } from './ToolsPageClient';

export const metadata: Metadata = withPageSeo("/tools/", {
  title: 'Estate Planning Calculators for London Residents | Free Tools',
  description: 'Free tools and guides on inheritance tax, intestacy, LPA costs, probate fees, residential care funding and will reviews. Built for London estates.',
  alternates: { canonical: '/tools/' },
  openGraph: {
    type: 'website',
    url: `${siteConfig.url}/tools/`,
    siteName: siteConfig.name,
    title: 'Estate Planning Calculators for London Residents',
    description: 'Free tools and guides covering IHT, intestacy, LPAs, probate, care costs, and will reviews.',
    locale: 'en_GB',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Estate Planning Calculators for London Residents',
    description: 'Free tools and guides covering IHT, intestacy, LPAs, probate, care costs, and will reviews.',
  },
  robots: { index: true, follow: true },
});

export default function ToolsPage() {
  return <ToolsPageClient />;
}
