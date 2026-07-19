function DestinationCard({ destination }) {
  return (
    <article className="destination-card">
      <img src={destination.image} alt={destination.title} />
      <div className="card-content">
        <h3>{destination.title}</h3>
        <p>{destination.description}</p>
        <span>{destination.detail}</span>
      </div>
    </article>
  );
}

export default DestinationCard;
