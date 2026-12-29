import { useState, useEffect, useCallback } from "react";
import { hentAlleFilm } from "../services/filmService.jsx";
import { hentAlleForestillinger } from "../services/forestillingService";
import { hentAlleSale } from "../services/saleService";
import useFetch from "../hooks/UseFetch.js";
import OpretForestilling from "../components/forestillinger/OpretForestilling.jsx";
import ForestillingList from "../components/forestillinger/FilmList.jsx";

export default function Forestillinger() {
  const [valgtDato, setValgtDato] = useState(new Date().toLocaleDateString("en-CA"));

  const [opdateringsFejl, setOpdateringsFejl] = useState("");

  // Henter film, forestillinger og sale
  const hentData = useCallback(async () => {
    const [filmData, forestillingsData, salData] = await Promise.all([hentAlleFilm(), hentAlleForestillinger(), hentAlleSale()]);

    const datoer = [...new Set(forestillingsData.map((forestilling) => new Date(forestilling.starttidspunkt).toLocaleDateString("en-CA")))].sort();

    const datoIdag = new Date().toLocaleDateString("en-CA");

    if (datoer.length > 0 && !datoer.includes(datoIdag)) {
      setValgtDato(datoer[0]);
    }

    return {
      film: filmData,
      forestillinger: forestillingsData,
      sale: salData,
    };
  }, []);

  // Bruger custom hook til datahentning
  const { data, loading, error, setData } = useFetch(hentData);

  // Fordeler dataene
  const film = data?.film || [];
  const forestillinger = data?.forestillinger || [];
  const sale = data?.sale || [];

  // Opdaterer forestillinger efter oprettelse
  async function opdaterEfterOprettelse(starttidspunkt) {
    try {
      const forestillingsData = await hentAlleForestillinger();

      setData((prev) => ({
        ...prev,
        forestillinger: forestillingsData,
      }));

      setValgtDato(starttidspunkt.slice(0, 10));
      setOpdateringsFejl("");
    } catch (error) {
      setOpdateringsFejl(`Forestillingen blev oprettet, men listen kunne ikke opdateres: ${error.message}`);
    }
  }

  // Opdaterer forestillinger automatisk hvert 5. sekund
  useEffect(() => {
    let aktiv = true;

    const intervalId = window.setInterval(async () => {
      try {
        const forestillingsData = await hentAlleForestillinger();

        if (!aktiv) return;

        setData((prev) => ({
          ...prev,
          forestillinger: forestillingsData,
        }));

        setOpdateringsFejl("");
      } catch (error) {
        if (aktiv) {
          setOpdateringsFejl(`Kunne ikke opdatere forestillinger: ${error.message}`);
        }
      }
    }, 5000);

    return () => {
      aktiv = false;
      window.clearInterval(intervalId);
    };
  }, [setData]);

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

      {opdateringsFejl && <p role="alert">{opdateringsFejl}</p>}

      <ForestillingList sale={sale} forestillinger={forestillinger} valgtDato={valgtDato} />
    </section>
  );
}
