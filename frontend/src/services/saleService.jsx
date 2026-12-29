import { API_BASE, handleResponse } from "./api.jsx";

const API_URL = `${API_BASE}/sale`;

export async function hentAlleSale() {
  const response = await fetch(API_URL);
  return handleResponse(response);
}
