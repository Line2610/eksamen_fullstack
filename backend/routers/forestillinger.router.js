import * as forestillingerController from "../controllers/forestillinger.controller.js";
import express from "express";

const forestillingerRouter = express.Router();

forestillingerRouter.get("/forestillinger", forestillingerController.getAllForestillinger);
forestillingerRouter.get("/forestillinger/:id", forestillingerController.getForestillingerById);
forestillingerRouter.post("/forestillinger", forestillingerController.createForestilling);
forestillingerRouter.put("/forestillinger/:id", forestillingerController.updateForestilling);
forestillingerRouter.delete("/forestillinger/:id", forestillingerController.deleteForestilling);

export default forestillingerRouter;
