export default function FlightsResults({ data, onBack }) {
  const { base, criteria, results } = data || {}

  const styles = {
    header: { display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem', flexWrap: 'wrap' },
    ghost: {
      padding: '0.6rem 0.75rem', borderRadius: 10, border: '1px solid #334155', background: 'transparent', color: '#e5e7eb',
      cursor: 'pointer'
    },
    badge: { fontSize: 12, color: '#60a5fa', border: '1px solid #1d4ed8', padding: '2px 6px', borderRadius: 999 },
    resultCard: {
      display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: '1rem', alignItems: 'center',
      padding: '0.85rem 1rem', border: '1px solid #1f2937', borderRadius: 12, background: '#0b1220'
    }
  }

  return (
    <div style={{ display: 'grid', gap: '0.75rem', position: 'relative' }}>
      <div style={styles.header}>
        <button type="button" onClick={onBack} style={styles.ghost}>Voltar</button>
        <div style={{ color: '#9ca3af', fontSize: 12 }}>
          Base: <strong style={{ color: '#e5e7eb', textTransform: 'capitalize' }}>{base}</strong>
          {criteria?.from && criteria?.to && (
            <>
              <span> · </span>
              <span>{criteria.from} → {criteria.to}</span>
            </>
          )}
        </div>
      </div>

      {(results || []).length === 0 ? (
        <div style={{ color: '#9ca3af' }}>Nenhum resultado.</div>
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
                {r.departTime} → {r.arriveTime} · {r.duration} · {criteria?.cabin === 'economy' ? 'Econômica' : criteria?.cabin}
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
  )
}


