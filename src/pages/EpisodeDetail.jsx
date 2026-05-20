import { useParams, useNavigate } from 'react-router-dom'
import { useEpisode } from '../hooks/useEpisodes'
import { buildImageUrl } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorState from '../components/ErrorState'

function EpisodeDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { episode, loading, error } = useEpisode(id)

  if (loading) return <LoadingSpinner />
  if (error) return <ErrorState message={error} />
  if (!episode) return <ErrorState message="Episodio no encontrado." />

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
            <figure className="image is-16by9">
              <img
                src={buildImageUrl('episode', episode.id)}
                alt={episode.name}
              />
            </figure>
          </div>

          <div className="column">
            <h1 className="title">{episode.name}</h1>

            <table className="table is-fullwidth">
              <tbody>
                <tr>
                  <td><strong>Temporada</strong></td>
                  <td>{episode.season}</td>
                </tr>
                <tr>
                  <td><strong>Número</strong></td>
                  <td>{episode.number}</td>
                </tr>
                <tr>
                  <td><strong>Fecha de emisión</strong></td>
                  <td>{episode.airDate || 'Desconocida'}</td>
                </tr>
                <tr>
                  <td><strong>Sinopsis</strong></td>
                  <td>{episode.synopsis || 'Sin sinopsis disponible.'}</td>
                </tr>
                {episode.description && (
                  <tr>
                    <td><strong>Descripción</strong></td>
                    <td>{episode.description}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

export default EpisodeDetail
