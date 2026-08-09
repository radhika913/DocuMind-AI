import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import './App.css'

function App() {
  const [activeItem, setActiveItem] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleUpload = () => {
    alert('Upload feature coming soon!')
  }

  return (
    <div className="app">
      <Sidebar
        activeItem={activeItem}
        onNavigate={setActiveItem}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="app__main">
        <header className="mobile-header">
          <button
            type="button"
            className="mobile-header__menu"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            ☰
          </button>
          <span className="mobile-header__title">DocuMind AI</span>
        </header>

        <main className="app__content">
          {activeItem === 'dashboard' && <Dashboard onUpload={handleUpload} />}
          {activeItem !== 'dashboard' && (
            <div className="placeholder-page">
              <h1>{activeItem.replace(/^\w/, (c) => c.toUpperCase())}</h1>
              <p>This section is coming soon.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default App
