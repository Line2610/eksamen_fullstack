import { API_BASE, handleResponse } from "./api.jsx";

const API_URL = `${API_BASE}/saeder`;

export async function hentAlleSaeder() {
  const response = await fetch(API_URL);
  return handleResponse(response);
}

export async function hentSaederBySalId(salId) {
  const response = await fetch(`${API_URL}/sal/${salId}`);
  return handleResponse(response);
}
