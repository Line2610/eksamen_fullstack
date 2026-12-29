import { useState, useCallback } from "react";
import useFetch from "../hooks/UseFetch.js";
import { hentAlleFilmMedGenrer, opretFilm, sletFilm } from "../services/filmService.jsx";
import { hentAlleGenrer, tilfoejGenreTilFilm } from "../services/genreService.jsx";
import FilmForm from "../components/film/FilmForm.jsx";
import FilmTable from "../components/film/FilmTable.jsx";

const tomFilm = {
  titel: "",
  alder: "Tilladt for alle",
  beskrivelse: "",
  varighed_min: "",
  premiere: "",
  standardpris: "",
};

export default function Filmoversigt() {
  const [valgtGenre, setValgtGenre] = useState("");
  const [fejl, setFejl] = useState("");
  const [formularAaben, setFormularAaben] = useState(false);
  const [nyFilm, setNyFilm] = useState(tomFilm);
  const [valgteGenrer, setValgteGenrer] = useState([]);
  const [gemmer, setGemmer] = useState(false);

  const hentData = useCallback(async () => {
    const [filmData, genreData] = await Promise.all([hentAlleFilmMedGenrer(), hentAlleGenrer()]);

    return {
      film: filmData,
      genrer: genreData,
    };
  }, []);

  const { data, loading: indlaeser, error, refetch, setData } = useFetch(hentData);

  const film = data?.film || [];
  const genrer = data?.genrer || [];

  function handleFilmChange(felt, vaerdi) {
    setNyFilm((nuværende) => ({
      ...nuværende,
      [felt]: vaerdi,
    }));
  }

  const visteFilm = valgtGenre ? film.filter((filmen) => filmen.genrer.includes(valgtGenre)) : film;

  async function handleSlet(filmen) {
    if (!window.confirm(`Vil du slette "${filmen.titel}"?`)) return;

    try {
      await sletFilm(filmen.id);

      setData((nuværendeData) => ({
        ...nuværendeData,
        film: nuværendeData.film.filter((f) => f.id !== filmen.id),
      }));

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
    setValgteGenrer((nuværende) => (nuværende.includes(genreId) ? nuværende.filter((id) => id !== genreId) : [...nuværende, genreId]));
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
        await Promise.all(valgteGenrer.map((genreId) => tilfoejGenreTilFilm(oprettetFilm.id, genreId)));
      } catch (error) {
        await refetch();
        lukFormular();
        setFejl(`Filmen blev oprettet, men genrerne kunne ikke tilknyttes: ${error.message}`);
        return;
      }

      await refetch();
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
          <p>Se film og deres genrer samlet.</p>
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

      {(fejl || error) && (
        <p className="film-error" role="alert">
          Fejl: {fejl || error}
        </p>
      )}

      <div className="film-toolbar">
        <select aria-label="Filtrer efter genre" value={valgtGenre} onChange={(event) => setValgtGenre(event.target.value)}>
          <option value="">Alle genrer</option>

          {genrer.map((genre) => (
            <option key={genre.id} value={genre.navn}>
              {genre.navn}
            </option>
          ))}
        </select>
      </div>

      <FilmTable film={visteFilm} onDelete={handleSlet} />

      <p className="film-count">
        Viser {visteFilm.length} af {film.length} film
      </p>

      {formularAaben && <FilmForm film={nyFilm} genrer={genrer} valgteGenrer={valgteGenrer} gemmer={gemmer} onFilmChange={handleFilmChange} onGenreToggle={skiftGenre} onSubmit={handleOpret} onClose={lukFormular} />}
    </section>
  );
}
