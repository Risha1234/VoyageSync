import SectionHeader from '../components/SectionHeader';

function ProfilePage() {
  return (
    <div className="workspace-page">
      <SectionHeader
        eyebrow="Profile"
        title="Personalize your travel profile"
        description="Shape your preferences and keep your favorite journeys close at hand."
      />

      <section className="workspace-grid two-up">
        <article className="panel-card">
          <h3>User information</h3>
          <p>Name: Avery Brooks</p>
          <p>Email: avery@voyagesync.com</p>
        </article>
        <article className="panel-card">
          <h3>Travel preferences</h3>
          <p>Slow luxury • boutique stays • food-forward city breaks</p>
        </article>
      </section>

      <section className="workspace-grid two-up">
        <article className="panel-card">
          <h3>Saved trips</h3>
          <div className="empty-state">Keep favorite concepts and inspiration here.</div>
        </article>
        <article className="panel-card">
          <h3>Settings</h3>
          <div className="empty-state">Notification and privacy preferences will live here.</div>
        </article>
      </section>
    </div>
  );
}

export default ProfilePage;
