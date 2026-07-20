import SectionHeader from '../components/SectionHeader';

const days = [
  {
    day: 'Day 1',
    title: 'Arrival and waterfront dinner',
    detail: 'Settle in with a sunset walk and an intimate dinner reservation overlooking the caldera.',
    icon: '✈',
  },
  {
    day: 'Day 2',
    title: 'Historic center and rooftop brunch',
    detail: 'Balance culture, food, and a relaxed pace with a private guide through the old town.',
    icon: '🗺',
  },
  {
    day: 'Day 3',
    title: 'Ocean escape and spa time',
    detail: 'Reserve a slower afternoon with spa access, cliff swimming, and coastal views at dusk.',
    icon: '🌊',
  },
];

function ItineraryPage() {
  return (
    <div className="inner-page">
      <div className="inner-page-header">
        <SectionHeader
          eyebrow="Santorini · Jun 14–19"
          title="Your day-by-day journey"
          description="A polished, curated plan built around your pace."
        />
        <div className="trip-meta-tags">
          <span className="destination-tag">5 nights</span>
          <span className="duration-tag">$3,180</span>
          <span className="price-tag">Boutique luxury</span>
        </div>
      </div>

      <div className="itinerary-timeline">
        {days.map((item, i) => (
          <article key={item.day} className="itinerary-day-card">
            <div className="itinerary-day-number">
              <span className="day-badge">{i + 1}</span>
            </div>
            <div className="itinerary-day-body">
              <p className="label">{item.day}</p>
              <h3>{item.title}</h3>
              <p className="itinerary-day-detail">{item.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default ItineraryPage;
