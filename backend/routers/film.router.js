import * as filmController from "../controllers/film.controller.js";
import express from "express";

const filmRouter = express.Router();

filmRouter.get("/film", filmController.getAllFilm);
filmRouter.get("/film/:id", filmController.getFilmById);
filmRouter.post("/film", filmController.createFilm);
filmRouter.put("/film/:id", filmController.updateFilm);
filmRouter.delete("/film/:id", filmController.deleteFilm);

export default filmRouter;
