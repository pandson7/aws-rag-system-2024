import React, { useState, useEffect } from 'react';
import './App.css';

interface QueryResponse {
  query: string;
  response: string;
  sources: Array<{
    title: string;
    uri: string;
    excerpt: string;
  }>;
}

function App() {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<QueryResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sampleQuestions, setSampleQuestions] = useState<string[]>([]);

  const API_BASE_URL = 'http://localhost:3001/api';

  useEffect(() => {
    fetchSampleQuestions();
  }, []);

  const fetchSampleQuestions = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/sample-questions`);
      const data = await response.json();
      setSampleQuestions(data.questions);
    } catch (error) {
      console.error('Failed to fetch sample questions:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError('');
    setResponse(null);

    try {
      const response = await fetch(`${API_BASE_URL}/query`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setResponse(data);
    } catch (error) {
      console.error('Query failed:', error);
      setError('Failed to process query. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSampleQuestionClick = (question: string) => {
    setQuery(question);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>RAG Knowledge Base</h1>
        <p>Ask questions about SaaS Architecture</p>
      </header>

      <main className="App-main">
        <div className="query-section">
          <form onSubmit={handleSubmit} className="query-form">
            <div className="input-group">
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask a question about SaaS architecture..."
                className="query-input"
                rows={3}
                disabled={loading}
              />
              <button 
                type="submit" 
                className="submit-button"
                disabled={loading || !query.trim()}
              >
                {loading ? 'Processing...' : 'Ask Question'}
              </button>
            </div>
          </form>

          {sampleQuestions.length > 0 && (
            <div className="sample-questions">
              <h3>Sample Questions:</h3>
              <div className="questions-grid">
                {sampleQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleSampleQuestionClick(question)}
                    className="sample-question-button"
                    disabled={loading}
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {error && (
          <div className="error-message">
            <p>{error}</p>
          </div>
        )}

        {response && (
          <div className="response-section">
            <div className="response-content">
              <h3>Response:</h3>
              <div className="response-text">
                {response.response.split('\n').map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {response.sources && response.sources.length > 0 && (
              <div className="sources-section">
                <h4>Sources:</h4>
                <div className="sources-list">
                  {response.sources.map((source, index) => (
                    <div key={index} className="source-item">
                      <h5>{source.title}</h5>
                      <p className="source-excerpt">{source.excerpt}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
