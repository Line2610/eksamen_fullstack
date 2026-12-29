export default function ForestillingList({ sale, forestillinger, valgtDato }) {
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

  return (
    <div className="sale-oversigt">
      {sale.map((sal) => {
        const salensForestillinger = filtreredeForestillinger.filter((forestilling) => String(forestilling.sal_id) === String(sal.id));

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
  );
}
