'use client';

import { useId, useState } from 'react';
import {
  PROBATE_FEE_URL, PROBATE_COPY_AT_APPLICATION, PROBATE_COPY_AFTER_SUBMISSION,
  probateApplicationFee, probateFeesSummary,
} from '@/lib/probateFees';

const format = (amount: number) => '£' + amount.toLocaleString('en-GB');
const field: React.CSSProperties = {
  display: 'block', width: '100%', padding: '9px 12px', color: 'var(--ink)',
  border: '1px solid var(--border)', background: 'var(--parchment)',
};

export function ProbateFeeCalculator() {
  const id = useId();
  const [estate, setEstate] = useState('');
  const [copies, setCopies] = useState('0');
  const [later, setLater] = useState(false);
  const cleaned = estate.replace(/[£,\s]/g, '');
  const validEstate = /^\d+(?:\.\d{1,2})?$/.test(cleaned) && Number.isFinite(Number(cleaned));
  const validCopies = /^\d+$/.test(copies) && Number.isSafeInteger(Number(copies)) && Number(copies) <= 999;
  const fee = validEstate ? probateApplicationFee(Number(cleaned)) : 0;
  const rate = later ? PROBATE_COPY_AFTER_SUBMISSION : PROBATE_COPY_AT_APPLICATION;
  const copyCost = validCopies ? Number(copies) * rate : 0;

  return (
    <div className="edition-calculator" style={{ background: 'var(--parchment-2)', border: '1px solid var(--border)', padding: '24px 22px', margin: '20px 0' }}>
      <p style={{ fontSize: 18, marginBottom: 4 }}>Probate fee estimator</p>
      <p className="body-sm mb-5">{probateFeesSummary}</p>
      <div className="calculator-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div>
          <label htmlFor={id + '-estate'}>Assessed estate value (£)</label>
          <input id={id + '-estate'} style={field} type="text" inputMode="decimal" value={estate} onChange={e => setEstate(e.target.value)} placeholder="e.g. 5,001" />
        </div>
        <div>
          <label htmlFor={id + '-copies'}>Number of extra copies</label>
          <input id={id + '-copies'} style={field} type="number" inputMode="numeric" min="0" max="999" step="1" value={copies} onChange={e => setCopies(e.target.value)} />
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <label htmlFor={id + '-when'}>When will you order the copies?</label>
          <select id={id + '-when'} style={field} value={later ? 'after' : 'with'} onChange={e => setLater(e.target.value === 'after')}>
            <option value="with">With the application (£2 each)</option>
            <option value="after">After submission (£16 each)</option>
          </select>
        </div>
      </div>
      <div aria-live="polite" style={{ marginTop: 16 }}>
        {validEstate && validCopies ? (
          <dl>
            <div><dt style={{ display: 'inline' }}>Standard first application fee: </dt><dd style={{ display: 'inline' }}><strong>{format(fee)}</strong></dd></div>
            <div><dt style={{ display: 'inline' }}>Extra copies: </dt><dd style={{ display: 'inline' }}><strong>{format(copyCost)}</strong></dd></div>
            <div><dt style={{ display: 'inline' }}>Total court fees across both charges: </dt><dd style={{ display: 'inline' }}><strong>{format(fee + copyCost)}</strong></dd></div>
          </dl>
        ) : (estate || !validCopies) && <p className="body-sm">Enter a non-negative estate value and a whole number of extra copies from 0 to 999.</p>}
      </div>
      <p className="body-sm mt-3">This estimates standard first-application and copy fees only. See <a href={PROBATE_FEE_URL}>GOV.UK probate fees</a> for other applications and help with fees.</p>
    </div>
  );
}
