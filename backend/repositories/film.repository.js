import pool from "../db.js";

export async function getAllFilms() {
  const result = await pool.query("SELECT * FROM film ORDER BY id");
  return result.rows;
}

export async function getFilmById(id) {
  const result = await pool.query("SELECT * FROM film WHERE id = $1", [id]);

  if (result.rows.length === 0) {
    return null;
  }
  return result.rows[0];
}

export async function createFilm(data) {
  const { titel, alder, beskrivelse, varighed_min, premiere } = data;

  const result = await pool.query(
    "INSERT INTO film (titel, alder, beskrivelse, varighed_min, premiere) VALUES ($1, $2, $3, $4, $5) RETURNING *",
    [titel, alder, beskrivelse, varighed_min, premiere],
  );
  return result.rows[0];
}

export async function updateFilm(id, data) {
  const { titel, alder, beskrivelse, varighed_min, premiere } = data;

  const result = await pool.query(
    "UPDATE film SET titel = $1, alder = $2, beskrivelse = $3, varighed_min = $4, premiere = $5 WHERE id = $6 RETURNING *",
    [titel, alder, beskrivelse, varighed_min, premiere, id],
  );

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
