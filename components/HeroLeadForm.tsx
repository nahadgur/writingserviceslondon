'use client';

import Link from 'next/link';
import { useId, useRef, useState } from 'react';
import { readAttribution } from './AttributionCapture';

interface Props { city?: string; service?: string; }

const serviceOptions = [
  'Single will',
  'Mirror wills for a couple',
  'Lasting power of attorney',
  'Trust planning',
  'Estate planning review',
  'Probate support',
  'Not sure — please advise',
];

export function HeroLeadForm({ city, service }: Props) {
  const formId = useId();
  const selectedService = service ? serviceOptions.find(option => option.toLowerCase().startsWith(service.toLowerCase())) ?? '' : '';
  const [submitting, setSubmitting] = useState(false);
  const [done,       setDone]       = useState(false);
  const [error,      setError]      = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const startedRef = useRef<number>(Date.now());

  async function submit(e: React.FormEvent) {
    e.preventDefault();

    const form = formRef.current!;
    if (!form.reportValidity()) return;
    const consent = (form.querySelector(`[id="${formId}-consent"]`) as HTMLInputElement)?.checked;
    if (!consent) {
      setError('Please confirm your consent to continue.');
      return;
    }

    setSubmitting(true);
    setError('');
    const att = readAttribution();
    const payload = {
      name:    (form.querySelector(`[id="${formId}-name"]`)  as HTMLInputElement).value.trim(),
      email:   (form.querySelector(`[id="${formId}-email"]`) as HTMLInputElement).value.trim(),
      phone:   (form.querySelector(`[id="${formId}-phone"]`) as HTMLInputElement).value.trim(),
      service: (form.querySelector(`[id="${formId}-svc"]`)   as HTMLSelectElement).value,
      message: (form.querySelector(`[id="${formId}-msg"]`)   as HTMLTextAreaElement).value.trim(),
      page:    typeof window !== 'undefined' ? window.location.pathname : '',
      source:  'hero-form',
      _hp_company:    (form.querySelector(`[id="${formId}-hp"]`) as HTMLInputElement)?.value ?? '',
      _form_started:  startedRef.current,
      ...att,
    };

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({ ok: false }));
      if (!res.ok || !data?.ok) {
        setError('Something went wrong. Please try the button below.');
        return;
      }
      setDone(true);
    } catch {
      setError('Something went wrong. Please try the button below.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="edition-hero-form" style={{ background: 'var(--parchment)', border: '0.5px solid var(--border)', borderRadius: 0, padding: "22px 20px" }}>
      {done ? (
        <div className="text-center py-4">
          <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(212,105,25,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8l3.5 3.5L13 5" stroke="#D46919" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <p style={{ fontFamily: 'var(--font-inter), Arial, sans-serif', fontSize: 20, fontStyle: 'normal', color: 'var(--ink)', marginBottom: 6 }}>
            Thank you
          </p>
          <p className="body-sm">We will be in touch within 24 hours.</p>
        </div>
      ) : (
        <>
          <p style={{ fontFamily: 'var(--font-inter), Arial, sans-serif', fontSize: 19, fontStyle: 'normal', color: 'var(--ink)', marginBottom: 3 }}>
            {city ? `Request an introduction in ${city}` : 'Request an introduction'}
          </p>
          <p className="body-sm mb-4">Independent provider &nbsp;·&nbsp; No commitment to paid work</p>

          <form ref={formRef} onSubmit={submit} noValidate className="space-y-3">

            {/* Honeypot — hidden from real users, bots fill it */}
            <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', top: 'auto', width: 1, height: 1, overflow: 'hidden' }}>
              <label htmlFor={`${formId}-hp`}>Company name (leave blank)</label>
              <input id={`${formId}-hp`} type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div>
              <label className="field-label" htmlFor={`${formId}-name`}>Your name *</label>
              <input id={`${formId}-name`} type="text" required className="field-input"
                placeholder="e.g. Sarah Johnson" autoComplete="name" />
            </div>

            <div>
              <label className="field-label" htmlFor={`${formId}-email`}>Email address *</label>
              <input id={`${formId}-email`} type="email" required className="field-input"
                placeholder="your@email.com" autoComplete="email" />
            </div>

            <div>
              <label className="field-label" htmlFor={`${formId}-phone`}>Phone number *</label>
              <input id={`${formId}-phone`} type="tel" required className="field-input"
                placeholder="07700 900000" autoComplete="tel" />
            </div>

            <div>
              <label className="field-label" htmlFor={`${formId}-svc`}>Type of service *</label>
              <div style={{ position: 'relative' }}>
                <select id={`${formId}-svc`} required className="field-select" defaultValue={selectedService}>
                  <option value="">Please select...</option>
                  {serviceOptions.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <svg style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--dust)' }} width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>

            <div>
              <label className="field-label" htmlFor={`${formId}-msg`}>
                Message <span style={{ fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>(optional)</span>
              </label>
              <textarea id={`${formId}-msg`} rows={2} className="field-input resize-none"
                placeholder="e.g. single will or lasting power of attorney; no sensitive details" />
            </div>

            <label
              htmlFor={`${formId}-consent`}
              style={{
                display: 'flex',
                gap: 8,
                alignItems: 'flex-start',
                fontFamily: 'var(--font-inter), Arial, sans-serif',
                fontSize: 12,
                fontWeight: 400,
                lineHeight: 1.5,
                color: 'var(--stone)',
                cursor: 'pointer',
              }}
            >
              <input
                id={`${formId}-consent`}
                type="checkbox"
                required
                style={{ marginTop: 3, accentColor: 'var(--brand)' }}
              />
              <span>
                I agree to Will Writing Services London contacting me and sharing my contact details and enquiry with an independent provider to arrange an introduction. See our{' '}
                <Link href="/privacy/" style={{ color: 'var(--brand)', textDecoration: 'underline' }}>
                  privacy notice
                </Link>.
              </span>
            </label>

            {error && (
              <p style={{ fontFamily: 'var(--font-inter), Arial, sans-serif', fontSize: 12, color: '#c0392b' }}>{error}</p>
            )}

            <button type="submit" disabled={submitting} className="btn-primary w-full justify-center">
              {submitting ? 'Sending...' : 'Find my specialist →'}
            </button>
          </form>

          <p className="body-sm text-center mt-3" style={{ color: 'var(--dust)' }}>
            The independent provider explains and charges their own fees
          </p>
        </>
      )}
    </div>
  );
}
