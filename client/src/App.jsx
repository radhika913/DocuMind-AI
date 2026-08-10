import { Routes, Route, useNavigate } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './components/Dashboard'
import DocumentsPage from './pages/DocumentsPage'
import DocumentViewerPage from './pages/DocumentViewerPage'
import AIAssistantPage from './pages/AIAssistantPage'
import SummariesPage from './pages/SummariesPage'
import SettingsPage from './pages/SettingsPage'
import './App.css'

function AppRoutes() {
  const navigate = useNavigate()

  const handleSimulateUpload = (doc) => {
    navigate(`/documents/${doc.id}`)
  }

  return (
    <Routes>
      <Route element={<Layout onSimulateUpload={handleSimulateUpload} />}>
        <Route index element={<Dashboard />} />
        <Route path="documents" element={<DocumentsPage />} />
        <Route path="documents/:id" element={<DocumentViewerPage />} />
        <Route path="assistant" element={<AIAssistantPage />} />
        <Route path="summaries" element={<SummariesPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  )
}

function App() {
  return <AppRoutes />
}

export default App
