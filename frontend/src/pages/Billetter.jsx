import { useState, useCallback } from "react";
import useFetch from "../hooks/UseFetch.js";

import { hentAlleBilletter, koebBilletMedNyKunde, sletBillet } from "../services/billetService";

import { hentAlleKunder } from "../services/kundeService";
import { hentAlleForestillinger } from "../services/forestillingService";
import { hentAlleSaeder } from "../services/saedeService";

import OpretBillet from "../components/billetter/OpretBillet";
import SolgteBilletter from "../components/billetter/SolgteBilletter";

function Billetter() {
  const [forestillingId, setForestillingId] = useState("");
  const [valgteSaedeIds, setValgteSaedeIds] = useState([]);

  const [kunde, setKunde] = useState({
    fornavn: "",
    efternavn: "",
    telefon_nr: "",
    email: "",
  });

  const [sletterBilletId, setSletterBilletId] = useState(null);
  const [fejl, setFejl] = useState("");
  const [besked, setBesked] = useState("");

  const hentData = useCallback(async () => {
    const [billetData, kundeData, forestillingData, saedeData] = await Promise.all([hentAlleBilletter(), hentAlleKunder(), hentAlleForestillinger(), hentAlleSaeder()]);

    return {
      billetter: billetData,
      kunder: kundeData,
      forestillinger: forestillingData,
      saeder: saedeData,
    };
  }, []);

  const { data, loading, error, refetch, setData } = useFetch(hentData);

  const billetter = data?.billetter || [];
  const kunder = data?.kunder || [];
  const forestillinger = data?.forestillinger || [];
  const saeder = data?.saeder || [];

  const valgtForestilling = forestillinger.find((forestilling) => String(forestilling.id) === forestillingId);

  const solgteSaeder = billetter.filter((billet) => String(billet.forestilling_id) === forestillingId).map((billet) => String(billet.saede_id));

  const saederTilForestilling = saeder.filter((saede) => valgtForestilling && String(saede.sal_id) === String(valgtForestilling.sal_id)).sort((a, b) => a.raekke - b.raekke || a.nummer - b.nummer);

  const saederPrRaekke = saederTilForestilling.reduce((raekker, saede) => {
    (raekker[saede.raekke] ??= []).push(saede);
    return raekker;
  }, {});

  const valgteSaeder = saederTilForestilling.filter((saede) => valgteSaedeIds.includes(String(saede.id)));

  function handleToggleSaede(saedeId) {
    setFejl("");

    if (valgteSaedeIds.includes(saedeId)) {
      setValgteSaedeIds(valgteSaedeIds.filter((id) => id !== saedeId));
    } else if (valgteSaedeIds.length >= 8) {
      setFejl("Du kan højst vælge 8 sæder til én forestilling.");
    } else {
      setValgteSaedeIds([...valgteSaedeIds, saedeId]);
    }
  }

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

      setKunde({
        fornavn: "",
        efternavn: "",
        telefon_nr: "",
        email: "",
      });

      setForestillingId("");
      setValgteSaedeIds([]);

      await refetch();
    } catch (error) {
      setFejl(error.message || "Kunne ikke oprette billetten.");
    }
  }

  async function handleSletBillet(billet) {
    if (!window.confirm("Vil du slette denne billet?")) return;

    setSletterBilletId(billet.id);
    setFejl("");
    setBesked("");

    try {
      await sletBillet(billet.id);

      setData((nuværendeData) => ({
        ...nuværendeData,
        billetter: nuværendeData.billetter.filter((aktuelBillet) => aktuelBillet.id !== billet.id),
      }));

      setBesked("Billetten er slettet.");
    } catch (error) {
      setFejl(error.message || "Kunne ikke slette billetten.");
    } finally {
      setSletterBilletId(null);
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

      {error && (
        <p className="film-error" role="alert">
          Fejl ved hentning af data: {error}
        </p>
      )}

      <OpretBillet
        kunde={kunde}
        setKunde={setKunde}
        forestillinger={forestillinger}
        forestillingId={forestillingId}
        valgtForestilling={valgtForestilling}
        onChangeForestilling={(id) => {
          setForestillingId(id);
          setValgteSaedeIds([]);
        }}
        saederPrRaekke={saederPrRaekke}
        solgteSaeder={solgteSaeder}
        valgteSaedeIds={valgteSaedeIds}
        valgteSaeder={valgteSaeder}
        onToggleSaede={handleToggleSaede}
        onSubmit={handleOpretBillet}
        fejl={fejl}
        besked={besked}
      />

      <SolgteBilletter billetter={billetter} kunder={kunder} forestillinger={forestillinger} saeder={saeder} onSletBillet={handleSletBillet} sletterBilletId={sletterBilletId} />
    </div>
  );
}

export default Billetter;
