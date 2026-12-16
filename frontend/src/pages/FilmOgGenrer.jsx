import { useEffect, useState } from "react";
import { hentAlleFilm } from "../services/filmService.jsx";

function FilmOgGenrer() {
  const [film, setFilm] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    hentAlleFilm()
      .then((data) => {
        setFilm(data);
      })
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Henter film...</p>;

  if (error) return <p>Fejl: {error}</p>;

  return (
    <div>
      <h1>Film og genrer</h1>

      <table>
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
          {film.map((film) => (
            <tr key={film.film_id}>
              <td>{film.titel}</td>
              <td>{film.genrer?.join(", ")}</td>
              <td>{film.alder}</td>
              <td>{film.varighed} min</td>
              <td>{film.premiere}</td>
              <td>
                <button>Rediger</button>
                <button>Slet</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default FilmOgGenrer;
