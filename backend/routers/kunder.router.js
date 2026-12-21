import * as kunderController from "../controllers/kunder.controller.js";
import express from "express";

const kunderRouter = express.Router();

kunderRouter.get("/kunder", kunderController.getAllKunder);
kunderRouter.get("/kunder/:id", kunderController.getKunderById);

export default kunderRouter;
