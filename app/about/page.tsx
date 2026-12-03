import { withPageSeo } from '@/lib/pageMetadata';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { siteConfig } from '@/data/site';
import { editorialAuthorSchema } from '@/lib/schema';

export const metadata: Metadata = withPageSeo("/about/", {
  title: 'About Us',
  description:
    'Will Writing Services London introduces London families to an independent will writing and estate planning provider. Learn who drafts the documents and who charges you.',
  alternates: { canonical: '/about/' },
  robots: { index: true, follow: true },
});

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(editorialAuthorSchema()) }} />
      <Header />
      <main data-edition-page="about" id="main-content" className="flex-grow" style={{ background: 'var(--parchment)' }}>
        <section data-edition-hero style={{ background: 'var(--ink)', color: '#fff' }}>
          <div className="container-width pt-8 pb-12">
            <p className="eyebrow mb-4" style={{ color: "rgba(255,255,255,0.76)" }}>About us</p>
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
              Will Writing for <em style={{ color: 'var(--brand)' }}>London Families</em>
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
              {siteConfig.name} introduces London families to an independent provider for wills, lasting powers of attorney and estate planning. The provider carries out the work and charges you directly.
            </p>
          </div>
        </section>

        <section className="container-width py-8">
          <Breadcrumbs items={[{ label: 'About' }]} />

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
            <Section title="What We Do">
              <p>
                We arrange the introduction rather than drafting wills or taking formal instructions. The topics you can enquire about are listed on the{' '}
                <Link href="/services/">services page</Link>.
              </p>
              <p>
                Before you agree to proceed, ask the provider which services they offer, how you can meet them and who will look after your instructions.
              </p>
            </Section>

            <Section title="What We Are Not">
              <p>
                We are <strong>not</strong> a firm of solicitors. We do not give legal advice or draft your documents. Ask the provider to explain their qualifications and who will be responsible for your work.
              </p>
              <p>
                If your circumstances are complex, ask the provider whether a solicitor or other specialist should advise you before you decide how to proceed.
              </p>
            </Section>

            <Section title="How the Process Works">
              <ol>
                <li><strong>Enquiry.</strong> Tell us what kind of help you are looking for so we can arrange an introduction.</li>
                <li><strong>Scope and fees.</strong> Ask the independent provider for their terms, a written quote and any separate charges before you instruct them.</li>
                <li><strong>Drafting and review.</strong> If you proceed, the provider takes your instructions, drafts the documents and agrees how you can review them.</li>
                <li><strong>Signing and witnessing.</strong> The provider explains the arrangements that apply to your documents.</li>
              </ol>
            </Section>

            <Section title="Why the Signing Matters So Much">
              <p>
                Most home-made wills fail on execution rather than wording. Section 9 of the Wills Act 1837 requires the will to be signed by you, or by someone else in your presence and at your direction, in front of two witnesses who are both there at the same time and who each then sign while you watch.
              </p>
              <p>
                Two things catch people out. Video witnessing was permitted only between 31 January 2020 and 31 January 2024 under a temporary coronavirus order and has not been renewed, so witnesses must now be physically present. And under section 15, a beneficiary or their spouse who witnesses the will loses their gift, which is exactly what happens when the family in the room are the ones asked to sign.
              </p>
            </Section>

            <Section title="What It Costs">
              <p>
                The independent provider sets and charges their own fees. Ask what is included and whether there are separate registration or other third-party fees.
              </p>
              <p>
                Sending an enquiry does not commit you to buying a service.
              </p>
            </Section>

            <Section title="Situations We See Often">
              <p>
                Cohabiting couples who assume they have rights they do not have. Blended families where the children of a first marriage need protecting after a second. Owners of leasehold flats and share-of-freehold arrangements. Business owners whose shareholder agreement and will contradict each other. Families whose London house alone pushes the estate past the inheritance tax threshold. Executors who have inherited a mess and need someone to untangle it.
              </p>
              <p>
                Overseas property, beneficiaries with disabilities, Sharia-compliant provisions and large estates with significant inheritance tax exposure all come up regularly enough that they are routine rather than exceptional.
              </p>
            </Section>

            <Section title="How We Handle Your Data">
              <p>
                We collect contact details and the broad service type to respond and arrange an introduction. Please do not include sensitive details in the enquiry form. Read more in our{' '}
                <Link href="/privacy/">privacy notice</Link>.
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
              <p className="eyebrow mb-3" style={{ color: 'var(--brand)' }}>Get started</p>
              <p style={{ fontSize: 15, lineHeight: 1.7, color: 'rgba(28,24,20,0.85)' }}>
                Ready to start?{' '}
                <Link href="/services/" style={{ color: 'var(--brand)', textDecoration: 'underline' }}>
                  Browse the six services
                </Link>{' '}
                or{' '}
                <Link href="/contact/" style={{ color: 'var(--brand)', textDecoration: 'underline' }}>
                  contact us
                </Link>
                {' '}with a question first.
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
        section ul, section ol { padding-left: 24px; margin: 0 0 16px; }
        section ul { list-style: disc; }
        section ol { list-style: decimal; }
        section ul li, section ol li { margin-bottom: 8px; }
        section strong { font-weight: 500; color: var(--ink); }
      `}</style>
    </section>
  );
}
