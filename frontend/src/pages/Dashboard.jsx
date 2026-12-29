import { useCallback } from "react";
import { Link } from "react-router-dom";
import useFetch from "../hooks/UseFetch.js";

import { hentAlleFilm } from "../services/filmService.jsx";
import { hentAlleForestillinger } from "../services/forestillingService.jsx";
import { hentAlleSale } from "../services/saleService.jsx";
import { API_BASE, handleResponse } from "../services/api.jsx";

import { FaArrowRight, FaPlus, FaTicketAlt } from "react-icons/fa";
import { LuCalendarPlus } from "react-icons/lu";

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
  const hentData = useCallback(async () => {
    const [film, forestillinger, billetter, kunder, sale] = await Promise.all([hentAlleFilm(), hentAlleForestillinger(), hentListe("billetter"), hentListe("kunder"), hentAlleSale()]);

    const nu = new Date();

    const kommendeForestillinger = forestillinger
      .filter((forestilling) => new Date(forestilling.starttidspunkt) >= nu)
      .sort((a, b) => new Date(a.starttidspunkt) - new Date(b.starttidspunkt))
      .slice(0, 4);

    return {
      antalFilm: film.length,
      antalForestillinger: forestillinger.length,
      antalBilletter: billetter.length,
      antalKunder: kunder.length,
      antalSale: sale.length,
      kommendeForestillinger,
    };
  }, []);

  const { data, loading, error } = useFetch(hentData);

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

          <Link className="dashboard-shortcut" to="/billetter">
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
              </tr>
            </thead>

            <tbody>
              {data.kommendeForestillinger.length === 0 ? (
                <tr>
                  <td colSpan="3">Der er ingen kommende forestillinger.</td>
                </tr>
              ) : (
                data.kommendeForestillinger.map((forestilling) => (
                  <tr key={forestilling.id}>
                    <td>{forestilling.titel}</td>
                    <td>{forestilling.sal_navn}</td>
                    <td>{formaterTidspunkt(forestilling.starttidspunkt)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  );
}
