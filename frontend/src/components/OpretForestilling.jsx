import { useEffect, useState } from "react";
import { hentAlleFilm } from "../services/filmService.jsx";
import { opretForestilling } from "../services/forestillingService.jsx";

const tomForestilling = {
  film_id: "",
  sal_id: "",
  starttidspunkt: "",
};

export default function OpretForestilling({ sale, onOprettet }) {
  const [aaben, setAaben] = useState(false);
  const [film, setFilm] = useState([]);
  const [nyForestilling, setNyForestilling] = useState(tomForestilling);
  const [henterFilm, setHenterFilm] = useState(false);
  const [gemmer, setGemmer] = useState(false);
  const [fejl, setFejl] = useState("");

  useEffect(() => {
    if (!aaben) return undefined;

    let aktiv = true;
    setHenterFilm(true);

    hentAlleFilm()
      .then((filmData) => {
        if (aktiv) setFilm(filmData);
      })
      .catch((error) => {
        if (aktiv) setFejl(error.message);
      })
      .finally(() => {
        if (aktiv) setHenterFilm(false);
      });

    return () => {
      aktiv = false;
    };
  }, [aaben]);

  function lukFormular() {
    setAaben(false);
    setNyForestilling(tomForestilling);
    setFejl("");
  }

  async function handleOpret(event) {
    event.preventDefault();
    setGemmer(true);
    setFejl("");

    try {
      await opretForestilling({
        ...nyForestilling,
        film_id: Number(nyForestilling.film_id),
        sal_id: Number(nyForestilling.sal_id),
      });

      const starttidspunkt = nyForestilling.starttidspunkt;
      lukFormular();
      await onOprettet(starttidspunkt);
    } catch (error) {
      setFejl(error.message);
    } finally {
      setGemmer(false);
    }
  }

  return (
    <>
      <button
        className="film-button film-button-primary"
        type="button"
        onClick={() => {
          setFejl("");
          setAaben(true);
        }}
      >
        +&nbsp; Ny forestilling
      </button>

      {aaben && (
        <div
          className="film-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !gemmer) lukFormular();
          }}
        >
          <section className="film-modal" role="dialog" aria-modal="true" aria-labelledby="ny-forestilling-title">
            <header className="film-modal-header">
              <h2 id="ny-forestilling-title">Opret ny forestilling</h2>
              <button className="film-action" type="button" aria-label="Luk formular" disabled={gemmer} onClick={lukFormular}>
                ×
              </button>
            </header>

            {henterFilm ? (
              <p>Henter film...</p>
            ) : (
              <form className="film-form" onSubmit={handleOpret}>
                {fejl && (
                  <p className="film-error" role="alert">
                    Fejl: {fejl}
                  </p>
                )}

                {film.length === 0 && !fejl && <p>Opret en film, før du laver en forestilling.</p>}
                {sale.length === 0 && <p>Der er ingen sale at vælge imellem.</p>}

                <label>
                  Film
                  <select required value={nyForestilling.film_id} onChange={(event) => setNyForestilling({ ...nyForestilling, film_id: event.target.value })}>
                    <option value="">Vælg film</option>
                    {film.map((filmen) => (
                      <option key={filmen.id} value={filmen.id}>
                        {filmen.titel}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Sal
                  <select required value={nyForestilling.sal_id} onChange={(event) => setNyForestilling({ ...nyForestilling, sal_id: event.target.value })}>
                    <option value="">Vælg sal</option>
                    {sale.map((sal) => (
                      <option key={sal.id} value={sal.id}>
                        {sal.navn || `Sal ${sal.id}`}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Starttidspunkt
                  <input required type="datetime-local" value={nyForestilling.starttidspunkt} onChange={(event) => setNyForestilling({ ...nyForestilling, starttidspunkt: event.target.value })} />
                </label>

                <div className="film-form-actions">
                  <button className="film-action" type="button" disabled={gemmer} onClick={lukFormular}>
                    Annuller
                  </button>
                  <button className="film-button film-button-primary" type="submit" disabled={gemmer || film.length === 0 || sale.length === 0}>
                    {gemmer ? "Gemmer..." : "Opret forestilling"}
                  </button>
                </div>
              </form>
            )}
          </section>
        </div>
      )}
    </>
  );
}
