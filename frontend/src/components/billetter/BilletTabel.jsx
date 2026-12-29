function BilletTabel({ billetter, kunder, forestillinger, saeder, onSletBillet, sletterBilletId }) {
  return (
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

                <td>
                  {tidspunkt?.toLocaleTimeString("da-DK", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </td>

                <td>{forestilling?.sal_navn}</td>

                <td>{saede && `Række ${saede.raekke}, sæde ${saede.nummer}`}</td>

                <td className="billet-pris">{billet.pris} kr.</td>

                <td>
                  <button className="billet-slet-knap" disabled={sletterBilletId === billet.id} onClick={() => onSletBillet(billet)} type="button">
                    {sletterBilletId === billet.id ? "Sletter..." : "Slet"}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default BilletTabel;
