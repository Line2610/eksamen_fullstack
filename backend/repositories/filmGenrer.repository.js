import pool from "../db.js";

export async function getAllFilmGenrer() {
  const result = await pool.query("SELECT * FROM film_genrer ORDER BY film_id, genrer_id");
  return result.rows;
}

// returnerer genrerne (id og navn) for én film
export async function getGenrerByFilmId(filmId) {
  const result = await pool.query(
    `SELECT g.id, g.navn
     FROM film_genrer fg
     JOIN genrer g ON g.id = fg.genrer_id
     WHERE fg.film_id = $1
     ORDER BY g.navn`,
    [filmId],
  );
  return result.rows;
}

// returnerer filmene i én genre
export async function getFilmByGenreId(genrerId) {
  const result = await pool.query(
    `SELECT f.*
     FROM film_genrer fg
     JOIN film f ON f.id = fg.film_id
     WHERE fg.genrer_id = $1
     ORDER BY f.titel`,
    [genrerId],
  );
  return result.rows;
}

export async function getFilmGenre(filmId, genrerId) {
  const result = await pool.query(
    "SELECT * FROM film_genrer WHERE film_id = $1 AND genrer_id = $2",
    [filmId, genrerId],
  );
  return result.rows[0];
}

export async function createFilmGenre(filmId, genrerId) {
  const result = await pool.query(
    `INSERT INTO film_genrer (film_id, genrer_id) 
    VALUES ($1, $2) RETURNING *`,
    [filmId, genrerId],
  );

  return result.rows[0];
}

export async function deleteFilmGenre(filmId, genrerId) {
  const result = await pool.query(
    `DELETE FROM film_genrer 
    WHERE film_id = $1 AND genrer_id = $2 RETURNING *`,
    [filmId, genrerId],
  );
  return result.rows[0];
}

export async function deleteGenrerByFilmId(filmId) {
  const result = await pool.query("DELETE FROM film_genrer WHERE film_id = $1 RETURNING *", [filmId]);
  return result.rows;
}
