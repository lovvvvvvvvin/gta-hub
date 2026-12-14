import SectionCard from './SectionCard'

function MainPage({ cards, searchQuery, onCardClick }) {
  return (
    <>
      <section className="welcome-block">
        <div>
          <p className="eyebrow">GTA V · GTA ONLINE</p>
          <h1>Энциклопедия GTA</h1>
          <p className="welcome-copy">
            Всё необходимое для изучения мира Grand Theft Auto — в одном месте.
          </p>
        </div>
        <span className="welcome-code">GTA<span>HUB</span></span>
      </section>

      <section className="sections-block" aria-labelledby="sections-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Разделы</p>
            <h2 id="sections-title">Основные разделы</h2>
          </div>
          {searchQuery && <span className="result-count">{cards.length} найдено</span>}
        </div>

        {cards.length > 0 ? (
          <div className="section-grid">
            {cards.map((card) => (
              <SectionCard key={card.title} card={card} onClick={onCardClick} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>Ничего не найдено</h3>
            <p>Попробуйте изменить поисковый запрос.</p>
          </div>
        )}
      </section>
    </>
  )
}

export default MainPage
