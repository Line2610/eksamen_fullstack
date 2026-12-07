import { pool } from "../config/db.js";

export async function getAllFilms() {
  const result = await pool.query("SELECT * FROM films ORDER BY id");
  return result.rows;
}

export async function getFimById(id) {
  const result = await pool.query("SELECT * FROM film WHERE id = $1", [id]);

  if (result.rows.length === 0) {
    return null;
  }
  return result.rows[0];
}

export async function createFilm(data) {
  const { titel, varighed_min, aldersgraense, premiere, beskrivelse } = data;

  const result = await pool.query("INSERT INTO film (titel, varighed_min, aldersgraense, premiere, beskrivelse) VALUES ($1, $2, $3, $4, $5) RETURNING *", [titel, varighed_min, aldersgraense, premiere, beskrivelse]);
  return result.rows[0];
}

export async function updateFilm(id, data) {
  const { titel, varighed_min, aldersgraense, premiere, beskrivelse } = data;

  const result = await pool.query("UPDATE film SET titel = $1, varighed_min = $2, aldersgraense = $3, premiere = $4, beskrivelse = $5 WHERE id = $6 RETURNING *", [titel, varighed_min, aldersgraense, premiere, beskrivelse, id]);

  if (result.rowCount === 0) {
    return null;
  }

  return result.rows[0];
}

export async function deleteFilm(id) {
  const result = await pool.query("DELETE FROM film WHERE id = $1 RETURNING *", [id]);

  if (result.rowCount === 0) {
    return null;
  }

  return result.rows[0];
}
