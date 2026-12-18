import { NavLink, Outlet } from "react-router-dom";
import { MdLocalMovies } from "react-icons/md";

export default function Sidebar() {
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <h2 className="sidebar-title">Biograf administration</h2>

        <nav>
          <ul className="sidebar-nav">
            <li>
              <NavLink to="/dashboard">
                <span>Dashboard</span>
              </NavLink>
            </li>

            <li>
              <NavLink to="/film">
                <span>Filmoversigt</span>
              </NavLink>
            </li>

            <li>
              <NavLink to="/forestillinger">
                <span>Forestillinger</span>
              </NavLink>
            </li>

            <li>
              <NavLink to="/billetter">
                <span>Billetter</span>
              </NavLink>
            </li>

            <li>
              <NavLink to="/sale">
                <span>Sale</span>
              </NavLink>
            </li>
          </ul>
        </nav>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>

      <style>{`
       .app-layout {
         display: flex;
         min-height: 100vh;
       }


       .sidebar {
         box-sizing: border-box;
         width: 280px;
         min-height: 100vh;
         padding: 24px 14px;
         background: #1b1e27;
         flex-shrink: 0;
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


       .sidebar-nav a.active {
         background: #252c40;
         color: white;
       }


       .main-content {
         flex: 1;
         padding: 30px;
         min-width: 0;
       }
     `}</style>
    </div>
  );
}
