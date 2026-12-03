'use client';

import { useState } from 'react';

const serif = (size: number | string, extra?: React.CSSProperties): React.CSSProperties => ({
  fontFamily: 'var(--font-inter), Arial, sans-serif',
  fontSize: size, fontStyle: 'normal', fontWeight: 400,
  color: 'var(--ink)', lineHeight: 1.2, ...extra,
});

const OPG_FEE     = 92;
const OPG_REDUCED = 46;
const OPG_FREE    = 0;
const WEEKS       = '8 to 10';

export function LPAEstimator() {
  const [types,       setTypes]       = useState<string[]>([]);
  const [lowIncome,   setLowIncome]   = useState<boolean | null>(null);
  const [benefits,    setBenefits]    = useState<boolean | null>(null);
  const [professional,setProfessional]= useState<boolean | null>(null);

  const toggle = (t: string) =>
    setTypes(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]);

  const count = types.length;

  const opgFeePerLPA = benefits ? OPG_FREE : lowIncome ? OPG_REDUCED : OPG_FEE;
  const opgTotal     = opgFeePerLPA * count;

  const profFeeMin = professional ? count * 250 : 0;
  const profFeeMax = professional ? count * 500 : 0;

  const totalMin = opgTotal + profFeeMin;
  const totalMax = opgTotal + profFeeMax;

  const fmt = (n: number) => '£' + n.toLocaleString('en-GB');

  const btnStyle = (active: boolean): React.CSSProperties => ({
    padding: "9px 20px", fontSize: 12, fontFamily: 'var(--font-inter), Arial, sans-serif',
    fontWeight: 500, borderRadius: 0, cursor: 'pointer', border: '0.5px solid',
    borderColor: active ? '#D46919' : 'var(--border)',
    background: active ? 'rgba(212,105,25,0.1)' : 'var(--parchment)',
    color: active ? '#D46919' : 'var(--stone)',
  });

  const typeBtn = (t: string, label: string) => (
    <button type="button" aria-pressed={types.includes(t)} style={btnStyle(types.includes(t))} onClick={() => toggle(t)}>{label}</button>
  );

  const labelStyle: React.CSSProperties = {
    fontFamily: 'var(--font-inter), Arial, sans-serif', fontSize: 11, fontWeight: 500,
    letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--dust)',
    display: 'block', marginBottom: 8,
  };

  const ready = count > 0 && lowIncome !== null && benefits !== null && professional !== null;

  return (
    <div className="edition-calculator" style={{ background: 'var(--parchment-2)', border: '0.5px solid var(--border)', borderRadius: 0, padding: "24px 22px", marginTop: 20, marginBottom: 20 }}>
      <p style={serif(18, { marginBottom: 4 })}>LPA cost estimator</p>
      <p className="body-sm mb-5" style={{ color: 'var(--dust)' }}>The standard OPG fee is £92 per LPA. Allow {WEEKS} weeks if there are no mistakes in the application.</p>

      <div style={{ marginBottom: 16 }}>
        <p style={labelStyle}>Which LPAs do you need?</p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {typeBtn('property', 'Property & financial affairs')}
          {typeBtn('health',   'Health & welfare')}
        </div>
      </div>

      <div style={{ marginBottom: 16 }}>
        <p style={labelStyle}>Do you qualify for an OPG fee exemption?</p>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" aria-pressed={benefits === true} style={btnStyle(benefits === true)}  onClick={() => { setBenefits(true);  setLowIncome(false); }}>Yes (eligible for exemption)</button>
          <button type="button" aria-pressed={benefits === false} style={btnStyle(benefits === false)} onClick={() => setBenefits(false)}>No</button>
        </div>
      </div>

      {benefits === false && (
        <div style={{ marginBottom: 16 }}>
          <p style={labelStyle}>Is the donor’s gross annual income under £12,000?</p>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" aria-pressed={lowIncome === true} style={btnStyle(lowIncome === true)}  onClick={() => setLowIncome(true)}>Yes (50% reduction)</button>
            <button type="button" aria-pressed={lowIncome === false} style={btnStyle(lowIncome === false)} onClick={() => setLowIncome(false)}>No</button>
          </div>
        </div>
      )}

      <div style={{ marginBottom: 20 }}>
        <p style={labelStyle}>Are you using a professional to draft the LPA?</p>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" aria-pressed={professional === true} style={btnStyle(professional === true)}  onClick={() => setProfessional(true)}>Yes</button>
          <button type="button" aria-pressed={professional === false} style={btnStyle(professional === false)} onClick={() => setProfessional(false)}>No (completing myself)</button>
        </div>
      </div>

      {ready && count > 0 && (
        <div style={{ borderTop: '0.5px solid var(--border)', paddingTop: 18 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: "8px 12px", background: 'var(--parchment)', borderRadius: 0, border: '0.5px solid var(--border)' }}>
              <span style={{ fontFamily: 'var(--font-inter), Arial, sans-serif', fontSize: 12, color: 'var(--stone)' }}>OPG registration fee ({count} LPA{count > 1 ? 's' : ''} x {fmt(opgFeePerLPA)})</span>
              <span style={{ fontFamily: 'var(--font-inter), Arial, sans-serif', fontSize: 13, fontWeight: 400, color: 'var(--ink)' }}>{fmt(opgTotal)}</span>
            </div>
            {professional && (
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: "8px 12px", background: 'var(--parchment)', borderRadius: 0, border: '0.5px solid var(--border)' }}>
                <span style={{ fontFamily: 'var(--font-inter), Arial, sans-serif', fontSize: 12, color: 'var(--stone)' }}>Professional preparation (estimate)</span>
                <span style={{ fontFamily: 'var(--font-inter), Arial, sans-serif', fontSize: 13, fontWeight: 400, color: 'var(--ink)' }}>{fmt(profFeeMin)} -- {fmt(profFeeMax)}</span>
              </div>
            )}
          </div>

          <div className="calculator-total" style={{ background: 'rgba(212,105,25,0.08)', border: '0.5px solid rgba(212,105,25,0.3)', borderRadius: 0, padding: "14px 18px", textAlign: 'center', marginBottom: 14 }}>
            <p style={{ fontFamily: 'var(--font-inter), Arial, sans-serif', fontSize: 10, fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--dust)', marginBottom: 4 }}>Estimated total</p>
            <p className="calculator-value" style={{ fontFamily: 'var(--font-inter), Arial, sans-serif', fontSize: 30, fontWeight: 400, fontStyle: 'normal', color: "var(--brand)", lineHeight: 1 }}>
              {professional ? `${fmt(totalMin)} -- ${fmt(totalMax)}` : fmt(totalMin)}
            </p>
          </div>

          <div style={{ background: 'var(--parchment)', border: '0.5px solid var(--border)', borderRadius: 0, padding: "12px 16px" }}>
            <p style={{ fontFamily: 'var(--font-inter), Arial, sans-serif', fontSize: 12, fontWeight: 500, color: 'var(--ink)', marginBottom: 6 }}>Registration timeline</p>
            <p className="body-sm" style={{ color: 'var(--stone)', marginBottom: 4 }}>GOV.UK estimates {WEEKS} weeks if there are no mistakes in the application.</p>
            <p className="body-sm" style={{ color: 'var(--dust)' }}>An unregistered LPA cannot be used. Apply well in advance of any anticipated need.</p>
          </div>

          <p className="body-sm mt-3" style={{ color: 'var(--dust)' }}>
            <a href="https://www.gov.uk/power-of-attorney/register" style={{ textDecoration: 'underline' }}>Check the current OPG fee</a> and <a href="https://www.gov.uk/government/publications/applying-for-a-reduced-fee-for-your-power-of-attorney" style={{ textDecoration: 'underline' }}>help with fees</a>. Professional fees shown are estimates, not a quote.
          </p>
        </div>
      )}
    </div>
  );
}
