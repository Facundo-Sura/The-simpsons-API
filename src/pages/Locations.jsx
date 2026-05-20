import { useState } from 'react'
import { useLocations } from '../hooks/useLocations'
import LocationCard from '../components/LocationCard'
import Pagination from '../components/Pagination'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'

function Locations() {
  const [page, setPage] = useState(1)
  const { locations, loading, error, pages, setPage: setHookPage } = useLocations(page)

  function handlePageChange(newPage) {
    setPage(newPage)
    setHookPage(newPage)
  }

  return (
    <section className="section">
      <div className="container">
        <h1 className="title">Locaciones</h1>

        {loading && <LoadingSpinner />}
        {error && <ErrorState message={error} />}

        {!loading && !error && locations.length === 0 && (
          <EmptyState message="No se encontraron locaciones." />
        )}

        {!loading && !error && locations.length > 0 && (
          <>
            <div className="columns is-multiline">
              {locations.map((loc) => (
                <div key={loc.id} className="column is-one-quarter-desktop is-one-third-tablet is-half-mobile">
                  <LocationCard location={loc} />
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

export default Locations
