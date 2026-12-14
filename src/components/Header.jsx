import Icon from './Icon'

function Header({ searchQuery, onSearchChange }) {
  return (
    <header className="header">
      <label className="search-field">
        <Icon name="search" size={19} />
        <span className="sr-only">Поиск по разделам</span>
        <input
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Поиск по энциклопедии"
        />
      </label>
      <span className="header-label">GTA энциклопедия</span>
    </header>
  )
}

export default Header
