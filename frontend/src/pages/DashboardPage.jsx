import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function DashboardPage() {
  const { user } = useAuth();

  // Mock data
  const upcomingTrip = {
    destination: 'Amalfi Coast, Italy',
    dates: 'Sep 12 – Sep 19, 2026',
    duration: '7 Days',
    budget: '$3,400',
    status: 'Confirmed',
    image: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=800&q=80',
  };

  const recentTrips = [
    {
      id: 1,
      destination: 'Kyoto, Japan',
      dates: 'May 2026',
      image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 2,
      destination: 'Reykjavík, Iceland',
      dates: 'Jan 2026',
      image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 3,
      destination: 'Lisbon, Portugal',
      dates: 'Nov 2025',
      image: 'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=800&q=80',
    },
  ];

  const recentAIActivities = [
    { type: 'Itinerary Generated', detail: '7-Day Kyoto Autumn Leaf Tour', time: '2 hours ago' },
    { type: 'Destination Explored', detail: 'Estimated flight & lodge costs for Patagonia', time: 'Yesterday' },
    { type: 'Budget Estimated', detail: '$2,800 total budget parsed for Lisbon getaway', time: '3 days ago' },
  ];

  const notifications = [
    { id: 1, text: 'AI Tip: Amalfi weather is perfect for a boat tour on Sep 14.', type: 'suggestion' },
    { id: 2, text: 'Flight alert: Price dropped by $80 for your saved Tokyo route.', type: 'alert' },
    { id: 3, text: 'Itinerary update: Added "Ravello Villa Walk" to your morning schedule.', type: 'update' },
  ];

  const travelStats = [
    { label: 'Trips Planned', value: '12' },
    { label: 'Cities Visited', value: '28' },
    { label: 'Money Saved', value: '$1,240' },
  ];

  const aiRecommendation = {
    destination: 'Swiss Alps (Zermatt)',
    matchReason: '96% Match based on your preference for quiet mountain lodges & glacier hikes.',
    highlight: 'Recommended stay: Mountain View Chalet',
  };

  return (
    <div className="page-shell dashboard-shell">
      {/* 1. Welcome Hero Section */}
      <section className="dashboard-hero">
        <div className="hero-welcome">
          <p className="eyebrow">Traveler Workspace</p>
          <h1>Welcome back, {user?.name || user?.email.split('@')[0]}</h1>
          <p className="hero-sub">Where would you like VoyageSync to take you next?</p>
          <Link className="button btn-plan-trip" to="/planner">
            ✦ Plan New Trip
          </Link>
        </div>
      </section>

      {/* Grid Layout for main content */}
      <div className="dashboard-grid">
        
        {/* Left/Main Column */}
        <div className="main-col">
          {/* 2. Upcoming Trip Card */}
          <div className="dashboard-card upcoming-card">
            <div className="card-header">
              <span className="badge-status">{upcomingTrip.status}</span>
              <h3>Upcoming Journey</h3>
            </div>
            <div className="upcoming-content">
              <div className="upcoming-img">
                <img src={upcomingTrip.image} alt={upcomingTrip.destination} />
              </div>
              <div className="upcoming-details">
                <h4>{upcomingTrip.destination}</h4>
                <p className="trip-dates">📅 {upcomingTrip.dates}</p>
                <div className="trip-meta-row">
                  <div>
                    <span>Duration</span>
                    <strong>{upcomingTrip.duration}</strong>
                  </div>
                  <div>
                    <span>Budget</span>
                    <strong>{upcomingTrip.budget}</strong>
                  </div>
                </div>
                <Link to={`/trips/upcoming`} className="button button-small button-ghost btn-itinerary">
                  View Itinerary
                </Link>
              </div>
            </div>
          </div>

          {/* 3. AI Quick Actions */}
          <div className="quick-actions-section">
            <h3 className="section-title">AI Quick Actions</h3>
            <div className="quick-actions-grid">
              <Link to="/planner" className="action-card">
                <span className="action-icon">🗺️</span>
                <h4>Plan a Trip</h4>
                <p>Generate day-by-day itineraries tailored to your style.</p>
              </Link>
              <div className="action-card">
                <span className="action-icon">🧭</span>
                <h4>Explore Destinations</h4>
                <p>Discover hidden gems and local favorites worldwide.</p>
              </div>
              <div className="action-card">
                <span className="action-icon">💰</span>
                <h4>Estimate Budget</h4>
                <p>Calculate realistic stay, food, and transport costs.</p>
              </div>
              <div className="action-card">
                <span className="action-icon">📂</span>
                <h4>View Saved Trips</h4>
                <p>Access your collection of planned and draft travels.</p>
              </div>
            </div>
          </div>

          {/* 4. Recent Trips */}
          <div className="recent-trips-section">
            <h3 className="section-title">Recent Trips</h3>
            <div className="recent-trips-scroll">
              {recentTrips.map((trip) => (
                <Link key={trip.id} to={`/trips/${trip.id}`} className="recent-trip-card">
                  <img src={trip.image} alt={trip.destination} />
                  <div className="recent-trip-info">
                    <h4>{trip.destination}</h4>
                    <p>{trip.dates}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right/Sidebar Column */}
        <div className="sidebar-col">
          {/* 6. Travel Statistics */}
          <div className="dashboard-card stats-card">
            <h3>Your Travel Stats</h3>
            <div className="stats-grid">
              {travelStats.map((stat, i) => (
                <div key={i} className="stat-item">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 5. Notifications Panel */}
          <div className="dashboard-card notifications-card">
            <h3>Updates & AI Suggestions</h3>
            <div className="notifications-list">
              {notifications.map((notif) => (
                <div key={notif.id} className={`notification-item ${notif.type}`}>
                  <p>{notif.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 7. AI Recommendation */}
          <div className="dashboard-card recommendation-card">
            <div className="card-header">
              <span className="badge-ai">AI Suggestion</span>
              <h3>Recommended Destination</h3>
            </div>
            <div className="recommendation-content">
              <h4>{aiRecommendation.destination}</h4>
              <p className="reason">{aiRecommendation.matchReason}</p>
              <p className="highlight-tag">{aiRecommendation.highlight}</p>
              <Link to="/planner" className="text-link">Start planning this trip →</Link>
            </div>
          </div>

          {/* Recent AI Activity Card */}
          <div className="dashboard-card activity-card">
            <h3>Recent AI Assistant Activity</h3>
            <div className="activity-list">
              {recentAIActivities.map((act, i) => (
                <div key={i} className="activity-item">
                  <div className="activity-meta">
                    <strong>{act.type}</strong>
                    <span>{act.time}</span>
                  </div>
                  <p>{act.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default DashboardPage;
