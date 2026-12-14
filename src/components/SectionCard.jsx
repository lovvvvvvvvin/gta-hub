import Icon from './Icon'

function SectionCard({ card, onClick }) {
  return (
    <button type="button" className="section-card" onClick={() => onClick(card.title)}>
      <span className="card-icon">
        <Icon name={card.icon} size={24} />
      </span>
      <span className="card-content">
        <strong>{card.title}</strong>
        <span>{card.description}</span>
        <small className="card-count">{card.countLabel}</small>
      </span>
      <span className="card-arrow">
        <Icon name="arrow" size={18} />
      </span>
    </button>
  )
}

export default SectionCard
