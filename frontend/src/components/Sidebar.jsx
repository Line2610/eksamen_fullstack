export default function Sidebar() {
  return (
    <>
      <aside className="sidebar">
        <h2 className="sidebar-title">Administration</h2>

        <nav>
          <ul className="sidebar-nav">
            <li>
              <a href="/Dashboard">
                <span>Dashboard</span>
              </a>
            </li>
            <li>
              <a href="Billetter">
                <span>Billetter</span>
              </a>
            </li>
            <li>
              <a href="FilmOgGenrer">
                <span>Film og genrer</span>
              </a>
            </li>
            <li>
              <a href="Kunder">
                <span>Kunder</span>
              </a>
            </li>
            <li>
              <a className="active" href="Sale" aria-current="page">
                <span>Sale</span>
              </a>
            </li>
          </ul>
        </nav>
      </aside>
      <style>{`
        .sidebar {
          box-sizing: border-box;
          width: 280px;
          min-height: 100vh;
          padding: 24px 14px;
          background: #1b1e27;
        }

        .sidebar-title {
          margin: 0 0 20px 10px;
          color: #aab4c7;
          font-size: 18px;
          font-weight: 700;
          text-transform: uppercase;
        }

        .sidebar-nav {
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .sidebar-nav a {
          display: block;
          margin-bottom: 8px;
          padding: 14px 12px;
          border-radius: 10px;
          color: #aab4c7;
          font-size: 18px;
          text-decoration: none;
        }

        .sidebar-nav a:hover,
        .sidebar-nav a:focus-visible {
          background: #252c40;
        }

       
        }
      `}</style>
    </>
  );
}
