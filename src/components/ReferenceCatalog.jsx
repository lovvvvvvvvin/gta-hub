import { useMemo, useState } from 'react'
import Icon from './Icon'
import ReferenceCard from './ReferenceCard'
import ReferenceDetails from './ReferenceDetails'
import { isFavorite } from '../utils/userData'

function ReferenceCatalog({
  items,
  icon,
  type,
  favorites = [],
  onToggleFavorite,
  searchQuery,
}) {
  const [selectedCategory, setSelectedCategory] = useState('Все категории')
  const [selectedItem, setSelectedItem] = useState(null)

  const categories = useMemo(
    () => ['Все категории', ...new Set(items.map((item) => item.category))],
    [items],
  )

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase('ru').replaceAll('ё', 'е')

    return items.filter((item) => {
      const matchesCategory =
        selectedCategory === 'Все категории' || item.category === selectedCategory
      const searchableText = [
        item.name,
        item.originalName,
        item.category,
        item.description,
      ]
        .filter(Boolean)
        .join(' ')
        .toLocaleLowerCase('ru')
        .replaceAll('ё', 'е')

      return matchesCategory && (!query || searchableText.includes(query))
    })
  }, [items, searchQuery, selectedCategory])

  return (
    <div className="reference-catalog">
      <div className="catalog-toolbar reference-toolbar">
        <div className="reference-search-hint">
          <Icon name="search" size={18} />
          <span>
            {searchQuery
              ? `Результаты поиска: «${searchQuery}»`
              : 'Поиск по названию доступен в верхней строке'}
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

      {filteredItems.length > 0 ? (
        <div className="reference-grid">
          {filteredItems.map((item) => (
            <ReferenceCard
              key={item.id}
              item={item}
              icon={icon}
              type={type}
              isFavorite={isFavorite(favorites, type, item.id)}
              onToggleFavorite={onToggleFavorite}
              onSelect={setSelectedItem}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state vehicle-empty">
          <Icon name="search" size={26} />
          <h3>Ничего не найдено</h3>
          <p>Измените поисковый запрос или выберите другую категорию.</p>
        </div>
      )}

      <ReferenceDetails item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  )
}

export default ReferenceCatalog
