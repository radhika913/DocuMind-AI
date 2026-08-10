import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import UploadModal from './UploadModal'

function Layout({ onSimulateUpload }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [uploadOpen, setUploadOpen] = useState(false)
  const [uploading, setUploading] = useState(false)

  const handleSelectDocument = (doc) => {
    setUploadOpen(false)
    setUploading(true)
    setTimeout(() => {
      onSimulateUpload(doc)
      setUploading(false)
    }, 1500)
  }

  return (
    <div className="app">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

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

        {uploading && (
          <div className="upload-banner">
            <span className="upload-banner__spinner" />
            Simulating document upload and PageIndex processing…
          </div>
        )}

        <main className="app__content">
          <Outlet context={{ openUpload: () => setUploadOpen(true) }} />
        </main>
      </div>

      <UploadModal
        isOpen={uploadOpen}
        onClose={() => setUploadOpen(false)}
        onSelectDocument={handleSelectDocument}
      />
    </div>
  )
}

export default Layout
