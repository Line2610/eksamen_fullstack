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
  const { titel, alder, beskrivelse, varighed_min, premiere, standardpris } = data;

  const result = await pool.query(
    "INSERT INTO film (titel, alder, beskrivelse, varighed_min, premiere, standardpris) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
    [titel, alder, beskrivelse, varighed_min, premiere, standardpris],
  );
  return result.rows[0];
}

export async function deleteFilm(id) {
  const result = await pool.query("DELETE FROM film WHERE id = $1 RETURNING *", [id]);

  if (result.rowCount === 0) {
    return null;
  }

  return result.rows[0];
}
