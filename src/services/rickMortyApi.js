const API_URL = 'https://rickandmortyapi.com/api/character'

export async function obtenerPersonajes() {
  const response = await fetch(API_URL)
  const data = await response.json()
  return data.results
}
