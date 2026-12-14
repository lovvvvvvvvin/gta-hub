import { useMemo, useState } from 'react'
import { vehicles } from '../../data/vehicles'
import VehicleCard from './VehicleCard'
import VehicleDetails from './VehicleDetails'
import Icon from '../Icon'
import { isFavorite } from '../../utils/userData'

function VehicleCatalog({
  searchQuery,
  onSearchChange,
  favorites,
  onToggleFavorite,
  compareIds,
  onToggleCompare,
  compareNotice,
  onOpenComparison,
}) {
  const [selectedClass, setSelectedClass] = useState('Все классы')
  const [sortBy, setSortBy] = useState('name-asc')
  const [selectedVehicle, setSelectedVehicle] = useState(null)

  const vehicleClasses = useMemo(
    () => ['Все классы', ...new Set(vehicles.map((vehicle) => vehicle.className))],
    [],
  )

  const filteredVehicles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase().replaceAll('ё', 'е')
    const result = vehicles.filter((vehicle) => {
      const matchesClass =
        selectedClass === 'Все классы' || vehicle.className === selectedClass
      const searchableText =
        `${vehicle.name} ${vehicle.manufacturer}`
          .toLowerCase().replaceAll('ё', 'е')
      return matchesClass && (!query || searchableText.includes(query))
    })

    const compareNumbers = (firstValue, secondValue, direction) => {
      if (firstValue == null) return secondValue == null ? 0 : 1
      if (secondValue == null) return -1
      return (firstValue - secondValue) * direction
    }

    return [...result].sort((first, second) => {
      if (sortBy === 'name-desc') return second.name.localeCompare(first.name, 'ru')
      if (sortBy === 'price-asc') return compareNumbers(first.price, second.price, 1)
      if (sortBy === 'price-desc') return compareNumbers(first.price, second.price, -1)
      if (sortBy === 'speed-asc')
        return compareNumbers(first.maxSpeedKmh, second.maxSpeedKmh, 1)
      if (sortBy === 'speed-desc')
        return compareNumbers(first.maxSpeedKmh, second.maxSpeedKmh, -1)
      return first.name.localeCompare(second.name, 'ru')
    })
  }, [searchQuery, selectedClass, sortBy])

  return (
    <div className="vehicle-catalog">
      {compareIds.length > 0 && (
        <div className="vehicle-selection-summary" aria-live="polite">
          <span>
            Для сравнения выбрано: {compareIds.length} из 3
            {compareNotice && <strong>{compareNotice}</strong>}
          </span>
          <button type="button" onClick={onOpenComparison}>
            Открыть сравнение
          </button>
        </div>
      )}
      <div className="catalog-toolbar">
        <label className="catalog-search">
          <Icon name="search" size={18} />
          <span className="sr-only">Поиск автомобиля</span>
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Название или производитель"
          />
        </label>

        <label className="catalog-select">
          <span>Класс</span>
          <select value={selectedClass} onChange={(event) => setSelectedClass(event.target.value)}>
            {vehicleClasses.map((className) => (
              <option key={className} value={className}>
                {className}
              </option>
            ))}
          </select>
        </label>

        <label className="catalog-select">
          <span>Сортировка</span>
          <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
            <option value="name-asc">Название: А–Я</option>
            <option value="name-desc">Название: Я–А</option>
            <option value="price-asc">Цена: дешевле</option>
            <option value="price-desc">Цена: дороже</option>
            <option value="speed-asc">Скорость: ниже</option>
            <option value="speed-desc">Скорость: выше</option>
          </select>
        </label>
      </div>

      {filteredVehicles.length > 0 ? (
        <div className="vehicle-grid">
          {filteredVehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onSelect={setSelectedVehicle}
              isFavorite={isFavorite(favorites, 'vehicle', vehicle.id)}
              onToggleFavorite={onToggleFavorite}
              isCompared={compareIds.includes(vehicle.id)}
              onToggleCompare={onToggleCompare}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state vehicle-empty">
          <Icon name="search" size={26} />
          <h3>Автомобили не найдены</h3>
          <p>Измените поисковый запрос или выберите другой класс.</p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('')
              setSelectedClass('Все классы')
            }}
          >
            Сбросить фильтры
          </button>
        </div>
      )}

      <VehicleDetails
        vehicle={selectedVehicle}
        onClose={() => setSelectedVehicle(null)}
      />
    </div>
  )
}

export default VehicleCatalog
