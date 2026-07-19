import SectionHeader from '../components/SectionHeader';

function PlannerPage() {
  return (
    <div className="workspace-page">
      <SectionHeader
        eyebrow="Planner"
        title="Shape your next escape"
        description="Create a trip from scratch with a premium, guided flow."
      />

      <section className="panel-card planner-form-card">
        <div className="planner-form">
          <div className="form-block">
            <label>Create New Trip</label>
            <div className="empty-state">Start a fresh itinerary with your preferred destination and pace.</div>
          </div>
          <div className="form-grid">
            <label>
              Destination
              <input placeholder="Where are you headed?" />
            </label>
            <label>
              Dates
              <input type="text" placeholder="Select dates" />
            </label>
            <label>
              Budget
              <select defaultValue="">
                <option value="" disabled>Select budget</option>
                <option value="mid">$2k - $4k</option>
                <option value="premium">$4k - $8k</option>
              </select>
            </label>
            <label>
              Travel style
              <select defaultValue="">
                <option value="" disabled>Select style</option>
                <option value="slow">Slow luxury</option>
                <option value="adventure">Adventure</option>
              </select>
            </label>
            <label>
              Group / Solo
              <select defaultValue="">
                <option value="" disabled>Travel type</option>
                <option value="solo">Solo</option>
                <option value="group">Group</option>
              </select>
            </label>
          </div>
          <button className="button" type="button">Build trip</button>
        </div>
      </section>
    </div>
  );
}

export default PlannerPage;
