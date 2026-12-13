import { pool } from "../db.js";

export async function getAllKunder() {
  const result = await pool.query("SELECT * FROM kunder ORDER BY efternavn, fornavn");
  return result.rows;
}

export async function getKundeById(id) {
  const result = await pool.query("SELECT * FROM kunder WHERE id = $1", [id]);

  if (result.rowCount === 0) {
    return null;
  }
  return result.rows[0];
}

export async function createKunde(data) {
  const { fornavn, efternavn, telefon_nr, email } = data;

  const result = await pool.query("INSERT INTO kunder (fornavn, efternavn, telefon_nr, email) VALUES ($1, $2, $3, $4) RETURNING *", [fornavn, efternavn, telefon_nr, email]);

  return result.rows[0];
}

export async function updateKunde(id, data) {
  const { fornavn, efternavn, telefon_nr, email } = data;

  const result = await pool.query("UPDATE kunder SET fornavn = $1, efternavn = $2, telefon_nr = $3, email = $4 WHERE id = $5 RETURNING *", [fornavn, efternavn, telefon_nr, email, id]);

  if (result.rowCount === 0) {
    return null;
  }
  return result.rows[0];
}

export async function deleteKunde(id) {
  const result = await pool.query("DELETE FROM kunder WHERE id = $1 RETURNING *", [id]);

  if (result.rowCount === 0) {
    return null;
  }
  return result.rows[0];
}
