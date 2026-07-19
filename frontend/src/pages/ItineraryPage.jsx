import SectionHeader from '../components/SectionHeader';

const days = [
  { day: 'Day 1', title: 'Arrival and waterfront dinner', detail: 'Settle in with a sunset walk and an intimate dinner reservation.' },
  { day: 'Day 2', title: 'Historic center and rooftop brunch', detail: 'Balance culture, food, and a relaxed pace with a private guide.' },
  { day: 'Day 3', title: 'Ocean escape and spa time', detail: 'Reserve a slower afternoon with spa access and coastal views.' }
];

function ItineraryPage() {
  return (
    <div className="workspace-page">
      <SectionHeader
        eyebrow="Itinerary"
        title="Your day-by-day plan"
        description="A polished, editable structure for each stop on the route."
      />

      <section className="panel-card">
        <div className="timeline-list">
          {days.map((item) => (
            <article key={item.day} className="timeline-card">
              <div className="timeline-marker" />
              <div>
                <p className="label">{item.day}</p>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ItineraryPage;
