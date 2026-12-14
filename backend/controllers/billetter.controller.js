import * as billetterService from "../services/købBillet.service.js";


export async function getAllBilletter(_req, res) {
  const billetter = await billetterService.getAllBilletter();
  res.status(200).json(billetter);
}

export async function getBilletById(req, res) {
  const billet = await billetterService.getBilletById(req.params.id);
  res.status(200).json(billet);
}

export async function createBillet(req, res) {
  const billet = await billetterService.createBillet(req.body);
  res.status(201).json(billet);
}

export async function deleteBillet(req, res) {
  await billetterService.deleteBillet(req.params.id);
  res.sendStatus(204);
}
