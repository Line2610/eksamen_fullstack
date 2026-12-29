import * as filmRepository from "../repositories/film.repository.js";
import * as forestillingRepository from "../repositories/forestillinger.repository.js";
import * as filmGenreRepository from "../repositories/filmGenrer.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";

export async function sletFilm(id) {
  // 1. Undersøg om filmen findes
  const film = await filmRepository.getFilmById(id);

  if (!film) {
    throw new HTTPError(404, "Film ikke fundet");
  }

  // 2. Undersøg om der er forestillinger med filmen
  const forestillinger = await forestillingRepository.getForestillingerByFilmId(id);

  if (forestillinger.length > 0) {
    throw new HTTPError(409, "Filmen kan ikke slettes, da der er forestillinger med den");
  }

  // 3. Fjern filmens genrer og slet derefter filmen
  await filmGenreRepository.deleteGenrerByFilmId(id);
  return await filmRepository.deleteFilm(id);
}
