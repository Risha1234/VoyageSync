import SectionHeader from '../components/SectionHeader';

const budgetItems = [
  { label: 'Stay', amount: '$1,420', pct: 45 },
  { label: 'Dining', amount: '$620', pct: 20 },
  { label: 'Activities', amount: '$480', pct: 15 },
  { label: 'Transport', amount: '$260', pct: 8 },
];

function BudgetPage() {
  return (
    <div className="inner-page">
      <SectionHeader
        eyebrow="Budget tracker"
        title="Your trip, financially effortless"
        description="Every category tracked, every dollar intentional."
      />

      <div className="budget-layout">
        <div className="budget-overview-card panel-card">
          <p className="label">Total planned spend</p>
          <h2 className="budget-total">$2,780</h2>
          <p className="budget-of">of $3,180 budget · <strong style={{ color: 'var(--teal)' }}>84% optimized</strong></p>
          <div className="budget-bar-container">
            {budgetItems.map((item) => (
              <div
                key={item.label}
                className="budget-bar-segment"
                style={{ width: `${item.pct}%` }}
                title={`${item.label}: ${item.amount}`}
              />
            ))}
          </div>
          <div className="budget-legend">
            {budgetItems.map((item) => (
              <div key={item.label} className="budget-legend-item">
                <span className="budget-legend-label">{item.label}</span>
                <span className="budget-legend-amount">{item.amount}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="budget-insight-card panel-card">
          <p className="label">AI suggestion</p>
          <h3>Save without compromise</h3>
          <p className="budget-insight-text">
            Switch one premium dinner to a neighborhood tasting menu and save 18% — without losing the atmosphere.
          </p>
          <div className="empty-state" style={{ marginTop: '16px' }}>
            More savings insights will appear as your trip evolves.
          </div>
        </div>
      </div>
    </div>
  );
}

export default BudgetPage;
