import * as opretForestillingService from "../services/opretForestilling.service.js";
import * as sletForestillingService from "../services/sletForestilling.service.js";



export async function getAllForestillinger(rep, res) {
  try {
    const getAllForestillinger = await opretForestillingService.getAllForestillinger();
    res.status(200).json(getAllForestillinger);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Forestillinger not found" });
  }
}

export async function getForestillingerById(req, res) {
  try {
    const id = req.params.id;
    const getForestillingById = await opretForestillingService.getForestillingerById(id);
    res.status(200).json(getForestillingById);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Forestilling not found" });
  }
}

export async function createForestilling(req, res) {
  try {
    const createForestilling = await opretForestillingService.createForestilling(req.body);
    res.status(201).json(createForestilling);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Forestilling not created" });
  }
}

export async function updateForestilling(req, res) {
  try {
    const updateForestilling = await opretForestillingService.updateForestillinger(req.params.id, req.body);
    res.status(200).json(updateForestilling);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Forestilling not found" });
  }
}

export async function deleteForestilling(req, res) {
  try {
    const deleteForestilling = await sletForestillingService.deleteForestilling(req.params.id);
    res.status(200).json(deleteForestilling);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Forestilling not found" });
  }
}
