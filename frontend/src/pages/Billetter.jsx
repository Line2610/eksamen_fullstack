import { useEffect, useState } from "react";
import { hentAlleBilletter, koebBilletMedNyKunde, sletBillet } from "../services/billetService";
import { hentAlleKunder } from "../services/kundeService";
import { hentAlleForestillinger } from "../services/forestillingService";
import { hentAlleSaeder } from "../services/saedeService";

function Billetter() {
  const [billetter, setBilletter] = useState([]);
  const [kunder, setKunder] = useState([]);
  const [forestillinger, setForestillinger] = useState([]);
  const [saeder, setSaeder] = useState([]);

  const [forestillingId, setForestillingId] = useState("");
  const [valgteSaedeIds, setValgteSaedeIds] = useState([]);
  const [kunde, setKunde] = useState({ fornavn: "", efternavn: "", telefon_nr: "", email: "" });

  const [loading, setLoading] = useState(true);
  const [sletterBilletId, setSletterBilletId] = useState(null);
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

  async function handleSletBillet(billet) {
    if (!window.confirm("Vil du slette denne billet?")) return;

    setSletterBilletId(billet.id);
    setFejl("");
    setBesked("");

    try {
      await sletBillet(billet.id);
      setBilletter((aktuelleBilletter) => aktuelleBilletter.filter((aktuelBillet) => aktuelBillet.id !== billet.id));
      setBesked("Billetten er slettet.");
    } catch (error) {
      setFejl(error.message || "Kunne ikke slette billetten.");
    } finally {
      setSletterBilletId(null);
    }
  }

  // Finder den valgte forestilling
  const valgtForestilling = forestillinger.find((forestilling) => String(forestilling.id) === forestillingId);

  // Finder allerede solgte sæder til forestillingen
  const solgteSaeder = billetter.filter((billet) => String(billet.forestilling_id) === forestillingId).map((billet) => String(billet.saede_id));

  const saederTilForestilling = saeder
    .filter((saede) => valgtForestilling && String(saede.sal_id) === String(valgtForestilling.sal_id))
    .sort((a, b) => a.raekke - b.raekke || a.nummer - b.nummer);
  const saederPrRaekke = saederTilForestilling.reduce((raekker, saede) => {
    (raekker[saede.raekke] ??= []).push(saede);
    return raekker;
  }, {});
  const valgteSaeder = saederTilForestilling.filter((saede) => valgteSaedeIds.includes(String(saede.id)));

  async function handleOpretBillet(e) {
    e.preventDefault();

    setFejl("");
    setBesked("");

    if (valgteSaedeIds.length === 0) {
      setFejl("Vælg mindst ét ledigt sæde.");
      return;
    }

    try {
      await koebBilletMedNyKunde({
        kunde,
        forestilling_id: Number(forestillingId),
        saede_ids: valgteSaedeIds.map(Number),
      });

      setBesked(`${valgteSaedeIds.length} ${valgteSaedeIds.length === 1 ? "billet er oprettet" : "billetter er oprettet"}.`);

      setKunde({ fornavn: "", efternavn: "", telefon_nr: "", email: "" });
      setForestillingId("");
      setValgteSaedeIds([]);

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

        <form onSubmit={handleOpretBillet}>
          <div className="form-group">
            <label htmlFor="fornavn">Fornavn</label>
            <input id="fornavn" value={kunde.fornavn} onChange={(e) => setKunde({ ...kunde, fornavn: e.target.value })} required />
          </div>

          <div className="form-group">
            <label htmlFor="efternavn">Efternavn</label>
            <input id="efternavn" value={kunde.efternavn} onChange={(e) => setKunde({ ...kunde, efternavn: e.target.value })} required />
          </div>

          <div className="form-group">
            <label htmlFor="telefon">Telefonnummer</label>
            <input
              id="telefon"
              type="tel"
              inputMode="numeric"
              pattern="[0-9]{8}"
              maxLength={8}
              title="Telefonnummeret skal indeholde præcis 8 cifre."
              value={kunde.telefon_nr}
              onChange={(e) => setKunde({ ...kunde, telefon_nr: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={kunde.email} onChange={(e) => setKunde({ ...kunde, email: e.target.value })} required />
          </div>

          <div className="form-group">
            <label htmlFor="forestilling">Forestilling</label>

            <select
              id="forestilling"
              value={forestillingId}
              onChange={(e) => {
                setForestillingId(e.target.value);
                setValgteSaedeIds([]);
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
            {!forestillingId && <p>Vælg en forestilling for at se sæderne.</p>}
            {forestillingId && saederTilForestilling.length === 0 && <p>Der er ingen sæder i denne sal.</p>}
            {Object.entries(saederPrRaekke).map(([raekke, raekkensSaeder]) => (
              <div className="saede-raekke" key={raekke}>
                <span className="saede-raekke-nr" aria-hidden="true">{raekke}</span>
                <div className="saede-pladser">
                  {raekkensSaeder.map((saede) => {
                    const solgt = solgteSaeder.includes(String(saede.id));
                    const valgt = valgteSaedeIds.includes(String(saede.id));

                    return (
                      <button
                        aria-label={`Række ${saede.raekke}, sæde ${saede.nummer}${solgt ? ", solgt" : ""}`}
                        aria-pressed={valgt}
                        className={`saede-knap${solgt ? " saede-solgt" : ""}${valgt ? " saede-valgt" : ""}`}
                        disabled={solgt}
                        key={saede.id}
                        onClick={() => {
                          setFejl("");
                          const saedeId = String(saede.id);
                          if (valgteSaedeIds.includes(saedeId)) {
                            setValgteSaedeIds(valgteSaedeIds.filter((id) => id !== saedeId));
                          } else if (valgteSaedeIds.length >= 8) {
                            setFejl("Du kan højst vælge 8 sæder til én forestilling.");
                          } else {
                            setValgteSaedeIds([...valgteSaedeIds, saedeId]);
                          }
                        }}
                        type="button"
                      >
                        <span className="saede-ikon" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>
                <span className="saede-raekke-nr" aria-hidden="true">{raekke}</span>
              </div>
            ))}
            <p>{valgteSaedeIds.length}/8 sæder valgt</p>
            {valgteSaeder.length > 0 && (
              <p>
                Valgte sæder: {valgteSaeder.map((saede) => `${saede.raekke}-${saede.nummer}`).join(", ")}
              </p>
            )}
            <p className="saede-forklaring">Rød = solgt. Grøn = ledig.</p>
          </div>

          {fejl && <p className="fejl-besked">{fejl}</p>}
          {besked && <p className="success-besked">{besked}</p>}

          <button type="submit">Opret billet</button>
        </form>
      </section>

      {/* Solgte billetter */}
      <section className="solgte-billetter">
        <h2>Solgte billetter</h2>

        <div className="billetter-table-wrap">
          <table className="billetter-table">
            <thead>
              <tr>
                <th>Kunde</th>
                <th>Film</th>
                <th>Dato</th>
                <th>Tidspunkt</th>
                <th>Sal</th>
                <th>Sæde</th>
                <th>Pris</th>
                <th>Handling</th>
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
                    <td className="billet-pris">{billet.pris} kr.</td>
                    <td>
                      <button
                        className="billet-slet-knap"
                        disabled={sletterBilletId === billet.id}
                        onClick={() => handleSletBillet(billet)}
                        type="button"
                      >
                        {sletterBilletId === billet.id ? "Sletter..." : "Slet"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {billetter.length === 0 && <p>Der er endnu ikke solgt nogen billetter.</p>}
      </section>
    </div>
  );
}

export default Billetter;
