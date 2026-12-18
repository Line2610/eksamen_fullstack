// Hent alle solgte billetter
export async function hentAlleBilletter() {
  const response = await fetch(API_URL);
  return handleResponse(response);
}

// Opret en ny billet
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
