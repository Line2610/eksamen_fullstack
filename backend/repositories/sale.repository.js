import { pool } from "../db.js";

export async function getAllSale() {
  const result = await pool.query("SELECT * FROM sale ORDER BY id");
  return result.rows;
}

export async function getSalById(id) {
  const result = await pool.query("SELECT * FROM sale WHERE id = $1", [id]);

  if (result.rowCount === 0) {
    return null;
  }
  return result.rows[0];
}

export async function createSal(data) {
  const { navn, antal_raekker, saeder_pr_raekke } = data;

  const result = await pool.query("INSERT INTO sale (navn, antal_raekker, saeder_pr_raekke) VALUES ($1, $2, $3) RETURNING *", [navn, antal_raekker, saeder_pr_raekke]);

  return result.rows[0];
}

export async function updateSal(id, data) {
  const { navn, antal_raekker, saeder_pr_raekke } = data;

  const result = await pool.query("UPDATE sale SET navn = $1, antal_raekker = $2, saeder_pr_raekke = $3 WHERE id = $4 RETURNING *", [navn, antal_raekker, saeder_pr_raekke, id]);

  if (result.rowCount === 0) {
    return null;
  }
  return result.rows[0];
}

export async function deleteSal(id) {
  const result = await pool.query("DELETE FROM sale WHERE id = $1 RETURNING *", [id]);

  if (result.rowCount === 0) {
    return null;
  }
  return result.rows[0];
}
