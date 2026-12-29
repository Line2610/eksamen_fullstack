import pool from "../db.js";

export async function getAllForestillinger() {
  const result = await pool.query(`SELECT forestillinger.id, forestillinger.film_id, film.titel, film.varighed_min, film.standardpris AS film_standardpris, forestillinger.sal_id, sale.navn AS sal_navn,
            forestillinger.starttidspunkt
     FROM forestillinger
     JOIN film ON film.id = forestillinger.film_id
     JOIN sale ON sale.id = forestillinger.sal_id
     ORDER BY forestillinger.starttidspunkt`);
  return result.rows;
}

export async function getForestillingerById(id) {
  const result = await pool.query(
    `SELECT forestillinger.id, forestillinger.film_id, film.titel, film.varighed_min, film.standardpris AS film_standardpris, forestillinger.sal_id, sale.navn AS sal_navn,
            forestillinger.starttidspunkt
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

export async function createForestillinger(data) {
  const { film_id, sal_id, starttidspunkt } = data;
  const result = await pool.query("INSERT INTO forestillinger (film_id, sal_id, starttidspunkt) VALUES ($1, $2, $3) RETURNING *", [film_id, sal_id, starttidspunkt]);
  return result.rows[0];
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
