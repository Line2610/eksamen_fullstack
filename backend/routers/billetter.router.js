import * as billetterController from "../controllers/billetterController.js";
import express from "express";

const billetterRouter = express.Router();

billetterRouter.post("/billetter", billetterController.købBillet);

export default billetterRouter;
