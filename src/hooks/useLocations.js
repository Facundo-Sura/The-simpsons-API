import { useState, useEffect } from 'react'
import { fetchData } from '../services/api'

export function useLocations(page) {
  const [locations, setLocations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [pages, setPages] = useState(0)
  const [currentPage, setCurrentPage] = useState(page)

  useEffect(() => {
    setCurrentPage(page)
  }, [page])

  useEffect(() => {
    let cancelled = false

    async function loadLocations() {
      setLoading(true)
      setError(null)

      try {
        const data = await fetchData(`/locations?page=${currentPage}`)

        if (cancelled) return

        setPages(data.pages)
        setLocations(data.results)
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

    loadLocations()

    return () => {
      cancelled = true
    }
  }, [currentPage])

  return { locations, loading, error, pages, currentPage, setPage: setCurrentPage }
}

export function useLocation(id) {
  const [location, setLocation] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    async function loadLocation() {
      setLoading(true)
      setError(null)

      try {
        const data = await fetchData(`/locations/${id}`)

        if (!cancelled) {
          setLocation(data)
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

    loadLocation()

    return () => {
      cancelled = true
    }
  }, [id])

  return { location, loading, error }
}
