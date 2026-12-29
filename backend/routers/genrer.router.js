import * as genrerController from "../controllers/genrer.controller.js";
import express from "express";

const genrerRouter = express.Router();

genrerRouter.get("/genrer", genrerController.getAllGenrer);
genrerRouter.get("/genrer/:id", genrerController.getGenreById);

export default genrerRouter;
