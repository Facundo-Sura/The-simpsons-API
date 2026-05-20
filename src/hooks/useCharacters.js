import { useState, useEffect } from 'react'
import { fetchData } from '../services/api'

export function useCharacters(searchTerm, page) {
  const [characters, setCharacters] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [pages, setPages] = useState(0)
  const [currentPage, setCurrentPage] = useState(page)

  useEffect(() => {
    setCurrentPage(page)
  }, [page])

  useEffect(() => {
    let cancelled = false

    async function loadCharacters() {
      setLoading(true)
      setError(null)

      try {
        const data = await fetchData(`/characters?page=${currentPage}`)

        if (cancelled) return

        setPages(data.pages)

        if (searchTerm) {
          const lowerTerm = searchTerm.toLowerCase()
          const filtered = data.results.filter((char) =>
            char.name?.toLowerCase().includes(lowerTerm)
          )
          setCharacters(filtered)
        } else {
          setCharacters(data.results)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message)
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadCharacters()

    return () => {
      cancelled = true
    }
  }, [searchTerm, currentPage])

  return { characters, loading, error, pages, currentPage, setPage: setCurrentPage }
}

export function useCharacter(id) {
  const [character, setCharacter] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    async function loadCharacter() {
      setLoading(true)
      setError(null)

      try {
        const data = await fetchData(`/characters/${id}`)

        if (!cancelled) {
          setCharacter(data)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message)
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadCharacter()

    return () => {
      cancelled = true
    }
  }, [id])

  return { character, loading, error }
}
