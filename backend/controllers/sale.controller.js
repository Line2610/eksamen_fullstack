import * as saleRepository from "../repositories/sale.repository.js";

export async function getAllSale(req, res) {
  try {
    const sale = await saleRepository.getAllSale();
    res.status(200).json(sale);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Sale not found" });
  }
}

export async function getSalById(req, res) {
  try {
    const id = req.params.id;
    const sal = await saleRepository.getSaleById(id);
    res.status(200).json(sal);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Sal not found" });
  }
}

export async function createSal(req, res) {
  try {
    const createSal = await saleRepository.createSale(req.body);
    res.status(201).json(createSal);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Sal not created" });
  }
}

export async function updateSal(req, res) {
  try {
    const updateSal = await saleRepository.updateSale(req.params.id, req.body);
    res.status(200).json(updateSal);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Sal not updated" });
  }
}

export async function deleteSal(req, res) {
  try {
    const deleteSal = await saleRepository.deleteSale(req.params.id);
    res.status(200).json(deleteSal);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Sal not deleted" });
  }
}
