import { API_BASE, handleResponse } from "./api.jsx";
import { hentAlleGenrer, hentAlleFilmGenrer } from "./genreService.jsx";

const API_URL = `${API_BASE}/film`;

// Hent alle film
export async function hentAlleFilm() {
  const response = await fetch(API_URL);
  return handleResponse(response);
}

// Hent alle film, hvor hver film har en liste med genrenavne: genrer: ["thriller", "gyser"]
export async function hentAlleFilmMedGenrer() {
  const [film, genrer, filmGenrer] = await Promise.all([hentAlleFilm(), hentAlleGenrer(), hentAlleFilmGenrer()]);

  return film.map((filmen) => ({
    ...filmen,
    genrer: filmGenrer
      .filter((fg) => fg.film_id === filmen.id)
      .map((fg) => genrer.find((g) => g.id === fg.genrer_id)?.navn)
      .filter(Boolean),
  }));
}

// Hent én film
export async function hentFilmById(id) {
  const response = await fetch(`${API_URL}/${id}`);
  return handleResponse(response);
}

// Opret film
export async function opretFilm(data) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return handleResponse(response);
}

// Opdater film
export async function opdaterFilm(id, data) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return handleResponse(response);
}

// Slet film
export async function sletFilm(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  return handleResponse(response);
}
