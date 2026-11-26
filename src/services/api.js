/** Centralized Rick and Morty API access. Pages retain control of their own loading and error UI. */
const BASE_URL = "https://rickandmortyapi.com/api";

/** Returns the native Response so callers can distinguish 404 (empty search) from other errors. */
export function apiFetch(path, options = {}) {
  return fetch(`${BASE_URL}${path}`, options);
}

/** Loads JSON and throws on unsuccessful responses, useful for new components. */
export async function getJson(path, options = {}) {
  const response = await apiFetch(path, options);
  if (!response.ok) {
    throw new Error(`Multiverse API request failed (${response.status})`);
  }
  return response.json();
}

export const getCharacters = (page = 1, options = {}) => getJson(`/character?page=${page}`, options);
export const getCharacter = (id, options = {}) => getJson(`/character/${id}`, options);
export const getLocations = (page = 1, options = {}) => getJson(`/location?page=${page}`, options);
export const getLocation = (id, options = {}) => getJson(`/location/${id}`, options);
export const getEpisodes = (page = 1, options = {}) => getJson(`/episode?page=${page}`, options);
export const getEpisode = (id, options = {}) => getJson(`/episode/${id}`, options);
