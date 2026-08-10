import { Link, useOutletContext } from 'react-router-dom'
import StatCard from './StatCard'
import StatusBadge from './StatusBadge'
import { dashboardStats, sampleDocuments } from '../data/sampleDocuments'

function Dashboard() {
  const outletContext = useOutletContext()
  const openUpload = outletContext?.openUpload

  const recentDocs = [...sampleDocuments]
    .sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate))
    .slice(0, 5)

  return (
    <div className="dashboard">
      <header className="dashboard__header">
        <div>
          <h1 className="dashboard__title">Welcome back!</h1>
          <p className="dashboard__subtitle">
            Analyze documents with PageIndex-style hierarchical reasoning — no vector search
            required.
          </p>
        </div>
        <button type="button" className="btn btn--primary btn--lg" onClick={openUpload}>
          <span>+</span> Upload Document
        </button>
      </header>

      <div className="dashboard__stats">
        <StatCard
          title="Total Documents"
          value={dashboardStats.totalDocuments}
          icon="📄"
          color="#e0e7ff"
        />
        <StatCard
          title="Indexed Documents"
          value={dashboardStats.indexedDocuments}
          icon="✅"
          color="#d1fae5"
        />
        <StatCard
          title="Processing"
          value={dashboardStats.processingDocuments}
          icon="⏳"
          color="#fef3c7"
        />
        <StatCard
          title="Total Pages"
          value={dashboardStats.totalPages}
          icon="📑"
          color="#fce7f3"
        />
        <StatCard
          title="AI Queries"
          value={dashboardStats.aiQueries}
          icon="🤖"
          color="#e0f2fe"
        />
      </div>

      <section className="recent-docs">
        <div className="recent-docs__header">
          <h2>Recent Documents</h2>
          <Link to="/documents" className="recent-docs__view-all">View all</Link>
        </div>

        <div className="recent-docs__table-wrapper">
          <table className="recent-docs__table">
            <thead>
              <tr>
                <th>Document</th>
                <th>Pages</th>
                <th>Size</th>
                <th>Date</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {recentDocs.map((doc) => (
                <tr key={doc.id}>
                  <td>
                    <span className="recent-docs__file-icon">📕</span>
                    {doc.name}
                  </td>
                  <td>{doc.pages}</td>
                  <td>{doc.size}</td>
                  <td>{doc.uploadDate}</td>
                  <td>
                    <StatusBadge status={doc.status} />
                  </td>
                  <td>
                    <Link to={`/documents/${doc.id}`} className="btn btn--sm btn--ghost">
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export default Dashboard
