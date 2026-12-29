import { useEffect, useState } from "react";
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
};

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

  function handleFilmChange(felt, vaerdi) {
    setNyFilm((nuværende) => ({
      ...nuværende,
      [felt]: vaerdi,
    }));
  }

  async function hentData() {
    const [filmData, genreData] = await Promise.all([hentAlleFilmMedGenrer(), hentAlleGenrer()]);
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

  const visteFilm = valgtGenre ? film.filter((filmen) => filmen.genrer.includes(valgtGenre)) : film;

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

      {fejl && (
        <p className="film-error" role="alert">
          Fejl: {fejl}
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
