import type { Character, CharacterApiResponse } from '../types/character'

const API_URL = 'https://rickandmortyapi.com/api/character'

export async function obtenerPersonajes(): Promise<Character[]> {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error('No se pudieron obtener los personajes')
  }

  const data: CharacterApiResponse = await response.json()
  return data.results
}
