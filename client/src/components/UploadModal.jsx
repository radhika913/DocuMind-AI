import { sampleDocuments } from '../data/sampleDocuments'

function UploadModal({ isOpen, onClose, onSelectDocument }) {
  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h2>Upload Document</h2>
          <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <p className="modal__description">
          Select a sample PDF to simulate upload. Real file upload will be connected when backend
          processing is ready.
        </p>
        <div className="modal__samples">
          {sampleDocuments.map((doc) => (
            <button
              key={doc.id}
              type="button"
              className="modal__sample-card"
              onClick={() => onSelectDocument(doc)}
            >
              <span className="modal__sample-icon">📕</span>
              <div className="modal__sample-info">
                <span className="modal__sample-name">{doc.name}</span>
                <span className="modal__sample-meta">
                  {doc.pages} pages · {doc.size}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default UploadModal
