import * as kunderController from "../controllers/kunder.controller.js";
import express from "express";

const kunderRouter = express.Router();

kunderRouter.get("/kunder", kunderController.getAllKunder);
kunderRouter.get("/kunder/:id", kunderController.getKunderById);
kunderRouter.post("/kunder", kunderController.createKunde);
kunderRouter.put("/kunder/:id", kunderController.updateKunde);
kunderRouter.delete("/kunder/:id", kunderController.deleteKunde);

export default kunderRouter;
