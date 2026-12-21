import * as forestillingRepository from "../repositories/forestillinger.repository.js";
import * as salRepository from "../repositories/sale.repository.js";
import * as filmRepository from "../repositories/film.repository.js";
import HTTPError from "../errorhandling/HTTPError.js";

export async function opretForestilling(data) {
  // 1. Undersøg om filmen findes
  const film = await filmRepository.getFilmById(data.film_id);

  if (!film) {
    throw new HTTPError(404, "Film ikke fundet");
  }

  // 2. Undersøg om salen findes
  const sal = await salRepository.getSalById(data.sal_id);

  if (!sal) {
    throw new HTTPError(404, "Sal ikke fundet");
  }

  // 3. Undersøg om starttidspunktet er i fremtiden
  const starttidspunkt = new Date(data.starttidspunkt);

  if (Number.isNaN(starttidspunkt.getTime()) || starttidspunkt <= new Date()) {
    throw new HTTPError(400, "Starttidspunkt skal være i fremtiden");
  }

  // 4. Undersøg om forestillingen ligger før filmens premiere
  if (starttidspunkt < new Date(film.premiere)) {
    throw new HTTPError(400, "Forestillingen kan ikke ligge før filmens premiere");
  }

  // 5. Beregn forestillingens sluttidspunkt
  const sluttidspunkt = new Date(starttidspunkt.getTime() + film.varighed_min * 60 * 1000);

  // 6. Undersøg om salen er optaget
  const optaget = await forestillingRepository.erSalOptaget(data.sal_id, data.starttidspunkt, sluttidspunkt);

  if (optaget) {
    throw new HTTPError(409, "Salen er optaget i det tidsrum");
  }

  // 7. Opret forestillingen
  return await forestillingRepository.createForestillinger({
    ...data,
  });
}
