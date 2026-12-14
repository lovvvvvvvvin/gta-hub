import Icon from './Icon'

function FavoriteButton({ active, onClick, label }) {
  const action = active ? 'Убрать из избранного' : 'Добавить в избранное'

  return (
    <button
      type="button"
      className={`favorite-button ${active ? 'active' : ''}`}
      aria-label={`${action}: ${label}`}
      aria-pressed={active}
      onClick={onClick}
    >
      <Icon name={active ? 'heartFilled' : 'heart'} size={19} />
    </button>
  )
}

export default FavoriteButton
