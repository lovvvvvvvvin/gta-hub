import Icon from './Icon'
import VehicleCatalog from './vehicles/VehicleCatalog'
import ReferenceCatalog from './ReferenceCatalog'
import { weapons } from '../data/weapons'
import { characters } from '../data/characters'
import { vehicles } from '../data/vehicles'
import { guides } from '../data/guides'
import GuideCatalog from './GuideCatalog'
import FavoritesPage from './FavoritesPage'
import VehicleComparePage from './VehicleComparePage'

const sectionDescriptions = {
  Транспорт: 'Каталог и справочник транспорта.',
  Оружие: 'Каталог оружия GTA V и GTA Online.',
  Персонажи: 'Главные герои и персонажи истории GTA V.',
  Гайды: 'Полезные гайды и практические инструкции.',
  'Сравнение транспорта': 'Сравнительная таблица характеристик транспорта.',
  Избранное: 'Сохранённые пользователем материалы.',
}

function SectionPage({
  title,
  searchQuery,
  onSearchChange,
  onBack,
  favorites,
  onToggleFavorite,
  compareIds,
  onToggleCompare,
  compareNotice,
  onOpenComparison,
  guideProgress,
  onGuideProgressChange,
  selectedGuideId,
  onSelectGuide,
  onGoToVehicles,
}) {
  const isVehicleSection = title === 'Транспорт'
  const comparedVehicles = vehicles.filter((vehicle) => compareIds.includes(vehicle.id))

  return (
    <section className="section-page">
      <button type="button" className="back-button" onClick={onBack}>
        ← На главную
      </button>
      <div className="section-page-heading">
        <p className="eyebrow">Раздел энциклопедии</p>
        <h1>{title}</h1>
        <p>{sectionDescriptions[title]}</p>
      </div>

      {isVehicleSection ? (
        <VehicleCatalog
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
          compareIds={compareIds}
          onToggleCompare={onToggleCompare}
          compareNotice={compareNotice}
          onOpenComparison={onOpenComparison}
        />
      ) : title === 'Оружие' ? (
        <ReferenceCatalog
          items={weapons}
          icon="weapon"
          type="weapon"
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
          searchQuery={searchQuery}
        />
      ) : title === 'Персонажи' ? (
        <ReferenceCatalog
          items={characters}
          icon="person"
          type="character"
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
          searchQuery={searchQuery}
        />
      ) : title === 'Избранное' ? (
        <FavoritesPage favorites={favorites} onToggleFavorite={onToggleFavorite} />
      ) : title === 'Сравнение транспорта' ? (
        <VehicleComparePage
          vehicles={comparedVehicles}
          onRemove={onToggleCompare}
          onGoToVehicles={onGoToVehicles}
        />
      ) : title === 'Гайды' ? (
        <GuideCatalog
          guides={guides}
          progress={guideProgress}
          onProgressChange={onGuideProgressChange}
          selectedGuideId={selectedGuideId}
          onSelectGuide={onSelectGuide}
        />
      ) : searchQuery ? (
        <div className="empty-state">
          <Icon name="search" size={26} />
          <h3>Поиск в разделе «{title}»</h3>
          <p>Запрос: «{searchQuery}»</p>
        </div>
      ) : (
        <div className="empty-state">
          <span className="empty-mark">G</span>
          <h3>Раздел пока пуст</h3>
          <p>В этом разделе пока нет опубликованных материалов.</p>
        </div>
      )}
    </section>
  )
}

export default SectionPage
