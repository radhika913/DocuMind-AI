import StatCard from './StatCard'
import RecentDocuments from './RecentDocuments'

function Dashboard({ onUpload }) {
  return (
    <div className="dashboard">
      <header className="dashboard__header">
        <div>
          <h1 className="dashboard__title">Welcome back!</h1>
          <p className="dashboard__subtitle">
            Manage, analyze, and query your documents with AI.
          </p>
        </div>
        <button type="button" className="btn btn--primary" onClick={onUpload}>
          <span>+</span> Upload Document
        </button>
      </header>

      <div className="dashboard__stats">
        <StatCard
          title="Total Documents"
          value="12"
          icon="📄"
          color="#e0e7ff"
        />
        <StatCard
          title="Processed Documents"
          value="8"
          icon="✅"
          color="#d1fae5"
        />
        <StatCard
          title="AI Queries"
          value="24"
          icon="🤖"
          color="#fef3c7"
        />
      </div>

      <RecentDocuments />
    </div>
  )
}

export default Dashboard
