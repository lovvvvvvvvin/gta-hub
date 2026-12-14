import Icon from './Icon'

function ReferenceCard({ item, icon, onSelect }) {
  return (
    <button
      type="button"
      className="reference-card"
      onClick={() => onSelect(item)}
      aria-label={`Подробнее: ${item.name}`}
    >
      <span className="reference-card-icon">
        <Icon name={icon} size={24} />
      </span>
      <span className="reference-card-content">
        <span className="vehicle-manufacturer">{item.category}</span>
        <strong>{item.name}</strong>
        {item.originalName && <small>{item.originalName}</small>}
      </span>
      <Icon name="arrow" size={18} />
    </button>
  )
}

export default ReferenceCard
