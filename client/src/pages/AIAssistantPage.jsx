import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  sampleAIQuestions,
  sampleAIResponses,
  defaultAIResponse,
} from '../data/sampleDocuments'

function AIAssistantPage() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'system',
      content:
        'Welcome to DocuMind AI Assistant. Responses below are SAMPLE data for UI development — not connected to a real LLM yet.',
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const sendMessage = (question) => {
    const q = question || input.trim()
    if (!q) return

    setInput('')
    setMessages((prev) => [...prev, { id: Date.now(), role: 'user', content: q }])
    setLoading(true)

    setTimeout(() => {
      const response = sampleAIResponses[q] || defaultAIResponse
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'assistant',
          content: response.answer,
          sources: response.sources,
          isSample: true,
        },
      ])
      setLoading(false)
    }, 1200)
  }

  return (
    <div className="assistant-page">
      <header className="page-header">
        <div>
          <h1 className="page-header__title">AI Assistant</h1>
          <p className="page-header__subtitle">
            Ask questions about your documents using PageIndex-style reasoning
          </p>
        </div>
        <span className="sample-badge">Sample Mode</span>
      </header>

      <div className="assistant-layout">
        <div className="chat-panel">
          <div className="chat-messages">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`chat-message chat-message--${msg.role}`}
              >
                {msg.role === 'system' && (
                  <div className="chat-message__system">{msg.content}</div>
                )}
                {msg.role === 'user' && (
                  <div className="chat-message__bubble chat-message__bubble--user">
                    {msg.content}
                  </div>
                )}
                {msg.role === 'assistant' && (
                  <div className="chat-message__bubble chat-message__bubble--assistant">
                    {msg.isSample && (
                      <span className="chat-message__sample-label">Sample Response</span>
                    )}
                    <p>{msg.content}</p>
                    {msg.sources?.length > 0 && (
                      <div className="chat-sources">
                        <strong>Sources:</strong>
                        {msg.sources.map((src, i) => (
                          <div key={i} className="chat-source">
                            <span className="chat-source__doc">📕 {src.document}</span>
                            <span className="chat-source__path">{src.path}</span>
                            <span className="chat-source__pages">Pages {src.pages}</span>
                            {src.documentId && (
                              <Link
                                to={`/documents/${src.documentId}`}
                                className="chat-source__link"
                              >
                                View document →
                              </Link>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="chat-message chat-message--assistant">
                <div className="chat-message__bubble chat-message__bubble--assistant chat-message__loading">
                  <span className="loading-dots">
                    <span></span><span></span><span></span>
                  </span>
                  Generating sample response…
                </div>
              </div>
            )}
          </div>

          <div className="chat-input-area">
            <input
              type="text"
              className="chat-input"
              placeholder="Ask a question about your documents…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            />
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => sendMessage()}
              disabled={loading || !input.trim()}
            >
              Send
            </button>
          </div>
        </div>

        <aside className="assistant-sidebar">
          <h3>Example Questions</h3>
          <p className="assistant-sidebar__hint">
            Click to try a sample question with pre-built responses
          </p>
          <ul className="example-questions">
            {sampleAIQuestions.map((q) => (
              <li key={q}>
                <button
                  type="button"
                  className="example-question"
                  onClick={() => sendMessage(q)}
                  disabled={loading}
                >
                  {q}
                </button>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  )
}

export default AIAssistantPage
