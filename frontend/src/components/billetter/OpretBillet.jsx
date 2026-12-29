import KundeFormular from "./KundeFormular";
import ForestillingSelect from "./ForestillingSelect";
import SaedeVaelger from "./SaedeVaelger";

function OpretBillet({ kunde, setKunde, forestillinger, forestillingId, valgtForestilling, onChangeForestilling, saederPrRaekke, solgteSaeder, valgteSaedeIds, valgteSaeder, onToggleSaede, onSubmit, fejl, besked }) {
  return (
    <section className="opret-billet">
      <h2>Opret billet</h2>

      <form onSubmit={onSubmit}>
        <KundeFormular kunde={kunde} setKunde={setKunde} />

        <ForestillingSelect forestillinger={forestillinger} forestillingId={forestillingId} onChange={onChangeForestilling} />

        {valgtForestilling && <p className="billetpris">Billetpris: {Number(valgtForestilling.film_standardpris).toLocaleString("da-DK", { minimumFractionDigits: 2 })} kr. pr. billet</p>}

        <SaedeVaelger forestillingId={forestillingId} saederPrRaekke={saederPrRaekke} solgteSaeder={solgteSaeder} valgteSaedeIds={valgteSaedeIds} valgteSaeder={valgteSaeder} onToggleSaede={onToggleSaede} />

        {fejl && <p className="fejl-besked">{fejl}</p>}
        {besked && <p className="success-besked">{besked}</p>}

        <button type="submit">Opret billet</button>
      </form>
    </section>
  );
}

export default OpretBillet;
