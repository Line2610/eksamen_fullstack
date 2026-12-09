import * as kunderRespository from "../repositories/kunder.repository.js";

export async function getAllKunder(req, res) {
  try {
    const kunder = await kunderRepository.getAllKunder();
    res.status(200).json(kunder);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Kunder not found" });
  }
}

export async function getKunderById(req, res) {
  try {
    const id = req.params.id;
    const kunde = await kunderRespository.getKundeById(id);
    res.status(200).json(kunde);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Kunde not found" });
  }
}

export async function createKunde(req, res) {
  try {
    const createKunde = await kunderRepository.createKunde(req.body);
    res.status(201).json(createKunde);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Kunde not created" });
  }
}

export async function updateKunde(req, res) {
  try {
    const updateKunde = await kunderRepository.updateKunde(req.params.id, req.body);
    res.status(200).json(updateKunde);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Kunde not updated" });
  }
}

export async function deleteKunde(req, res) {
  try {
    const deleteKunde = await kunderRepository.deleteKunde(req.params.id);
    res.status(200).json(deleteKunde);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Kunde does not exist" });
  }
}

// export async function getBilletterForKunde(req, res) {
//   try {
//     const billetter = await kunderRepository.getBilletterByKunde(req.params.id);
//     res.status(200).json(billetter);
//   } catch (error) {
//     console.log(error);
//     res.status(500).json({ error: "Billetter not found for kunde" });
//   }
// }
