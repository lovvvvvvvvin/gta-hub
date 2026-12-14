import { useEffect } from 'react'

function formatPrice(price) {
  return price == null ? 'Не указана' : new Intl.NumberFormat('ru-RU').format(price) + ' $'
}

function VehicleDetails({ vehicle, onClose }) {
  useEffect(() => {
    if (!vehicle) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [vehicle, onClose])

  if (!vehicle) return null

  return (
    <div className="vehicle-modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="vehicle-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="vehicle-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Закрыть">
          ×
        </button>

        <p className="eyebrow">{vehicle.manufacturer}</p>
        <h2 id="vehicle-modal-title">{vehicle.name}</h2>
        <p className="vehicle-modal-description">{vehicle.description}</p>

        <div className="vehicle-modal-stats">
          <div>
            <span>Класс</span>
            <strong>{vehicle.className}</strong>
          </div>
          <div>
            <span>Базовая стоимость</span>
            <strong>{formatPrice(vehicle.price)}</strong>
          </div>
          <div>
            <span>Максимальная скорость</span>
            <strong>{vehicle.maxSpeedKmh != null ? `${vehicle.maxSpeedKmh} км/ч` : 'Не указана в достоверных источниках'}</strong>
          </div>
        </div>

        <div className="vehicle-sources">
          <h3>Источники игровых характеристик</h3>
          {vehicle.sources.map((source) => (
            <div className="vehicle-source" key={source.url}>
              <a href={source.url} target="_blank" rel="noreferrer">
                {source.label}
              </a>
              {source.fields?.length > 0 && (
                <span>
                  {source.fields
                    .map((field) => ({
                      className: 'Класс',
                      description: 'Описание',
                      manufacturer: 'Производитель',
                      maxSpeedKmh: 'Максимальная скорость',
                      price: 'Стоимость',
                    })[field])
                    .join(', ')}
                </span>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default VehicleDetails
