import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { estateTools } from '@/data/estateTools';
import { siteConfig } from '@/data/site';
import { breadcrumbSchema } from '@/lib/schema';
import { ToolContent } from './ToolContent';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.values(estateTools).map(({ slug }) => ({ slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = Object.values(estateTools).find(t => t.slug === slug);
  if (!tool) return {};
  const path = `/tools/${tool.slug}/`;
  return {
    title: tool.title,
    description: tool.description,
    alternates: { canonical: path },
    openGraph: { title: tool.title, description: tool.description, type: 'website', url: siteConfig.url + path, locale: 'en_GB' },
  };
}

export default async function EstateToolPage({ params }: Props) {
  const { slug } = await params;
  const row = Object.entries(estateTools).find(([, t]) => t.slug === slug);
  if (!row) notFound();
  const [id, tool] = row;
  const crumbs = breadcrumbSchema([{ label: 'Tools', href: '/tools/' }, { label: tool.title, href: `/tools/${tool.slug}/` }]);
  return <>
    <Header />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
    <main id="main-content" data-edition-page="tools">
      <section data-edition-hero data-directory-hero>
        <div className="container-width">
          <p className="eyebrow"><Link href="/tools/">Free estate planning tools</Link> / England and Wales</p>
          <h1>{tool.title}</h1>
          <p className="body-lg">{tool.description}</p>
        </div>
      </section>
      <div className="container-width">
        <div className="estate-tool-detail edition-tool-embed">
          <ToolContent id={id} />
          <section className="estate-tool-notes" aria-label="Assumptions and next steps">
            <h2>How to use the result</h2>
            <p>{tool.guidance}</p>
            <p>No contact details are required. The tool is for general information, not personalised advice.</p>
            <ul><li><a href={tool.source}>{tool.sourceLabel}</a></li><li><Link href={tool.guide}>{tool.guideLabel}</Link></li><li><Link href={tool.service}>{tool.serviceLabel}</Link></li></ul>
          </section>
        </div>
      </div>
      <div className="container-width tools-contact-wrap"><div className="tools-contact">
        <div><h2>Need to talk it through?</h2><p>You can ask for an introduction to an independent provider. They explain the scope and charge you directly.</p></div>
        <Link className="btn-primary" href="/contact/#enquiry">Request an introduction</Link>
      </div></div>
    </main>
    <Footer />
  </>;
}
