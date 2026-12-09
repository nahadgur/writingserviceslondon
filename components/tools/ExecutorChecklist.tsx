'use client';

import { useId, useState } from 'react';

const items = [
  [
    "Find the original will",
    "Check whether it names you as executor, look for any later additions to the will, and speak to any co-executors. Get advice if there is a dispute or you are unsure whether to act."
  ],
  [
    "Check who is handling the first arrangements",
    "Check who is registering the death, arranging the funeral and notifying organisations. Use Tell Us Once where available and contact banks, insurers and other relevant organisations separately."
  ],
  [
    "Make an inventory and protect the assets",
    "List property, accounts, investments, valuables and debts. Identify how assets were owned, keep valuables safe and check any property insurance requirements."
  ],
  [
    "Value the estate and check reporting requirements",
    "Gather date-of-death values and check the GOV.UK guidance on what to include, what must be reported to HMRC and whether Inheritance Tax is due."
  ],
  [
    "Check whether you need a grant",
    "Ask institutions holding assets what they require. If you need probate, check your eligibility and follow the process for applying before dealing with assets requiring the grant."
  ],
  [
    "Settle debts and taxes before distributing",
    "Keep clear records of money received and spent. Deal with debts, administration expenses and any tax before distributing the estate. Seek advice before making payments if the estate may not cover its debts."
  ],
  [
    "Prepare the accounts and distribute",
    "Record what goes to each beneficiary and distribute in accordance with the will or the applicable intestacy rules. Get qualified advice if there are unresolved claims, disputes, trusts or overseas assets."
  ]
];
const sources = [
  [
    "What to do after a death",
    "https://www.gov.uk/when-someone-dies"
  ],
  [
    "Check if probate is needed",
    "https://www.gov.uk/applying-for-probate"
  ],
  [
    "Value an estate for Inheritance Tax",
    "https://www.gov.uk/valuing-estate-of-someone-who-died"
  ],
  [
    "Dealing with a deceased person’s estate",
    "https://www.gov.uk/probate-estate"
  ]
];

export default function ExecutorChecklist() {
  const [checked, setChecked] = useState<boolean[]>(() => items.map(() => false));
  const id = useId();
  const count = checked.filter(Boolean).length;

  return (
    <section
      className="edition-calculator"
      aria-labelledby={id}
      style={{ background: 'var(--parchment-2)', border: '1px solid var(--border)', padding: '24px 22px', margin: '20px 0' }}
    >
      <h2 id={id} style={{ fontSize: 20, color: 'var(--ink)', marginBottom: 4 }}>Executor’s practical checklist</h2>
      <p className="body-sm" style={{ color: 'var(--stone)', marginBottom: 10 }}>A starting point for administering an estate in England and Wales. You can work through the steps at your own pace.</p>
      <p id={`${id}-help`} className="body-sm" style={{ color: 'var(--stone)', marginBottom: 12 }}>Tick tasks you’ve dealt with or checked do not apply. This list is not exhaustive and steps may overlap.</p>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        <p role="status" className="body-sm" style={{ color: 'var(--ink)' }}>{count} of {items.length} checked</p>
        <button
          type="button"
          disabled={count === 0}
          onClick={() => setChecked(items.map(() => false))}
          style={{ padding: '8px 12px', border: '1px solid var(--border)', background: 'var(--parchment)', color: 'var(--ink)', font: 'inherit', fontSize: 13 }}
        >
          Reset checklist
        </button>
      </div>
      <progress aria-label="Checklist progress" value={count} max={items.length} style={{ width: '100%', accentColor: 'var(--brand)', marginBottom: 12 }} />
      <ul aria-describedby={`${id}-help`} style={{ display: 'grid', gap: 8, listStyle: 'none', padding: 0, margin: 0 }}>
        {items.map(([label, detail], index) => (
          <li key={label} style={{ background: 'var(--parchment)', border: '1px solid var(--border)', padding: '10px 12px' }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <input
                type="checkbox"
                id={`${id}-check-${index}`}
                checked={checked[index]}
                aria-describedby={`${id}-detail-${index}`}
                onChange={(event) => {
                  const value = event.currentTarget.checked;
                  setChecked(previous => previous.map((item, i) => i === index ? value : item));
                }}
                style={{ flexShrink: 0, width: 18, height: 18, marginTop: 3, accentColor: 'var(--brand)' }}
              />
              <div style={{ flex: 1 }}>
                <label htmlFor={`${id}-check-${index}`} style={{ display: 'block', color: 'var(--ink)', fontWeight: 600, cursor: 'pointer' }}>{label}</label>
                <p id={`${id}-detail-${index}`} className="body-sm" style={{ color: 'var(--stone)', margin: '4px 0 0' }}>{detail}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="body-sm" style={{ color: 'var(--stone)', marginTop: 14 }}>
        For general information in England and Wales only. This checklist is not legal advice. Your selections are not saved.
      </p>
      <ul aria-label="Official guidance" className="body-sm" style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 14px', listStyle: 'none', padding: 0, margin: '8px 0 0' }}>
        {sources.map(([label, href]) => (
          <li key={href}><a href={href} style={{ textDecoration: 'underline' }}>{label}</a></li>
        ))}
      </ul>
    </section>
  );
}
