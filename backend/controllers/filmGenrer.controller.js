import * as filmGenrerService from "../services/filmGenrer.service.js";

export async function getAllFilmGenrer(_req, res) {
  const filmGenrer = await filmGenrerService.getAllFilmGenrer();
  res.status(200).json(filmGenrer);
}

export async function getFilmGenrerByFilmId(req, res) {
  const filmGenrer = await filmGenrerService.getFilmGenrerByFilmId(req.params.filmId);
  res.status(200).json(filmGenrer);
}

export async function addGenreToFilm(req, res) {
  const filmGenre = await filmGenrerService.addGenreToFilm({
    film_id: req.params.filmId,
    genrer_id: req.body.genrer_id,
  });

  res.status(201).json(filmGenre);
}
