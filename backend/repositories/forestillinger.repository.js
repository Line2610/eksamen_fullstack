import pool from "../db.js";

export async function getAllForestillinger() {
  const result = await pool.query(`SELECT forestillinger.id, forestillinger.film_id, film.titel, film.varighed_min, forestillinger.sal_id, sale.navn AS sal_navn,
            forestillinger.starttidspunkt, forestillinger.pris
     FROM forestillinger
     JOIN film ON film.id = forestillinger.film_id
     JOIN sale ON sale.id = forestillinger.sal_id
     ORDER BY forestillinger.starttidspunkt`);
  return result.rows;
}

export async function getForestillingerById(id) {
  const result = await pool.query(
    `SELECT forestillinger.id, forestillinger.film_id, film.titel, film.varighed_min, forestillinger.sal_id, sale.navn AS sal_navn,
            forestillinger.starttidspunkt, forestillinger.pris
     FROM forestillinger
     JOIN film ON film.id = forestillinger.film_id
     JOIN sale ON sale.id = forestillinger.sal_id
     WHERE forestillinger.id = $1`,
    [id],
  );

  if (result.rows.length === 0) {
    return null;
  }
  return result.rows[0];
}

export async function getForestillingerByFilmId(filmId) {
  const result = await pool.query("SELECT * FROM forestillinger WHERE film_id = $1", [filmId]);
  return result.rows;
}

export async function erSalOptaget(salId, starttidspunkt, sluttidspunkt) {
  const result = await pool.query(
    `SELECT EXISTS (
      SELECT 1
      FROM forestillinger f
      JOIN film fi ON fi.id = f.film_id
      WHERE f.sal_id = $1
      AND f.starttidspunkt < $3
      AND f.starttidspunkt + (fi.varighed_min * INTERVAL '1 minute') > $2
    ) AS optaget`,
    [salId, starttidspunkt, sluttidspunkt],
  );

  return result.rows[0].optaget;
}

export async function createForestillinger(data) {
  const { film_id, sal_id, starttidspunkt, pris } = data;

  const result = await pool.query("INSERT INTO forestillinger (film_id, sal_id, starttidspunkt, pris) VALUES ($1, $2, $3, $4) RETURNING *", [film_id, sal_id, starttidspunkt, pris]);
  return result.rows[0];
}

export async function updateForestillinger(id, data) {
  const { film_id, sal_id, starttidspunkt, pris } = data;

  const result = await pool.query("UPDATE forestillinger SET film_id = $1, sal_id = $2, starttidspunkt = $3, pris = $4 WHERE id = $5 RETURNING *", [film_id, sal_id, starttidspunkt, pris, id]);

  if (result.rowCount === 0) {
    return null;
  }

  return result.rows[0];
}

export async function deleteForestilling(id) {
  const result = await pool.query("DELETE FROM forestillinger WHERE id = $1 RETURNING *", [id]);

  if (result.rowCount === 0) {
    return null;
  }

  return result.rows[0];
}
