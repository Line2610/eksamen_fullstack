import pool from "../db.js";

export async function getAllSaeder() {
  const result = await pool.query("SELECT * FROM saeder ORDER BY id");
  return result.rows;
}

export async function getSaedeById(id) {
  const result = await pool.query("SELECT * FROM saeder WHERE id = $1", [id]);
  return result.rows[0];
}

export async function getSaederBySalId(salId) {
  const result = await pool.query("SELECT * FROM saeder WHERE sal_id = $1 ORDER BY raekke, nummer", [salId]);
  return result.rows;
}
 