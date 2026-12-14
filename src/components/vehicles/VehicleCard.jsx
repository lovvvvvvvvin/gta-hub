import Icon from '../Icon'

function formatPrice(price) {
  return price == null ? 'Не указана' : new Intl.NumberFormat('ru-RU').format(price) + ' $'
}

function VehicleCard({ vehicle, onSelect }) {
  return (
    <button
      type="button"
      className="vehicle-card"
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
  )
}

export default VehicleCard
