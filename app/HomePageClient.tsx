'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FAQ } from '@/components/FAQ';
import { HomeDisclosure } from '@/components/HomeDisclosure';
import { services } from '@/data/services';
import { AREA_HUBS } from '@/data/locations';
import { FAQS_HOME } from '@/data/site';

const trustItems = [
  { head: "Independent provider", body: "We introduce you; the provider does the work." },
  { head: "Know who you’re hiring", body: "Ask who will write your documents and handle your instructions." },
  { head: "Agree costs directly", body: "Ask the provider for a written quote, including any separate fees." },
  { head: "Ask what is available", body: "Confirm timing, appointments and signing arrangements before you proceed." },
];

const urgencyCards = [
  { head: 'Buying a Home Together', body: 'Ask how the property is owned and how each of you wants to provide for the other.', cta: 'Explore wills for couples →', href: '/services/mirror-wills/' },
  { head: 'Children Under 18', body: 'Talk through who you would want to look after your children and how you want to provide for them.', cta: 'Explore single wills →', href: '/services/single-will/' },
  { head: 'A Growing Estate', body: 'Ask how your home, savings and other assets fit into your plans and what needs a closer look.', cta: 'Estate planning review →', href: '/services/estate-planning/' },
  { head: 'Planning for Later Life', body: 'Find out how to start a conversation about who could help with decisions in the future.', cta: 'Lasting power of attorney →', href: '/services/lasting-power-of-attorney/' },
];

const whyUs = [
  { head: "Start with the people who matter", body: "Tell the provider who depends on you and what you want to happen. They can explain the options that fit your circumstances." },
  { head: "Know what happens before you sign", body: "Ask your provider to explain how you will review the draft, sign it, and tell your family where to find it." },
  { head: "Clear about our role", body: "Will Writing Services London is an introduction service, not a firm of solicitors. The independent provider is responsible for the work you agree with them." },
];

const processSteps = [
  { n: '1', head: "Tell us what you need", body: "Send a short enquiry. We use it to arrange an introduction to an independent provider." },
  { n: '2', head: "Speak to the provider", body: "The provider explains what they offer, who will do the work and what it will cost. You decide whether to instruct them." },
  { n: '3', head: "Review the documents", body: "If you go ahead, the provider takes your instructions, drafts your documents and explains the signing arrangements." },
];

const featuredAreas = AREA_HUBS.slice(0, 8);

export function HomePageClient() {
  return <>
    <Header />
    <main data-edition-page="home" className="edition-home container-width" id="main-content">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero-copy">
          <p className="eyebrow">Wills, LPAs and probate support &nbsp;·&nbsp; London</p>
          <h1 id="home-title">Look after the people<br />who matter most.</h1>
          <p className="home-intro">Will Writing Services London introduces you to an independent provider for wills, lasting powers of attorney and estate planning. The provider drafts your documents and bills you directly.</p>
          <div className="home-actions"><Link href="/contact/#enquiry" className="btn-primary">Request an introduction</Link><Link href="/services/" className="btn-secondary">See all services</Link></div>
          <p className="home-facts">Independent provider &nbsp;·&nbsp; Agree the scope and fees directly</p>
        </div>
        <div className="home-hero-media"><Image src="/images/london-edition.webp" alt="London townhouses" fill priority sizes="(min-width:1280px) 520px, (min-width:768px) 44vw, 100vw" className="object-cover" /></div>
      </section>

      <section className="home-section" id="services" aria-labelledby="home-services-title">
        <div className="home-section-heading"><div><p className="eyebrow">Our services</p><h2 id="home-services-title">Will Writing and Estate Planning Services</h2></div><Link href="/services/" className="home-text-link">All services →</Link></div>
        <div className="home-service-layout">
          <div className="home-disclosures home-service-list">
            {services.map(service => <HomeDisclosure key={service.id} title={service.title} exclusive>
              <p>{service.description}</p>
              <Link href={'/services/' + service.slug + '/'} className="btn-secondary">See the service</Link>
            </HomeDisclosure>)}
          </div>
          <aside className="home-process" id="process" aria-labelledby="home-process-title">
            <p className="eyebrow">How it works</p><h2 id="home-process-title">How the introduction works</h2>
            {processSteps.map(step => <div className="home-process-step" key={step.n}><h3>{step.head}</h3><p>{step.body}</p></div>)}
            <Link href="/contact/#enquiry" className="btn-primary">Request an introduction</Link>
            <p className="home-process-note">Sending an enquiry does not instruct the provider or commit you to paid work.</p>
          </aside>
        </div>
      </section>

      <section className="home-section home-editorial" id="questions" aria-labelledby="home-questions-title">
        <div><p className="eyebrow">Common questions</p><h2 id="home-questions-title">Will Writing in London: Common Questions</h2></div>
        <FAQ faqs={FAQS_HOME} />
      </section>

      <section className="home-section home-editorial" aria-labelledby="home-timing-title">
        <div><p className="eyebrow">Why this matters</p><h2 id="home-timing-title">When to Make or Update Your Will</h2></div>
        <div>
          <p className="home-body">The triggers are predictable: buying a property, having a child, a parent's health declining. But most families act only after something has already gone wrong.</p>
          <p className="home-body">Wills and probate timelines depend on the circumstances. For lasting powers of attorney, <a href="https://www.gov.uk/power-of-attorney/register">GOV.UK estimates 8 to 10 weeks</a> for an application without mistakes. Your provider can explain what to prepare and what may take longer.</p>
          <div className="home-disclosures">{urgencyCards.map(card => <HomeDisclosure key={card.head} title={card.head}><p>{card.body}</p><Link href={card.href} className="home-text-link">{card.cta}</Link></HomeDisclosure>)}</div>
        </div>
      </section>

      <section className="home-section home-editorial" aria-labelledby="home-why-title">
        <div><p className="eyebrow">Why use this service</p><h2 id="home-why-title">Why Choose Us</h2>
          <div className="home-assurances">{trustItems.map(item => <div key={item.head}><p>{item.head}</p><span>{item.body}</span></div>)}</div>
        </div>
        <div className="home-disclosures">{whyUs.map(item => <HomeDisclosure key={item.head} title={item.head}><p>{item.body}</p></HomeDisclosure>)}</div>
      </section>

      <section className="home-section home-editorial" aria-labelledby="home-areas-title">
        <div><p className="eyebrow">London areas we cover</p><h2 id="home-areas-title">Will Writing Across Every London Area</h2><Link href="/location/" className="home-text-link">All 15 areas →</Link></div>
        <div className="home-area-list">{featuredAreas.map(hub => <Link key={hub.slug} href={'/location/' + hub.slug + '/'}><div><strong>{hub.name}</strong><span>{hub.postcode}</span></div><p>{hub.subAreas.slice(0,2).map(area => area.name).join(', ')}</p></Link>)}</div>
      </section>

      <section className="home-contact-band">
        <div><p className="eyebrow">Will Writing Services London</p><h2>Take the first step for your family</h2><p className="home-facts">Ask for an introduction to an independent provider.</p></div>
        <Link href="/contact/#enquiry" className="btn-primary">Request an introduction</Link>
      </section>
    </main>
    <Footer />
  </>;
}
