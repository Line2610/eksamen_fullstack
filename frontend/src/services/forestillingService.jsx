import { API_BASE, handleResponse } from "./api.js";

const API_URL = `${API_BASE}/forestillinger`;

// Hent alle forestillinger (med filmtitel og salnavn)
export async function hentAlleForestillinger() {
  const response = await fetch(API_URL);
  return handleResponse(response);
}
