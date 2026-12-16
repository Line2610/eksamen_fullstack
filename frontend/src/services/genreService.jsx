import { API_BASE, handleResponse } from "./api.jsx";

// Hent alle genrer: [{ id, navn }]
export async function hentAlleGenrer() {
  const response = await fetch(`${API_BASE}/genrer`);
  return handleResponse(response);
}

// Hent alle koblinger mellem film og genrer: [{ film_id, genrer_id }]
export async function hentAlleFilmGenrer() {
  const response = await fetch(`${API_BASE}/film-genrer`);
  return handleResponse(response);
}
