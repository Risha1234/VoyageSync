import SectionHeader from '../components/SectionHeader';

const sections = [
  { title: 'Destinations', items: ['Kyoto', 'Santorini', 'Patagonia'] },
  { title: 'Restaurants', items: ['Cliffside bistro', 'Riverside omakase', 'Garden chef table'] },
  { title: 'Hotels', items: ['Harbor villa', 'Ocean suite', 'Design loft'] },
  { title: 'Experiences', items: ['Private sailing', 'Spa ritual', 'Cultural atelier'] }
];

function ExplorePage() {
  return (
    <div className="workspace-page">
      <SectionHeader
        eyebrow="Explore"
        title="Discover places worth lingering in"
        description="Browse refined picks across stays, dining, and moments."
      />

      <section className="explore-grid">
        {sections.map((section) => (
          <article key={section.title} className="panel-card">
            <h3>{section.title}</h3>
            <ul className="activity-list">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </div>
  );
}

export default ExplorePage;
