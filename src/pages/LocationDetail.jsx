import { useParams, useNavigate } from 'react-router-dom'
import { useLocation } from '../hooks/useLocations'
import { buildImageUrl } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorState from '../components/ErrorState'

function LocationDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { location, loading, error } = useLocation(id)

  if (loading) return <LoadingSpinner />
  if (error) return <ErrorState message={error} />
  if (!location) return <ErrorState message="Locación no encontrada." />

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
                src={buildImageUrl('location', location.id)}
                alt={location.name}
              />
            </figure>
          </div>

          <div className="column">
            <h1 className="title">{location.name}</h1>

            <table className="table is-fullwidth">
              <tbody>
                <tr>
                  <td><strong>Ciudad</strong></td>
                  <td>{location.city || 'Desconocida'}</td>
                </tr>
                <tr>
                  <td><strong>Uso</strong></td>
                  <td>{location.usage || 'Desconocido'}</td>
                </tr>
                <tr>
                  <td><strong>Descripción</strong></td>
                  <td>{location.description || 'Sin descripción disponible.'}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LocationDetail
