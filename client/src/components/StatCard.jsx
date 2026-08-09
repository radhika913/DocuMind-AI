function StatCard({ title, value, icon, color }) {
  return (
    <div className="stat-card">
      <div className="stat-card__icon" style={{ backgroundColor: color }}>
        {icon}
      </div>
      <div className="stat-card__content">
        <p className="stat-card__title">{title}</p>
        <p className="stat-card__value">{value}</p>
      </div>
    </div>
  )
}

export default StatCard
