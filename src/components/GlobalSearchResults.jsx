import { useMemo } from 'react'
import { vehicles } from '../data/vehicles'
import { weapons } from '../data/weapons'
import { characters } from '../data/characters'
import { guides } from '../data/guides'
import Icon from './Icon'

const searchGroups = [
  { section: 'Транспорт', type: 'vehicle', icon: 'car', items: vehicles },
  { section: 'Оружие', type: 'weapon', icon: 'weapon', items: weapons },
  { section: 'Персонажи', type: 'character', icon: 'person', items: characters },
  { section: 'Гайды', type: 'guide', icon: 'book', items: guides },
]

function GlobalSearchResults({ query, onSelect }) {
  const groups = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('ru').replaceAll('ё', 'е')

    return searchGroups
      .map((group) => ({
        ...group,
        matches: group.items.filter((item) =>
          [
            item.name || item.title,
            item.originalName,
            item.manufacturer,
            item.className,
            item.category,
            item.description,
          ]
            .filter(Boolean)
            .join(' ')
            .toLocaleLowerCase('ru')
            .replaceAll('ё', 'е')
            .includes(normalizedQuery),
        ),
      }))
      .filter((group) => group.matches.length > 0)
  }, [query])

  const totalResults = groups.reduce((count, group) => count + group.matches.length, 0)

  return (
    <section className="global-search-results" aria-live="polite">
      <div className="catalog-page-intro">
        <p className="eyebrow">Поиск по энциклопедии</p>
        <h2>Результаты: «{query.trim()}»</h2>
        <p>Найдено объектов: {totalResults}</p>
      </div>

      {groups.length > 0 ? (
        groups.map((group) => (
          <section className="search-result-group" key={group.section}>
            <div className="search-group-heading">
              <h3>{group.section}</h3>
              <span>{group.matches.length}</span>
            </div>
            <div className="search-result-list">
              {group.matches.map((item) => (
                <button
                  type="button"
                  className="search-result"
                  key={item.id}
                  onClick={() => onSelect(group.type, item)}
                >
                  <Icon name={group.icon} size={20} />
                  <span>
                    <strong>{item.name || item.title}</strong>
                    <small>
                      {item.manufacturer || item.category || item.className}
                    </small>
                  </span>
                  <Icon name="arrow" size={18} />
                </button>
              ))}
            </div>
          </section>
        ))
      ) : (
        <div className="empty-state">
          <Icon name="search" size={26} />
          <h3>Ничего не найдено</h3>
          <p>Проверьте запрос или попробуйте другое название.</p>
        </div>
      )}
    </section>
  )
}

export default GlobalSearchResults
