function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer has-background-dark has-text-centered">
      <div className="content">
        <p className="has-text-white">
          Built with <a href="https://simpsonsapi.xyz/" target="_blank" rel="noopener noreferrer">The Simpsons API</a> &copy; {year}
        </p>
      </div>
    </footer>
  )
}

export default Footer
