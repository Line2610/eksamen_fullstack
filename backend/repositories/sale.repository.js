import pool from "../db.js";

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
