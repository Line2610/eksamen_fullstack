import * as saederController from "../controllers/saeder.controller.js";
import express from "express";

const saederRouter = express.Router();

saederRouter.get("/saeder", saederController.getAllSaeder);
saederRouter.get("/saeder/sal/:salId", saederController.getSaederBySalId);
saederRouter.get("/saeder/:id", saederController.getSaedeById);

export default saederRouter;
