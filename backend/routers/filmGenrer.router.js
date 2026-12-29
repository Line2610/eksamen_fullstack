import * as filmGenrerController from "../controllers/filmGenrer.controller.js";
import express from "express";

const filmGenrerRouter = express.Router();

filmGenrerRouter.get("/film-genrer", filmGenrerController.getAllFilmGenrer);
filmGenrerRouter.get("/film-genrer/film/:filmId", filmGenrerController.getFilmGenrerByFilmId);
filmGenrerRouter.post("/film-genrer/film/:filmId", filmGenrerController.addGenreToFilm);

export default filmGenrerRouter;
