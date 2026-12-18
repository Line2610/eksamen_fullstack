import { NavLink, Outlet } from "react-router-dom";
import { LuLayoutDashboard } from "react-icons/lu";
import { BiMovie } from "react-icons/bi";
import { MdOutlinePeople } from "react-icons/md";
import { BsTicketPerforatedFill } from "react-icons/bs";
import { GiTheater } from "react-icons/gi";

export default function Sidebar() {
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <h2 className="sidebar-title">Administration</h2>

        <nav>
          <ul className="sidebar-nav">
            <li>
              <NavLink to="/dashboard">
                <LuLayoutDashboard className="sidebar-icon" aria-hidden="true" />
                <span>Dashboard</span>
              </NavLink>
            </li>

            <li>
              <NavLink to="/film">
                <BiMovie className="sidebar-icon" aria-hidden="true" />
                <span>Filmoversigt</span>
              </NavLink>
            </li>

            <li>
              <NavLink to="/forestillinger">
                <MdOutlinePeople className="sidebar-icon" aria-hidden="true" />
                <span>Forestillinger</span>
              </NavLink>
            </li>

            <li>
              <NavLink to="/billetter">
                <BsTicketPerforatedFill className="sidebar-icon" aria-hidden="true" />
                <span>Billetter</span>
              </NavLink>
            </li>

            <li>
              <NavLink to="/sale">
                <GiTheater className="sidebar-icon" aria-hidden="true" />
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
         display: flex;
         align-items: center;
         gap: 12px;
         margin-bottom: 8px;
         padding: 14px 12px;
         border-radius: 10px;
         color: #aab4c7;
         font-size: 18px;
         text-decoration: none;
       }

       .sidebar-icon {
         flex-shrink: 0;
         width: 20px;
         font-size: 18px;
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
