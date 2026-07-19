import SectionHeader from '../components/SectionHeader';

function BookingsPage() {
  return (
    <div className="workspace-page">
      <SectionHeader
        eyebrow="Bookings"
        title="Manage every reservation in one place"
        description="A premium view of flights, stays, and ground transport."
      />

      <section className="booking-grid">
        <article className="panel-card">
          <h3>Flight booking</h3>
          <p>Direct return flight to Lisbon • 14 Jun</p>
        </article>
        <article className="panel-card">
          <h3>Hotel booking</h3>
          <p>Design stay with breakfast • 3 nights</p>
        </article>
        <article className="panel-card">
          <h3>Cab booking</h3>
          <p>Airport transfer arranged for arrival time</p>
        </article>
      </section>

      <section className="panel-card">
        <SectionHeader eyebrow="History" title="Booking history" description="Recent confirmations and upcoming changes." />
        <div className="empty-state">Your recent bookings will appear here as a polished history timeline.</div>
      </section>
    </div>
  );
}

export default BookingsPage;
