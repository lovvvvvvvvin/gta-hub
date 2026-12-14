function formatPrice(price) {
  return price == null ? 'Нет данных' : `${new Intl.NumberFormat('ru-RU').format(price)} $`
}

function VehicleComparePage({ vehicles, onRemove, onGoToVehicles }) {
  const prices = vehicles.map(({ price }) => price).filter((price) => price != null)
  const speeds = vehicles
    .map(({ maxSpeedKmh }) => maxSpeedKmh)
    .filter((speed) => speed != null)
  const lowestPrice = prices.length ? Math.min(...prices) : null
  const highestSpeed = speeds.length ? Math.max(...speeds) : null

  if (vehicles.length < 2) {
    return (
      <section className="comparison-page">
        <div className="empty-state">
          <span className="empty-mark">⇄</span>
          <h3>Для сравнения нужно выбрать 2–3 автомобиля</h3>
          <p>Выбрано: {vehicles.length} из 3. Неизвестные характеристики будут отмечены отдельно.</p>
          <button type="button" onClick={onGoToVehicles}>
            Перейти в транспорт
          </button>
        </div>
      </section>
    )
  }

  const rows = [
    { key: 'manufacturer', label: 'Производитель', value: (vehicle) => vehicle.manufacturer },
    { key: 'className', label: 'Класс', value: (vehicle) => vehicle.className },
    { key: 'price', label: 'Стоимость', value: (vehicle) => formatPrice(vehicle.price) },
    {
      key: 'maxSpeedKmh',
      label: 'Максимальная скорость',
      value: (vehicle) =>
        vehicle.maxSpeedKmh == null ? 'Нет данных' : `${vehicle.maxSpeedKmh} км/ч`,
    },
  ]

  return (
    <section className="comparison-page">
      <div className="catalog-page-intro">
        <p className="eyebrow">Сравнение</p>
        <h2>Сравнение транспорта</h2>
        <p>Выбрано автомобилей: {vehicles.length} из 3</p>
      </div>

      <div className="comparison-table-wrap">
        <table className="comparison-table">
          <thead>
            <tr>
              <th scope="col">Характеристика</th>
              {vehicles.map((vehicle) => (
                <th scope="col" key={vehicle.id}>
                  <span>{vehicle.name}</span>
                  <button
                    type="button"
                    className="comparison-remove"
                    onClick={() => onRemove(vehicle.id)}
                    aria-label={`Убрать ${vehicle.name} из сравнения`}
                  >
                    Удалить
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.key}>
                <th scope="row">{row.label}</th>
                {vehicles.map((vehicle) => {
                  const isBest =
                    row.key === 'price' && vehicle.price != null && vehicle.price === lowestPrice
                      ? true
                      : row.key === 'maxSpeedKmh' &&
                        vehicle.maxSpeedKmh != null &&
                        vehicle.maxSpeedKmh === highestSpeed

                  return (
                    <td className={isBest ? 'comparison-best' : ''} key={vehicle.id}>
                      {row.value(vehicle)}
                      {isBest && <span className="sr-only"> — лучший показатель</span>}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="comparison-note">
        Зелёным отмечены минимальная известная стоимость и максимальная известная скорость.
      </p>
    </section>
  )
}

export default VehicleComparePage
