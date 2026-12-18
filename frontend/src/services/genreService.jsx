import { API_BASE, handleResponse } from "./api.jsx";

// Hent alle genrer: [{ id, navn }]
export async function hentAlleGenrer() {
  const response = await fetch(`${API_BASE}/genrer`);
  return handleResponse(response);
}

// Hent alle film-genre-koblinger: [{ film_id, genrer_id }]
export async function hentAlleFilmGenrer() {
  const response = await fetch(`${API_BASE}/film-genrer`);
  return handleResponse(response);
}

export async function tilfoejGenreTilFilm(filmId, genreId) {
  const response = await fetch(`${API_BASE}/film-genrer/film/${filmId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ genrer_id: genreId }),
  });
  return handleResponse(response);
}
