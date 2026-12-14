import { useMemo, useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import MainPage from './components/MainPage'
import SectionPage from './components/SectionPage'
import { navigationItems, sectionCards } from './data/navigation'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('Главная')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredCards = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return sectionCards

    return sectionCards.filter((card) =>
      `${card.title} ${card.description}`.toLowerCase().includes(query),
    )
  }, [searchQuery])

  const handleSectionChange = (title) => {
    setActiveSection(title)
    setSearchQuery('')
  }

  return (
    <div className="app-shell">
      <Sidebar
        items={navigationItems}
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
      />

      <div className="workspace">
        <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

        <main className="main-content">
          {activeSection === 'Главная' ? (
            <MainPage
              cards={filteredCards}
              searchQuery={searchQuery}
              onCardClick={handleSectionChange}
            />
          ) : (
            <SectionPage
              title={activeSection}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onBack={() => handleSectionChange('Главная')}
            />
          )}
        </main>
      </div>
    </div>
  )
}

export default App
