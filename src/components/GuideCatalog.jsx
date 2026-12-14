import { useMemo, useState } from 'react'

function getCompletedSteps(progress, guide) {
  const completed = progress[guide.id] || []
  return guide.steps.filter((step) => completed.includes(step.id)).map((step) => step.id)
}

function GuideCatalog({ guides, progress, onProgressChange, selectedGuideId, onSelectGuide }) {
  const [selectedCategory, setSelectedCategory] = useState('Все категории')
  const selectedGuide = guides.find(({ id }) => id === selectedGuideId)
  const categories = useMemo(
    () => ['Все категории', ...new Set(guides.map((guide) => guide.category))],
    [guides],
  )

  const visibleGuides = guides.filter(
    (guide) => selectedCategory === 'Все категории' || guide.category === selectedCategory,
  )

  const toggleStep = (guide, stepId) => {
    const completed = getCompletedSteps(progress, guide)
    const nextCompleted = completed.includes(stepId)
      ? completed.filter((id) => id !== stepId)
      : [...completed, stepId]
    onProgressChange({ ...progress, [guide.id]: nextCompleted })
  }

  if (selectedGuide) {
    const completedSteps = getCompletedSteps(progress, selectedGuide)
    const percentage = Math.round(
      (completedSteps.length / selectedGuide.steps.length) * 100,
    )

    return (
      <section className="guide-detail">
        <button type="button" className="back-button" onClick={() => onSelectGuide(null)}>
          ← К списку гайдов
        </button>
        <div className="catalog-page-intro guide-detail-intro">
          <p className="eyebrow">{selectedGuide.category}</p>
          <h2>{selectedGuide.title}</h2>
          <p>{selectedGuide.description}</p>
          <div
            className="guide-progress"
            role="progressbar"
            aria-label={`Прогресс гайда «${selectedGuide.title}»`}
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow={percentage}
          >
            <span className="guide-progress-track">
              <span style={{ width: `${percentage}%` }} />
            </span>
            <strong>{percentage}% выполнено</strong>
          </div>
        </div>

        <ol className="guide-steps">
          {selectedGuide.steps.map((step, index) => {
            const checked = completedSteps.includes(step.id)
            return (
              <li className={checked ? 'completed' : ''} key={step.id}>
                <label>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleStep(selectedGuide, step.id)}
                  />
                  <span className="guide-step-number">{index + 1}</span>
                  <span>{step.text}</span>
                </label>
              </li>
            )
          })}
        </ol>

        <div className="vehicle-sources guide-sources">
          <h3>Источники и справка</h3>
          {selectedGuide.sources.map((source) => (
            <div className="vehicle-source" key={source.url}>
              <a href={source.url} target="_blank" rel="noreferrer">
                {source.label}
              </a>
            </div>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section className="guide-list">
      <div className="catalog-toolbar guide-toolbar">
        <div className="reference-search-hint">
          <span>
            {guides.length} пошаговых гайдов. Ищите их через верхнюю строку поиска.
          </span>
        </div>
        <label className="catalog-select">
          <span>Категория</span>
          <select
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="guide-grid">
        {visibleGuides.map((guide) => {
          const completedSteps = getCompletedSteps(progress, guide)
          const percentage = Math.round(
            (completedSteps.length / guide.steps.length) * 100,
          )

          return (
            <button
              type="button"
              className="guide-card"
              key={guide.id}
              onClick={() => onSelectGuide(guide.id)}
            >
              <span className="vehicle-manufacturer">{guide.category}</span>
              <strong>{guide.title}</strong>
              <span className="guide-description">{guide.description}</span>
              <span className="guide-card-progress">
                <span className="guide-progress-track">
                  <span style={{ width: `${percentage}%` }} />
                </span>
                <small>{percentage}% · {completedSteps.length}/{guide.steps.length} шагов</small>
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default GuideCatalog
