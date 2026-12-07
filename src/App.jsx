import { profile } from './data/portfolio.js'

// Temporary placeholder: the real sections are added in Phase 2.
function App() {
  return (
    <main className="container section">
      <h1>{profile.name}</h1>
      <p>{profile.title}</p>
      <p style={{ color: 'var(--color-accent)' }}>Setup complete. Sections coming next.</p>
    </main>
  )
}

export default App
