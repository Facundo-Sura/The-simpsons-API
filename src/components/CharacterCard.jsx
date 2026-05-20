import { Link } from 'react-router-dom'
import { buildImageUrl } from '../services/api'

function CharacterCard({ character }) {
  return (
    <div className="card">
      <div className="card-image">
        <figure className="image is-4by3">
          <img
            src={buildImageUrl('character', character.id)}
            alt={character.name}
            loading="lazy"
          />
        </figure>
      </div>
      <div className="card-content">
        <p className="title is-5 has-text-centered">{character.name}</p>
        <div className="has-text-centered">
          <Link to={`/characters/${character.id}`} className="button is-warning is-small">
            Ver detalle
          </Link>
        </div>
      </div>
    </div>
  )
}

export default CharacterCard
