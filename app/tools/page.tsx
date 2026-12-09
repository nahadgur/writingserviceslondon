import { withPageSeo } from '@/lib/pageMetadata';
import type { Metadata } from 'next';
import { siteConfig } from '@/data/site';
import { ToolsPageClient } from './ToolsPageClient';

export const metadata: Metadata = withPageSeo("/tools/", {
  title: 'Estate Planning Calculators for London Residents | Free Tools',
  description: 'Free calculators and checklists for will writing costs, inheritance tax, estate values, lasting powers of attorney and executor duties.',
  alternates: { canonical: '/tools/' },
  openGraph: {
    type: 'website',
    url: `${siteConfig.url}/tools/`,
    siteName: siteConfig.name,
    title: 'Estate Planning Calculators for London Residents',
    description: 'Check will costs, estimate estate value and work through LPA and executor checklists.',
    locale: 'en_GB',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Estate Planning Calculators for London Residents',
    description: 'Check will costs, estimate estate value and work through LPA and executor checklists.',
  },
  robots: { index: true, follow: true },
});

export default function ToolsPage() {
  return <ToolsPageClient />;
}
