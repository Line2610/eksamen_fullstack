import * as kunderRepository from "../repositories/kunder.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";

export async function getAllKunder(_req, res) {
  const kunder = await kunderRepository.getAllKunder();
  res.status(200).json(kunder);
}

export async function getKunderById(req, res) {
  const kunde = await kunderRepository.getKundeById(req.params.id);
  if (!kunde) {
    throw new HTTPError(404, "Kunde ikke fundet");
  }
  res.status(200).json(kunde);
}

export async function createKunde(req, res) {
  const kunde = await kunderRepository.createKunde(req.body);
  res.status(201).json(kunde);
}

export async function updateKunde(req, res) {
  const kunde = await kunderRepository.updateKunde(req.params.id, req.body);
  if (!kunde) {
    throw new HTTPError(404, "Kunde ikke fundet");
  }
  res.status(200).json(kunde);
}

export async function deleteKunde(req, res) {
  const kunde = await kunderRepository.deleteKunde(req.params.id);
  if (!kunde) {
    throw new HTTPError(404, "Kunde ikke fundet");
  }
  res.status(200).json(kunde);
}
