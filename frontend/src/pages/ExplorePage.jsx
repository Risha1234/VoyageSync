import SectionHeader from '../components/SectionHeader';
import { destinations } from '../data/mockData';

const curated = [
  { category: 'Stays', items: ['Harbor villa · Santorini', 'Ryokan suite · Kyoto', 'Design loft · Lisbon'] },
  { category: 'Dining', items: ['Cliffside bistro', 'Riverside omakase', 'Garden chef table'] },
  { category: 'Experiences', items: ['Private sailing', 'Spa ritual', 'Cultural atelier tour'] },
];

function ExplorePage() {
  return (
    <div className="inner-page">
      <SectionHeader
        eyebrow="Curated for you"
        title="Places worth lingering in"
        description="Refined picks shaped around your travel style."
      />

      <div className="explore-destinations-grid">
        {destinations.map((dest) => (
          <article key={dest.title} className="explore-dest-card">
            <div className="explore-dest-img-wrap">
              <img src={dest.image} alt={dest.title} className="explore-dest-img" />
            </div>
            <div className="explore-dest-body">
              <h3>{dest.title}</h3>
              <p>{dest.description}</p>
              <span className="destination-tag">{dest.detail}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="explore-curated-grid">
        {curated.map((section) => (
          <div key={section.category} className="panel-card">
            <p className="label">{section.category}</p>
            <ul className="explore-list">
              {section.items.map((item) => (
                <li key={item} className="explore-list-item">
                  <span className="explore-list-bullet">→</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ExplorePage;
