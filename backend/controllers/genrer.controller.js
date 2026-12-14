import * as genrerRepository from "../repositories/genrer.repository.js";

export async function getAllGenrer(_req, res) {
  const genrer = await genrerRepository.getAllGenrer();
  res.status(200).json(genrer);
}

export async function getGenreById(req, res) {
  const genre = await genrerRepository.getGenreById(req.params.id);
  res.status(200).json(genre);
}

export async function createGenre(req, res) {
  const genre = await genrerRepository.createGenre(req.body);
  res.status(201).json(genre);
}

export async function updateGenre(req, res) {
  const genre = await genrerRepository.updateGenre(req.params.id, req.body);
  res.status(200).json(genre);
}

export async function deleteGenre(req, res) {
  await genrerRepository.deleteGenre(req.params.id);
  res.sendStatus(204);
}
