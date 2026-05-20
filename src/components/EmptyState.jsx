function EmptyState({ message }) {
  return (
    <div className="has-text-centered" style={{ padding: '3rem 0' }}>
      <p className="is-size-4 has-text-grey">{message || 'No se encontraron resultados.'}</p>
    </div>
  )
}

export default EmptyState
