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
