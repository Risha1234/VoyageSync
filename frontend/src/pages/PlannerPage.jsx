import SectionHeader from '../components/SectionHeader';

function PlannerPage() {
  return (
    <div className="inner-page">
      <SectionHeader
        eyebrow="Trip planner"
        title="Shape your next escape"
        description="Tell us where you want to go — we'll handle the rest."
      />

      <div className="planner-card panel-card">
        <div className="planner-intro">
          <p className="label">New trip</p>
          <h3 style={{ marginTop: '4px', marginBottom: '8px' }}>Where are you headed?</h3>
          <p style={{ color: 'var(--muted)', marginBottom: 0 }}>
            Enter your destination and travel preferences to generate a personalized itinerary.
          </p>
        </div>

        <div className="planner-form-grid">
          <label className="planner-field">
            <span>Destination</span>
            <input type="text" placeholder="e.g. Santorini, Kyoto, Patagonia" />
          </label>
          <label className="planner-field">
            <span>Travel dates</span>
            <input type="text" placeholder="Select dates" />
          </label>
          <label className="planner-field">
            <span>Budget range</span>
            <select defaultValue="">
              <option value="" disabled>Select budget</option>
              <option value="mid">$2k – $4k</option>
              <option value="premium">$4k – $8k</option>
              <option value="ultra">$8k+</option>
            </select>
          </label>
          <label className="planner-field">
            <span>Travel style</span>
            <select defaultValue="">
              <option value="" disabled>Choose a style</option>
              <option value="slow">Slow luxury</option>
              <option value="adventure">Adventure</option>
              <option value="cultural">Cultural immersion</option>
            </select>
          </label>
          <label className="planner-field">
            <span>Traveling as</span>
            <select defaultValue="">
              <option value="" disabled>Solo or group?</option>
              <option value="solo">Solo</option>
              <option value="couple">Couple</option>
              <option value="group">Group</option>
            </select>
          </label>
        </div>

        <div className="planner-actions">
          <button className="button" type="button">
            Build my trip ✦
          </button>
        </div>
      </div>
    </div>
  );
}

export default PlannerPage;
