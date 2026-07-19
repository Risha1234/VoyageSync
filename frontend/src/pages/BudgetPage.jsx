import SectionHeader from '../components/SectionHeader';

function BudgetPage() {
  return (
    <div className="workspace-page">
      <SectionHeader
        eyebrow="Budget"
        title="Keep your trip financially effortless"
        description="Track categories, monitor savings, and stay aligned with your vision."
      />

      <section className="workspace-grid two-up">
        <article className="panel-card">
          <h3>Trip budget overview</h3>
          <ul className="activity-list">
            <li>Stay: $1,420</li>
            <li>Dining: $620</li>
            <li>Activities: $480</li>
            <li>Transport: $260</li>
          </ul>
        </article>
        <article className="panel-card">
          <h3>Budget optimizer</h3>
          <p>Switch a premium dinner night to a neighborhood tasting menu and save 18% without losing the experience.</p>
        </article>
      </section>

      <section className="panel-card">
        <SectionHeader eyebrow="Insights" title="Savings insights" description="Small adjustments can create meaningful room for extras." />
        <div className="empty-state">Savings recommendations will appear here as your trip evolves.</div>
      </section>
    </div>
  );
}

export default BudgetPage;
