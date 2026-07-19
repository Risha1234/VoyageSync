import StatisticCard from '../components/StatisticCard';
import AgentCard from '../components/AgentCard';
import SectionHeader from '../components/SectionHeader';

const stats = [
  { title: 'Trips planned', value: '12', detail: 'Across 4 countries', accent: 'accent-teal' },
  { title: 'Budget health', value: '84%', detail: 'Within your target range', accent: 'accent-blue' },
  { title: 'Next departure', value: '14 Jun', detail: 'Lisbon • 3 nights', accent: 'accent-gold' }
];

const agents = [
  { title: 'Concierge', description: 'Surface the best stays and dining near your route.', tag: 'Live' },
  { title: 'Budget scout', description: 'Find savings opportunities while preserving comfort.', tag: 'Smart' },
  { title: 'Itinerary builder', description: 'Shape a polished day-by-day flow in minutes.', tag: 'Auto' }
];

function DashboardPage() {
  return (
    <div className="workspace-page">
      <SectionHeader
        eyebrow="Overview"
        title="Your next trip is almost ready"
        description="A calm workspace for the details that matter."
      />

      <section className="trip-hero-card">
        <div className="trip-hero-copy">
          <p className="label">Upcoming escape</p>
          <h3>Island mornings, sea-view dinners, and room to breathe</h3>
          <p>Everything is shaped for a slower, smoother arrival.</p>
          <div className="trip-meta">
            <span>Santorini</span>
            <span>5 nights</span>
            <span>$3,180</span>
          </div>
        </div>
        <div className="trip-hero-side">
          <div className="quick-pill">Private transfer ready</div>
          <div className="quick-pill">Boutique stays saved</div>
          <div className="quick-pill">Budget on track</div>
        </div>
      </section>

      <section className="stats-grid">
        {stats.map((item) => (
          <StatisticCard key={item.title} {...item} />
        ))}
      </section>

      <section className="workspace-grid two-up">
        <article className="panel-card">
          <SectionHeader eyebrow="Next move" title="A few things to confirm" />
          <ul className="activity-list">
            <li>Reserve the sunset sailing before Friday</li>
            <li>Review the late-night dinner shortlist</li>
            <li>Keep the flight transfer timing flexible</li>
          </ul>
        </article>

        <article className="panel-card">
          <SectionHeader eyebrow="Activity" title="Recent planning" />
          <ul className="activity-list">
            <li>Booked a private transfer in Lisbon</li>
            <li>Saved a boutique hotel in Kyoto</li>
            <li>Updated your budget for the summer escape</li>
          </ul>
        </article>
      </section>

      <section className="panel-card">
        <SectionHeader eyebrow="Agents" title="Planning agents" />
        <div className="agent-grid">
          {agents.map((agent) => (
            <AgentCard key={agent.title} {...agent} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default DashboardPage;
