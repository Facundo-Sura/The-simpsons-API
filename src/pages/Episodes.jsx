import { useState } from 'react'
import { useEpisodes } from '../hooks/useEpisodes'
import EpisodeCard from '../components/EpisodeCard'
import Pagination from '../components/Pagination'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'

const SEASONS = Array.from({ length: 35 }, (_, i) => i + 1)

function Episodes() {
  const [season, setSeason] = useState('')
  const [page, setPage] = useState(1)
  const { episodes, loading, error, pages, setPage: setHookPage } = useEpisodes(
    season ? Number(season) : null,
    page
  )

  function handleSeasonChange(e) {
    setSeason(e.target.value)
    setPage(1)
  }

  function handlePageChange(newPage) {
    setPage(newPage)
    setHookPage(newPage)
  }

  return (
    <section className="section">
      <div className="container">
        <h1 className="title">Episodios</h1>

        <div className="field mb-5">
          <label className="label">Filtrar por temporada</label>
          <div className="control">
            <div className="select">
              <select value={season} onChange={handleSeasonChange}>
                <option value="">Todas las temporadas</option>
                {SEASONS.map((s) => (
                  <option key={s} value={s}>
                    Temporada {s}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {loading && <LoadingSpinner />}
        {error && <ErrorState message={error} />}

        {!loading && !error && episodes.length === 0 && (
          <EmptyState message="No se encontraron episodios." />
        )}

        {!loading && !error && episodes.length > 0 && (
          <>
            <div className="columns is-multiline">
              {episodes.map((ep) => (
                <div key={ep.id} className="column is-one-quarter-desktop is-one-third-tablet is-half-mobile">
                  <EpisodeCard episode={ep} />
                </div>
              ))}
            </div>

            <Pagination
              currentPage={page}
              totalPages={pages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </div>
    </section>
  )
}

export default Episodes
