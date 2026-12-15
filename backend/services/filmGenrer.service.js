import * as filmRepository from "../repositories/film.repository.js";
import * as genreRepository from "../repositories/genrer.repository.js";
import * as filmGenreRepository from "../repositories/filmGenrer.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";

export async function getAllFilmGenrer() {
  return filmGenreRepository.getAllFilmGenrer();
}

export async function getFilmGenrerByFilmId(filmId) {
  return filmGenreRepository.getGenrerByFilmId(filmId);
}

export async function addGenreToFilm(data) {
  // 1. Undersøg om filmen findes
  const film = await filmRepository.getFilmById(data.film_id);

  if (!film) {
    throw new HTTPError(404, "Film ikke fundet");
  }

  // 2. Undersøg om genren findes
  const genre = await genreRepository.getGenrerById(data.genrer_id);

  if (!genre) {
    throw new HTTPError(404, "Genre ikke fundet");
  }

  // 3. Undersøg om relationen allerede findes
  const filmGenre = await filmGenreRepository.getFilmGenre(data.film_id, data.genrer_id);

  if (filmGenre) {
    throw new HTTPError(409, "Filmen har allerede denne genre");
  }

  // 4. Opret relationen
  return filmGenreRepository.createFilmGenre(data.film_id, data.genrer_id);
}

export async function removeGenreFromFilm(filmId, genrerId) {
  const filmGenre = await filmGenreRepository.deleteFilmGenre(filmId, genrerId);

  if (!filmGenre) {
    throw new HTTPError(404, "Film-genren blev ikke fundet");
  }

  return filmGenre;
}
