import * as saleController from "../controllers/sale.controller.js";
import express from "express";

const saleRouter = express.Router();

saleRouter.get("/sale", saleController.getAllSale);
saleRouter.get("/sale/:id", saleController.getSalById);
saleRouter.put("/sale/:id", saleController.updateSal);
saleRouter.delete("/sale/:id", saleController.deleteSal);

export default saleRouter;
