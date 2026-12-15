import * as forestillingerRepository from "../repositories/forestillinger.repository.js";
import * as opretForestillingService from "../services/opretForestilling.service.js";
import * as sletForestillingService from "../services/sletForestilling.service.js";
import HTTPError from "../errorhandling/HTTPError.js";

export async function getAllForestillinger(_req, res) {
  const forestillinger = await forestillingerRepository.getAllForestillinger();
  res.status(200).json(forestillinger);
}

export async function getForestillingerById(req, res) {
  const forestilling = await forestillingerRepository.getForestillingerById(req.params.id);
  if (!forestilling) {
    throw new HTTPError(404, "Forestilling ikke fundet");
  }
  res.status(200).json(forestilling);
}

export async function createForestilling(req, res) {
  const forestilling = await opretForestillingService.opretForestilling(req.body);
  res.status(201).json(forestilling);
}

export async function updateForestilling(req, res) {
  const forestilling = await forestillingerRepository.updateForestillinger(req.params.id, req.body);
  if (!forestilling) {
    throw new HTTPError(404, "Forestilling ikke fundet");
  }
  res.status(200).json(forestilling);
}

export async function deleteForestilling(req, res) {
  const forestilling = await sletForestillingService.sletForestilling(req.params.id);
  res.status(200).json(forestilling);
}
