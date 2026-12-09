'use client';

import { useId, useState } from 'react';

const items = [
  [
    "Money and property",
    "Think about bills, banking, pensions and property. A property and financial affairs LPA may be used once registered, with your permission, unless you restrict when it can be used."
  ],
  [
    "Health and welfare",
    "Think about care arrangements, daily routines and medical care. This type can only be used for a decision you cannot make yourself. On the form you choose whether to give your attorneys authority over life-sustaining treatment."
  ],
  [
    "Who would act for you?",
    "Think of someone you trust and ask whether they are willing to act. If you want more than one attorney, consider how they should work together and whether to name replacements."
  ],
  [
    "Confirm you can make an LPA",
    "You must be 18 or over and have mental capacity to make the LPA. If you need help understanding the process or are unsure about capacity, seek qualified advice."
  ],
  [
    "Read the form and signing guide",
    "Identify an eligible certificate provider and witnesses. Use the Office of the Public Guardian guide to check who signs, who witnesses and in what order."
  ],
  [
    "Register before it can be used",
    "Notify anyone you listed as a person to tell, then apply to register with the Office of the Public Guardian. Check the current fee and any help with fees before applying."
  ]
];
const sources = [
  [
    "Types of lasting power of attorney",
    "https://www.gov.uk/power-of-attorney"
  ],
  [
    "Office of the Public Guardian signing guide",
    "https://www.gov.uk/government/publications/lasting-power-of-attorney-forms/lp12-make-and-register-your-lasting-power-of-attorney-a-guide-web-version"
  ],
  [
    "Register a lasting power of attorney",
    "https://www.gov.uk/power-of-attorney/register"
  ]
];

export default function LPAChecklist() {
  const [checked, setChecked] = useState<boolean[]>(() => items.map(() => false));
  const id = useId();
  const count = checked.filter(Boolean).length;

  return (
    <section
      className="edition-calculator"
      aria-labelledby={id}
      style={{ background: 'var(--parchment-2)', border: '1px solid var(--border)', padding: '24px 22px', margin: '20px 0' }}
    >
      <h2 id={id} style={{ fontSize: 20, color: 'var(--ink)', marginBottom: 4 }}>LPA preparation checklist</h2>
      <p className="body-sm" style={{ color: 'var(--stone)', marginBottom: 10 }}>Think through the decisions you want help with before making a lasting power of attorney.</p>
      <p id={`${id}-help`} className="body-sm" style={{ color: 'var(--stone)', marginBottom: 12 }}>Tick the topics you’ve considered. You do not need to make both types of LPA.</p>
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
