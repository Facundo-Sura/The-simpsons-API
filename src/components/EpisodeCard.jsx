import { Link } from 'react-router-dom'
import { buildImageUrl } from '../services/api'

function EpisodeCard({ episode }) {
  return (
    <div className="card">
      <div className="card-image">
        <figure className="image is-16by9">
          <img
            src={buildImageUrl('episode', episode.id)}
            alt={episode.name}
            loading="lazy"
          />
        </figure>
      </div>
      <div className="card-content">
        <p className="title is-6">{episode.name}</p>
        <p className="subtitle is-7 has-text-grey">
          Temporada {episode.season} &middot; Episodio {episode.number}
        </p>
        <Link to={`/episodes/${episode.id}`} className="button is-warning is-small is-fullwidth">
          Ver detalle
        </Link>
      </div>
    </div>
  )
}

export default EpisodeCard
