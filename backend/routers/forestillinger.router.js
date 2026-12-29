import * as forestillingerController from "../controllers/forestillinger.controller.js";
import express from "express";

const forestillingerRouter = express.Router();

forestillingerRouter.get("/forestillinger", forestillingerController.getAllForestillinger);
forestillingerRouter.post("/forestillinger", forestillingerController.createForestilling);
forestillingerRouter.get("/forestillinger/:id", forestillingerController.getForestillingerById);

export default forestillingerRouter;
