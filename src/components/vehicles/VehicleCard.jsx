import Icon from '../Icon'
import FavoriteButton from '../FavoriteButton'

function formatPrice(price) {
  return price == null ? 'Не указана' : new Intl.NumberFormat('ru-RU').format(price) + ' $'
}

function VehicleCard({
  vehicle,
  onSelect,
  isFavorite = false,
  onToggleFavorite,
  isCompared = false,
  onToggleCompare,
}) {
  return (
    <article className="vehicle-card">
      <div className="vehicle-card-actions">
        <FavoriteButton
          active={isFavorite}
          label={vehicle.name}
          onClick={() => onToggleFavorite?.({ type: 'vehicle', id: vehicle.id })}
        />
        {onToggleCompare && (
          <button
            type="button"
            className={`compare-toggle ${isCompared ? 'active' : ''}`}
            aria-label={`${isCompared ? 'Убрать из сравнения' : 'Добавить в сравнение'}: ${vehicle.name}`}
            aria-pressed={isCompared}
            onClick={() => onToggleCompare(vehicle.id)}
          >
            <Icon name={isCompared ? 'check' : 'compare'} size={18} />
          </button>
        )}
      </div>

      <button
        type="button"
        className="vehicle-card-open"
        onClick={() => onSelect(vehicle)}
        aria-label={`Открыть подробную информацию: ${vehicle.manufacturer} ${vehicle.name}`}
      >
        <div className="vehicle-placeholder" aria-hidden="true">
          <Icon name="car" size={34} />
          <span>{vehicle.manufacturer}</span>
        </div>

        <div className="vehicle-card-body">
          <div className="vehicle-card-heading">
            <div>
              <span className="vehicle-manufacturer">{vehicle.manufacturer}</span>
              <h3>{vehicle.name}</h3>
            </div>
            <span className="vehicle-class">{vehicle.className}</span>
          </div>

          <div className="vehicle-card-meta">
            <span>
              <small>Стоимость</small>
              <strong>{formatPrice(vehicle.price)}</strong>
            </span>
            {vehicle.maxSpeedKmh != null ? (
              <span>
                <small>Макс. скорость</small>
                <strong>{vehicle.maxSpeedKmh} км/ч</strong>
              </span>
            ) : (
              <span>
                <small>Макс. скорость</small>
                <strong>Не указана</strong>
              </span>
            )}
          </div>
        </div>
      </button>
    </article>
  )
}

export default VehicleCard
