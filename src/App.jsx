


import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import FlightsSearch from './components/FlightsSearch.jsx'
import FlightsResults from './components/FlightsResults.jsx'

function App() {
  const [active, setActive] = useState('dashboard')
  const [base, setBase] = useState('azul')
  const [toast] = useState(null)
  const [mode, setMode] = useState('search') // 'search' | 'results'
  const [lastResults, setLastResults] = useState(null)

  const navLinks = [
    /* { key: 'dashboard', label: 'Dashboard', href: '#' },
    { key: 'alunos', label: 'Alunos', href: '#' },
    { key: 'orientadores', label: 'Orientadores', href: '#' },
    { key: 'projetos', label: 'Projetos', href: '#' }, */
    { key: 'Latam', label: 'Latam', href: '#' },
    { key: 'Azul', label: 'Azul', href: '#' },
    { key: 'Historico', label: 'Historico', href: '#' },
  ]

  return (
    <>
      <Navbar
        links={navLinks}
        active={active}
        onChange={(key) => {
          setActive(key)
          // mapear active -> base
          if (key === 'Azul') setBase('azul')
          else if (key === 'Latam') setBase('latam')
          else if (key === 'Historico') setBase('historico')
          // ao trocar de aba, voltar ao modo de busca
          setMode('search')
          setLastResults(null)
        }}
      />
      <div style={{ position: 'fixed', top: 12, right: 12, zIndex: 100 }}>
        {toast && (
          <div style={{
            background: '#052e3a',
            border: '1px solid #0ea5e9',
            color: '#e5e7eb',
            padding: '0.6rem 0.8rem',
            borderRadius: 10,
            minWidth: 260,
            boxShadow: '0 6px 16px rgba(0,0,0,0.35)'
          }}>
            <div style={{ fontWeight: 700 }}>{toast.title}</div>
            <div style={{ fontSize: 12, color: '#93c5fd' }}>{toast.subtitle}</div>
          </div>
        )}
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '1rem' }}>
        {['Latam', 'Azul', 'Historico'].includes(active) ? (
          <>
            {mode === 'search' && (
              <FlightsSearch
                base={base}
                onSearch={(data) => {
                  setLastResults(data)
                  setMode('results')
                }}
              />
            )}
            {mode === 'results' && (
              <FlightsResults
                data={lastResults}
                onBack={() => setMode('search')}
              />
            )}
          </>
        ) : (
          <>
            <h1 style={{ marginTop: '1rem' }}>Conteúdo: {navLinks.find(l => l.key === active)?.label}</h1>
            <p style={{ color: '#6b7280' }}>Esta área muda conforme o item ativo.</p>
          </>
        )}
      </div>
    </>
  )
}

export default App
