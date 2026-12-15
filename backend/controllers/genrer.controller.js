import * as genrerRepository from "../repositories/genrer.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";

export async function getAllGenrer(_req, res) {
  const genrer = await genrerRepository.getAllGenrer();
  res.status(200).json(genrer);
}

export async function getGenreById(req, res) {
  const genre = await genrerRepository.getGenrerById(req.params.id);
  if (!genre) {
    throw new HTTPError(404, "Genre ikke fundet");
  }
  res.status(200).json(genre);
}

export async function createGenre(req, res) {
  const genre = await genrerRepository.createGenre(req.body);
  res.status(201).json(genre);
}

export async function updateGenre(req, res) {
  const genre = await genrerRepository.updateGenre(req.params.id, req.body);
  if (!genre) {
    throw new HTTPError(404, "Genre ikke fundet");
  }
  res.status(200).json(genre);
}

export async function deleteGenre(req, res) {
  const genre = await genrerRepository.deleteGenre(req.params.id);
  if (!genre) {
    throw new HTTPError(404, "Genre ikke fundet");
  }
  res.status(200).json(genre);
}
