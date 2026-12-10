import { useState } from "react"
import { useDebounce } from "./hooks/useDebounce"
import { useLocalStorage } from "./hooks/useLocalStorage"
import { useDocumentTitle } from "./hooks/useDocumentTitle"

function App() {
  const [text, setText] = useState('');
  const debounced = useDebounce(text, 400); 
  const [visits, setVisits] = useLocalStorage('demo-visits', 0);
  useDocumentTitle('Test des hooks')

  return (
    <div className="container section">
      <h1>Test des hooks</h1>
      <input aria-label="Texte" value={text} onChange={(e) => setText(e.target.value)} placeholder="Tapez ..." />
      <p data-testid="live">Saisie: {text}</p>
      <p data-testid="debounced">Apres 400 ms : {debounced}</p>
      <button className="btn btn-outline" onClick={() => setVisits(visits + 1)}>Compteur memorise: {visits}</button>

    </div>
  )
}

export default App
