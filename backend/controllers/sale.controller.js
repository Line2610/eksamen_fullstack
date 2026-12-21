import * as saleRepository from "../repositories/sale.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";

export async function getAllSale(_req, res) {
  const sale = await saleRepository.getAllSale();
  res.status(200).json(sale);
}

export async function getSalById(req, res) {
  const sal = await saleRepository.getSalById(req.params.id);
  if (!sal) {
    throw new HTTPError(404, "Sal ikke fundet");
  }
  res.status(200).json(sal);
}
