import pool from "../db.js";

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
