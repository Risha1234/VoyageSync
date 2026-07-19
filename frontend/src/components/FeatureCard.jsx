function FeatureCard({ title, description, tag }) {
  return (
    <article className="trip-item">
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <span>{tag}</span>
    </article>
  );
}

export default FeatureCard;
