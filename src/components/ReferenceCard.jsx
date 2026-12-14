import Icon from './Icon'
import FavoriteButton from './FavoriteButton'

function ReferenceCard({
  item,
  icon,
  onSelect,
  type,
  isFavorite = false,
  onToggleFavorite,
}) {
  return (
    <article className="reference-card">
      <FavoriteButton
        active={isFavorite}
        label={item.name}
        onClick={() => onToggleFavorite?.({ type, id: item.id })}
      />
      <button
        type="button"
        className="reference-card-open"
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
    </article>
  )
}

export default ReferenceCard
