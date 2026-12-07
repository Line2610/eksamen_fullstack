import pool from "../db.js";

export async function getALLSaeder() {
  const result = await pool.query("SELECT * FROM saeder WHERE sal_id = $1 ORDER BY id", [salId]);
  return result.rows;
}

export async function getSaedeByid(id) {
  const result = await pool.query("SELECT * FROM saeder WHERE id = $1", [id]);
  return result.rows[0];
}

export async function getSaederBySalId(salId) {
  const result = await pool.query("SELECT * FROM saeder WHERE id = $1", [salId]);
  return result.rows[0];
}
