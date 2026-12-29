import * as billetRepository from "../repositories/billetter.repository.js";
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

export async function koebBilletMedNyKunde(data) {
  const { kunde, forestilling_id, saede_ids } = data;
  const kundeFelter = ["fornavn", "efternavn", "telefon_nr", "email"];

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

    const forestillingResult = await client.query(
      `SELECT forestillinger.id, forestillinger.sal_id, forestillinger.starttidspunkt, film.standardpris
       FROM forestillinger
       JOIN film ON film.id = forestillinger.film_id
       WHERE forestillinger.id = $1`,
      [forestilling_id],
    );
    const forestilling = forestillingResult.rows[0];
    if (!forestilling) {
      throw new HTTPError(404, "Forestilling ikke fundet");
    }
    const billetpris = Number(forestilling.standardpris);
    if (!Number.isFinite(billetpris) || billetpris <= 0) {
      throw new HTTPError(400, "Filmens standardpris skal være større end 0");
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
        [forestilling_id, saede_id, kundeResult.rows[0].id, koebetidspunkt, billetpris],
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
