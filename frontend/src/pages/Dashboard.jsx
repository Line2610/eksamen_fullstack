import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { hentAlleFilm } from "../services/filmService.jsx";
import { hentAlleForestillinger } from "../services/forestillingService.jsx";
import { hentAlleSale } from "../services/saleService.jsx";
import { API_BASE, handleResponse } from "../services/api.jsx";
import { FaArrowRight, FaPlus, FaTicketAlt } from "react-icons/fa";
import { LuCalendarPlus } from "react-icons/lu";
import { SiGoogleclassroom } from "react-icons/si";

async function hentListe(endpoint) {
  const response = await fetch(`${API_BASE}/${endpoint}`);
  return handleResponse(response);
}

function formaterTidspunkt(tidspunkt) {
  return new Date(tidspunkt).toLocaleString("da-DK", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function hentDashboard() {
      try {
        const [film, forestillinger, billetter, kunder, sale] = await Promise.all([hentAlleFilm(), hentAlleForestillinger(), hentListe("billetter"), hentListe("kunder"), hentAlleSale()]);

        const nu = new Date();
        const kommendeForestillinger = forestillinger
          .filter((forestilling) => new Date(forestilling.starttidspunkt) >= nu)
          .sort((a, b) => new Date(a.starttidspunkt) - new Date(b.starttidspunkt))
          .slice(0, 4);

        setData({
          antalFilm: film.length,
          antalForestillinger: forestillinger.length,
          antalBilletter: billetter.length,
          antalKunder: kunder.length,
          antalSale: sale.length,
          kommendeForestillinger,
        });
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    hentDashboard();
  }, []);

  if (loading) return <p>Henter dashboard...</p>;

  if (error) {
    return (
      <section>
        <h1>Dashboard</h1>
        <p className="dashboard-error">Fejl: {error}</p>
      </section>
    );
  }

  const statistikker = [
    { navn: "Film", antal: data.antalFilm },
    { navn: "Forestillinger", antal: data.antalForestillinger },
    { navn: "Billetter", antal: data.antalBilletter },
    { navn: "Kunder", antal: data.antalKunder },
    { navn: "Sale", antal: data.antalSale },
  ];

  return (
    <section className="dashboard">
      <h1>Dashboard</h1>
      <p className="dashboard-intro">Overblik over biografens film, forestillinger og billetsalg.</p>

      <div className="dashboard-stats">
        {statistikker.map((statistik) => (
          <div className="dashboard-stat" key={statistik.navn}>
            <span>{statistik.navn}</span>
            <strong>{statistik.antal}</strong>
          </div>
        ))}
      </div>

      <section className="dashboard-section">
        <h2>Hurtige genveje</h2>
        <div className="dashboard-shortcuts">
          <Link className="dashboard-shortcut" to="/film">
            <span className="shortcut-icon">
              <FaPlus aria-hidden="true" />
            </span>
            <span className="shortcut-text">
              <strong>Opret film</strong>
              <small>Tilføj en ny film</small>
            </span>
            <span className="shortcut-arrow">
              <FaArrowRight aria-hidden="true" />
            </span>
          </Link>
          <Link className="dashboard-shortcut" to="/forestillinger">
            <span className="shortcut-icon">
              <LuCalendarPlus aria-hidden="true" />
            </span>
            <span className="shortcut-text">
              <strong>Opret forestilling</strong>
              <small>Planlæg en visning</small>
            </span>
            <span className="shortcut-arrow">
              <FaArrowRight aria-hidden="true" />
            </span>
          </Link>
          <Link className="dashboard-shortcut" to="/forestillinger">
            <span className="shortcut-icon">
              <FaTicketAlt aria-hidden="true" />
            </span>
            <span className="shortcut-text">
              <strong>Registrer billetsalg</strong>
              <small>Opret et billetkøb</small>
            </span>
            <span className="shortcut-arrow">
              <FaArrowRight aria-hidden="true" />
            </span>
          </Link>
          <Link className="dashboard-shortcut" to="/sale">
            <span className="shortcut-icon">
              <SiGoogleclassroom aria-hidden="true" />
            </span>
            <span className="shortcut-text">
              <strong>Sale</strong>
              <small>Administrer biografens sale</small>
            </span>
            <span className="shortcut-arrow">
              <FaArrowRight aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>

      <section className="dashboard-section">
        <h2>Kommende forestillinger</h2>
        <div className="dashboard-table-wrap">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Film</th>
                <th>Sal</th>
                <th>Starttidspunkt</th>
                <th>Pris</th>
              </tr>
            </thead>
            <tbody>
              {data.kommendeForestillinger.length === 0 ? (
                <tr>
                  <td colSpan="4">Der er ingen kommende forestillinger.</td>
                </tr>
              ) : (
                data.kommendeForestillinger.map((forestilling) => (
                  <tr key={forestilling.id}>
                    <td>{forestilling.titel}</td>
                    <td>{forestilling.sal_navn}</td>
                    <td>{formaterTidspunkt(forestilling.starttidspunkt)}</td>
                    <td>{forestilling.pris} kr</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <style>{`
        .dashboard h1 {
          margin: 0;
          color: #eef0f5;
          font-size: 34px;
          line-height: 1.2;
        }

        .dashboard-intro {
          margin: 4px 0 24px;
          color: #aab4c7;
        }

        .dashboard-stats {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 12px;
        }

        .dashboard-stat,
        .dashboard-shortcut,
        .dashboard-table-wrap {
          border: 1px solid #343b4a;
          border-radius: 9px;
          background: #1d222c;
        }

        .dashboard-stat {
          display: flex;
          flex-direction: column;
          padding: 12px 16px;
        }

        .dashboard-stat span,
        .shortcut-text small {
          color: #aab4c7;
          font-size: 14px;
        }

        .dashboard-stat strong {
          color: #eef0f5;
          font-size: 28px;
          line-height: 1.25;
        }

        .dashboard-section {
          margin-top: 24px;
        }

        .dashboard-section h2 {
          margin: 0 0 10px;
          color: #eef0f5;
          font-size: 21px;
        }

        .dashboard-shortcuts {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px 12px;
        }

        .dashboard-shortcut {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
          padding: 12px 15px;
          color: #eef0f5;
          text-decoration: none;
        }

        .dashboard-shortcut:hover,
        .dashboard-shortcut:focus-visible {
          border-color: #53658b;
          background: #252c40;
        }

        .shortcut-icon {
          display: grid;
          width: 40px;
          height: 40px;
          flex: 0 0 40px;
          place-items: center;
          border-radius: 7px;
          background: #2b3a5b;
          color: #b6c8f2;
          font-size: 22px;
        }

        .shortcut-text {
          display: flex;
          flex: 1;
          flex-direction: column;
          line-height: 1.35;
        }

        .shortcut-text strong {
          font-size: 15px;
        }

        .shortcut-arrow {
          color: #b6c8f2;
        }

        .dashboard-table-wrap {
          overflow-x: auto;
        }

        .dashboard-table {
          width: 100%;
          border-collapse: collapse;
          color: #aab4c7;
          font-size: 14px;
          white-space: nowrap;
        }

        .dashboard-table th,
        .dashboard-table td {
          padding: 11px 16px;
          border-bottom: 1px solid #343b4a;
          text-align: left;
        }

        .dashboard-table th {
          background: #242a36;
          color: #aab4c7;
          font-weight: 600;
        }

        .dashboard-table tbody tr:last-child td {
          border-bottom: 0;
        }

        .dashboard-table td:first-child {
          color: #eef0f5;
          font-weight: 600;
        }

        .dashboard-error {
          color: #ff6b6b;
        }

        @media (max-width: 900px) {
          .dashboard-stats {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .dashboard-stats {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .dashboard-shortcuts {
            grid-template-columns: 1fr;
          }

        }
      `}</style>
    </section>
  );
}
