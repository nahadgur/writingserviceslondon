'use client';

import { useId, useState, type FormEvent, type CSSProperties } from 'react';

const items = [
  ['property', 'Property'],
  ['savings', 'Cash, bank accounts and savings'],
  ['investments', 'Investments'],
  ['business', 'Business interests'],
  ['other', 'Other assets'],
  ['mortgage', 'Mortgage balance attributable to this share'],
  ['otherDebts', 'Other debts and liabilities to include'],
] as const;
type Key = typeof items[number][0];
const blank: Record<Key, string> = { property: '', savings: '', investments: '', business: '', other: '', mortgage: '', otherDebts: '' };
const currency = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });
const money = (pence: number) => currency.format(pence / 100);
function parseMoney(value: string) {
  const cleaned = value.trim();
  if (!cleaned) return 0;
  const parts = /^(\d{1,12})(?:\.(\d{1,2}))?$/.exec(cleaned);
  if (!parts) return NaN;
  return Number(parts[1]) * 100 + Number((parts[2] ?? '').padEnd(2, '0'));
}
const field: CSSProperties = { width: '100%', padding: '9px 10px', border: '1px solid var(--border)', background: 'var(--parchment)', color: 'var(--ink)', fontSize: 16 };
const layout: CSSProperties = { display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))' };

export default function EstateValueCalculator() {
  const id = useId();
  const [values, setValues] = useState(blank);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{ gross: number; debts: number } | null>(null);
  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const amounts = items.map(([key]) => parseMoney(values[key]));
    if (!items.some(([key]) => values[key].trim()) || amounts.some(Number.isNaN)) {
      setError('Enter at least one amount. Use numbers in pounds, with up to two decimal places and no currency symbol or commas.');
      setResult(null);
      return;
    }
    setError('');
    setResult({ gross: amounts.slice(0, 5).reduce((sum, x) => sum + x, 0), debts: amounts.slice(5).reduce((sum, x) => sum + x, 0) });
  }
  const fieldFor = ([key, label]: typeof items[number]) => <label key={key}>{label} (£)<input style={field} type="text" inputMode="decimal" value={values[key]} onChange={e => { const value = e.target.value; setValues(previous => ({ ...previous, [key]: value })); setError(''); setResult(null); }} maxLength={15} /></label>;

  return <section className="edition-calculator" aria-labelledby={`${id}-heading`} style={{ background: 'var(--parchment-2)', border: '1px solid var(--border)', padding: '22px clamp(14px, 4vw, 24px)', marginBlock: 20 }}>
    <h2 id={`${id}-heading`} style={{ fontSize: 21, marginBottom: 6 }}>Estimate the assets and debts you enter</h2>
    <p className="body-sm" style={{ marginBottom: 14 }}>For England and Wales. Enter the full market value of solely owned assets and only the value of the beneficial share you know for any jointly owned assets. If valuing after a death, use values at the date of death. Leave unknown or inapplicable amounts blank; they are excluded from the estimate.</p>
    <form onSubmit={calculate} noValidate>
      <fieldset style={{ padding: 0, border: 0, margin: 0, minWidth: 0 }}>
        <legend style={{ fontWeight: 600, marginBottom: 8 }}>Assets before debts</legend>
        <div style={layout}>{items.slice(0, 5).map(fieldFor)}</div>
      </fieldset>
      <fieldset style={{ padding: 0, border: 0, marginBlock: 16, minWidth: 0 }}>
        <legend style={{ fontWeight: 600, marginBottom: 8 }}>Debts and liabilities</legend>
        <p className="body-sm" style={{ marginBottom: 8 }}>Enter documented amounts attributable to the same estate or share. If an asset value is already net of a debt, do not enter that debt again.</p>
        <div style={layout}>{items.slice(5).map(fieldFor)}</div>
      </fieldset>
      <button type="submit" style={{ padding: '10px 16px', border: '1px solid var(--ink)', background: 'var(--ink)', color: 'var(--parchment)', cursor: 'pointer' }}>Calculate indicative value</button>
    </form>
    <div role="status" aria-live="polite" aria-atomic="true" style={{ marginBlock: 12 }}>
      {error && <p style={{ color: 'var(--ink)', fontWeight: 600 }}>{error}</p>}
      {result && <div className="calculator-total" style={{ padding: 14, background: 'var(--parchment)', border: '1px solid var(--border)' }}>
        <p>Gross value of assets entered: {money(result.gross)}</p>
        <p>Debts and liabilities entered: {money(result.debts)}</p>
        <p style={{ fontWeight: 600, fontSize: 21 }}>Indicative net value: {money(result.gross - result.debts)}</p>
        {result.debts > result.gross && <p>The debts entered exceed the assets entered. Check the inputs and seek professional help before acting.</p>}
      </div>}
    </div>
    <p className="body-sm">This is a planning total only. It does not determine ownership, calculate Inheritance Tax, establish which debts are deductible for tax, or give a probate valuation. See <a href="https://www.gov.uk/valuing-estate-of-someone-who-died" style={{ textDecoration: 'underline' }}>GOV.UK’s estate valuation guidance</a> or <a href="/contact/" style={{ textDecoration: 'underline' }}>ask about your options</a>.</p>
  </section>;
}
