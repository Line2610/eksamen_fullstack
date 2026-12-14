import * as saederRepository from "../repositories/saeder.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";

export async function getAllSaeder(_req, res) {
  const saeder = await saederRepository.getAllSaeder();
  res.status(200).json(saeder);
}

export async function getSaedeById(req, res) {
  const saede = await saederRepository.getSaedeById(req.params.id);
  if (!saede) {
    throw new HTTPError(404, "Sæde ikke fundet");
  }
  res.status(200).json(saede);
}

export async function getSaederBySalId(req, res) {
  const saeder = await saederRepository.getSaederBySalId(req.params.salId);
  res.status(200).json(saeder);
}
