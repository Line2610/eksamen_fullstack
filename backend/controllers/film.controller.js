import * as filmRepository from "../repositories/film.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";

export async function getAllFilm(_req, res) {
  const film = await filmRepository.getAllFilms();
  res.status(200).json(film);
}

export async function getFilmById(req, res) {
  const film = await filmRepository.getFilmById(req.params.id);
  if (!film) {
    throw new HTTPError(404, "Film ikke fundet");
  }
  res.status(200).json(film);
}

export async function createFilm(req, res) {
  const film = await filmRepository.createFilm(req.body);
  res.status(201).json(film);
}

export async function updateFilm(req, res) {
  const film = await filmRepository.updateFilm(req.params.id, req.body);
  if (!film) {
    throw new HTTPError(404, "Film ikke fundet");
  }
  res.status(200).json(film);
}

export async function deleteFilm(req, res) {
  const film = await filmRepository.deleteFilm(req.params.id);
  if (!film) {
    throw new HTTPError(404, "Film ikke fundet");
  }
  res.status(200).json(film);
}
