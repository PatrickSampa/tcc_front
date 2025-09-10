


import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import FlightsSearch from './components/FlightsSearch.jsx'

function App() {
  const [active, setActive] = useState('dashboard')
  const [base, setBase] = useState('azul')
  const [toast, setToast] = useState(null)

  const navLinks = [
    /* { key: 'dashboard', label: 'Dashboard', href: '#' },
    { key: 'alunos', label: 'Alunos', href: '#' },
    { key: 'orientadores', label: 'Orientadores', href: '#' },
    { key: 'projetos', label: 'Projetos', href: '#' }, */
    { key: 'voos', label: 'Voos', href: '#' },
/*     { key: 'config', label: 'Configurações', href: '#' } */
  ]

  return (
    <>
      <Navbar links={navLinks} active={active} onChange={setActive} />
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
        {active === 'voos' ? (
          <>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
              <span style={{ color: '#9ca3af', fontSize: 12 }}>Base de dados:</span>
              <button
                type="button"
                onClick={() => {
                  setBase('azul')
                  const now = new Date()
                  setToast({ title: 'Base alterada para AZUL', subtitle: `às ${now.toLocaleTimeString()}` })
                  setTimeout(() => setToast(null), 2500)
                }}
                style={{ padding: '0.45rem 0.65rem', borderRadius: 8, border: '1px solid', borderColor: base === 'azul' ? '#0ea5e9' : '#334155', background: 'transparent', color: '#e5e7eb', cursor: 'pointer' }}
              >Azul</button>
              <button
                type="button"
                onClick={() => {
                  setBase('latam')
                  const now = new Date()
                  setToast({ title: 'Base alterada para LATAM', subtitle: `às ${now.toLocaleTimeString()}` })
                  setTimeout(() => setToast(null), 2500)
                }}
                style={{ padding: '0.45rem 0.65rem', borderRadius: 8, border: '1px solid', borderColor: base === 'latam' ? '#0ea5e9' : '#334155', background: 'transparent', color: '#e5e7eb', cursor: 'pointer' }}
              >LATAM</button>
              <button
                type="button"
                onClick={() => {
                  setBase('historico')
                  const now = new Date()
                  setToast({ title: 'Base alterada para HISTÓRICO', subtitle: `às ${now.toLocaleTimeString()}` })
                  setTimeout(() => setToast(null), 2500)
                }}
                style={{ padding: '0.45rem 0.65rem', borderRadius: 8, border: '1px solid', borderColor: base === 'historico' ? '#0ea5e9' : '#334155', background: 'transparent', color: '#e5e7eb', cursor: 'pointer' }}
              >Histórico</button>
            </div>

            <FlightsSearch base={base} />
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
