import * as billetRepository from "../repositories/billetter.repository.js";
import * as forestillingRepository from "../repositories/forestillinger.repository.js";
import * as saedeRepository from "../repositories/saeder.repository.js";
import * as kundeRepository from "../repositories/kunder.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";

export async function koebBillet(data) {
  // 1. Undersøg om forestillingen findes
  const forestilling = await forestillingRepository.getForestillingerById(data.forestilling_id);

  if (!forestilling) {
    throw new HTTPError(404, "Forestilling ikke fundet");
  }

  // 2. Undersøg om kunden findes
  const kunde = await kundeRepository.getKundeById(data.kunde_id);

  if (!kunde) {
    throw new HTTPError(404, "Kunde ikke fundet");
  }

  // 3. Undersøg om sædet findes
  const saede = await saedeRepository.getSaedeById(data.saede_id);

  if (!saede) {
    throw new HTTPError(404, "Sæde ikke fundet");
  }

  // 4. Undersøg om sædet tilhører den rigtige sal
  if (saede.sal_id !== forestilling.sal_id) {
    throw new HTTPError(400, "Sædet tilhører ikke denne sal");
  }

  // 5. Undersøg om sædet allerede er solgt
  const solgt = await billetRepository.existsBilletForSaede(data.forestilling_id, data.saede_id);

  if (solgt) {
    throw new HTTPError(409, "Sædet er allerede solgt");
  }

  // 6. Undersøg om kunden allerede har købt 8 billetter
  const antalBilletter = await billetRepository.countBilletterByKundeOgForestilling(
    data.kunde_id,
    data.forestilling_id,
  );

  if (antalBilletter >= 8) {
    throw new HTTPError(409, "Kunden må maksimalt købe 8 billetter til en forestilling");
  }

  // 7. Opret billetten
  return billetRepository.createBillet({
    ...data,
    koebetidspunkt: new Date(),
    pris: forestilling.pris,
  });
}
