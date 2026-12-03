import { withPageSeo } from '@/lib/pageMetadata';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { siteConfig } from '@/data/site';

export const metadata: Metadata = withPageSeo("/terms/", {
  title: 'Terms of use',
  description:
    'Terms of use for Will Writing Services London, an introduction service. Independent providers set the terms and fees for their work.',
  alternates: { canonical: '/terms/' },
  robots: { index: true, follow: true },
});

const LAST_REVIEWED = '4 May 2026';

export default function TermsPage() {
  return (
    <>
      <Header />
      <main data-edition-page="terms" id="main-content" className="flex-grow" style={{ background: 'var(--parchment)' }}>
        <section data-edition-hero style={{ background: 'var(--ink)', color: '#fff' }}>
          <div className="container-width pt-8 pb-12">
            <p className="eyebrow mb-4" style={{ color: "rgba(255,255,255,0.76)" }}>Legal — terms of use</p>
            <h1
              style={{
                fontFamily: 'var(--font-inter), Arial, sans-serif',
                fontSize: 'clamp(36px, 5vw, 64px)',
                fontWeight: 400,
                letterSpacing: '-0.01em',
                lineHeight: 1.05,
                color: '#fff',
              }}
              className="mb-4"
            >
              Terms of <em style={{ color: 'var(--brand)' }}>use</em>
            </h1>
            <p
              className="max-w-2xl"
              style={{
                fontFamily: 'var(--font-inter), Arial, sans-serif',
                fontWeight: 400,
                fontSize: 17,
                lineHeight: 1.65,
                color: 'rgba(255,255,255,0.72)',
              }}
            >
              The rules that apply when you use this site or instruct us to do work. Plain English wherever possible.
            </p>
            <p
              className="mt-4"
              style={{
                fontFamily: 'var(--font-inter), Arial, sans-serif',
                fontSize: 11,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: "rgba(255,255,255,0.76)",
              }}
            >
              Last reviewed · {LAST_REVIEWED}
            </p>
          </div>
        </section>

        <section className="container-width py-8">
          <Breadcrumbs items={[{ label: 'Terms' }]} />

          <article
            className="max-w-3xl mx-auto"
            style={{
              fontFamily: 'var(--font-inter), Arial, sans-serif',
              fontWeight: 400,
              fontSize: 16,
              lineHeight: 1.75,
              color: 'rgba(28,24,20,0.85)',
            }}
          >
            <Section title="1. About these terms">
              <p>
                These terms govern your use of {siteConfig.url.replace(/https?:\/\//, '')} and our introduction service. By using the site or submitting an enquiry, you agree to these terms. If you don&apos;t agree, please don&apos;t use the service.
              </p>
              <p>
                We may update these terms from time to time. The &quot;Last reviewed&quot; date at the top of the page reflects the most recent change. Continued use of the site after changes means you accept the updated terms.
              </p>
            </Section>

            <Section title="2. What we are">
              <p>
                {siteConfig.name} is an introduction service for London. We do not take formal will instructions, draft your documents or provide legal advice.
              </p>
              <p>
                <strong>We are not a firm of solicitors.</strong> If you agree to proceed, you instruct the independent provider directly. They are responsible for the services they agree to deliver.
              </p>
            </Section>

            <Section title="3. Quotes and fees">
              <p>
                The independent provider sets and charges their own fees. Ask for their written terms, the total price and any separate registration or other third-party charges before you instruct them. Sending us an enquiry does not commit you to paying for or instructing the provider.
              </p>
            </Section>

            <Section title="4. No legal advice">
              <p>
                Nothing on this site — including service descriptions, blog articles, location guides, or worked examples — constitutes legal advice. Content is general information only. Estate planning is highly personal and depends on your specific circumstances; only a qualified will writer or solicitor who has reviewed your full situation can advise you.
              </p>
              <p>
                Worked examples and case studies are illustrative composites based on typical situations. Names, figures, and outcomes are representative, not specific to a particular client unless explicitly stated otherwise.
              </p>
            </Section>

            <Section title="5. Your responsibilities">
              <p>When you use the service, you confirm that:</p>
              <ul>
                <li>You are at least 18 years old.</li>
                <li>The information you provide in the enquiry form is accurate and complete to the best of your knowledge.</li>
                <li>You confirm you want us to respond and can share your details with an independent provider for the introduction, as explained in the privacy notice.</li>
                <li>You will not use the site to submit malicious, abusive, or fraudulent enquiries, or to attempt to interfere with the site&apos;s operation.</li>
              </ul>
            </Section>

            <Section title="6. Our responsibilities to you">
              <p>
                We handle the introduction. The provider is responsible for the work under the terms you agree with them. Before proceeding, ask them to explain:
              </p>
              <ul>
                <li>Who will carry out the work and what it will cost.</li>
                <li>How they take your instructions, draft documents and handle any revisions.</li>
                <li>How they will explain signing and witnessing requirements.</li>
                <li>What happens to your original documents and how you can retrieve them.</li>
                <li>Their complaints process.</li>
              </ul>
              <p>
                Ask the provider about concerns with their work. Please contact us separately if your concern is about the website or how we handled your introduction.
              </p>
            </Section>

            <Section title="7. Limitation of liability">
              <p>
                Nothing in this section affects your statutory rights under the Consumer Rights Act 2015, which require us to carry out our service with reasonable care and skill. Subject to that, and to the extent permitted by law, we are not liable for:
              </p>
              <ul>
                <li>Loss caused by information you gave us that was inaccurate or incomplete.</li>
                <li>Loss arising from reliance on general information published on this site.</li>
                <li>Indirect or consequential losses (lost income, lost opportunity, etc.).</li>
              </ul>
              <p>
                Nothing in these terms excludes or limits liability for fraud, fraudulent misrepresentation, death or personal injury caused by negligence, or any other liability that cannot be excluded under English law.
              </p>
            </Section>

            <Section title="8. Intellectual property">
              <p>
                The text, design, code, and other content on this site are owned by {siteConfig.name} or licensed for our use. You may view and share pages for personal, non-commercial use, but not republish or commercially redistribute content without permission.
              </p>
            </Section>

            <Section title="9. Privacy and cookies">
              <p>
                How we handle personal data is set out in our{' '}
                <Link href="/privacy/">privacy notice</Link>. The cookie banner on the site lets you accept or reject the analytics cookie before any non-essential cookies are loaded.
              </p>
            </Section>

            <Section title="10. Governing law">
              <p>
                These terms are governed by the laws of England and Wales. Disputes will be dealt with by the courts of England and Wales.
              </p>
            </Section>

            <Section title="11. Contact">
              <p>
                Questions about these terms — see the channels on our{' '}
                <Link href="/contact/">contact page</Link>.
              </p>
            </Section>

            <div
              className="mt-12 p-6"
              style={{
                background: 'var(--parchment-2)',
                border: '0.5px solid var(--border)',
                borderRadius: 0,
              }}
            >
              <p className="eyebrow mb-3" style={{ color: 'var(--brand)' }}>Related</p>
              <p style={{ fontSize: 15, lineHeight: 1.7, color: 'rgba(28,24,20,0.85)' }}>
                See our{' '}
                <Link href="/privacy/" style={{ color: 'var(--brand)', textDecoration: 'underline' }}>
                  privacy notice
                </Link>
                {' '}for what we collect, or read{' '}
                <Link href="/about/" style={{ color: 'var(--brand)', textDecoration: 'underline' }}>
                  how we work
                </Link>.
              </p>
            </div>
          </article>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2
        style={{
          fontFamily: 'var(--font-inter), Arial, sans-serif',
          fontSize: 'clamp(22px, 3vw, 30px)',
          fontWeight: 400,
          letterSpacing: '-0.01em',
          lineHeight: 1.2,
          color: 'var(--ink)',
          marginBottom: 16,
        }}
      >
        {title}
      </h2>
      <div className="space-y-4">{children}</div>
      <style>{`
        section a { color: var(--brand); text-decoration: underline; }
        section a:hover { color: var(--brand-light); }
        section ul { list-style: disc; padding-left: 24px; margin: 0 0 16px; }
        section ul li { margin-bottom: 8px; }
        section strong { font-weight: 500; color: var(--ink); }
      `}</style>
    </section>
  );
}
