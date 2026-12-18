import { useEffect, useState } from "react";
import { hentAlleFilmMedGenrer, opretFilm, sletFilm } from "../services/filmService.jsx";
import { hentAlleGenrer, tilfoejGenreTilFilm } from "../services/genreService.jsx";

const tomFilm = {
  titel: "",
  alder: "Tilladt for alle",
  beskrivelse: "",
  varighed_min: "",
  premiere: "",
};

function formaterDato(dato) {
  const parsedDato = new Date(dato);
  if (!dato || Number.isNaN(parsedDato.getTime())) return "–";

  return parsedDato.toLocaleDateString("da-DK", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Europe/Copenhagen",
  });
}

export default function Filmoversigt() {
  const [film, setFilm] = useState([]);
  const [genrer, setGenrer] = useState([]);
  const [valgtGenre, setValgtGenre] = useState("");
  const [indlaeser, setIndlaeser] = useState(true);
  const [fejl, setFejl] = useState("");
  const [formularAaben, setFormularAaben] = useState(false);
  const [nyFilm, setNyFilm] = useState(tomFilm);
  const [valgteGenrer, setValgteGenrer] = useState([]);
  const [gemmer, setGemmer] = useState(false);

  async function hentData() {
    const [filmData, genreData] = await Promise.all([
      hentAlleFilmMedGenrer(),
      hentAlleGenrer(),
    ]);
    setFilm(filmData);
    setGenrer(genreData);
  }

  useEffect(() => {
    let aktiv = true;

    Promise.all([hentAlleFilmMedGenrer(), hentAlleGenrer()])
      .then(([filmData, genreData]) => {
        if (!aktiv) return;
        setFilm(filmData);
        setGenrer(genreData);
      })
      .catch((error) => {
        if (aktiv) setFejl(error.message);
      })
      .finally(() => {
        if (aktiv) setIndlaeser(false);
      });

    return () => {
      aktiv = false;
    };
  }, []);

  const visteFilm = valgtGenre
    ? film.filter((filmen) => filmen.genrer.includes(valgtGenre))
    : film;

  async function handleSlet(filmen) {
    if (!window.confirm(`Vil du slette "${filmen.titel}"?`)) return;

    try {
      await sletFilm(filmen.id);
      setFilm((nuværendeFilm) => nuværendeFilm.filter((f) => f.id !== filmen.id));
      setFejl("");
    } catch (error) {
      setFejl(error.message);
    }
  }

  function lukFormular() {
    setFormularAaben(false);
    setNyFilm(tomFilm);
    setValgteGenrer([]);
  }

  function skiftGenre(genreId) {
    setValgteGenrer((nuværende) => (
      nuværende.includes(genreId)
        ? nuværende.filter((id) => id !== genreId)
        : [...nuværende, genreId]
    ));
  }

  async function handleOpret(event) {
    event.preventDefault();
    setGemmer(true);
    setFejl("");

    try {
      const oprettetFilm = await opretFilm({
        ...nyFilm,
        varighed_min: Number(nyFilm.varighed_min),
      });

      try {
        await Promise.all(
          valgteGenrer.map((genreId) => tilfoejGenreTilFilm(oprettetFilm.id, genreId)),
        );
      } catch (error) {
        await hentData();
        lukFormular();
        setFejl(`Filmen blev oprettet, men genrerne kunne ikke tilknyttes: ${error.message}`);
        return;
      }

      await hentData();
      lukFormular();
    } catch (error) {
      setFejl(error.message);
    } finally {
      setGemmer(false);
    }
  }

  if (indlaeser) return <p>Henter film...</p>;

  return (
    <section className="film-page">
      <header className="film-page-header">
        <div>
          <h1>Filmoversigt</h1>
          <p>Se film og deres genrer samlet. Genrer ændres, når du redigerer en film.</p>
        </div>
        <button
          className="film-button film-button-primary"
          type="button"
          onClick={() => {
            setFejl("");
            setFormularAaben(true);
          }}
        >
          +&nbsp; Ny film
        </button>
      </header>

      {fejl && <p className="film-error" role="alert">Fejl: {fejl}</p>}

      <div className="film-toolbar">
        <select
          aria-label="Filtrer efter genre"
          value={valgtGenre}
          onChange={(event) => setValgtGenre(event.target.value)}
        >
          <option value="">Alle genrer</option>
          {genrer.map((genre) => (
            <option key={genre.id} value={genre.navn}>{genre.navn}</option>
          ))}
        </select>
      </div>

      <div className="film-table-wrap">
        <table className="film-table">
          <thead>
            <tr>
              <th>Titel</th>
              <th>Genre</th>
              <th>Alder</th>
              <th>Varighed</th>
              <th>Premiere</th>
              <th>Handlinger</th>
            </tr>
          </thead>
          <tbody>
            {visteFilm.length === 0 ? (
              <tr>
                <td className="film-empty" colSpan="6">Ingen film i denne genre.</td>
              </tr>
            ) : visteFilm.map((filmen) => (
              <tr key={filmen.id}>
                <td className="film-title-cell">{filmen.titel}</td>
                <td>
                  <div className="film-genre-tags">
                    {filmen.genrer.map((genre) => (
                      <span className="film-genre-tag" key={genre}>{genre}</span>
                    ))}
                  </div>
                </td>
                <td>{filmen.alder}</td>
                <td>{filmen.varighed_min} min</td>
                <td>{formaterDato(filmen.premiere)}</td>
                <td>
                  <div className="film-actions">
                    <button className="film-action" type="button" disabled>Rediger</button>
                    <button className="film-action" type="button" onClick={() => handleSlet(filmen)}>
                      Slet
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="film-count">Viser {visteFilm.length} af {film.length} film</p>

      {formularAaben && (
        <div
          className="film-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !gemmer) lukFormular();
          }}
        >
          <section className="film-modal" role="dialog" aria-modal="true" aria-labelledby="ny-film-title">
            <header className="film-modal-header">
              <h2 id="ny-film-title">Opret ny film</h2>
              <button
                className="film-action"
                type="button"
                aria-label="Luk formular"
                disabled={gemmer}
                onClick={lukFormular}
              >
                ×
              </button>
            </header>

            <form className="film-form" onSubmit={handleOpret}>
              <label>
                Titel
                <input
                  required
                  maxLength="80"
                  value={nyFilm.titel}
                  onChange={(event) => setNyFilm({ ...nyFilm, titel: event.target.value })}
                />
              </label>
              <label>
                Aldersgrænse
                <select
                  value={nyFilm.alder}
                  onChange={(event) => setNyFilm({ ...nyFilm, alder: event.target.value })}
                >
                  <option>Tilladt for alle</option>
                  <option>Tilladt for børn over 7 år</option>
                  <option>Tilladt for børn over 11 år</option>
                  <option>Tilladt for børn over 15 år</option>
                </select>
              </label>
              <label>
                Beskrivelse
                <textarea
                  required
                  maxLength="200"
                  value={nyFilm.beskrivelse}
                  onChange={(event) => setNyFilm({ ...nyFilm, beskrivelse: event.target.value })}
                />
              </label>
              <label>
                Varighed i minutter
                <input
                  required
                  type="number"
                  min="1"
                  step="1"
                  value={nyFilm.varighed_min}
                  onChange={(event) => setNyFilm({ ...nyFilm, varighed_min: event.target.value })}
                />
              </label>
              <label>
                Premiere
                <input
                  required
                  type="date"
                  value={nyFilm.premiere}
                  onChange={(event) => setNyFilm({ ...nyFilm, premiere: event.target.value })}
                />
              </label>
              <fieldset>
                <legend>Genrer</legend>
                <div className="film-genre-options">
                  {genrer.map((genre) => (
                    <label className="film-genre-option" key={genre.id}>
                      <input
                        type="checkbox"
                        checked={valgteGenrer.includes(genre.id)}
                        onChange={() => skiftGenre(genre.id)}
                      />
                      {genre.navn}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="film-form-actions">
                <button className="film-action" type="button" disabled={gemmer} onClick={lukFormular}>
                  Annuller
                </button>
                <button className="film-button film-button-primary" type="submit" disabled={gemmer}>
                  {gemmer ? "Gemmer..." : "Opret film"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </section>
  );
}
