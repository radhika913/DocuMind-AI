import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import StatusBadge from '../components/StatusBadge'
import { sampleDocuments } from '../data/sampleDocuments'

const STATUS_FILTERS = ['All', 'Indexed', 'Processing']

function DocumentsPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const filtered = useMemo(() => {
    return sampleDocuments.filter((doc) => {
      const matchesSearch = doc.name.toLowerCase().includes(search.toLowerCase())
      const matchesStatus =
        statusFilter === 'All' || doc.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [search, statusFilter])

  return (
    <div className="documents-page">
      <header className="page-header">
        <div>
          <h1 className="page-header__title">My Documents</h1>
          <p className="page-header__subtitle">
            Browse and manage your indexed PDF documents
          </p>
        </div>
      </header>

      <div className="documents-toolbar">
        <div className="search-input">
          <span className="search-input__icon">🔍</span>
          <input
            type="search"
            placeholder="Search documents…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="filter-group">
          {STATUS_FILTERS.map((status) => (
            <button
              key={status}
              type="button"
              className={`filter-btn ${statusFilter === status ? 'filter-btn--active' : ''}`}
              onClick={() => setStatusFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state__icon">📭</span>
          <h3>No documents found</h3>
          <p>Try adjusting your search or filter criteria.</p>
        </div>
      ) : (
        <div className="documents-grid">
          {filtered.map((doc) => (
            <article key={doc.id} className="document-card">
              <div className="document-card__icon">📕</div>
              <div className="document-card__body">
                <h3 className="document-card__name">{doc.name}</h3>
                <div className="document-card__meta">
                  <span>{doc.pages} pages</span>
                  <span>{doc.size}</span>
                  <span>{doc.uploadDate}</span>
                </div>
                <StatusBadge status={doc.status} />
              </div>
              <Link to={`/documents/${doc.id}`} className="btn btn--primary btn--sm">
                View
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

export default DocumentsPage
