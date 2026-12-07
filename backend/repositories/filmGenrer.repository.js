import pool from "../db.js";


export async function getAllFilmGenrer(){
    const result = await pool.query("SELECT * FROM film_genrer ORDER BY id");
    return result.rows;
}

export async function getGenrerByFilmId(filmId){
  const result = await pool.query("SELECT * FROM film_genrer WHERE id = $1", [filmid]);
  return result.rows[0];
}

export async function getFilmByGenreId(genreId){
    const result = await pool.query("SELECT * FROM film_genrer WHERE id = $1", (genreid));
    return result.rows[0];
}


// createFilmGenre(filmid, genrerid)
