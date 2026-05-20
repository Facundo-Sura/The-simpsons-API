import { Link } from 'react-router-dom'
import { buildImageUrl } from '../services/api'

function LocationCard({ location }) {
  return (
    <div className="card">
      <div className="card-image">
        <figure className="image is-4by3">
          <img
            src={buildImageUrl('location', location.id)}
            alt={location.name}
            loading="lazy"
          />
        </figure>
      </div>
      <div className="card-content">
        <p className="title is-5 has-text-centered">{location.name}</p>
        <p className="subtitle is-6 has-text-grey has-text-centered">{location.city}</p>
        <div className="has-text-centered">
          <Link to={`/locations/${location.id}`} className="button is-warning is-small">
            Ver detalle
          </Link>
        </div>
      </div>
    </div>
  )
}

export default LocationCard
