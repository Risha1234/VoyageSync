import { Link } from 'react-router-dom';

function StatisticCard({ title, value, detail, accent, linkTo, linkLabel }) {
  const cardContent = (
    <>
      <p className="stat-label">{title}</p>
      <h3>{value}</h3>
      <p className="stat-detail">{detail}</p>
      {linkTo && linkLabel && (
        <div className="stat-action-link">
          <span>{linkLabel}</span>
          <span className="arrow">→</span>
        </div>
      )}
    </>
  );

  if (linkTo) {
    return (
      <Link to={linkTo} className={`stat-card interactive ${accent || ''}`} style={{ textDecoration: 'none' }}>
        {cardContent}
      </Link>
    );
  }

  return (
    <article className={`stat-card ${accent || ''}`}>
      {cardContent}
    </article>
  );
}

export default StatisticCard;

