import { useState, useEffect } from "react";
import { hentAlleFilm } from "../services/filmService.jsx";
import { hentAlleForestillinger } from "../services/forestillingService";
import { hentAlleSale } from "../services/saleService";
import OpretForestilling from "../components/forestillinger/OpretForestilling.jsx";
import ForestillingList from "../components/forestillinger/FilmList.jsx";

export default function Forestillinger() {
  const [forestillinger, setForestillinger] = useState([]);
  const [film, setFilm] = useState([]);
  const [sale, setSale] = useState([]);
  const [valgtDato, setValgtDato] = useState(new Date().toLocaleDateString("en-CA"));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function opdaterEfterOprettelse(starttidspunkt) {
    try {
      const forestillingsData = await hentAlleForestillinger();
      setForestillinger(forestillingsData);
      setValgtDato(starttidspunkt.slice(0, 10));
    } catch (error) {
      setError(`Forestillingen blev oprettet, men listen kunne ikke opdateres: ${error.message}`);
    }
  }

  // Hent forestillinger og sale fra backend
  useEffect(() => {
    let aktiv = true;

    async function hentData() {
      try {
        const [filmData, forestillingsData, salData] = await Promise.all([hentAlleFilm(), hentAlleForestillinger(), hentAlleSale()]);

        if (!aktiv) return;
        setFilm(filmData);
        setForestillinger(forestillingsData);
        setSale(salData);

        const datoer = [...new Set(forestillingsData.map((forestilling) => new Date(forestilling.starttidspunkt).toLocaleDateString("en-CA")))].sort();
        const datoIdag = new Date().toLocaleDateString("en-CA");
        if (datoer.length > 0 && !datoer.includes(datoIdag)) {
          setValgtDato(datoer[0]);
        }
      } catch (error) {
        if (aktiv) setError(error.message);
      } finally {
        if (aktiv) setLoading(false);
      }
    }

    hentData();

    const intervalId = window.setInterval(async () => {
      try {
        const forestillingsData = await hentAlleForestillinger();
        if (!aktiv) return;
        setForestillinger(forestillingsData);
        setError("");
      } catch (error) {
        if (aktiv) setError(`Kunne ikke opdatere forestillinger: ${error.message}`);
      }
    }, 5000);

    return () => {
      aktiv = false;
      window.clearInterval(intervalId);
    };
  }, []);

  if (loading) {
    return <p>Henter forestillinger...</p>;
  }

  return (
    <section className="forestillinger-page">
      <header className="forestillinger-header">
        <h1>Forestillinger</h1>

        <div className="forestillinger-handlinger">
          <div className="dato-vaelger">
            <label htmlFor="dato">Vælg dato:</label>

            <input type="date" id="dato" value={valgtDato} onChange={(e) => setValgtDato(e.target.value)} />
          </div>
          <OpretForestilling film={film} sale={sale} onOprettet={opdaterEfterOprettelse} />
        </div>
      </header>

      {error && <p role="alert">Der opstod en fejl: {error}</p>}
      <ForestillingList sale={sale} forestillinger={forestillinger} valgtDato={valgtDato} />
    </section>
  );
}
