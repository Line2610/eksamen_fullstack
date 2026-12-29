function SaedeVaelger({ forestillingId, saederPrRaekke, solgteSaeder, valgteSaedeIds, valgteSaeder, onToggleSaede }) {
  return (
    <div className="form-group">
      <label>Sæde</label>

      {!forestillingId && <p>Vælg en forestilling for at se sæderne.</p>}

      {forestillingId && Object.keys(saederPrRaekke).length === 0 && <p>Der er ingen sæder i denne sal.</p>}

      {Object.entries(saederPrRaekke).map(([raekke, raekkensSaeder]) => (
        <div className="saede-raekke" key={raekke}>
          <span className="saede-raekke-nr" aria-hidden="true">
            {raekke}
          </span>

          <div className="saede-pladser">
            {raekkensSaeder.map((saede) => {
              const solgt = solgteSaeder.includes(String(saede.id));

              const valgt = valgteSaedeIds.includes(String(saede.id));

              return (
                <button key={saede.id} type="button" aria-label={`Række ${saede.raekke}, sæde ${saede.nummer}${solgt ? ", solgt" : ""}`} aria-pressed={valgt} className={`saede-knap${solgt ? " saede-solgt" : ""}${valgt ? " saede-valgt" : ""}`} disabled={solgt} onClick={() => onToggleSaede(String(saede.id))}>
                  <span className="saede-ikon" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <span className="saede-raekke-nr" aria-hidden="true">
            {raekke}
          </span>
        </div>
      ))}

      <p>{valgteSaedeIds.length}/8 sæder valgt</p>

      {valgteSaeder.length > 0 && <p>Valgte sæder: {valgteSaeder.map((saede) => `${saede.raekke}-${saede.nummer}`).join(", ")}</p>}

      <p className="saede-forklaring">Rød = solgt. Grøn = ledig.</p>
    </div>
  );
}

export default SaedeVaelger;
