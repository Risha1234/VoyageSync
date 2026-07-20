import { useApp } from '../contexts/AppContext';
import SectionHeader from '../components/SectionHeader';

function ProfilePage() {
  const { user } = useApp();
  const displayName = user?.name || 'Ashita';
  const displayEmail = user?.email || 'ashita@voyagesync.com';
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <div className="inner-page">
      <div className="profile-hero">
        <div className="profile-avatar">{initial}</div>
        <div className="profile-hero-text">
          <h1 className="profile-name">{displayName}</h1>
          <p className="profile-email">{displayEmail}</p>
          <span className="destination-tag" style={{ display: 'inline-block', marginTop: '8px' }}>Premium Traveler</span>
        </div>
      </div>

      <div className="profile-grid">
        <div className="panel-card">
          <p className="label">Travel style</p>
          <h3 style={{ marginTop: '8px', marginBottom: '12px' }}>Slow luxury explorer</h3>
          <p style={{ color: 'var(--muted)', lineHeight: 1.6 }}>
            Boutique stays · food-forward city breaks · curated cultural moments
          </p>
        </div>

        <div className="panel-card">
          <p className="label">Saved journeys</p>
          <div className="empty-state" style={{ marginTop: '12px' }}>
            Favorite destinations and trip concepts will appear here.
          </div>
        </div>

        <div className="panel-card">
          <p className="label">Travel stats</p>
          <div className="profile-stats-row">
            <div className="profile-stat">
              <strong>12</strong>
              <span>Trips planned</span>
            </div>
            <div className="profile-stat">
              <strong>4</strong>
              <span>Countries</span>
            </div>
            <div className="profile-stat">
              <strong>84%</strong>
              <span>Budget health</span>
            </div>
          </div>
        </div>

        <div className="panel-card">
          <p className="label">Preferences</p>
          <div className="empty-state" style={{ marginTop: '12px' }}>
            Notification and notification settings will live here.
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
