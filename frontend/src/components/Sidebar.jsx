export default function Sidebar({ activePage, onPageChange }) {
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
              <a href="Forestillinger">
                <span>Forestillinger</span>
              </a>
            </li>
            <li>
              <a href="Forestillinger">
                <span>Forestillinger</span>
              </a>
            </li>
            <li>
              <a href="Billetter">
                <span>Billetter</span>
              </a>
            </li>
            <li>
              <button
                className={`sidebar-link${activePage === "film" ? " active" : ""}`}
                type="button"
                aria-current={activePage === "film" ? "page" : undefined}
                onClick={() => onPageChange("film")}
              >
                <span>Filmoversigt</span>
              </button>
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

        .sidebar-nav .sidebar-link {
          display: block;
          width: 100%;
          margin-bottom: 8px;
          border: 0;
          border-radius: 10px;
          padding: 14px 12px;
          background: transparent;
          color: #aab4c7;
          font: inherit;
          font-size: 18px;
          text-align: left;
          cursor: pointer;
        }

        .sidebar-nav a:hover,
        .sidebar-nav a:focus-visible,
        .sidebar-nav .sidebar-link:hover,
        .sidebar-nav .sidebar-link:focus-visible,
        .sidebar-nav .sidebar-link.active {
          background: #252c40;
        }

        .app-layout {
          display: flex;
          min-height: 100vh;
        }

        .main-content {
          flex: 1;
          min-width: 0;
          padding: 30px;
        }
      `}</style>
    </>
  );
}
