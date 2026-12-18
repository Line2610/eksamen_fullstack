import { API_BASE, handleResponse } from "./api.jsx";

const API_URL = `${API_BASE}/kunder`;

export async function hentAlleKunder() {
  const response = await fetch(API_URL);
  return handleResponse(response);
}
