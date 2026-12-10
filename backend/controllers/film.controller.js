import * as filmRepository from "../repositories/film.repository.js";

export async function getAllFilm(req, res) {
  try {
    const film = await filmRepository.getAllFilm();
    res.status(200).json(film);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Film not found" });
  }
}

export async function getFilmById(req, res) {
  try {
    const id = req.params.id;
    const film = await filmRepository.getAllFilmsById(id);
    res.status(200).json(film);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Film not found" });
  }
}

export async function createFilm(req, res) {
  try {
    const createFilm = await filmRepository.createFilm(req.body);
    res.status(201).json(createFilm);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Film not created" });
  }
}

export async function updateFilm(req, res) {
  try {
    const updateFilm = await filmRepository.updateFilm(req.params.id, req.body);
    res.status(200).json(updateFilm);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Film not updated" });
  }
}

export async function deleteFilm(req, res) {
  try {
    const delteFilm = await filmRepository.deleteFilm(req.params.id);
    res.status(200).json(delteFilm);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Film not deleted" });
  }
}
