import { Link } from 'react-router-dom';

function PlannerPage() {
  return (
    <div className="page-shell" style={{ textAlign: 'center', padding: '60px 20px' }}>
      <p className="eyebrow">Interactive Planner</p>
      <h2>Plan Your Next Journey</h2>
      <p style={{ color: 'var(--muted)', maxWidth: '500px', margin: '0 auto 24px' }}>
        This is a placeholder for the VoyageSync AI-driven trip planner. Here, you'll be able to create day-by-day itineraries, explore destinations, and customize budgets.
      </p>
      <Link className="button" to="/dashboard">
        Return to Dashboard
      </Link>
    </div>
  );
}

export default PlannerPage;
