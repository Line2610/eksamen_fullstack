const API_URL = "http://localhost:3000/film";

// Fælles håndtering af svar fra backend
async function handleResponse(response) {
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Der opstod en fejl");
  }

  if (response.status === 204) {
    return null;
  }

  return await response.json();
}

// Hent alle film
export async function hentAlleFilm() {
  const response = await fetch(API_URL);
  return handleResponse(response);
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
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return handleResponse(response);
}

// Opdater film
export async function opdaterFilm(id, data) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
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
