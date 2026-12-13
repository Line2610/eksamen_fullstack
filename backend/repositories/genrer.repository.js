import pool from "../db.js";

export async function getAllGenrer() {
  const result = await pool.query("SELECT * FROM genrer ORDER BY id");
  return result.rows;
}

export async function getGenrerById(id) {
  const result = await pool.query("SELECT * FROM genrer WHERE id = $1", [id]);
  return result.rows[0];
}

export async function createGenre(data) {
  const { navn } = data;
  const result = await pool.query("INSERT INTO genrer (navn) VALUES ($1) RETURNING *", [navn]);
  return result.rows[0];
}

export async function updateGenre(id, data) {
  const { navn } = data;
  const result = await pool.query("UPDATE genrer SET navn = $1 WHERE id = $2 RETURNING *", [navn, id]);
  return result.rows[0];
}

export async function deleteGenre(id) {
  const result = await pool.query("DELETE FROM genrer WHERE id = $1 RETURNING *", [id]);
  return result.rows[0];
}
