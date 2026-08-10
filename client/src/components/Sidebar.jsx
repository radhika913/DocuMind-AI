import { NavLink } from 'react-router-dom'

const navItems = [
  { path: '/', label: 'Dashboard', icon: '📊', end: true },
  { path: '/documents', label: 'My Documents', icon: '📄' },
  { path: '/assistant', label: 'AI Assistant', icon: '🤖' },
  { path: '/summaries', label: 'Summaries', icon: '📝' },
  { path: '/settings', label: 'Settings', icon: '⚙️' },
]

function Sidebar({ isOpen, onClose }) {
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
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.end}
                  className={({ isActive }) =>
                    `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
                  }
                  onClick={onClose}
                >
                  <span className="sidebar__icon">{item.icon}</span>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar__footer">
          <p>Vectorless RAG · PageIndex</p>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
