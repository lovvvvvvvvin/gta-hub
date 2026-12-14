import Icon from './Icon'
import VehicleCatalog from './vehicles/VehicleCatalog'
import ReferenceCatalog from './ReferenceCatalog'
import { weapons } from '../data/weapons'
import { characters } from '../data/characters'

const sectionDescriptions = {
  Транспорт: 'Каталог и справочник транспорта.',
  Оружие: 'Каталог оружия GTA V и GTA Online.',
  Персонажи: 'Главные герои и персонажи истории GTA V.',
  Гайды: 'Полезные гайды и практические инструкции.',
  'Сравнение транспорта': 'Сравнительная таблица характеристик транспорта.',
  Избранное: 'Сохранённые пользователем материалы.',
}

function SectionPage({ title, searchQuery, onSearchChange, onBack }) {
  const isVehicleSection = title === 'Транспорт'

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
        />
      ) : title === 'Оружие' ? (
        <ReferenceCatalog items={weapons} icon="weapon" searchQuery={searchQuery} />
      ) : title === 'Персонажи' ? (
        <ReferenceCatalog items={characters} icon="person" searchQuery={searchQuery} />
      ) : searchQuery ? (
        <div className="empty-state">
          <Icon name="search" size={26} />
          <h3>Поиск в разделе «{title}»</h3>
          <p>Запрос: «{searchQuery}»</p>
        </div>
      ) : (
        <div className="empty-state">
          <span className="empty-mark">G</span>
          <h3>Раздел в процессе наполнения</h3>
          <p>Материалы появятся в следующих этапах разработки.</p>
        </div>
      )}
    </section>
  )
}

export default SectionPage
