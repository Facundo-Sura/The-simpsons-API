import { useState, useEffect } from 'react'
import { fetchData } from '../services/api'

export function useEpisodes(season, page) {
  const [episodes, setEpisodes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [pages, setPages] = useState(0)
  const [currentPage, setCurrentPage] = useState(page)

  useEffect(() => {
    setCurrentPage(page)
  }, [page])

  useEffect(() => {
    let cancelled = false

    async function loadEpisodes() {
      setLoading(true)
      setError(null)

      try {
        const data = await fetchData(`/episodes?page=${currentPage}`)

        if (cancelled) return

        setPages(data.pages)

        if (season) {
          const filtered = data.results.filter(
            (ep) => String(ep.season) === String(season)
          )
          setEpisodes(filtered)
        } else {
          setEpisodes(data.results)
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

    loadEpisodes()

    return () => {
      cancelled = true
    }
  }, [season, currentPage])

  return { episodes, loading, error, pages, currentPage, setPage: setCurrentPage }
}

export function useEpisode(id) {
  const [episode, setEpisode] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    async function loadEpisode() {
      setLoading(true)
      setError(null)

      try {
        const data = await fetchData(`/episodes/${id}`)

        if (!cancelled) {
          setEpisode(data)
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

    loadEpisode()

    return () => {
      cancelled = true
    }
  }, [id])

  return { episode, loading, error }
}
