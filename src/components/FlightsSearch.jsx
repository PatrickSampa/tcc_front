import { useMemo, useState } from 'react'

export default function FlightsSearch({ base = 'azul', onSearch }) {
  const [tripType, setTripType] = useState('roundtrip')
  const [from, setFrom] = useState('São Paulo (GRU)')
  const [to, setTo] = useState('Rio de Janeiro (SDU)')
  const [departDate, setDepartDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [returnDate, setReturnDate] = useState(() => new Date(Date.now() + 86400000).toISOString().slice(0, 10))
  const [passengers, setPassengers] = useState(1)
  const [cabin, setCabin] = useState('economy')
  const [sort, setSort] = useState('price')
  const [results, setResults] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  const canSearch = useMemo(() => {
    if (!from?.trim() || !to?.trim()) return false
    if (tripType === 'roundtrip' && returnDate < departDate) return false
    return true
  }, [from, to, tripType, departDate, returnDate])

  function swapDirections() {
    setFrom(to)
    setTo(from)
  }

  async function handleSearch(e) {
    e?.preventDefault()
    if (!canSearch) return
    setIsLoading(true)
    // Simulação: gera resultados fake semelhantes a um metabuscador (5s)
    await new Promise(r => setTimeout(r, 5000))
    const airlinesByBase = base === 'latam' ? ['LATAM'] : base === 'historico' ? ['Varig', 'TAM', 'VASP'] : ['Azul']
    const logosByBase = base === 'latam' ? ['🟥'] : base === 'historico' ? ['🟪', '🟥', '⬛'] : ['🟦']
    const fake = Array.from({ length: 5 }).map((_, i) => ({
      id: i + 1,
      airline: airlinesByBase[i % airlinesByBase.length],
      logo: logosByBase[i % logosByBase.length],
      price: 320 + i * (base === 'historico' ? 60 : 42),
      duration: ['1h05', '1h10', '1h15', '1h20', '1h30'][i % 5],
      stops: i % 2,
      departTime: ['06:10', '09:35', '13:20', '17:05', '20:40'][i % 5],
      arriveTime: ['07:20', '10:45', '14:35', '18:25', '21:55'][i % 5],
      refundable: i % 3 === 0,
      cabin
    }))
    const sorted = [...fake].sort((a, b) => {
      if (sort === 'price') return a.price - b.price
      if (sort === 'duration') return a.duration.localeCompare(b.duration)
      return 0
    })
    if (onSearch) {
      onSearch({
        base,
        criteria: { tripType, from, to, departDate, returnDate, passengers, cabin, sort },
        results: sorted
      })
      setIsLoading(false)
      return
    }
    setResults(sorted)
    setIsLoading(false)
  }

  const styles = {
    container: { display: 'grid', gap: '1rem' },
    card: {
      background: '#0b1220',
      border: '1px solid #1f2937',
      borderRadius: 12,
      padding: '1rem'
    },
    row: { display: 'grid', gap: '0.75rem', gridTemplateColumns: '1fr 1fr', alignItems: 'end' },
    row3: { display: 'grid', gap: '0.75rem', gridTemplateColumns: '1fr 1fr 1fr', alignItems: 'end' },
    row4: { display: 'grid', gap: '0.75rem', gridTemplateColumns: '1fr auto 1fr 1fr', alignItems: 'end' },
    label: { display: 'block', color: '#9ca3af', fontSize: 12, marginBottom: 4 },
    input: {
      width: '100%', padding: '0.65rem 0.75rem',
      borderRadius: 10, border: '1px solid #334155', background: '#0f172a', color: '#e5e7eb'
    },
    select: {
      width: '100%', padding: '0.65rem 0.75rem',
      borderRadius: 10, border: '1px solid #334155', background: '#0f172a', color: '#e5e7eb'
    },
    button: {
      padding: '0.7rem 1rem', borderRadius: 10, border: '1px solid #0ea5e9', background: '#0ea5e9', color: '#00131a',
      fontWeight: 600, cursor: 'pointer'
    },
    ghost: {
      padding: '0.6rem 0.75rem', borderRadius: 10, border: '1px solid #334155', background: 'transparent', color: '#e5e7eb',
      cursor: 'pointer'
    },
    toolbar: { display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' },
    sort: { marginLeft: 'auto' },
    resultCard: {
      display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: '1rem', alignItems: 'center',
      padding: '0.85rem 1rem', border: '1px solid #1f2937', borderRadius: 12, background: '#0b1220'
    },
    badge: { fontSize: 12, color: '#60a5fa', border: '1px solid #1d4ed8', padding: '2px 6px', borderRadius: 999 }
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setTripType('roundtrip')}
            style={{ ...styles.ghost, borderColor: tripType === 'roundtrip' ? '#0ea5e9' : '#334155' }}
          >Ida e volta</button>
          <button
            type="button"
            onClick={() => setTripType('oneway')}
            style={{ ...styles.ghost, borderColor: tripType === 'oneway' ? '#0ea5e9' : '#334155' }}
          >Só ida</button>
        </div>

        <div style={styles.row4}>
          <div>
            <label style={styles.label}>Origem</label>
            <input style={styles.input} value={from} onChange={e => setFrom(e.target.value)} placeholder="Cidade ou aeroporto" />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <button type="button" onClick={swapDirections} title="Inverter" style={styles.ghost}>↔</button>
          </div>
          <div>
            <label style={styles.label}>Destino</label>
            <input style={styles.input} value={to} onChange={e => setTo(e.target.value)} placeholder="Cidade ou aeroporto" />
          </div>
          <div>
            <label style={styles.label}>Passageiros</label>
            <input style={styles.input} type="number" min={1} max={9} value={passengers} onChange={e => setPassengers(Number(e.target.value))} />
          </div>
        </div>

        <div style={{ height: 8 }} />

        <div style={styles.row3}>
          <div>
            <label style={styles.label}>Partida</label>
            <input style={styles.input} type="date" value={departDate} onChange={e => setDepartDate(e.target.value)} />
          </div>
          <div>
            <label style={styles.label}>Retorno</label>
            <input style={styles.input} type="date" value={returnDate} onChange={e => setReturnDate(e.target.value)} disabled={tripType === 'oneway'} />
          </div>
          <div>
            <label style={styles.label}>Classe</label>
            <select style={styles.select} value={cabin} onChange={e => setCabin(e.target.value)}>
              <option value="economy">Econômica</option>
              <option value="premium">Econômica Premium</option>
              <option value="business">Executiva</option>
              <option value="first">Primeira</option>
            </select>
          </div>
        </div>

        <div style={{ height: 10 }} />

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <button type="button" style={{ ...styles.button, opacity: canSearch ? 1 : 0.6, pointerEvents: canSearch ? 'auto' : 'none' }} onClick={handleSearch}>
            {isLoading ? 'Buscando…' : 'Buscar voos'}
          </button>
          <div style={{ marginLeft: 'auto' }}>
            <label style={{ ...styles.label, marginBottom: 6, display: 'block' }}>Ordenar por</label>
            <select style={styles.select} value={sort} onChange={e => setSort(e.target.value)}>
              <option value="price">Preço</option>
              <option value="duration">Duração</option>
            </select>
          </div>
        </div>
      </div>

      {!onSearch && (
        <div className="results" style={{ display: 'grid', gap: '0.75rem' }}>
          {results.length === 0 ? (
            <div style={{ color: '#9ca3af' }}>
              {isLoading ? 'Carregando resultados…' : 'Inicie uma busca para ver opções de voos.'}
            </div>
          ) : (
            results.map(r => (
              <div key={r.id} style={styles.resultCard}>
                <div style={{ fontSize: 28 }} aria-hidden>{r.logo}</div>
                <div>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                    <strong style={{ color: '#e5e7eb' }}>{r.airline}</strong>
                    {r.refundable && <span style={styles.badge}>Reembolsável</span>}
                    {r.stops === 0 ? <span style={{ color: '#22c55e', fontSize: 12 }}>Direto</span> : <span style={{ color: '#f59e0b', fontSize: 12 }}>{r.stops} escala(s)</span>}
                  </div>
                  <div style={{ color: '#9ca3af', marginTop: 4 }}>
                    {r.departTime} → {r.arriveTime} · {r.duration} · {cabin === 'economy' ? 'Econômica' : cabin}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 18, fontWeight: 700, color: '#e5e7eb' }}>R$ {r.price.toFixed(0)}</div>
                  <button type="button" style={{ ...styles.ghost, marginTop: 6 }}>Selecionar</button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {isLoading && (
        <div className="loading-overlay">
          <div style={{ display: 'grid', gap: '0.75rem', placeItems: 'center', padding: '1rem', background: '#0b1220', border: '1px solid #1f2937', borderRadius: 12 }}>
            <div className="spinner" />
            <div style={{ color: '#9ca3af' }}>Buscando voos…</div>
          </div>
        </div>
      )}
    </div>
  )
}


