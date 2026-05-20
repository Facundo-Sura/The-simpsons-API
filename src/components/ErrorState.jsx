function ErrorState({ message }) {
  return (
    <article className="message is-danger">
      <div className="message-body has-text-centered">
        <p className="is-size-5 mb-2">
          <strong>Error</strong>
        </p>
        <p>{message || 'Algo salió mal. Intenta de nuevo más tarde.'}</p>
      </div>
    </article>
  )
}

export default ErrorState
