import { useEffect } from 'react'

function ReferenceDetails({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [item, onClose])

  if (!item) return null

  return (
    <div className="vehicle-modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="vehicle-modal reference-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="reference-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Закрыть">
          ×
        </button>
        <p className="eyebrow">{item.category}</p>
        <h2 id="reference-modal-title">{item.name}</h2>
        {item.originalName && <p className="reference-original-name">{item.originalName}</p>}
        <p className="vehicle-modal-description">{item.description}</p>

        <div className="vehicle-sources">
          <h3>Источники</h3>
          {item.sources.map((source) => (
            <div className="vehicle-source" key={source.url}>
              <a href={source.url} target="_blank" rel="noreferrer">
                {source.label}
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default ReferenceDetails
