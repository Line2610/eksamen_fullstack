import * as saleController from "../controllers/sale.controller.js";
import express from "express";

const saleRouter = express.Router();

saleRouter.get("/saleRouter", saleController.getAllSale);
saleRouter.get("/saleRouter/:id", saleController.getSalById);
saleRouter.post("/saleRouter", saleController.createSal);
saleRouter.put("/salRouter/:id", saleController.updateSal);
saleRouter.delete("/salRouter/:id", saleController.deleteSal);

export default saleRouter;
