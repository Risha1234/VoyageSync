import SectionHeader from '../components/SectionHeader';

const bookings = [
  {
    type: 'Flight',
    icon: '✈',
    title: 'Direct return flight to Santorini',
    detail: '14 Jun · Departure 08:30 · JIA Airlines',
    status: 'Confirmed',
  },
  {
    type: 'Stay',
    icon: '🏨',
    title: 'Caldera View Boutique Suite',
    detail: 'Jun 14–19 · 5 nights · Breakfast included',
    status: 'Confirmed',
  },
  {
    type: 'Transport',
    icon: '🚗',
    title: 'Private airport transfer',
    detail: 'Jun 14 · Arrival pickup · Santorini Airport',
    status: 'Pending',
  },
];

function BookingsPage() {
  return (
    <div className="inner-page">
      <SectionHeader
        eyebrow="Your reservations"
        title="Every booking in one place"
        description="Flights, stays, and transfers — all confirmed and ready."
      />

      <div className="bookings-list">
        {bookings.map((b) => (
          <article key={b.title} className="booking-row panel-card">
            <div className="booking-icon-wrap">{b.icon}</div>
            <div className="booking-info">
              <p className="label">{b.type}</p>
              <h3>{b.title}</h3>
              <p className="booking-detail">{b.detail}</p>
            </div>
            <div className={`booking-status ${b.status === 'Confirmed' ? 'status-confirmed' : 'status-pending'}`}>
              {b.status}
            </div>
          </article>
        ))}
      </div>

      <div className="panel-card" style={{ marginTop: '24px' }}>
        <SectionHeader
          eyebrow="History"
          title="Past bookings"
          description="A clean record of where you've been."
        />
        <div className="empty-state">Your travel history will appear here once trips are completed.</div>
      </div>
    </div>
  );
}

export default BookingsPage;
