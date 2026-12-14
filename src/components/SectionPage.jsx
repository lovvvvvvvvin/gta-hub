import Icon from './Icon'

const sectionDescriptions = {
  Транспорт: 'Каталог и справочник транспорта.',
  Оружие: 'Справочник оружия GTA V и GTA Online.',
  Персонажи: 'Персонажи и ключевые герои вселенной.',
  Гайды: 'Полезные гайды и практические инструкции.',
  'Сравнение транспорта': 'Сравнительная таблица характеристик транспорта.',
  Избранное: 'Сохранённые пользователем материалы.',
}

function SectionPage({ title, searchQuery, onBack }) {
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

      {searchQuery ? (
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
