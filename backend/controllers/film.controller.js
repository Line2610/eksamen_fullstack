import * as filmRepository from "../repositories/film.repository.js";
import * as sletFilmService from "../services/sletFilm.service.js";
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
  const { standardpris } = req.body;
  const pris = Number(standardpris);
  if ((typeof standardpris !== "number" && typeof standardpris !== "string") || !String(standardpris).trim() || !Number.isFinite(pris) || pris <= 0) {
    throw new HTTPError(400, "Filmens standardpris skal være større end 0");
  }

  const film = await filmRepository.createFilm({ ...req.body, standardpris: pris });
  res.status(201).json(film);
}

export async function deleteFilm(req, res) {
  const film = await sletFilmService.sletFilm(req.params.id);
  res.status(200).json(film);
}
