import { useState, useEffect } from "react";
import { hentAlleForestillinger } from "../services/forestillingService";
import { hentAlleSale } from "../services/saleService";
import OpretForestilling from "../components/OpretForestilling.jsx";

export default function Forestillinger() {
  const [forestillinger, setForestillinger] = useState([]);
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
    async function hentData() {
      try {
        const [forestillingsData, salData] = await Promise.all([hentAlleForestillinger(), hentAlleSale()]);

        setForestillinger(forestillingsData);
        setSale(salData);

        const datoer = [...new Set(
          forestillingsData.map((forestilling) =>
            new Date(forestilling.starttidspunkt).toLocaleDateString("en-CA"),
          ),
        )].sort();
        const datoIdag = new Date().toLocaleDateString("en-CA");
        if (datoer.length > 0 && !datoer.includes(datoIdag)) {
          setValgtDato(datoer[0]);
        }
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    hentData();
  }, []);

  // Filtrer forestillinger efter valgt dato
  const filtreredeForestillinger = forestillinger.filter((forestilling) => {
    const dato = new Date(forestilling.starttidspunkt).toLocaleDateString("en-CA");

    return dato === valgtDato;
  });

  // Vis start- og sluttidspunkt
  function visTidspunkt(forestilling) {
    const start = new Date(forestilling.starttidspunkt);
    const formatTid = (dato) =>
      dato.toLocaleTimeString("da-DK", {
        hour: "2-digit",
        minute: "2-digit",
      });

    if (!Number.isFinite(Number(forestilling.varighed_min))) {
      return formatTid(start);
    }

    const slut = new Date(start.getTime() + Number(forestilling.varighed_min) * 60000);

    return `${formatTid(start)} - ${formatTid(slut)}`;
  }

  if (loading) {
    return <p>Henter forestillinger...</p>;
  }

  if (error) {
    return <p>Der opstod en fejl: {error}</p>;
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
          <OpretForestilling sale={sale} onOprettet={opdaterEfterOprettelse} />
        </div>
      </header>

      <div className="sale-oversigt">
        {sale.map((sal) => {
          const salensForestillinger = filtreredeForestillinger.filter((forestilling) => forestilling.sal_id === sal.id);

          return (
            <div className="sal" key={sal.id}>
              <h2>{sal.navn || `Sal ${sal.sal_nr}`}</h2>

              {salensForestillinger.length === 0 ? (
                <p>Ingen forestillinger denne dag.</p>
              ) : (
                <div className="forestilling-liste">
                  {salensForestillinger.map((forestilling) => (
                    <div className="forestilling-kort" key={forestilling.id}>
                      <h3>{forestilling.titel}</h3>

                      <p>{visTidspunkt(forestilling)}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
