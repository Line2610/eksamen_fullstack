import * as forestillingRepository from "../../repositories/forestillingRepository.js";
import * as salRepository from "../../repositories/salRepository.js";
import * as filmRepository from "../../repositories/filmRepository.js";

export async function opretForestilling(data) {
  const film = await filmRepository.getFilmById(data.film_id);

  if (!film) {
    throw new HTTPError(404, "Film ikke fundet");
  }

  const sal = await salRepository.getSalById(data.sal_id);

  if (!sal) {
    throw new HTTPError(404, "Sal ikke fundet");
  }
}

