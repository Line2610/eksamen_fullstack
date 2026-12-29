import * as saleController from "../controllers/sale.controller.js";
import express from "express";

const saleRouter = express.Router();

saleRouter.get("/sale", saleController.getAllSale);
saleRouter.get("/sale/:id", saleController.getSalById);

export default saleRouter;
