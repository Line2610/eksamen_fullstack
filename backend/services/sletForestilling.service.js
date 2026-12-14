import * as forestillingRepository from "../repositories/forestillinger.repository.js";
import * as billetRepository from "../repositories/billetter.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";

export async function sletForestilling(id) {
  // 1. Undersøg om forestillingen findes
  const forestilling = await forestillingRepository.getForestillingerById(id);

  if (!forestilling) {
    throw new HTTPError(404, "Forestilling ikke fundet");
  }

  // 2. Undersøg om der er solgt billetter til forestillingen
  const billetter = await billetRepository.getBilletterByForestillingId(id);

  if (billetter.length > 0) {
    throw new HTTPError(409, "Forestilling kan ikke slettes, da der er solgt billetter");
  }

  // 3. Slet forestillingen
  return await forestillingRepository.deleteForestilling(id);
}
