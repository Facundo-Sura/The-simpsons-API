import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { fetchData, buildImageUrl } from '../services/api'
import LoadingSpinner from '../components/LoadingSpinner'

const FEATURED_IDS = [1, 2, 3, 4, 5]

function Home() {
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function loadFeatured() {
      try {
        const results = await Promise.all(
          FEATURED_IDS.map((id) => fetchData(`/characters/${id}`))
        )
        if (!cancelled) setFeatured(results)
      } catch {
        if (!cancelled) setFeatured([])
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    loadFeatured()
    return () => { cancelled = true }
  }, [])

  return (
    <>
      <section className="hero is-medium" style={{ backgroundColor: '#F5A623' }}>
        <div className="hero-body">
          <div className="container has-text-centered">
            <h1 className="title is-1 has-text-dark">The Simpsons API</h1>
            <p className="subtitle is-4 has-text-dark">Explora el universo de Springfield</p>
            <div className="buttons is-centered mt-5">
              <Link to="/characters" className="button is-dark is-medium">
                Ver todos los personajes
              </Link>
              <Link to="/episodes" className="button is-dark is-medium">
                Ver episodios
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="title is-3 has-text-centered mb-5">Personajes destacados</h2>

          {loading ? (
            <LoadingSpinner />
          ) : (
            <div className="columns is-multiline is-centered">
              {featured.map((char) => (
                <div key={char.id} className="column is-half-tablet is-one-third-desktop is-one-fifth-widescreen">
                  <Link to={`/characters/${char.id}`}>
                    <div className="card">
                      <div className="card-content">
                        <div className="media">
                          <div className="media-left">
                            <figure className="image is-64x64">
                              <img
                                src={buildImageUrl('character', char.id)}
                                alt={char.name}
                                className="is-rounded"
                              />
                            </figure>
                          </div>
                          <div className="media-content">
                            <p className="title is-6 mb-0">{char.name}</p>
                            <p className="subtitle is-7 has-text-grey">{char.occupation || ''}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export default Home
