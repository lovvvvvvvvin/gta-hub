import { useMemo, useState } from 'react'
import { vehicles } from '../data/vehicles'
import { weapons } from '../data/weapons'
import { characters } from '../data/characters'
import { isFavorite } from '../utils/userData'
import VehicleCard from './vehicles/VehicleCard'
import VehicleDetails from './vehicles/VehicleDetails'
import ReferenceCard from './ReferenceCard'
import ReferenceDetails from './ReferenceDetails'

const favoriteCollections = {
  vehicle: { items: vehicles, icon: 'car' },
  weapon: { items: weapons, icon: 'weapon' },
  character: { items: characters, icon: 'person' },
}

function FavoritesPage({ favorites, onToggleFavorite }) {
  const [selectedVehicle, setSelectedVehicle] = useState(null)
  const [selectedReference, setSelectedReference] = useState(null)

  const savedItems = useMemo(
    () =>
      favorites.flatMap((favorite) => {
        const collection = favoriteCollections[favorite.type]
        const item = collection?.items.find(({ id }) => id === favorite.id)
        return item ? [{ ...favorite, item, icon: collection.icon }] : []
      }),
    [favorites],
  )

  return (
    <section className="favorites-page">
      <div className="catalog-page-intro">
        <p className="eyebrow">Личная коллекция</p>
        <h2>Избранное</h2>
        <p>Сохранённые автомобили, оружие и персонажи: {savedItems.length}</p>
      </div>

      {savedItems.length > 0 ? (
        <div className="favorite-grid">
          {savedItems.map(({ type, item, icon }) =>
            type === 'vehicle' ? (
              <VehicleCard
                key={`${type}:${item.id}`}
                vehicle={item}
                isFavorite={isFavorite(favorites, type, item.id)}
                onToggleFavorite={onToggleFavorite}
                onSelect={setSelectedVehicle}
              />
            ) : (
              <ReferenceCard
                key={`${type}:${item.id}`}
                item={item}
                icon={icon}
                type={type}
                isFavorite={isFavorite(favorites, type, item.id)}
                onToggleFavorite={onToggleFavorite}
                onSelect={setSelectedReference}
              />
            ),
          )}
        </div>
      ) : (
        <div className="empty-state">
          <span className="empty-mark">♥</span>
          <h3>Избранное пока пусто</h3>
          <p>Нажмите на сердце в карточке транспорта, оружия или персонажа.</p>
        </div>
      )}

      <VehicleDetails
        vehicle={selectedVehicle}
        onClose={() => setSelectedVehicle(null)}
      />
      <ReferenceDetails
        item={selectedReference}
        onClose={() => setSelectedReference(null)}
      />
    </section>
  )
}

export default FavoritesPage
