import * as billetterController from "../controllers/billetter.controller.js";
import express from "express";

const billetterRouter = express.Router();

billetterRouter.get("/billetter", billetterController.getAllBilletter);
billetterRouter.post("/billetter/ny-kunde", billetterController.createBilletMedNyKunde);
billetterRouter.get("/billetter/:id", billetterController.getBilletById);
billetterRouter.post("/billetter", billetterController.createBillet);
billetterRouter.delete("/billetter/:id", billetterController.deleteBillet);
billetterRouter.get("/billetter/forestilling/:forestillingId", billetterController.getBilletterByForestillingId);

export default billetterRouter;
