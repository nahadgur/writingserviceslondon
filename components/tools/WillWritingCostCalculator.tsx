'use client';

import { useId, useState, type FormEvent, type CSSProperties } from 'react';

const currency = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });
const money = (pence: number) => currency.format(pence / 100);
function parseMoney(value: string) {
  const cleaned = value.trim();
  if (!cleaned) return null;
  const parts = /^(\d{1,12})(?:\.(\d{1,2}))?$/.exec(cleaned);
  if (!parts) return NaN;
  return Number(parts[1]) * 100 + Number((parts[2] ?? '').padEnd(2, '0'));
}
const field: CSSProperties = { width: '100%', padding: '9px 10px', border: '1px solid var(--border)', background: 'var(--parchment)', color: 'var(--ink)', fontSize: 16 };
const card: CSSProperties = { background: 'var(--parchment-2)', border: '1px solid var(--border)', padding: '22px clamp(14px, 4vw, 24px)', marginBlock: 20 };
const button: CSSProperties = { padding: '10px 16px', marginTop: 16, border: '1px solid var(--ink)', background: 'var(--ink)', color: 'var(--parchment)', cursor: 'pointer' };

export default function WillWritingCostCalculator() {
  const id = useId();
  const [will, setWill] = useState('Single will');
  const [base, setBase] = useState('');
  const [extras, setExtras] = useState('');
  const [vat, setVat] = useState('unknown');
  const [vatAmount, setVatAmount] = useState('');
  const [error, setError] = useState('');
  const [result, setResult] = useState<{ will: string; base: number; extras: number; vat: number; unknown: boolean } | null>(null);
  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fee = parseMoney(base), additional = parseMoney(extras) ?? 0;
    const tax = vat === 'add' ? parseMoney(vatAmount) : 0;
    if (fee === null || tax === null || [fee, additional, tax].some(Number.isNaN)) {
      setError('Enter a quoted fee and any separately quoted VAT as amounts in pounds, using up to two decimal places. Leave optional extras blank if none were quoted.');
      setResult(null);
      return;
    }
    setError('');
    setResult({ will, base: fee, extras: additional, vat: tax, unknown: vat === 'unknown' });
  }
  function edit() { setResult(null); setError(''); }

  return <section className="edition-calculator" style={card} aria-labelledby={`${id}-heading`}>
    <h2 id={`${id}-heading`} style={{ fontSize: 21, marginBottom: 6 }}>Add up your will-writing quote</h2>
    <p className="body-sm" style={{ marginBottom: 14 }}>Use your provider’s current written quote. This tool does not set prices, estimate the market rate or make an offer. If you are comparing providers, check that their quotes cover the same work.</p>
    <form onSubmit={calculate} noValidate>
      <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))' }}>
        <label>What does the quote cover?<select style={field} value={will} onChange={e => { setWill(e.target.value); edit(); }}><option>Single will</option><option>Two wills</option><option>Other will-writing package</option></select></label>
        <label>Quoted preparation fee (£)<input style={field} type="text" inputMode="decimal" value={base} onChange={e => { setBase(e.target.value); edit(); }} required maxLength={15} aria-describedby={`${id}-base-help`} /><small id={`${id}-base-help`}>For two wills, enter the total for both.</small></label>
        <label>Separately quoted extras (£, optional)<input style={field} type="text" inputMode="decimal" value={extras} onChange={e => { setExtras(e.target.value); edit(); }} maxLength={15} aria-describedby={`${id}-extra-help`} /><small id={`${id}-extra-help`}>One-off extras only. Do not add recurring charges here.</small></label>
        <label>How does the quote describe VAT?<select style={field} value={vat} onChange={e => { setVat(e.target.value); edit(); }}><option value="unknown">Not stated or not sure</option><option value="included">Included in the amounts entered</option><option value="none">No VAT charged on this quote</option><option value="add">A separate VAT amount is quoted</option></select></label>
        {vat === 'add' && <label>Separately quoted VAT (£)<input style={field} type="text" inputMode="decimal" value={vatAmount} onChange={e => { setVatAmount(e.target.value); edit(); }} maxLength={15} required /></label>}
      </div>
      <button type="submit" style={button}>Add up quote</button>
    </form>
    <div role="status" aria-live="polite" aria-atomic="true" style={{ marginBlock: 12 }}>
      {error && <p style={{ color: 'var(--ink)', fontWeight: 600 }}>{error}</p>}
      {result && <div className="calculator-total" style={{ padding: 14, background: 'var(--parchment)', border: '1px solid var(--border)' }}>
        <p>Amounts entered for {result.will.toLowerCase()}: {money(result.base)} preparation + {money(result.extras)} extras{result.vat > 0 ? ` + ${money(result.vat)} VAT` : ''}.</p>
        <p style={{ fontWeight: 600, fontSize: 21 }}>{result.unknown ? 'Subtotal entered' : 'Total from this quote'}: {money(result.base + result.extras + result.vat)}</p>
        {result.unknown && <p>VAT has not been added. Ask the provider whether it is included or payable on top.</p>}
      </div>}
    </div>
    <p className="body-sm">Check separately for ongoing costs, what is included, and which independent provider will prepare the will and charge you. See <a href="https://www.gov.uk/vat-rates" style={{ textDecoration: 'underline' }}>GOV.UK’s VAT guidance</a> or <a href="/contact/" style={{ textDecoration: 'underline' }}>ask about your options</a>.</p>
  </section>;
}
