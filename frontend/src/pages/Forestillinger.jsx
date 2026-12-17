import { useEffect, useState } from "react";
import { hentAlleForestillinger } from "../services/forestillingService.jsx";

function formaterTidspunkt(tidspunkt) {
  return new Date(tidspunkt).toLocaleString("da-DK", {
    dateStyle: "short",
    timeStyle: "short",
  });
}

function Forestillinger() {
  const [forestillinger, setForestillinger] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    hentAlleForestillinger()
      .then((data) => {
        setForestillinger(data);
      })
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Henter forestillinger...</p>;

  return (
    <div>
      <h1>Forestillinger</h1>

      {error && <p style={{ color: "#ff6b6b" }}>Fejl: {error}</p>}

      <table>
        <thead>
          <tr>
            <th>Film</th>
            <th>Sal</th>
            <th>Starttidspunkt</th>
            <th>Pris</th>
          </tr>
        </thead>

        <tbody>
          {forestillinger.map((forestilling) => (
            <tr key={forestilling.id}>
              <td>{forestilling.titel}</td>
              <td>{forestilling.sal_navn}</td>
              <td>{formaterTidspunkt(forestilling.starttidspunkt)}</td>
              <td>{Number(forestilling.pris).toFixed(2)} kr.</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Forestillinger;
