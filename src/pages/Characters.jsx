import { useState } from 'react'
import { useCharacters } from '../hooks/useCharacters'
import CharacterCard from '../components/CharacterCard'
import SearchBar from '../components/SearchBar'
import Pagination from '../components/Pagination'
import LoadingSpinner from '../components/LoadingSpinner'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'

function Characters() {
  const [searchTerm, setSearchTerm] = useState('')
  const [page, setPage] = useState(1)
  const { characters, loading, error, pages, setPage: setHookPage } = useCharacters(searchTerm, page)

  function handleSearch(value) {
    setSearchTerm(value)
    setPage(1)
  }

  function handlePageChange(newPage) {
    setPage(newPage)
    setHookPage(newPage)
  }

  return (
    <section className="section">
      <div className="container">
        <h1 className="title">Personajes</h1>

        <SearchBar value={searchTerm} onChange={handleSearch} />

        {loading && <LoadingSpinner />}
        {error && <ErrorState message={error} />}

        {!loading && !error && characters.length === 0 && (
          <EmptyState message="No se encontraron personajes." />
        )}

        {!loading && !error && characters.length > 0 && (
          <>
            <div className="columns is-multiline">
              {characters.map((char) => (
                <div key={char.id} className="column is-one-quarter-desktop is-one-third-tablet is-half-mobile">
                  <CharacterCard character={char} />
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

export default Characters
