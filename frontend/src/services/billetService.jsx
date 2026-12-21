import { API_BASE, handleResponse } from "./api.jsx";

const API_URL = `${API_BASE}/billetter`;

// Hent alle solgte billetter
export async function hentAlleBilletter() {
  const response = await fetch(API_URL);
  return handleResponse(response);
}

// Opret en billet
export async function opretBillet(billetData) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(billetData),
  });

  return handleResponse(response);
}

export async function koebBilletMedNyKunde(data) {
  const response = await fetch(`${API_URL}/ny-kunde`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return handleResponse(response);
}

// Hent billetter til en bestemt forestilling
export async function hentBilletterByForestillingId(forestillingId) {
  const response = await fetch(`${API_URL}/forestilling/${forestillingId}`);

  return handleResponse(response);
}
