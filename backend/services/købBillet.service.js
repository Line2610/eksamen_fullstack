import * as billetRepository from "../repositories/billetter.repository.js";
import * as forestillingRepository from "../repositories/forestillinger.repository.js";
import * as saedeRepository from "../repositories/saeder.repository.js";
import * as kundeRepository from "../repositories/kunder.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";

export function getAllBilletter() {
  return billetRepository.getAllBilletter();
}

export function getBilletterByForestillingId(forestillingId) {
  return billetRepository.getBilletterByForestillingId(forestillingId);
}

export async function getBilletById(id) {
  const billet = await billetRepository.getBilletById(id);
  if (!billet) {
    throw new HTTPError(404, "Billet ikke fundet");
  }
  return billet;
}

export async function deleteBillet(id) {
  const billet = await billetRepository.deleteBillet(id);
  if (!billet) {
    throw new HTTPError(404, "Billet ikke fundet");
  }
  return billet;
}

export async function koebBillet(data) {
  const forestilling = await forestillingRepository.getForestillingerById(data.forestilling_id);
  if (!forestilling) {
    throw new HTTPError(404, "Forestilling ikke fundet");
  }

  const kunde = await kundeRepository.getKundeById(data.kunde_id);
  if (!kunde) {
    throw new HTTPError(404, "Kunde ikke fundet");
  }

  const saede = await saedeRepository.getSaedeById(data.saede_id);
  if (!saede) {
    throw new HTTPError(404, "Sæde ikke fundet");
  }

  if (saede.sal_id !== forestilling.sal_id) {
    throw new HTTPError(400, "Sædet tilhører ikke denne sal");
  }

  const solgt = await billetRepository.existsBilletForSaede(data.forestilling_id, data.saede_id);
  if (solgt) {
    throw new HTTPError(409, "Sædet er allerede solgt");
  }

  const antalBilletter = await billetRepository.countBilletterByKundeOgForestilling(data.kunde_id, data.forestilling_id);
  if (antalBilletter >= 8) {
    throw new HTTPError(409, "Kunden må maksimalt købe 8 billetter til en forestilling");
  }

  try {
    return await billetRepository.createBillet({
      ...data,
      koebetidspunkt: new Date(),
      pris: forestilling.pris,
    });
  } catch (error) {
    if (error.code === "23505") {
      throw new HTTPError(409, "Sædet er allerede solgt");
    }

    throw error;
  }
}
