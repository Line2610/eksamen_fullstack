import * as genrerController from "../controllers/genrer.controller.js";
import express from "express";

const genrerRouter = express.Router();

genrerRouter.get("/genrer", genrerController.getAllGenrer);
genrerRouter.get("/genrer/:id", genrerController.getGenreById);
genrerRouter.post("/genrer", genrerController.createGenre);
genrerRouter.put("/genrer/:id", genrerController.updateGenre);
genrerRouter.delete("/genrer/:id", genrerController.deleteGenre);

export default genrerRouter;
