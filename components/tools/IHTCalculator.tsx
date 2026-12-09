'use client';

import { useId, useState } from 'react';

const fields = [
  ['home', 'Value of qualifying home share left to direct descendants (£)'],
  ['other', 'All other included assets (£)'],
  ['debts', 'Allowable debts and costs (£)'],
  ['basicTransfer', 'Confirmed transferable basic allowance (%)'],
  ['homeTransfer', 'Confirmed transferable residence allowance (%)'],
] as const;
type Field = typeof fields[number][0];
const initial: Record<Field, string> = { home: '', other: '', debts: '', basicTransfer: '', homeTransfer: '' };
const gbp = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 });
const fmt = (value: number) => gbp.format(value);
const amount = (value: string) => Number(value.trim().replace(/,/g, ''));
const syntax = (value: string) => /^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(value.trim()) || !value.trim();

export function IHTCalculator() {
  const id = useId();
  const [values, setValues] = useState(initial);
  const [result, setResult] = useState<{ net: number; basic: number; residence: number; taxable: number } | null>(null);
  const [error, setError] = useState('');

  function calculate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!values.home.trim() && !values.other.trim()) {
      setError('Enter at least one asset amount, or enter 0 if it has no value.'); setResult(null); return;
    }
    if (fields.some(([key]) => !syntax(values[key]) || !Number.isFinite(amount(values[key])) || amount(values[key]) > (key.endsWith('Transfer') ? 100 : 1_000_000_000_000))) {
      setError('Enter non-negative amounts, and use percentages from 0 to 100.'); setResult(null); return;
    }
    const home = amount(values.home);
    const net = Math.max(0, home + amount(values.other) - amount(values.debts));
    const basic = 325000 * (1 + amount(values.basicTransfer) / 100);
    const residenceMax = 175000 * (1 + amount(values.homeTransfer) / 100);
    const taper = Math.max(0, (net - 2_000_000) / 2);
    const residence = Math.min(home, Math.max(0, residenceMax - taper));
    setResult({ net, basic, residence, taxable: Math.max(0, net - basic - residence) });
    setError('');
  }

  return <div className="edition-calculator">
    <p>Inheritance tax estimator</p>
    <p className="body-sm">A simplified estimate at the standard 40% rate. It does not model exempt gifts, the reduced charity rate, lifetime transfers, reliefs, trusts or downsizing claims.</p>
    <form onSubmit={calculate}>
      <div className="calculator-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px 20px' }}>
        {fields.map(([key, label]) => <div key={key}>
          <label htmlFor={id + key} className="body-sm" style={{ display: 'block', marginBottom: 4 }}>{label}</label>
          <input id={id + key} type="text" inputMode="decimal" value={values[key]} maxLength={21} placeholder="0" onChange={e => { setValues(v => ({ ...v, [key]: e.target.value })); setResult(null); setError(''); }} />
        </div>)}
      </div>
      <p className="body-sm" style={{ marginBlock: 16 }}>Do not count the home twice. Leave the transferable percentages blank unless the unused percentages from a late spouse or civil partner have been confirmed. The estimate assumes the qualifying home amount is its eligible net value with any debt on it already accounted for; do not deduct that debt again. For tapered estates it assumes no other adjustments to the taper value.</p>
      <button className="btn-primary" type="submit">Estimate inheritance tax</button>
    </form>
    {error && <p role="alert" style={{ marginTop: 14 }}>{error}</p>}
    {result && <div className="calculator-total" role="status" style={{ marginTop: 20 }}>
      <p>Estimated inheritance tax at 40%</p>
      <p className="calculator-value">{fmt(result.taxable * 0.4)}</p>
      <p>Net estate: {fmt(result.net)}. Basic threshold: {fmt(result.basic)}. Residence threshold applied: {fmt(result.residence)}. Taxable amount in this example: {fmt(result.taxable)}.</p>
    </div>}
    <p className="body-sm" style={{ marginTop: 16 }}><a href="https://www.gov.uk/guidance/inheritance-tax-residence-nil-rate-band">Check the residence nil-rate band rules on GOV.UK</a>.</p>
  </div>;
}
