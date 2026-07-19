function StatisticCard({ title, value, detail, accent }) {
  return (
    <article className={`stat-card ${accent || ''}`}>
      <p className="stat-label">{title}</p>
      <h3>{value}</h3>
      <p className="stat-detail">{detail}</p>
    </article>
  );
}

export default StatisticCard;
