const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: '📊' },
  { id: 'documents', label: 'My Documents', icon: '📄' },
  { id: 'assistant', label: 'AI Assistant', icon: '🤖' },
  { id: 'summaries', label: 'Summaries', icon: '📝' },
  { id: 'settings', label: 'Settings', icon: '⚙️' },
]

function Sidebar({ activeItem, onNavigate, isOpen, onClose }) {
  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
        <div className="sidebar__brand">
          <span className="sidebar__logo">📚</span>
          <span className="sidebar__name">DocuMind AI</span>
        </div>

        <nav className="sidebar__nav">
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`sidebar__link ${activeItem === item.id ? 'sidebar__link--active' : ''}`}
                  onClick={() => {
                    onNavigate(item.id)
                    onClose()
                  }}
                >
                  <span className="sidebar__icon">{item.icon}</span>
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar__footer">
          <p>AI Document Management</p>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
