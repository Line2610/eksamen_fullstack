import { useEffect, useState } from "react";

import { hentAlleBilletter, opretBillet as koebBillet } from "../services/billetService";

import { hentAlleKunder } from "../services/kundeService";
import { hentAlleForestillinger } from "../services/forestillingService";
import { hentAlleSaeder } from "../services/saedeService";

function Billetter() {
  const [billetter, setBilletter] = useState([]);
  const [kunder, setKunder] = useState([]);
  const [forestillinger, setForestillinger] = useState([]);
  const [saeder, setSaeder] = useState([]);

  const [kundeId, setKundeId] = useState("");
  const [forestillingId, setForestillingId] = useState("");
  const [saedeId, setSaedeId] = useState("");

  const [loading, setLoading] = useState(true);
  const [fejl, setFejl] = useState("");
  const [besked, setBesked] = useState("");

  // Henter alle nødvendige data
  async function hentData() {
    try {
      const [billetData, kundeData, forestillingData, saedeData] = await Promise.all([hentAlleBilletter(), hentAlleKunder(), hentAlleForestillinger(), hentAlleSaeder()]);

      setBilletter(billetData);
      setKunder(kundeData);
      setForestillinger(forestillingData);
      setSaeder(saedeData);
    } catch (error) {
      setFejl(error.message || "Kunne ikke hente data.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    hentData();
  }, []);

  // Finder den valgte forestilling
  const valgtForestilling = forestillinger.find((forestilling) => String(forestilling.id) === forestillingId);

  // Finder allerede solgte sæder til forestillingen
  const solgteSaeder = billetter.filter((billet) => String(billet.forestilling_id) === forestillingId).map((billet) => String(billet.saede_id));

  // Viser kun sæder fra den valgte sal, som ikke er solgt
  const ledigeSaeder = saeder.filter((saede) => valgtForestilling && String(saede.sal_id) === String(valgtForestilling.sal_id) && !solgteSaeder.includes(String(saede.id)));

  // Opretter en billet
  async function opretBillet(e) {
    e.preventDefault();

    setFejl("");
    setBesked("");

    try {
      await koebBillet({
        kunde_id: Number(kundeId),
        forestilling_id: Number(forestillingId),
        saede_id: Number(saedeId),
      });

      setBesked("Billetten er oprettet.");

      setKundeId("");
      setForestillingId("");
      setSaedeId("");

      await hentData();
    } catch (error) {
      setFejl(error.message || "Kunne ikke oprette billetten.");
    }
  }

  if (loading) {
    return <p>Henter billetter...</p>;
  }

  return (
    <div className="billetter-side">
      <div className="side-header">
        <h1>Billetter</h1>
        <p>Opret og administrer billetter</p>
      </div>

      {/* Opret billet */}
      <section className="opret-billet">
        <h2>Opret billet</h2>

        <form onSubmit={opretBillet}>
          <div className="form-group">
            <label htmlFor="kunde">Kunde</label>

            <select id="kunde" value={kundeId} onChange={(e) => setKundeId(e.target.value)} required>
              <option value="">Vælg kunde</option>

              {kunder.map((kunde) => (
                <option key={kunde.id} value={kunde.id}>
                  {kunde.fornavn} {kunde.efternavn}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="forestilling">Forestilling</label>

            <select
              id="forestilling"
              value={forestillingId}
              onChange={(e) => {
                setForestillingId(e.target.value);
                setSaedeId("");
              }}
              required
            >
              <option value="">Vælg forestilling</option>

              {forestillinger.map((forestilling) => (
                <option key={forestilling.id} value={forestilling.id}>
                  {forestilling.titel} - {new Date(forestilling.starttidspunkt).toLocaleString("da-DK")}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="saede">Sæde</label>

            <select id="saede" value={saedeId} onChange={(e) => setSaedeId(e.target.value)} disabled={!forestillingId} required>
              <option value="">Vælg ledigt sæde</option>

              {ledigeSaeder.map((saede) => (
                <option key={saede.id} value={saede.id}>
                  Række {saede.raekke}, sæde {saede.nummer}
                </option>
              ))}
              {forestillingId && ledigeSaeder.length === 0 && <option value="" disabled>Ingen ledige sæder</option>}
            </select>
          </div>

          {fejl && <p className="fejl-besked">{fejl}</p>}
          {besked && <p className="success-besked">{besked}</p>}

          <button type="submit">Opret billet</button>
        </form>
      </section>

      {/* Solgte billetter */}
      <section className="solgte-billetter">
        <h2>Solgte billetter</h2>

        <table>
          <thead>
            <tr>
              <th>Kunde</th>
              <th>Film</th>
              <th>Dato</th>
              <th>Tidspunkt</th>
              <th>Sal</th>
              <th>Sæde</th>
              <th>Pris</th>
            </tr>
          </thead>

          <tbody>
            {billetter.map((billet) => {
              const kunde = kunder.find((kunde) => String(kunde.id) === String(billet.kunde_id));
              const forestilling = forestillinger.find((forestilling) => String(forestilling.id) === String(billet.forestilling_id));
              const saede = saeder.find((saede) => String(saede.id) === String(billet.saede_id));
              const tidspunkt = forestilling ? new Date(forestilling.starttidspunkt) : null;

              return (
                <tr key={billet.id}>
                  <td>{kunde && `${kunde.fornavn} ${kunde.efternavn}`}</td>
                  <td>{forestilling?.titel}</td>
                  <td>{tidspunkt?.toLocaleDateString("da-DK")}</td>
                  <td>{tidspunkt?.toLocaleTimeString("da-DK", { hour: "2-digit", minute: "2-digit" })}</td>
                  <td>{forestilling?.sal_navn}</td>
                  <td>{saede && `Række ${saede.raekke}, sæde ${saede.nummer}`}</td>
                  <td>{billet.pris} kr.</td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {billetter.length === 0 && <p>Der er endnu ikke solgt nogen billetter.</p>}
      </section>
    </div>
  );
}

export default Billetter;
