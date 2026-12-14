import * as opretForestillingService from "../services/opretForestilling.service.js";
import * as sletForestillingService from "../services/sletForestilling.service.js";

export async function getAllForestillinger(rep, res) {
  try {
    const forestillinger = await forestillingerRepository.getAllForestillinger();
    res.status(200).json(forestillinger);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Forestillinger not found" });
  }
}

export async function getForestillingerById(req, res) {
  try {
    const id = req.params.id;
    const forestilling = await forestillingerRepository.getForestillingerById(id);
    res.status(200).json(forestilling);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Forestilling not found" });
  }
}

export async function createForestilling(req, res) {
  try {
    const createForestilling = await forestillingerRespository.createForestillinger(req.body);
    res.status(201).json(createForestilling);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Forestilling not created" });
  }
}

export async function updateForestilling(req, res) {
  try {
    const updateForestilling = await forestillingerRepository.updateForestillinger(req.params.id, req.body);
    res.status(200).json(updateForestilling);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Forestilling not found" });
  }
}

export async function deleteForestilling(req, res) {
  try {
    const deleteForestilling = await forestillingerRepository.deleteForestilling(req.params.id);
    res.status(200).json(deleteForestilling);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Forestilling not found" });
  }
}
