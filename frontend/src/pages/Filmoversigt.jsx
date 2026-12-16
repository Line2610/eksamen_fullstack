import { useEffect, useState } from "react";
import { hentAlleFilmMedGenrer, sletFilm } from "../services/filmService.jsx";

function formaterDato(dato) {
  return new Date(dato).toLocaleDateString("da-DK");
}

function Filmoversigt() {
  const [film, setFilm] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    hentAlleFilmMedGenrer()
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


  async function handleSlet(filmen) {
    if (!window.confirm(`Vil du slette "${filmen.titel}"?`)) return;

    try {
      await sletFilm(filmen.id);
      setFilm((nuvaerende) => nuvaerende.filter((f) => f.id !== filmen.id));
      setError(null);
    } catch (error) {
      setError(error.message);
    }
  }

  if (loading) return <p>Henter film...</p>;
  
  return (
    <div>
      <h1>Film og genrer</h1>


      {error && <p style={{ color: "#ff6b6b" }}>Fejl: {error}</p>}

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
          {film.map((filmen) => (
            <tr key={filmen.id}>
              <td>{filmen.titel}</td>
              <td>{filmen.genrer.join(", ")}</td>
              <td>{filmen.alder}</td>
              <td>{filmen.varighed_min} min</td>
              <td>{formaterDato(filmen.premiere)}</td>
              <td>
                <button>Rediger</button>
                <button onClick={() => handleSlet(filmen)}>Slet</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Filmoversigt;
