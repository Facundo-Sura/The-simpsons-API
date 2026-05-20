const API_BASE_URL = 'https://thesimpsonsapi.com/api'

async function fetchData(endpoint) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`)

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`)
  }

  return response.json()
}

function buildImageUrl(type, id) {
  return `https://cdn.thesimpsonsapi.com/500/${type}/${id}.webp`
}

export { API_BASE_URL, fetchData, buildImageUrl }
