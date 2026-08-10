import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageIndexTree from '../components/PageIndexTree'
import StatusBadge from '../components/StatusBadge'
import {
  getDocumentById,
  getPageContent,
  formatPageRange,
} from '../data/sampleDocuments'

function DocumentViewerPage() {
  const { id } = useParams()
  const doc = getDocumentById(id)
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedNode, setSelectedNode] = useState(null)

  if (!doc) {
    return (
      <div className="empty-state">
        <span className="empty-state__icon">📄</span>
        <h3>Document not found</h3>
        <p>The requested document does not exist in the sample library.</p>
        <Link to="/documents" className="btn btn--primary">Back to Documents</Link>
      </div>
    )
  }

  const handleSelectNode = (node) => {
    setSelectedNode(node)
    setCurrentPage(node.pageStart)
  }

  const goToPrev = () => setCurrentPage((p) => Math.max(1, p - 1))
  const goToNext = () => setCurrentPage((p) => Math.min(doc.pages, p + 1))

  const pageContent = getPageContent(doc.id, currentPage)

  return (
    <div className="viewer-page">
      <div className="viewer-breadcrumb">
        <Link to="/documents">My Documents</Link>
        <span>/</span>
        <span>{doc.name}</span>
      </div>

      <header className="viewer-header">
        <div className="viewer-header__main">
          <span className="viewer-header__icon">📕</span>
          <div>
            <h1 className="viewer-header__title">{doc.name}</h1>
            <div className="viewer-header__meta">
              <span>{doc.size}</span>
              <span>{doc.pages} pages</span>
              <span>Uploaded {doc.uploadDate}</span>
              <StatusBadge status={doc.status} />
            </div>
          </div>
        </div>
      </header>

      <div className="viewer-layout">
        <aside className="viewer-sidebar">
          <PageIndexTree
            structure={doc.structure}
            selectedId={selectedNode?.id}
            onSelect={handleSelectNode}
          />
        </aside>

        <div className="viewer-main">
          {selectedNode && (
            <div className="viewer-section-info">
              <h3>{selectedNode.title}</h3>
              <span className="viewer-section-info__pages">
                {formatPageRange(selectedNode.pageStart, selectedNode.pageEnd)}
              </span>
              {selectedNode.content && (
                <p className="viewer-section-info__preview">{selectedNode.content}</p>
              )}
            </div>
          )}

          <div className="page-viewer">
            <div className="page-nav">
              <button
                type="button"
                className="btn btn--ghost"
                onClick={goToPrev}
                disabled={currentPage <= 1}
              >
                ← Previous Page
              </button>
              <span className="page-nav__indicator">
                Page {currentPage} of {doc.pages}
              </span>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={goToNext}
                disabled={currentPage >= doc.pages}
              >
                Next Page →
              </button>
            </div>

            <div className="page-content">
              <div className="page-content__inner">
                <p>{pageContent}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DocumentViewerPage
