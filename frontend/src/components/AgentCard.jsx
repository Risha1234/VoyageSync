function AgentCard({ title, description, tag }) {
  return (
    <article className="agent-card">
      <div className="agent-card-top">
        <h3>{title}</h3>
        <span className="tag">{tag}</span>
      </div>
      <p>{description}</p>
      <button className="button button-small" type="button">
        Open
      </button>
    </article>
  );
}

export default AgentCard;
