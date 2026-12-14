import Icon from './Icon'

function Sidebar({ items, activeSection, onSectionChange }) {
  return (
    <aside className="sidebar">
      <button
        type="button"
        className="brand"
        onClick={() => onSectionChange('Главная')}
        aria-label="Открыть главную страницу"
      >
        <span className="brand-mark">G</span>
        <span className="brand-name">
          GTA <strong>HUB</strong>
        </span>
      </button>

      <nav className="sidebar-nav" aria-label="Основные разделы">
        {items.map((item) => (
          <button
            type="button"
            className={`nav-item ${activeSection === item.title ? 'active' : ''}`}
            key={item.title}
            onClick={() => onSectionChange(item.title)}
          >
            <Icon name={item.icon} />
            <span>{item.title}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-status">
        <span className="status-dot" />
        GTA V / Online
      </div>
    </aside>
  )
}

export default Sidebar
