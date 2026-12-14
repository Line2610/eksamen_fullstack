import * as billetterController from "../controllers/billetter.controller.js";
import express from "express";

const billetterRouter = express.Router();

billetterRouter.post("/billetter", billetterController.createBillet);

export default billetterRouter;
