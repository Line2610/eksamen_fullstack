import { API_BASE, handleResponse } from "./api.jsx";

const API_URL = `${API_BASE}/forestillinger`;

export async function hentAlleForestillinger() {
  const response = await fetch(API_URL);
  return handleResponse(response);
}

export async function opretForestilling(data) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return handleResponse(response);
}
