const documents = [
  {
    id: 1,
    name: 'Q4 Financial Report.pdf',
    type: 'PDF',
    date: 'Aug 8, 2026',
    status: 'Processed',
  },
  {
    id: 2,
    name: 'Product Roadmap 2026.docx',
    type: 'DOCX',
    date: 'Aug 7, 2026',
    status: 'Processed',
  },
  {
    id: 3,
    name: 'Meeting Notes - July.docx',
    type: 'DOCX',
    date: 'Aug 5, 2026',
    status: 'Processing',
  },
  {
    id: 4,
    name: 'Research Paper - AI Ethics.pdf',
    type: 'PDF',
    date: 'Aug 3, 2026',
    status: 'Processed',
  },
  {
    id: 5,
    name: 'Client Proposal Draft.pdf',
    type: 'PDF',
    date: 'Aug 1, 2026',
    status: 'Pending',
  },
]

function RecentDocuments() {
  return (
    <section className="recent-docs">
      <div className="recent-docs__header">
        <h2>Recent Documents</h2>
        <button type="button" className="recent-docs__view-all">View all</button>
      </div>

      <div className="recent-docs__table-wrapper">
        <table className="recent-docs__table">
          <thead>
            <tr>
              <th>Document</th>
              <th>Type</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {documents.map((doc) => (
              <tr key={doc.id}>
                <td>
                  <span className="recent-docs__file-icon">📄</span>
                  {doc.name}
                </td>
                <td>{doc.type}</td>
                <td>{doc.date}</td>
                <td>
                  <span className={`status-badge status-badge--${doc.status.toLowerCase()}`}>
                    {doc.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default RecentDocuments
