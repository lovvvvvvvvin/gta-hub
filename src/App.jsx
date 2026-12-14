import { useMemo, useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import MainPage from './components/MainPage'
import SectionPage from './components/SectionPage'
import GlobalSearchResults from './components/GlobalSearchResults'
import VehicleDetails from './components/vehicles/VehicleDetails'
import ReferenceDetails from './components/ReferenceDetails'
import { navigationItems, sectionCards } from './data/navigation'
import { vehicles } from './data/vehicles'
import { weapons } from './data/weapons'
import { characters } from './data/characters'
import { guides } from './data/guides'
import useLocalStorageState from './utils/useLocalStorageState'
import {
  FAVORITES_STORAGE_KEY,
  GUIDE_PROGRESS_STORAGE_KEY,
  isFavorite,
  isValidFavorites,
  isValidGuideProgress,
} from './utils/userData'
import './App.css'

const catalogCounts = {
  Транспорт: { count: vehicles.length, unit: 'автомобилей' },
  Оружие: { count: weapons.length, unit: 'видов оружия' },
  Персонажи: { count: characters.length, unit: 'персонажей' },
  Гайды: { count: guides.length, unit: 'гайдов' },
}

function App() {
  const [activeSection, setActiveSection] = useState('Главная')
  const [searchQuery, setSearchQuery] = useState('')
  const [favorites, setFavorites, favoritesError] = useLocalStorageState(
    FAVORITES_STORAGE_KEY,
    [],
    isValidFavorites,
  )
  const [guideProgress, setGuideProgress, guideProgressError] = useLocalStorageState(
    GUIDE_PROGRESS_STORAGE_KEY,
    {},
    isValidGuideProgress,
  )
  const [compareIds, setCompareIds] = useState([])
  const [compareNotice, setCompareNotice] = useState('')
  const [selectedGuideId, setSelectedGuideId] = useState(null)
  const [selectedSearchItem, setSelectedSearchItem] = useState(null)

  const cardsWithCounts = useMemo(
    () =>
      sectionCards.map((card) => {
        const catalog = catalogCounts[card.title]
        return {
          ...card,
          countLabel: `${catalog.count} ${catalog.unit}`,
        }
      }),
    [],
  )

  const handleSectionChange = (title) => {
    setActiveSection(title)
    setSearchQuery('')
    setSelectedGuideId(null)
    setSelectedSearchItem(null)
  }

  const toggleFavorite = (favorite) => {
    setFavorites((current) =>
      isFavorite(current, favorite.type, favorite.id)
        ? current.filter(
            (item) => item.type !== favorite.type || item.id !== favorite.id,
          )
        : [...current, favorite],
    )
  }

  const toggleCompare = (vehicleId) => {
    if (compareIds.includes(vehicleId)) {
      setCompareIds(compareIds.filter((id) => id !== vehicleId))
      setCompareNotice('')
      return
    }

    if (compareIds.length >= 3) {
      setCompareNotice('Можно сравнить не более трёх автомобилей.')
      return
    }

    setCompareIds([...compareIds, vehicleId])
    setCompareNotice('')
  }

  const selectSearchResult = (type, item) => {
    const sectionByType = {
      vehicle: 'Транспорт',
      weapon: 'Оружие',
      character: 'Персонажи',
      guide: 'Гайды',
    }

    setActiveSection(sectionByType[type])
    setSearchQuery('')
    setSelectedSearchItem(type === 'guide' ? null : { type, item })
    setSelectedGuideId(type === 'guide' ? item.id : null)
  }

  const sectionContent = searchQuery.trim() ? (
    <GlobalSearchResults query={searchQuery} onSelect={selectSearchResult} />
  ) : activeSection === 'Главная' ? (
    <MainPage cards={cardsWithCounts} onCardClick={handleSectionChange} />
  ) : (
    <SectionPage
      title={activeSection}
      searchQuery=""
      onSearchChange={setSearchQuery}
      onBack={() => handleSectionChange('Главная')}
      favorites={favorites}
      onToggleFavorite={toggleFavorite}
      compareIds={compareIds}
      onToggleCompare={toggleCompare}
      compareNotice={compareNotice}
      onOpenComparison={() => handleSectionChange('Сравнение транспорта')}
      guideProgress={guideProgress}
      onGuideProgressChange={setGuideProgress}
      selectedGuideId={selectedGuideId}
      onSelectGuide={setSelectedGuideId}
      onGoToVehicles={() => handleSectionChange('Транспорт')}
    />
  )

  return (
    <div className="app-shell">
      <Sidebar
        items={navigationItems}
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
      />

      <div className="workspace">
        <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

        <main className="main-content">
          {(favoritesError || guideProgressError) && (
            <div className="storage-notices" role="alert">
              {favoritesError && <p>{favoritesError} (избранное)</p>}
              {guideProgressError && <p>{guideProgressError} (прогресс гайдов)</p>}
            </div>
          )}
          {compareNotice && activeSection === 'Сравнение транспорта' && (
            <p className="storage-notice" role="status">{compareNotice}</p>
          )}
          {sectionContent}
        </main>
      </div>

      {selectedSearchItem?.type === 'vehicle' ? (
        <VehicleDetails
          vehicle={selectedSearchItem.item}
          onClose={() => setSelectedSearchItem(null)}
        />
      ) : selectedSearchItem ? (
        <ReferenceDetails
          item={selectedSearchItem.item}
          onClose={() => setSelectedSearchItem(null)}
        />
      ) : null}
    </div>
  )
}

export default App
