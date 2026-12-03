export function CareCalculator() {
  return (
    <div className="edition-calculator" style={{ background: 'var(--parchment-2)', border: '1px solid var(--border)', padding: '24px 22px', margin: '20px 0' }}>
      <h3 style={{ fontSize: 18, marginBottom: 8 }}>Residential care funding in England</h3>
      <p className="body-sm mb-3">In 2026–27, the lower capital limit is <strong>£14,250</strong> and the upper limit is <strong>£23,250</strong>. These are limits for assessable capital, not a cap on the cost of care.</p>
      <ul className="body-sm mb-3" style={{ paddingLeft: 20, listStyle: 'disc' }}>
        <li><strong>Above £23,250:</strong> you usually pay the full cost of residential care.</li>
        <li><strong>Between the limits:</strong> the council considers your income and may also assess a contribution based on capital above £14,250.</li>
        <li><strong>At or below £14,250:</strong> there is normally no contribution from capital, though income may still count.</li>
      </ul>
      <p className="body-sm mb-3">Your council decides what counts in the financial assessment. Whether it counts your home or a trust interest depends on the circumstances. A trust does not guarantee that assets will be excluded or that care fees will be lower.</p>
      <p className="body-sm"><a href="https://www.gov.uk/government/publications/social-care-charging-for-local-authorities-2026-to-2027/social-care-charging-for-care-and-support-2026-to-2027-local-authority-circular">Read the current government guidance</a> or ask your council for a financial assessment.</p>
    </div>
  );
}
