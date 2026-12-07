function App() {

  return (
    <div className="container section">
      <span className="eyebrow">Design System</span>
      <h1 className="text-gradient">Ilaria Shop</h1>
      <p className="muted">Variables, butons et animations sont prets.</p>
      <p style={{ display: 'flex', gap: '.75rem', marginTop: '1rem', flexWrap: 'wrap' }}>
        <button className="btn btn-primary">Principal</button>
        <button className="btn btn-outline">Secondaire</button>
        <button className="btn btn-ghost">Discret</button>
        <span className="badge">Nouveau</span>
      </p>

    </div>
  )
}

export default App
