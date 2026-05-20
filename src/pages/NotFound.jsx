import { Link } from 'react-router-dom'
import { buildImageUrl } from '../services/api'

function NotFound() {
  return (
    <section className="section">
      <div className="container has-text-centered" style={{ padding: '4rem 0' }}>
        <figure className="image is-128x128" style={{ margin: '0 auto 2rem' }}>
          <img
            src={buildImageUrl('character', 3)}
            alt="Bart Simpson"
            className="is-rounded"
          />
        </figure>

        <h1 className="title is-1 has-text-warning">404 &mdash; Ay, caramba!</h1>
        <p className="subtitle is-4 mb-5">Esta página no existe en Springfield</p>
        <p className="mb-5 has-text-grey">
          Parece que te fuiste a explorar más allá de los límites del mapa...
        </p>
        <Link to="/" className="button is-warning is-large">
          Volver a Home
        </Link>
      </div>
    </section>
  )
}

export default NotFound
