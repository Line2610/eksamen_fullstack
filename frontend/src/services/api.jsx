const configuredApiBase = import.meta.env.VITE_API_BASE_URL?.trim();
export const API_BASE = (configuredApiBase || "http://localhost:3000").replace(/\/+$/, "");

// Fælles håndtering fra backend
export async function handleResponse(response) {
  if (!response.ok) {
    // Backenden sender { message, error, statusCode }
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message || "Der opstod en fejl");
  }

  if (response.status === 204) {
    return null;
  }

  return await response.json();
}
