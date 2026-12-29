import * as billetRepository from "../repositories/billetter.repository.js";
import * as forestillingRepository from "../repositories/forestillinger.repository.js";
import * as saedeRepository from "../repositories/saeder.repository.js";
import * as kundeRepository from "../repositories/kunder.repository.js";
import pool from "../db.js";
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

  if (!Number.isFinite(Number(data.pris)) || Number(data.pris) <= 0) {
    throw new HTTPError(400, "Billetprisen skal være større end 0");
  }

  if (!forestilling) {
    throw new HTTPError(404, "Forestilling ikke fundet");
  }

  if (new Date(forestilling.starttidspunkt) <= new Date()) {
    throw new HTTPError(400, "Forestillingen er startet eller afsluttet");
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
      pris: Number(data.pris),
    });
  } catch (error) {
    if (error.code === "23505") {
      throw new HTTPError(409, "Sædet er allerede solgt");
    }

    throw error;
  }
}

export async function koebBilletMedNyKunde(data) {
  const { kunde, forestilling_id, saede_ids } = data;
  const kundeFelter = ["fornavn", "efternavn", "telefon_nr", "email"];

  if (!Number.isFinite(Number(pris)) || Number(pris) <= 0) {
    throw new HTTPError(400, "Billetprisen skal være større end 0");
  }

  if (!kunde || kundeFelter.some((felt) => typeof kunde[felt] !== "string" || !kunde[felt].trim())) {
    throw new HTTPError(400, "Udfyld fornavn, efternavn, telefonnummer og email");
  }
  if (!/^[0-9]{8}$/.test(kunde.telefon_nr)) {
    throw new HTTPError(400, "Telefonnummeret skal indeholde præcis 8 cifre");
  }
  if (!Array.isArray(saede_ids) || saede_ids.length === 0 || saede_ids.length > 8) {
    throw new HTTPError(400, "Vælg mellem 1 og 8 sæder");
  }
  if (saede_ids.some((id) => !Number.isInteger(id) || id <= 0) || new Set(saede_ids).size !== saede_ids.length) {
    throw new HTTPError(400, "Sædevalget er ugyldigt");
  }

  const client = await pool.connect();
  let transactionStarted = false;

  try {
    await client.query("BEGIN");
    transactionStarted = true;

    const forestillingResult = await client.query("SELECT id, sal_id, starttidspunkt FROM forestillinger WHERE id = $1", [forestilling_id]);
    const forestilling = forestillingResult.rows[0];
    if (!forestilling) {
      throw new HTTPError(404, "Forestilling ikke fundet");
    }

    if (new Date(forestilling.starttidspunkt) <= new Date()) {
      throw new HTTPError(400, "Forestillingen er startet eller afsluttet");
    }

    const saedeResult = await client.query("SELECT id, sal_id FROM saeder WHERE id = ANY($1::integer[])", [saede_ids]);
    if (saedeResult.rowCount !== saede_ids.length) {
      throw new HTTPError(404, "Sæde ikke fundet");
    }

    if (saedeResult.rows.some((saede) => Number(saede.sal_id) !== Number(forestilling.sal_id))) {
      throw new HTTPError(400, "Sædet tilhører ikke denne sal");
    }

    const solgteSaederResult = await client.query("SELECT saede_id FROM billetter WHERE forestilling_id = $1 AND saede_id = ANY($2::integer[])", [forestilling_id, saede_ids]);
    if (solgteSaederResult.rowCount > 0) {
      throw new HTTPError(409, "Et eller flere valgte sæder er allerede solgt");
    }

    const kundeResult = await client.query(
      `INSERT INTO kunder (fornavn, efternavn, telefon_nr, email)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      kundeFelter.map((felt) => kunde[felt].trim()),
    );

    const koebetidspunkt = new Date();
    const billetter = [];
    for (const saede_id of saede_ids) {
      const billetResult = await client.query(
        `INSERT INTO billetter (forestilling_id, saede_id, kunde_id, koebetidspunkt, pris)
         VALUES ($1, $2, $3, $4, $5) RETURNING *`,
        [forestilling_id, saede_id, kundeResult.rows[0].id, koebetidspunkt, forestilling.pris],
      );
      billetter.push(billetResult.rows[0]);
    }

    await client.query("COMMIT");
    transactionStarted = false;
    return { kunde: kundeResult.rows[0], billetter };
  } catch (error) {
    if (transactionStarted) {
      await client.query("ROLLBACK");
    }
    if (error.code === "23505") {
      throw new HTTPError(409, "Et eller flere valgte sæder er allerede solgt");
    }
    throw error;
  } finally {
    client.release();
  }
}
