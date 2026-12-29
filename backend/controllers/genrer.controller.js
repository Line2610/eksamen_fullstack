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
