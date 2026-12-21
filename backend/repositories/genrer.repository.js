import pool from "../db.js";

export async function getAllGenrer() {
  const result = await pool.query("SELECT * FROM genrer ORDER BY id");
  return result.rows;
}

export async function getGenrerById(id) {
  const result = await pool.query("SELECT * FROM genrer WHERE id = $1", [id]);
  return result.rows[0];
}
