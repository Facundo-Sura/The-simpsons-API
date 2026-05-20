import { useParams, useNavigate, Link } from 'react-router-dom'
import { useCharacter } from '../hooks/useCharacters'
import { buildImageUrl } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorState from '../components/ErrorState'

function CharacterDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { character, loading, error } = useCharacter(id)

  if (loading) return <LoadingSpinner />
  if (error) return <ErrorState message={error} />
  if (!character) return <ErrorState message="Personaje no encontrado." />

  return (
    <section className="section">
      <div className="container">
        <button
          className="button is-warning mb-5"
          onClick={() => navigate(-1)}
          type="button"
        >
          Volver
        </button>

        <div className="columns">
          <div className="column is-one-third">
            <figure className="image">
              <img
                src={buildImageUrl('character', character.id)}
                alt={character.name}
              />
            </figure>
          </div>

          <div className="column">
            <h1 className="title">{character.name}</h1>

            <table className="table is-fullwidth">
              <tbody>
                <tr>
                  <td><strong>Edad</strong></td>
                  <td>{character.age ?? 'Desconocida'}</td>
                </tr>
                <tr>
                  <td><strong>Género</strong></td>
                  <td>{character.gender || 'Desconocido'}</td>
                </tr>
                <tr>
                  <td><strong>Ocupación</strong></td>
                  <td>{character.occupation || 'Desconocida'}</td>
                </tr>
                <tr>
                  <td><strong>Estado</strong></td>
                  <td>{character.status || 'Desconocido'}</td>
                </tr>
                <tr>
                  <td><strong>Descripción</strong></td>
                  <td>{character.description || 'Sin descripción.'}</td>
                </tr>
                {character.firstEpisodeId && (
                  <tr>
                    <td><strong>Primera aparición</strong></td>
                    <td>
                      <Link to={`/episodes/${character.firstEpisodeId}`}>
                        Episodio #{character.firstEpisodeId}
                      </Link>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {character.phrases && character.phrases.length > 0 && (
          <section className="mt-5">
            <h2 className="title is-4">Frases célebres</h2>
            {character.phrases.map((phrase, index) => (
              <div key={index} className="box">
                <p>
                  <em>&ldquo;{phrase}&rdquo;</em>
                </p>
              </div>
            ))}
          </section>
        )}
      </div>
    </section>
  )
}

export default CharacterDetail
